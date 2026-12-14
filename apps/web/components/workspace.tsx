"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";

type ContributionKind = "source_note" | "correction" | "challenge";
type ReviewDecision = "approve" | "changes_required" | "reject" | "abstain";
interface SessionUser { id: string; name: string; email: string; emailVerified: boolean; }
interface Session { configured: boolean; user: SessionUser | null; }
interface Submission {
  id: string;
  kind: string;
  title: string;
  body: string;
  source_reference: string;
  created_at: string;
  latest_revision_id: string | null;
  latest_content_hash: string | null;
  state: string;
}
interface Evidence { sourceId: string; editionId: string; locator: string; rightsStatus: "pending"; }
interface Revision { id: string; content_hash: string; state?: string; }
interface ReviewTask {
  id: string;
  revision_id: string;
  expected_hash: string;
  title: string;
  body: string;
  evidence: Evidence[];
  methodology_version: string;
  assigned_at: string;
  state: string;
  scope?: string;
}
interface RequestFailure { status: number; message: string; }
interface Resource<T> {
  data: T | null;
  error: RequestFailure | null;
  loading: boolean;
  retry: () => void;
}

class ApiFailure extends Error {
  constructor(public readonly status: number, message: string) { super(message); }
}

function asRecord(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new ApiFailure(502, "The service returned an unreadable response. Please retry.");
  return value as Record<string, unknown>;
}
function text(value: unknown, fallback = ""): string { return typeof value === "string" ? value : fallback; }
function nullableText(value: unknown): string | null { return typeof value === "string" && value.length ? value : null; }
function requiredResponseText(value: unknown): string {
  if (typeof value !== "string" || !value) throw new ApiFailure(502, "A required record identifier is missing from the response. Please retry.");
  return value;
}
function responseHash(value: unknown): string {
  if (typeof value !== "string" || !/^[a-f0-9]{64}$/i.test(value)) throw new ApiFailure(502, "The revision hash could not be verified. The record has not been submitted for review.");
  return value;
}
function failure(error: unknown): RequestFailure {
  return error instanceof ApiFailure ? { status: error.status, message: error.message } : { status: 0, message: "The service could not be reached. Check your connection and retry." };
}

async function requestJson(path: string, options: { signal?: AbortSignal; body?: unknown } = {}): Promise<unknown> {
  const response = await fetch(path, {
    method: options.body === undefined ? "GET" : "POST",
    credentials: "same-origin",
    cache: "no-store",
    headers: options.body === undefined ? { Accept: "application/json" } : { Accept: "application/json", "Content-Type": "application/json" },
    signal: options.signal,
    ...(options.body === undefined ? {} : { body: JSON.stringify(options.body) }),
  });
  const payload: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const message = payload && typeof payload === "object" && "message" in payload ? text(payload.message) : "";
    throw new ApiFailure(response.status, message || (response.status === 401 ? "Sign in to continue." : response.status === 403 ? "Your account does not have permission for this action." : response.status === 503 ? "The private contribution service is not available yet. Please try again later." : "The request could not be completed. Please retry."));
  }
  return payload;
}

