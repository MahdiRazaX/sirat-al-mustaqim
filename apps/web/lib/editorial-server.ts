import {released,publicResearch,publicChapter,publicLocate,publicSearch} from "./public-reader";
// Trusted server boundary. Never import into a client component.
import { versionDraft } from "./draft-version";
import { Pool, type PoolClient } from "pg";
const HASH = /^[a-f0-9]{64}$/;
let database: Pool | null = null;

export class ApiError extends Error {
  constructor(public readonly status: number, public readonly code: string, message: string) { super(message); this.name = "ApiError"; }
}
function unavailable(): ApiError { return new ApiError(503, "SERVICE_UNAVAILABLE", "The source library is unavailable. Please try again later."); }
export function jsonResponse(value: unknown, status = 200): Response {
  return Response.json(value, { status, headers: { "Cache-Control": "no-store, private", "Pragma": "no-cache", "Vary": "Cookie, Origin", ...(status === 429 ? { "Retry-After": "60" } : {}) } });
}
export function errorResponse(error: unknown): Response {
  if (error instanceof ApiError) return jsonResponse({ error: error.code, message: error.message }, error.status);
  const code = error && typeof error === "object" && "code" in error ? String(error.code) : "";
  if (code === "42501") return jsonResponse({ error: "FORBIDDEN", message: "This source is unavailable." }, 403);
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
export async function handleReadingRequest(request: Request, path: readonly string[]): Promise<Response> {
  try {
    const route = path.join("/");
    if (request.method === "POST" && route === "publish") return jsonResponse({ error: "PUBLICATION_DISABLED" }, 403);
    if (request.method === "GET" && ["quran/search", "quran/source-preview", "quran/locate", "research/source-preview"].includes(route)) {
      const vercelEnvironment = process.env.VERCEL_ENV;
      if (!released && (process.env.SIRAT_SOURCE_PREVIEW !== "1" || (vercelEnvironment && !["preview", "development"].includes(vercelEnvironment)))) {
        return jsonResponse({ configured: false, status: "unavailable", error: "SOURCE_PREVIEW_DISABLED", message: "The source-verification preview is unavailable in this environment." }, 503);
      }
      const query = new URL(request.url).searchParams;
      if (route === "quran/search") {
        const terms = query.get("q")?.trim() ?? "";
        const page = query.get("page") ?? "1";
        const chapter = query.get("surah");
        const mode = query.get("mode") ?? "words";
        const scope = query.get("scope") ?? "all";
        if ([...query.keys()].some(k => !["q", "page", "surah", "mode", "scope"].includes(k) || query.getAll(k).length !== 1)
          || !/[a-z0-9]/iu.test(terms) || terms.length > 200 || !/^[1-9]\d{0,2}$/u.test(page) || Number(page) > 624
          || (chapter !== null && (!/^[1-9]\d{0,2}$/u.test(chapter) || Number(chapter) > 114))
          || !["words", "phrase"].includes(mode) || !["all", "linked", "manuscripts"].includes(scope)) {
          throw new ApiError(400, "INVALID_SEARCH", "Enter English words and select a valid chapter or page.");
        }
        if(released) return jsonResponse(publicSearch(terms,mode==="phrase",scope,Number(page),chapter?Number(chapter):null));
        const client = await acquireDatabase();
        try {
          const { rows } = await client.query("SELECT sirat_sources.search_english($1,$2,$3,$4,$5,$6) AS result",
            [terms, mode === "phrase", scope === "linked", Number(page), chapter === null ? null : Number(chapter), scope === "manuscripts"]);
          if (!rows[0].result) throw unavailable();
          return jsonResponse({ status: "staged", ...rows[0].result });
        } finally { client.release(); }
      }
      if (route === "research/source-preview") {
        if(released) return jsonResponse(await publicResearch());
        const client = await acquireDatabase();
        try {
          const result = await client.query("SELECT sirat_sources.verse_study_preview(NULL,NULL,NULL) AS studies, sirat_sources.heritage_preview() AS heritage, sirat_editions.current_notes() AS editions");
          return jsonResponse({ status: "staged", editions:result.rows[0].editions, studies: result.rows[0].studies.map(versionDraft), heritage: result.rows[0].heritage.map(versionDraft) });
        } finally { client.release(); }
      }
      if (route === "quran/locate") {
        const checksum = query.get("sha256") || "";
        if (query.getAll("sha256").length !== 1 || !HASH.test(checksum)) {
          throw new ApiError(400, "INVALID_INPUT", "A complete verse fingerprint is required.");
        }
        if(released) return jsonResponse({matches:publicLocate(checksum)});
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
      if(released){
        const chapter=publicChapter(Number(surahInput),ayahInput?Number(ayahInput):null);
        if(!chapter) throw new ApiError(404,"REFERENCE_NOT_FOUND","Verse unavailable.");
        return jsonResponse(chapter);
      }
      let client: PoolClient | null = null;
      try {
        client = await acquireDatabase();
        const result = await client.query<{ data: unknown }>(`
          WITH arabic AS MATERIALIZED (SELECT sirat_sources.quran_source_preview($1,$2) AS data)
          SELECT data || jsonb_build_object('english',
            sirat_sources.quran_english_preview(data->'source'->>'importId', $1, $2),
            'witnesses', (SELECT jsonb_agg(to_jsonb(m) ORDER BY m.ayah,m.id)
              FROM sirat_sources.manuscript_passages() m WHERE m.surah=$1 AND ($2 IS NULL OR m.ayah=$2)),
            'contexts', (SELECT jsonb_agg(to_jsonb(c) ORDER BY c.ayah,c.study)
              FROM sirat_sources.study_context(data->'source'->>'importId') c
              WHERE c.surah=$1 AND ($2 IS NULL OR c.ayah=$2)),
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
    throw new ApiError(404, "NOT_FOUND", "The requested endpoint is unavailable.");
  } catch (error) { return errorResponse(error); }
}
