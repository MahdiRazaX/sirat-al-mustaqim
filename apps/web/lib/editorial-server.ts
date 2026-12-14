// Trusted server boundary. Never import into a client component.
import { Pool, type PoolClient } from "pg";
import { getAuth, getAuthStatus } from "./auth";

const MAX_BODY_BYTES = 64 * 1024;
const UUID = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const HASH = /^[a-f0-9]{64}$/;
let database: Pool | null = null;

interface SessionUser { id: string; name: string; email: string; emailVerified: boolean; }
interface SubmissionRow {
  id: string; kind: string; title: string; body: string; source_reference: string; created_at: Date;
  latest_revision_id: string | null; latest_content_hash: string | null; state: string;
}
interface RevisionRow { id: string; content_hash: string; evidence_hash: string; content: { title: string; body: string }; methodology_version: string; }
interface ReviewTaskRow {
  id: string; revision_id: string; expected_hash: string; title: string; body: string;
  evidence: readonly unknown[]; methodology_version: string; assigned_at: Date; state: string;
}
interface DecisionRow { id: string; task_id: string; decision: string; revision_hash: string; evidence_hash: string; methodology_version: string; rationale: string; limitations: string; created_at: Date; }
export class ApiError extends Error {
  constructor(public readonly status: number, public readonly code: string, message: string) { super(message); this.name = "ApiError"; }
}
function unavailable(): ApiError { return new ApiError(503, "SERVICE_UNAVAILABLE", "The account or private research service is not ready. Please try again later."); }
export function jsonResponse(value: unknown, status = 200): Response {
  return Response.json(value, { status, headers: { "Cache-Control": "no-store, private", "Pragma": "no-cache", "Vary": "Cookie, Origin", ...(status === 429 ? { "Retry-After": "60" } : {}) } });
}
export function errorResponse(error: unknown): Response {
  if (error instanceof ApiError) return jsonResponse({ error: error.code, message: error.message }, error.status);
  const code = error && typeof error === "object" && "code" in error ? String(error.code) : "";
  if (code === "42501") return jsonResponse({ error: "FORBIDDEN", message: "Your verified account does not have permission for this operation." }, 403);
  if (code === "P0002") return jsonResponse({ error: "NOT_FOUND", message: "The requested record is unavailable." }, 404);
  if (["40001", "55000", "23505"].includes(code)) return jsonResponse({ error: "REVISION_CONFLICT", message: "The revision or review state has changed. Refresh the record before continuing." }, 409);
  if (["22023", "22P02", "23514", "23502", "22001"].includes(code)) return jsonResponse({ error: "INVALID_INPUT", message: "The request does not meet the record requirements." }, 400);
  // Never expose SQL messages, stack traces, addresses, credentials or private source text.
  return jsonResponse({ error: "SERVICE_UNAVAILABLE", message: unavailable().message }, 503);
}
function configuredDatabase(): string | null {
  const connectionString = process.env.SIRAT_DATABASE_URL;
  if (!connectionString) return null;
  try {
    const url = new URL(connectionString);
    if (!["postgres:", "postgresql:"].includes(url.protocol) || decodeURIComponent(url.username) !== "sirat_api"
      || [...url.searchParams.keys()].some(key => ["user", "username", "password", "options", "service"].includes(key.toLowerCase()))) return null;
    return connectionString;
  } catch { return null; }
}
function pool(): Pool {
  if (database) return database;
  const connectionString = configuredDatabase();
  if (!connectionString) throw unavailable();
  database = new Pool({ connectionString, max: 5, connectionTimeoutMillis: 8000, idleTimeoutMillis: 30000, statement_timeout: 10000 });
  database.on("error", () => { console.error("Private editorial database connection unavailable."); });
  return database;
}
async function acquireDatabase(): Promise<PoolClient> {
  const client = await pool().connect();
  try {
    const role = await client.query<{ session_user: string; rolsuper: boolean; rolbypassrls: boolean; rolcreaterole: boolean; owns_core: boolean }>(`SELECT session_user,rolsuper,rolbypassrls,rolcreaterole,
      (pg_has_role(session_user,'sirat_owner','MEMBER') OR EXISTS (SELECT 1 FROM pg_namespace WHERE nspname='sirat_core' AND nspowner=pg_roles.oid)
        OR EXISTS (SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='sirat_core' AND c.relowner=pg_roles.oid)) AS owns_core
      FROM pg_roles WHERE rolname=session_user`);
    const row = role.rows[0];
    if (!row || row.session_user !== "sirat_api" || row.rolsuper || row.rolbypassrls || row.rolcreaterole || row.owns_core) throw unavailable();
    return client;
  } catch (error) { client.release(true); throw error; }
}
async function authenticatedUser(request: Request): Promise<SessionUser> {
  const auth = getAuth();
  if (!auth) throw unavailable();
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session) throw new ApiError(401, "AUTH_REQUIRED", "Sign in to access your private research workspace.");
  return { id: session.user.id, name: session.user.name, email: session.user.email, emailVerified: session.user.emailVerified };
}
async function withUser<T>(user: SessionUser, operation: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await acquireDatabase();
  try {
    await client.query("BEGIN");
    await client.query("SELECT set_config('sirat.auth_user_id',$1,true)", [user.id]);
    await client.query("SELECT sirat_core.ensure_contributor($1,$2,$3)", [user.id, user.name, user.emailVerified]);
    const result = await operation(client);
    await client.query("COMMIT");
    return result;
  } catch (error) { await client.query("ROLLBACK").catch(() => undefined); throw error; }
  finally { client.release(); }
}
function requireVerified(user: SessionUser): void {
  if (!user.emailVerified) throw new ApiError(403, "EMAIL_VERIFICATION_REQUIRED", "Verify your email address before submitting or reviewing research.");
}
function requireSameOrigin(request: Request): void {
  let configuredOrigin: string;
  try { configuredOrigin = new URL(process.env.BETTER_AUTH_URL || "").origin; } catch { throw unavailable(); }
  const origin = request.headers.get("origin");
  const site = request.headers.get("sec-fetch-site");
  if (!origin || origin !== configuredOrigin || (site && !["same-origin", "none"].includes(site))) {
    throw new ApiError(403, "ORIGIN_FORBIDDEN", "This write request must come from the project’s own website.");
  }
}
function object(value: unknown, keys: readonly string[], label: string): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new ApiError(400, "INVALID_INPUT", `${label} must be an object.`);
  const record = value as Record<string, unknown>;
  if (Object.keys(record).some(key => !keys.includes(key))) throw new ApiError(400, "INVALID_INPUT", `${label} contains an unsupported field.`);
  return record;
}
function text(value: unknown, label: string, max: number): string {
  if (typeof value !== "string" || !value.trim() || value.length > max) throw new ApiError(400, "INVALID_INPUT", `${label} must contain 1–${max} characters.`);
  return value.trim();
}
function uuid(value: string): string {
  if (!UUID.test(value)) throw new ApiError(400, "INVALID_INPUT", "A valid record identifier is required.");
  return value;
}
function hash(value: unknown): string {
  if (typeof value !== "string" || !HASH.test(value)) throw new ApiError(400, "INVALID_INPUT", "An exact revision hash is required.");
  return value;
}
async function body(request: Request): Promise<unknown> {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) throw new ApiError(415, "JSON_REQUIRED", "Send this request as JSON.");
  const statedLength = request.headers.get("content-length");
  if (statedLength && (!/^\d+$/.test(statedLength) || Number(statedLength) > MAX_BODY_BYTES)) throw new ApiError(413, "REQUEST_TOO_LARGE", "The request exceeds the 64 KiB limit.");
  if (!request.body) throw new ApiError(400, "INVALID_INPUT", "A JSON request body is required.");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    for (;;) {
      const next = await reader.read();
      if (next.done) break;
      length += next.value.byteLength;
      if (length > MAX_BODY_BYTES) { await reader.cancel().catch(() => undefined); throw new ApiError(413, "REQUEST_TOO_LARGE", "The request exceeds the 64 KiB limit."); }
      chunks.push(next.value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  try { return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)); }
  catch { throw new ApiError(400, "INVALID_JSON", "The request must contain valid UTF-8 JSON."); }
}