function parseSession(payload: unknown): Session {
  const data = asRecord(payload);
  if (typeof data.configured !== "boolean") throw new ApiFailure(502, "The account service returned an unreadable response. Please retry.");
  if (data.user === null) return { configured: data.configured, user: null };
  const user = asRecord(data.user);
  return { configured: data.configured, user: { id: requiredResponseText(user.id), name: text(user.name), email: text(user.email), emailVerified: user.emailVerified === true } };
}
function parseSubmission(value: unknown): Submission {
  const item = asRecord(value);
  return {
    id: requiredResponseText(item.id), kind: text(item.kind, "source_note"), title: text(item.title, "Untitled contribution"), body: text(item.body),
    source_reference: text(item.source_reference), created_at: text(item.created_at), latest_revision_id: nullableText(item.latest_revision_id),
    latest_content_hash: nullableText(item.latest_content_hash), state: text(item.state, "draft"),
  };
}
function parseSubmissions(payload: unknown): Submission[] {
  const data = asRecord(payload);
  if (!Array.isArray(data.submissions)) throw new ApiFailure(502, "The contribution list could not be read. Please retry.");
  return data.submissions.map(parseSubmission);
}
function parseReviewTasks(payload: unknown): ReviewTask[] {
  const data = asRecord(payload);
  if (!Array.isArray(data.tasks)) throw new ApiFailure(502, "The review list could not be read. Please retry.");
  return data.tasks.map(value => {
    const item = asRecord(value);
    if (!Array.isArray(item.evidence)) throw new ApiFailure(502, "The assigned evidence snapshot could not be read. No review can be recorded.");
    return {
      id: requiredResponseText(item.id), revision_id: requiredResponseText(item.revision_id), expected_hash: responseHash(item.expected_hash),
      title: text(item.title, "Assigned revision"), body: text(item.body), methodology_version: requiredResponseText(item.methodology_version),
      assigned_at: text(item.assigned_at), state: text(item.state, "pending"), scope: nullableText(item.scope) ?? undefined,
      evidence: item.evidence.map(entry => { const evidence = asRecord(entry); return { sourceId: requiredResponseText(evidence.sourceId), editionId: requiredResponseText(evidence.editionId), locator: requiredResponseText(evidence.locator), rightsStatus: "pending" as const }; }),
    };
  });
}
function parseRevision(payload: unknown): Revision {
  const item = asRecord(asRecord(payload).revision);
  return { id: requiredResponseText(item.id), content_hash: responseHash(item.content_hash), state: nullableText(item.state) ?? undefined };
}

function useResource<T>(path: string, parse: (value: unknown) => T, enabled = true): Resource<T> {
  const [version, setVersion] = useState(0);
  const [state, setState] = useState<{ data: T | null; error: RequestFailure | null; status: "idle" | "loading" | "ready" | "failed" }>({ data: null, error: null, status: "idle" });
  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    requestJson(path, { signal: controller.signal }).then(parse).then(data => {
      if (!controller.signal.aborted) setState({ data, error: null, status: "ready" });
    }).catch(error => {
      if (!controller.signal.aborted) setState(current => ({ data: current.data, error: failure(error), status: "failed" }));
    });
    return () => controller.abort();
  }, [path, parse, enabled, version]);
  const retry = useCallback(() => { setState(current => ({ data: current.data, error: null, status: "loading" })); setVersion(current => current + 1); }, []);
  const accessDenied = state.error?.status === 401 || state.error?.status === 403;
  return { data: accessDenied ? null : state.data, error: state.error, loading: enabled && (state.status === "idle" || state.status === "loading"), retry };
}

function ErrorNotice({ error, retry }: { error: RequestFailure; retry?: () => void }) {
  return <div className="notice" role="alert"><p>{error.message}</p><div className="form-actions">{error.status === 401 && <Link className="button small outline" href="/account">Sign in</Link>}{retry && <button className="button small outline" type="button" onClick={retry}>Retry</button>}</div></div>;
}

function AccountGate({ session, children }: { session: Resource<Session>; children: React.ReactNode }) {
  if (session.loading && !session.data) return <div className="notice" role="status">Checking your account…</div>;
  if (session.error) return <ErrorNotice error={session.error} retry={session.retry} />;
  if (!session.data?.configured) return <div className="empty-state"><h2>The private workspace is not available yet.</h2><p>The account and contribution service needs to be connected before real notes can be saved. Your text has not been sent.</p><div className="form-actions"><button className="button outline" type="button" onClick={session.retry}>Check availability again</button><Link className="text-link" href="/demo/contribute">Explore the synthetic demonstration</Link></div></div>;
  if (!session.data.user) return <div className="empty-state"><h2>Sign in to keep your work private.</h2><p>Your account gives you access to your own saved contributions and any review tasks assigned to you.</p><div className="form-actions"><Link className="button primary" href="/account">Sign in or create an account</Link><button className="text-link" type="button" onClick={session.retry}>Refresh sign-in status</button></div><p className="muted">You can also <Link className="inline-link" href="/demo/contribute">try the synthetic demonstration</Link> without submitting research.</p></div>;
  if (!session.data.user.emailVerified) return <div className="empty-state"><h2>Verify your email before contributing.</h2><p>Your account is signed in{session.data.user.email ? ` as ${session.data.user.email}` : ""}. Verify the address through your account to save notes, submit revisions, or record reviews.</p><div className="form-actions"><Link className="button primary" href="/account">Manage email verification</Link><button className="text-link" type="button" onClick={session.retry}>I have verified my email</button></div></div>;
  return <>{children}</>;
}

