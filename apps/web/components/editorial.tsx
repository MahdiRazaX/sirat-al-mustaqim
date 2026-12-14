"use client";

import Link from "next/link";
import { createContext, useContext, useState } from "react";
import { useRouter } from "next/navigation";
import { SYNTHETIC_LABEL } from "../../../packages/domain/src/index";

type State = "draft" | "submitted" | "changes_required" | "approved";
interface DemoDraft { title: string; text: string; edition: string; locator: string; revision: number; hash: string | null; state: State; reviews: string[]; }
interface EditorialContext { draft: DemoDraft | null; setDraft: React.Dispatch<React.SetStateAction<DemoDraft | null>>; }
const Context = createContext<EditorialContext | null>(null);
const example = { title: "A source note for the demonstration dossier", text: "This fictional contribution proposes an alternative reading of a demonstration source. It makes no claim about historical evidence.", edition: "edn_demo · fictional demonstration edition", locator: "Demonstration section 1" };

export function DemoEditorialProvider({ children }: { children: React.ReactNode }) {
  const [draft, setDraft] = useState<DemoDraft | null>(null);
  return <Context.Provider value={{ draft, setDraft }}>{children}</Context.Provider>;
}
function useEditorial() { const context = useContext(Context); if (!context) throw new Error("Editorial provider unavailable"); return context; }
async function hashDraft(draft: DemoDraft): Promise<string> {
  const snapshot = JSON.stringify({ title: draft.title, text: draft.text, edition: draft.edition, locator: draft.locator, revision: draft.revision, methodology: "met_demo_unratified" });
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(snapshot));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

export function ContributePage() {
  const { draft, setDraft } = useEditorial();
  const router = useRouter();
  const [title, setTitle] = useState(draft?.title || "");
  const [text, setText] = useState(draft?.text || "");
  const [edition, setEdition] = useState(draft?.edition || "");
  const [locator, setLocator] = useState(draft?.locator || "");
  const [error, setError] = useState("");
  function loadExample() { setTitle(example.title); setText(example.text); setEdition(example.edition); setLocator(example.locator); }
  function submit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (![title, text, edition, locator].every(value => value.trim())) { setError("Complete the title, note, edition and exact locator."); return; }
    setDraft({ title: title.trim(), text: text.trim(), edition: edition.trim(), locator: locator.trim(), revision: (draft?.revision || 0) + 1, hash: null, state: "draft", reviews: [] });
    router.push("/demo/studio");
  }
  return <div className="page-container"><header className="page-heading"><p className="eyebrow">Contribute to the research</p><h1>Bring a source.<br/><em>Make a careful case.</em></h1><p className="page-lead">A useful contribution identifies what it challenges, where the evidence is, and what remains uncertain.</p></header><p className="fixture-notice">{SYNTHETIC_LABEL}</p><div className="page-grid contribution-layout"><section><div className="notice"><strong>A local demonstration.</strong> Nothing entered here is sent to a server or shared with another visitor. The draft stays in this tab’s memory and disappears on reload. Use example material only.</div><button className="button outline small" type="button" onClick={loadExample}>Fill with the example contribution</button><form className="contribution-form" onSubmit={submit}><label className="form-field">Contribution title<input value={title} onChange={event => setTitle(event.target.value)} required maxLength={200}/></label><label className="form-field">Research note<textarea value={text} onChange={event => setText(event.target.value)} rows={6} required maxLength={5000}/></label><div className="form-columns"><label className="form-field">Source edition<input value={edition} onChange={event => setEdition(event.target.value)} required maxLength={200} placeholder="Work, editor, edition or edition ID"/></label><label className="form-field">Exact locator<input value={locator} onChange={event => setLocator(event.target.value)} required maxLength={300} placeholder="Volume, page, section or passage"/></label></div><p className="muted">Saving a change creates a new draft revision and removes earlier demonstration approvals.</p>{error ? <p role="alert" className="notice">{error}</p> : null}<div className="form-actions"><button type="submit" className="button primary">Save private demo draft</button><Link href="/methodology" className="text-link">Read the standards</Link></div></form></section><aside className="panel contribution-aside"><p className="eyebrow">Before you begin</p><h3>Keep the evidence precise.</h3><ul><li>Name an edition and exact passage.</li><li>Separate quotation from interpretation.</li><li>Preserve contrary evidence.</li><li>State limitations and source rights.</li></ul><p>Real submissions will require verified accounts, private storage and an independent review process. These are not connected in this edition.</p></aside></div></div>;
}