const ownSubmissions = `SELECT s.id,
  CASE s.submission_type WHEN 'new_evidence' THEN 'source_note' ELSE s.submission_type END AS kind,
  s.title,s.body,s.source_reference,s.created_at,r.id AS latest_revision_id,r.content_hash AS latest_content_hash,
  coalesce(w.state,'draft') AS state
  FROM sirat_core.submissions s
  LEFT JOIN LATERAL (SELECT id,content_hash FROM sirat_core.revisions WHERE submission_id=s.id ORDER BY created_at DESC,id DESC LIMIT 1) r ON true
  LEFT JOIN sirat_core.revision_workflow w ON w.revision_id=r.id
  WHERE s.author_id=sirat_core.actor_id()`;

export async function handleEditorialRequest(request: Request, path: readonly string[]): Promise<Response> {
  try {
    const route = path.join("/");
    if (request.method === "POST") {
      if (route === "publish") return jsonResponse({ error: "PUBLICATION_DISABLED", message: "Publication is disabled. No knowledge can be released through this preview." }, 403);
      requireSameOrigin(request);
    }
    if (request.method === "GET" && route === "session") {
      const configured = getAuthStatus().configured && configuredDatabase() !== null;
      if (!getAuth()) return jsonResponse({ configured: false, user: null });
      try { const user = await authenticatedUser(request); return jsonResponse({ configured, user }); }
      catch (error) { if (error instanceof ApiError && error.status === 401) return jsonResponse({ configured, user: null }); throw error; }
    }
    if (request.method === "GET" && ["quran/source-preview", "quran/locate", "research/source-preview"].includes(route)) {
      const vercelEnvironment = process.env.VERCEL_ENV;
      if (process.env.SIRAT_SOURCE_PREVIEW !== "1" || (vercelEnvironment && !["preview", "development"].includes(vercelEnvironment))) {
        return jsonResponse({ configured: false, status: "unavailable", error: "SOURCE_PREVIEW_DISABLED", message: "The source-verification preview is unavailable in this environment." }, 503);
      }
      const query = new URL(request.url).searchParams;
      if (route === "research/source-preview") {
        const client = await acquireDatabase();
        try {
          const result = await client.query("SELECT sirat_sources.verse_study_preview(NULL,NULL,NULL) AS studies");
          return jsonResponse({ status: "staged", studies: result.rows[0].studies });
        } finally { client.release(); }
      }
      if (route === "quran/locate") {
        const checksum = query.get("sha256") || "";
        if (query.getAll("sha256").length !== 1 || !HASH.test(checksum)) {
          throw new ApiError(400, "INVALID_INPUT", "A complete verse fingerprint is required.");
        }
        const client = await acquireDatabase();
        try {
          const { rows } = await client.query("SELECT surah, ayah FROM sirat_sources.locate_quran_verse($1)", [checksum]);
          return jsonResponse({ matches: rows });
        } finally { client.release(); }
      }
      const surahInput = query.get("surah") ?? "1";
      const ayahInput = query.get("ayah");
      if (query.getAll("surah").length > 1 || query.getAll("ayah").length > 1 || !/^[1-9]\d{0,2}$/.test(surahInput)
        || Number(surahInput) > 114 || (ayahInput !== null && !/^[1-9]\d{0,2}$/.test(ayahInput))) {
        throw new ApiError(400, "INVALID_REFERENCE", "Select a surah from 1–114 and an optional positive ayah number.");
      }
      let client: PoolClient | null = null;
      try {
        client = await acquireDatabase();
        const result = await client.query<{ data: unknown }>(`
          WITH arabic AS MATERIALIZED (SELECT sirat_sources.quran_source_preview($1,$2) AS data)
          SELECT data || jsonb_build_object('english',
            sirat_sources.quran_english_preview(data->'source'->>'importId', $1, $2),
            'studies', sirat_sources.verse_study_preview(data->'source'->>'importId', $1, $2)) AS data FROM arabic`,
          [Number(surahInput), ayahInput === null ? null : Number(ayahInput)]);
        return jsonResponse(result.rows[0].data);
      } catch (error) {
        const code = error && typeof error === "object" && "code" in error ? String(error.code) : "";
        if (code === "P0002") throw new ApiError(404, "REFERENCE_NOT_FOUND", "That reference is absent from this source edition.");
        return jsonResponse({ configured: false, status: "unavailable", error: "SOURCE_PREVIEW_UNAVAILABLE", message: "The source-verification preview is not ready. No approved corpus has been substituted." }, 503);
      } finally { client?.release(); }
    }
    if (request.method === "GET" && route === "knowledge") {
      const client = await acquireDatabase();
      try { return jsonResponse({ records: (await client.query("SELECT * FROM sirat_core.read_public_records()")).rows }); }
      finally { client.release(); }
    }
    const isSubmissions = route === "submissions";
    const revisionRoute = path.length === 3 && path[0] === "submissions" && path[2] === "revisions";
    const submitRoute = path.length === 3 && path[0] === "revisions" && path[2] === "submit";
    const reviewRoute = path.length === 2 && path[0] === "reviews";
    if (!(isSubmissions || route === "reviews" || revisionRoute || submitRoute || reviewRoute)) throw new ApiError(404, "NOT_FOUND", "The requested endpoint is unavailable.");
    if ((revisionRoute || submitRoute || reviewRoute) && request.method !== "POST") throw new ApiError(405, "METHOD_NOT_ALLOWED", "This endpoint accepts POST requests.");
    const user = await authenticatedUser(request);

    if (request.method === "GET" && isSubmissions) {
      const submissions = await withUser(user, async client => (await client.query<SubmissionRow>(`${ownSubmissions} ORDER BY s.created_at DESC,s.id DESC LIMIT 100`)).rows);
      return jsonResponse({ submissions });
    }
    if (request.method === "GET" && route === "reviews") {
      const tasks = await withUser(user, async client => (await client.query<ReviewTaskRow>(`SELECT t.id,t.revision_id,t.revision_hash AS expected_hash,
        r.content->>'title' AS title,r.content->>'body' AS body,r.evidence,t.methodology_version,t.created_at AS assigned_at,'pending' AS state
        FROM sirat_core.review_tasks t JOIN sirat_core.revisions r ON r.id=t.revision_id
        JOIN sirat_core.revision_workflow w ON w.revision_id=r.id
        WHERE t.reviewer_id=sirat_core.actor_id() AND w.state='submitted' AND t.revision_hash=r.content_hash
          AND t.evidence_hash=r.evidence_hash AND t.methodology_version=r.methodology_version
          AND NOT EXISTS (SELECT 1 FROM sirat_core.review_decisions d WHERE d.task_id=t.id)
        ORDER BY t.created_at DESC,t.id DESC LIMIT 100`)).rows);
      return jsonResponse({ tasks });
    }
    if (request.method !== "POST") throw new ApiError(405, "METHOD_NOT_ALLOWED", "This endpoint accepts GET or POST requests.");
    requireVerified(user);
    const input = await body(request);
    if (isSubmissions) {
      const data = object(input, ["kind", "title", "body", "sourceReference", "consentVersion"], "Submission");
      if (!["source_note", "correction", "challenge"].includes(String(data.kind)) || data.consentVersion !== "contribution-v1") throw new ApiError(400, "INVALID_INPUT", "Choose a supported contribution type and acknowledge the current consent.");
      const title = text(data.title, "Title", 200);
      const note = text(data.body, "Research note", 20000);
      const sourceReference = text(data.sourceReference, "Source reference", 2000);
      const kind = data.kind === "source_note" ? "new_evidence" : data.kind;
      const submission = await withUser(user, async client => {
        await client.query("SELECT pg_advisory_xact_lock(hashtextextended($1,134))", [user.id]);
        const count = (await client.query<{ count: number }>("SELECT count(*)::int AS count FROM sirat_core.submissions WHERE author_id=sirat_core.actor_id() AND created_at>clock_timestamp()-interval '1 minute'")).rows[0]?.count || 0;
        if (count >= 10) throw new ApiError(429, "RATE_LIMITED", "You can save up to ten contributions per minute. Please wait before submitting again.");
        const id = (await client.query<{ id: string }>("SELECT sirat_core.create_submission($1,$2,$3,$4,$5) AS id", [kind, title, note, sourceReference, "contribution-v1"])).rows[0].id;
        return (await client.query<SubmissionRow>(`${ownSubmissions} AND s.id=$1`, [id])).rows[0];
      });
      return jsonResponse({ submission }, 201);
    }
    if (revisionRoute) {
      const id = uuid(path[1]);
      const data = object(input, ["content", "evidence", "methodologyVersion"], "Revision");
      const content = object(data.content, ["title", "body"], "Revision content");
      const checkedContent = { title: text(content.title, "Title", 200), body: text(content.body, "Body", 20000) };
      if (data.methodologyVersion !== "unratified-v1" || !Array.isArray(data.evidence) || data.evidence.length < 1 || data.evidence.length > 50) throw new ApiError(400, "INVALID_INPUT", "Supply 1–50 citations and the current unratified methodology version.");
      const evidence = data.evidence.map((item: unknown) => {
        const citation = object(item, ["sourceId", "editionId", "locator", "rightsStatus"], "Citation");
        if (citation.rightsStatus !== "pending") throw new ApiError(400, "INVALID_INPUT", "Contributions cannot grant source rights.");
        return { sourceId: text(citation.sourceId, "Source ID", 200), editionId: text(citation.editionId, "Edition ID", 200), locator: text(citation.locator, "Locator", 2000), rightsStatus: "pending" };
      });
      const revision = await withUser(user, async client => (await client.query<RevisionRow>("SELECT * FROM sirat_core.create_revision($1,$2::jsonb,$3::jsonb,$4)", [id, JSON.stringify(checkedContent), JSON.stringify(evidence), "unratified-v1"])).rows[0]);
      return jsonResponse({ revision }, 201);
    }
    if (submitRoute) {
      const id = uuid(path[1]);
      const data = object(input, ["expectedHash"], "Review submission");
      const expectedHash = hash(data.expectedHash);
      const revision = await withUser(user, async client => {
        const workflow = (await client.query<{ state: string }>("SELECT * FROM sirat_core.submit_for_review($1,$2)", [id, expectedHash])).rows[0];
        return { id, state: workflow.state, content_hash: expectedHash };
      });
      return jsonResponse({ revision });
    }
    if (reviewRoute) {
      const id = uuid(path[1]);
      const data = object(input, ["expectedHash", "decision", "rationale", "limitations"], "Review decision");
      const expectedHash = hash(data.expectedHash);
      if (!["approve", "reject", "changes_required", "abstain", "withdraw"].includes(String(data.decision))) throw new ApiError(400, "INVALID_INPUT", "Choose a supported review decision.");
      const rationale = text(data.rationale, "Rationale", 5000);
      const limitations = text(data.limitations, "Limitations", 5000);
      const decision = await withUser(user, async client => (await client.query<DecisionRow>("SELECT * FROM sirat_core.decide_review($1,$2,$3,$4,$5)", [id, expectedHash, data.decision, rationale, limitations])).rows[0]);
      return jsonResponse({ decision }, 201);
    }
    throw new ApiError(404, "NOT_FOUND", "The requested endpoint is unavailable.");
  } catch (error) { return errorResponse(error); }
}