function EvidenceFields({ sourceId, editionId, locator, onChange }: { sourceId: string; editionId: string; locator: string; onChange: (field: "sourceId" | "editionId" | "locator", value: string) => void }) {
  const sourceHintId = useId();
  return <>
    <div className="form-columns"><label className="form-field">Source identifier<input name="sourceId" value={sourceId} onChange={event => onChange("sourceId", event.target.value)} required maxLength={200} autoComplete="off" aria-describedby={sourceHintId}/><small id={sourceHintId}>Use the source’s catalogue identifier. Do not use a demonstration ID.</small></label><label className="form-field">Edition identifier<input name="editionId" value={editionId} onChange={event => onChange("editionId", event.target.value)} required maxLength={200} autoComplete="off"/></label></div>
    <label className="form-field">Exact source locator<input name="locator" value={locator} onChange={event => onChange("locator", event.target.value)} required maxLength={2000} placeholder="Volume, page, section, or passage"/><small>Source and edition identifiers, plus the locator, are retained in the immutable evidence snapshot. Rights remain pending.</small></label>
  </>;
}

export function LiveContributePage() {
  const session = useResource("/api/session", parseSession);
  return <div className="page-container"><header className="page-heading"><p className="eyebrow">Contribute to the research</p><h1>Bring a source.<br/><em>Make a careful case.</em></h1><p className="page-lead">Save a private source note, correction, or scholarly challenge. Every contribution begins as a draft.</p></header><AccountGate session={session}>{session.data?.user && <ContributionForm key={session.data.user.id} user={session.data.user} />}</AccountGate></div>;
}