export function StudioPage() {
  const { draft, setDraft } = useEditorial();
  const [role, setRole] = useState("author");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function submitReview() {
    if (!draft || draft.state !== "draft") return;
    setBusy(true); setMessage("");
    try { const hash = await hashDraft(draft); setDraft({ ...draft, hash, state: "submitted", reviews: ["The author submitted this exact revision and evidence snapshot."] }); setMessage("Revision frozen for demonstration review."); }
    catch { setMessage("Snapshot hashing is unavailable in this browser. The draft remains unpublished."); }
    finally { setBusy(false); }
  }
  async function review(decision: "approve" | "changes_required") {
    if (!draft) return;
    if (role === "author") { setMessage("Self-review blocked: the author cannot review their own revision."); return; }
    if (draft.state !== "submitted" || !draft.hash || draft.hash !== await hashDraft(draft)) { setMessage("Review blocked: an unchanged, submitted revision is required."); return; }
    setDraft({ ...draft, state: decision === "approve" ? "approved" : "changes_required", reviews: [...draft.reviews, decision === "approve" ? "Independent reviewer simulation approved this exact snapshot. This is not scholarly approval." : "Independent reviewer simulation requested changes. A new revision requires fresh review."] });
    setMessage(decision === "approve" ? "Demonstration approval recorded. Publication remains disabled." : "Changes requested. Edit the contribution to create a fresh revision.");
  }
  const stage = draft ? draft.state === "draft" ? 0 : draft.state === "submitted" || draft.state === "changes_required" ? 1 : 2 : -1;
  return <div className="page-container"><header className="page-heading"><p className="eyebrow">Editorial workspace · local demonstration</p><h1>From a claim<br/>to an accountable revision.</h1><p className="page-lead">Follow the evidence through submission and independent review. Approval and publication remain separate.</p></header><p className="fixture-notice">{SYNTHETIC_LABEL}</p><div className="notice">Role simulation only. No accounts or authenticated editorial service are connected. Draft text stays in this tab’s memory; reloading clears it.</div><ol className="workflow-steps">{["Private draft", "Independent review", "Demo approval", "Publication disabled"].map((name, index) => <li className="workflow-step" key={name} aria-current={index === stage ? "step" : undefined}><strong>{name}</strong><span>{index === 3 ? "Unavailable in this release" : index < stage ? "Demonstrated" : index === stage ? "Current state" : "Awaiting previous step"}</span></li>)}</ol>{draft ? <div className="page-grid studio-layout"><article><div className="section-heading"><h2>{draft.title}</h2><span className="status-label">{draft.state.replaceAll("_", " ")} · demo</span></div><p>{draft.text}</p><div className="source-card"><p className="eyebrow">Evidence snapshot</p><p>{draft.edition}</p><p>{draft.locator}</p><p className="muted">Rights pending · synthetic source note</p></div><div className="revision-box"><strong>Revision {draft.revision} · met_demo_unratified</strong><p>{draft.hash ? "SHA-256 of this revision and its evidence fields" : "The snapshot will be frozen when submitted for review."}</p>{draft.hash ? <output aria-label="Revision hash">{draft.hash}</output> : null}</div><div className="form-actions">{draft.state === "draft" ? <button className="button primary" onClick={submitReview} disabled={busy}>{busy ? "Freezing revision…" : "Submit revision for review"}</button> : null}<Link className="button outline" href="/demo/contribute">Edit as a new revision</Link></div>{draft.reviews.length ? <><h3 className="review-heading">Review history</h3><ul className="review-log">{draft.reviews.map((entry, index) => <li key={`${draft.revision}-${index}`}>{entry}</li>)}</ul></> : null}</article><aside className="panel"><p className="eyebrow">Demonstrate the controls</p><h3>Review this snapshot.</h3><label className="form-field">Simulated identity<select value={role} onChange={event => { setRole(event.target.value); setMessage(""); }}><option value="author">Original author</option><option value="reviewer">Independent reviewer</option></select></label><div className="review-actions"><button className="button primary" onClick={() => review("approve")} disabled={draft.state !== "submitted"}>Approve demo revision</button><button className="button outline" onClick={() => review("changes_required")} disabled={draft.state !== "submitted"}>Request changes</button></div><hr/><button className="button outline" disabled>Publish · disabled</button><p className="muted">A production release needs verified identity, database permissions, valid rights and a human publisher. No publishing endpoint exists here.</p></aside></div> : <div className="empty-state"><h2>No draft in this tab.</h2><p>Create an example contribution to explore revision hashing and independent review.</p><Link className="button primary" href="/demo/contribute">Create a demonstration draft</Link></div>}{message ? <p role="status" className="notice">{message}</p> : null}{draft ? <button className="text-link clear-draft" onClick={() => { setDraft(null); setMessage("The local demonstration draft was cleared."); }}>Clear this tab’s draft</button> : null}</div>;
}