function ContributionForm({ user }: { user: SessionUser }) {
  const [kind, setKind] = useState<ContributionKind>("source_note");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [sourceReference, setSourceReference] = useState("");
  const [evidence, setEvidence] = useState({ sourceId: "", editionId: "", locator: "" });
  const [consent, setConsent] = useState(false);
  const [savedSubmission, setSavedSubmission] = useState<Submission | null>(null);
  const [revision, setRevision] = useState<Revision | null>(null);
  const [error, setError] = useState<RequestFailure | null>(null);
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const feedback = useRef<HTMLDivElement>(null);
  useEffect(() => { if (revision) feedback.current?.focus(); }, [revision]);

  async function save(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    if (![title, body, sourceReference, evidence.sourceId, evidence.editionId, evidence.locator].every(value => value.trim()) || !consent) {
      setError({ status: 400, message: "Complete the note, source reference, source and edition identifiers, exact locator, and submission acknowledgement." });
      feedback.current?.focus();
      return;
    }
    pending.current = true;
    setBusy(true);
    setError(null);
    try {
      let submission = savedSubmission;
      if (!submission) {
        const payload = asRecord(await requestJson("/api/submissions", { body: { kind, title: title.trim(), body: body.trim(), sourceReference: sourceReference.trim(), consentVersion: "contribution-v1" } }));
        submission = parseSubmission(payload.submission);
        setSavedSubmission(submission);
      }
      const savedRevision = parseRevision(await requestJson(`/api/submissions/${encodeURIComponent(submission.id)}/revisions`, { body: { content: { title: title.trim(), body: body.trim() }, evidence: [{ sourceId: evidence.sourceId.trim(), editionId: evidence.editionId.trim(), locator: evidence.locator.trim(), rightsStatus: "pending" }], methodologyVersion: "unratified-v1" } }));
      setRevision(savedRevision);
    } catch (cause) {
      setError(failure(cause));
    } finally {
      pending.current = false;
      setBusy(false);
      feedback.current?.focus();
    }
  }

  if (revision && savedSubmission) return <div ref={feedback} tabIndex={-1} className="empty-state" role="status"><p className="eyebrow">Saved privately</p><h2>Your contribution has a revision snapshot.</h2><p><strong>{savedSubmission.title}</strong> is saved to your account. It has not been submitted for review or published.</p><div className="revision-box"><strong>Revision {revision.id}</strong><p>SHA-256 of the saved revision and its evidence snapshot</p><output aria-label="Saved revision hash">{revision.content_hash}</output></div><div className="form-actions"><Link className="button primary" href="/studio">Open your editorial workspace</Link><button className="text-link" type="button" onClick={() => { setSavedSubmission(null); setRevision(null); setTitle(""); setBody(""); setSourceReference(""); setEvidence({ sourceId: "", editionId: "", locator: "" }); setConsent(false); }}>Start another contribution</button></div></div>;

  return <div className="page-grid contribution-layout"><section><div className="notice"><strong>A private contribution.</strong> You are signed in as {user.name || user.email || "a verified contributor"}. Saving sends this note to the contribution service for your account. It does not make it public.</div><form className="contribution-form" onSubmit={save} aria-busy={busy}>
    <fieldset disabled={busy || savedSubmission !== null}><legend className="eyebrow">Your contribution</legend><label className="form-field">Contribution type<select name="kind" value={kind} onChange={event => setKind(event.target.value as ContributionKind)}><option value="source_note">Source note</option><option value="correction">Correction</option><option value="challenge">Scholarly challenge</option></select></label><label className="form-field">Contribution title<input name="title" value={title} onChange={event => setTitle(event.target.value)} required maxLength={200}/></label><label className="form-field">Research note<textarea name="body" value={body} onChange={event => setBody(event.target.value)} rows={8} required maxLength={20000} aria-describedby="note-help"/><small id="note-help">Separate what the source says from your interpretation. Preserve contrary evidence and uncertainty. Do not include sensitive personal information or unpermitted source text.</small></label><label className="form-field">Source reference<textarea name="sourceReference" value={sourceReference} onChange={event => setSourceReference(event.target.value)} required maxLength={2000} rows={3} placeholder="Work, author, edition, and a source link where available"/></label><EvidenceFields {...evidence} onChange={(field, value) => setEvidence(current => ({ ...current, [field]: value }))}/><label className="settings-row"><input type="checkbox" name="consent" checked={consent} onChange={event => setConsent(event.target.checked)} required/><span>I have permission to submit this material for private review. Source rights remain pending; this acknowledgement does not authorize publication of the cited work.</span></label><p className="muted">Submission acknowledgement: contribution-v1. Methodology: unratified-v1. Publication remains unavailable.</p></fieldset>
    <div ref={feedback} tabIndex={-1}>{error && <ErrorNotice error={error}/>} {savedSubmission && <p className="notice" role="status">Your note was saved. Its revision snapshot still needs to be created. Retrying below will create the revision for this saved note, without submitting the note again.</p>}</div>
    <div className="form-actions"><button className="button primary" type="submit" disabled={busy}>{busy ? savedSubmission ? "Creating revision snapshot…" : "Saving your contribution…" : savedSubmission ? "Retry revision creation" : "Save private contribution"}</button><Link className="text-link" href="/studio">View your saved contributions</Link></div>{error && !savedSubmission && <p className="muted">If the connection ended after saving, check your workspace before trying again.</p>}
  </form></section><aside className="panel contribution-aside"><p className="eyebrow">A careful contribution</p><h2>Make the evidence traceable.</h2><ul><li>Identify the original work and edition.</li><li>Give the exact passage or locator.</li><li>Explain the claim and its limitations.</li><li>Keep uncertainty and contrary evidence visible.</li></ul><p>Saving a draft and submitting it for review are separate actions. Only independently assigned reviewers can record decisions.</p><p><Link className="text-link" href="/methodology">Read the research standards</Link></p><p><Link className="text-link" href="/demo/contribute">Try the synthetic demonstration</Link></p></aside></div>;
}

export function LiveStudioPage() {
  const session = useResource("/api/session", parseSession);
  return <div className="page-container"><header className="page-heading"><p className="eyebrow">Your private editorial workspace</p><h1>Keep the evidence.<br/><em>Account for every revision.</em></h1><p className="page-lead">Your saved contributions and the review tasks assigned to your account. Approval and publication remain separate.</p></header><AccountGate session={session}>{session.data?.user && <StudioWorkspace key={session.data.user.id} user={session.data.user}/>}</AccountGate></div>;
}

function StudioWorkspace({ user }: { user: SessionUser }) {
  const submissions = useResource("/api/submissions", parseSubmissions);
  const reviews = useResource("/api/reviews", parseReviewTasks);
  return <>
    <div className="notice">Signed in as {user.name || user.email || "a verified contributor"}. The service limits access to your own contributions and assigned work. Publication is unavailable.</div>
    <section className="article-section" aria-labelledby="own-contributions-title"><div className="section-heading"><div><p className="eyebrow">Persisted drafts and revisions</p><h2 id="own-contributions-title">Your contributions</h2></div><div className="form-actions"><Link className="button small primary" href="/contribute">New contribution</Link><button className="text-link" type="button" onClick={submissions.retry} disabled={submissions.loading}>Refresh contributions</button></div></div>{submissions.loading && <p role="status">Loading your saved contributions…</p>}{submissions.error && <ErrorNotice error={submissions.error} retry={submissions.retry}/>} {submissions.data?.map(submission => <SubmissionCard key={submission.id} submission={submission} onChanged={submissions.retry}/>)}{submissions.data?.length === 0 && <div className="empty-state"><h3>No contributions saved yet.</h3><p>A source note, correction, or challenge begins as a private draft. No demonstration draft is mixed into this workspace.</p><Link className="button outline" href="/contribute">Create a contribution</Link></div>}</section>
    <section className="article-section" aria-labelledby="assigned-reviews-title"><div className="section-heading"><div><p className="eyebrow">Independent review</p><h2 id="assigned-reviews-title">Assigned review tasks</h2></div><button className="text-link" type="button" onClick={reviews.retry} disabled={reviews.loading}>Refresh assigned tasks</button></div>{reviews.loading && <p role="status">Loading your assigned review tasks…</p>}{reviews.error && <ErrorNotice error={reviews.error} retry={reviews.retry}/>} {reviews.data?.filter(task => task.state === "pending").map(task => <ReviewTaskCard key={task.id} task={task} onChanged={reviews.retry}/>)}{reviews.data && reviews.data.filter(task => task.state === "pending").length === 0 && <div className="empty-state"><h3>No review task is assigned to you.</h3><p>A qualified independent reviewer must be appointed to an exact submitted revision. This workspace does not simulate a reviewer or let an author appoint themselves.</p></div>}</section>
    <div className="notice"><strong>Publication remains unavailable.</strong> A recorded review is not a public release. Source rights, the required independent approvals, and a separate human publication procedure must be satisfied before any scholarly content can be released.</div><p><Link className="text-link" href="/demo/contribute">Explore the separate synthetic workflow</Link></p>
  </>;
}

function formatDate(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Date unavailable" : date.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}
function stateLabel(value: string): string {
  return ({ draft: "Private draft", submitted: "Submitted for review", needs_changes: "Changes requested", approved: "Review approval recorded", rejected: "Review rejected" } as Record<string, string>)[value] || value.replaceAll("_", " ");
}

function SubmissionCard({ submission, onChanged }: { submission: Submission; onChanged: () => void }) {
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<RequestFailure | null>(null);
  const feedback = useRef<HTMLDivElement>(null);
  const pending = useRef(false);
  async function submit() {
    if (pending.current || !submission.latest_revision_id || !submission.latest_content_hash) return;
    pending.current = true; setBusy(true); setError(null);
    try {
      const revision = parseRevision(await requestJson(`/api/revisions/${encodeURIComponent(submission.latest_revision_id)}/submit`, { body: { expectedHash: submission.latest_content_hash } }));
      if (revision.state !== "submitted" || revision.content_hash !== submission.latest_content_hash) throw new ApiFailure(502, "The submitted revision could not be confirmed. Refresh the workspace before trying again.");
      setSubmitted(true); onChanged();
    } catch (cause) { setError(failure(cause)); }
    finally { pending.current = false; setBusy(false); feedback.current?.focus(); }
  }
  const currentState = submitted ? "submitted" : submission.state;
  return <article className="panel article-section" aria-labelledby={`submission-${submission.id}`}><div className="section-heading"><div><p className="eyebrow">{submission.kind.replaceAll("_", " ")} · saved {formatDate(submission.created_at)}</p><h3 id={`submission-${submission.id}`}>{submission.title}</h3></div><span className="status-label">{stateLabel(currentState)}</span></div><div className="prose"><p>{submission.body}</p></div><div className="source-card"><p className="eyebrow">Source reference</p><p>{submission.source_reference}</p><p className="muted">Source rights remain pending. No public reuse is authorized by this contribution.</p></div>
    {submission.latest_revision_id && submission.latest_content_hash ? <><div className="revision-box"><strong>Revision {submission.latest_revision_id}</strong><p>Frozen SHA-256 snapshot</p><output aria-label="Contribution revision hash">{submission.latest_content_hash}</output></div>{currentState === "draft" && <button className="button primary" type="button" onClick={submit} disabled={busy}>{busy ? "Submitting the exact revision…" : "Submit revision for review"}</button>}{currentState === "submitted" && <p className="muted">This exact revision has been submitted. An editor must appoint an independent qualified reviewer.</p>}</> : <RevisionRecoveryForm submission={submission} onChanged={onChanged}/>}
    <div ref={feedback} tabIndex={-1}>{error && <ErrorNotice error={error}/>} {submitted && <p role="status" className="notice">The exact revision was submitted for review. No content has been published.</p>}</div>
  </article>;
}

function RevisionRecoveryForm({ submission, onChanged }: { submission: Submission; onChanged: () => void }) {
  const [open, setOpen] = useState(false);
  const [evidence, setEvidence] = useState({ sourceId: "", editionId: "", locator: "" });
  const [revision, setRevision] = useState<Revision | null>(null);
  const [error, setError] = useState<RequestFailure | null>(null);
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const feedback = useRef<HTMLDivElement>(null);
  async function create(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    if (!Object.values(evidence).every(value => value.trim())) { setError({ status: 400, message: "Enter the source identifier, edition identifier, and exact locator." }); feedback.current?.focus(); return; }
    pending.current = true; setBusy(true); setError(null);
    try {
      const saved = parseRevision(await requestJson(`/api/submissions/${encodeURIComponent(submission.id)}/revisions`, { body: { content: { title: submission.title, body: submission.body }, evidence: [{ sourceId: evidence.sourceId.trim(), editionId: evidence.editionId.trim(), locator: evidence.locator.trim(), rightsStatus: "pending" }], methodologyVersion: "unratified-v1" } }));
      setRevision(saved); onChanged();
    } catch (cause) { setError(failure(cause)); }
    finally { pending.current = false; setBusy(false); feedback.current?.focus(); }
  }
  return <div><p className="notice">This note is saved, but has no revision snapshot yet. A source-linked snapshot is required before it can be submitted for review.</p>{!revision && <button className="text-link" type="button" aria-expanded={open} aria-controls={`snapshot-form-${submission.id}`} onClick={() => setOpen(!open)}>{open ? "Close snapshot form" : "Create the missing revision snapshot"}</button>}{open && !revision && <form id={`snapshot-form-${submission.id}`} onSubmit={create} aria-busy={busy}><fieldset disabled={busy}><legend className="eyebrow">Evidence for this saved note</legend><EvidenceFields {...evidence} onChange={(field, value) => setEvidence(current => ({ ...current, [field]: value }))}/><p className="muted">The saved title and body will be frozen with this evidence. Methodology: unratified-v1. Rights remain pending.</p><button className="button outline" type="submit">{busy ? "Creating snapshot…" : "Create revision snapshot"}</button></fieldset></form>}<div ref={feedback} tabIndex={-1}>{error && <ErrorNotice error={error}/>} {revision && <div className="notice" role="status"><p>Revision snapshot created. Refresh the contribution list to submit this exact revision for review.</p><output>{revision.content_hash}</output></div>}</div></div>;
}

function ReviewTaskCard({ task, onChanged }: { task: ReviewTask; onChanged: () => void }) {
  const [decision, setDecision] = useState<ReviewDecision>("abstain");
  const [rationale, setRationale] = useState("");
  const [limitations, setLimitations] = useState("");
  const [recorded, setRecorded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<RequestFailure | null>(null);
  const pending = useRef(false);
  const feedback = useRef<HTMLDivElement>(null);
  async function record(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    if (!rationale.trim() || !limitations.trim()) { setError({ status: 400, message: "Record the reasoning and limitations for this exact revision." }); feedback.current?.focus(); return; }
    pending.current = true; setBusy(true); setError(null);
    try {
      await requestJson(`/api/reviews/${encodeURIComponent(task.id)}`, { body: { expectedHash: task.expected_hash, decision, rationale: rationale.trim(), limitations: limitations.trim() } });
      setRecorded(true); onChanged();
    } catch (cause) { setError(failure(cause)); }
    finally { pending.current = false; setBusy(false); feedback.current?.focus(); }
  }
  return <article className="panel article-section" aria-labelledby={`review-${task.id}`}><p className="eyebrow">Assigned {formatDate(task.assigned_at)}{task.scope ? ` · ${task.scope} review` : ""}</p><h3 id={`review-${task.id}`}>{task.title}</h3><div className="prose"><p>{task.body}</p></div><div className="revision-box"><strong>Assigned revision {task.revision_id}</strong><p>Methodology: {task.methodology_version}</p><output aria-label="Assigned revision hash">{task.expected_hash}</output></div><h4>Evidence snapshot</h4>{task.evidence.map((item, index) => <div className="source-card" key={`${item.sourceId}-${item.editionId}-${index}`}><dl className="definition-list"><div><dt>Source</dt><dd>{item.sourceId}</dd></div><div><dt>Edition</dt><dd>{item.editionId}</dd></div><div><dt>Locator</dt><dd>{item.locator}</dd></div><div><dt>Rights</dt><dd>Pending · publication unavailable</dd></div></dl></div>)}
    {!recorded && <form onSubmit={record} aria-busy={busy}><fieldset disabled={busy}><legend className="eyebrow">Your decision on this exact snapshot</legend><label className="form-field">Review decision<select name="decision" value={decision} onChange={event => setDecision(event.target.value as ReviewDecision)}><option value="abstain">Abstain</option><option value="changes_required">Request changes</option><option value="reject">Reject this revision</option><option value="approve">Approve this revision</option></select></label><label className="form-field">Reasoning<textarea name="rationale" value={rationale} onChange={event => setRationale(event.target.value)} rows={5} required maxLength={5000}/></label><label className="form-field">Limitations and review scope<textarea name="limitations" value={limitations} onChange={event => setLimitations(event.target.value)} rows={4} required maxLength={5000} aria-describedby={`review-limitations-${task.id}`}/><small id={`review-limitations-${task.id}`}>State what you assessed, unresolved objections, and anything outside your qualification or review scope.</small></label><p className="muted">Your decision is bound to the assigned revision, evidence, and methodology. Changed content requires a new review. Approval does not publish the contribution.</p><button className="button primary" type="submit">{busy ? "Recording your review…" : "Record review decision"}</button></fieldset></form>}
    <div ref={feedback} tabIndex={-1}>{error && <ErrorNotice error={error}/>} {recorded && <p className="notice" role="status">Your decision was recorded for this exact snapshot. No content has been published.</p>}</div>
  </article>;
}
