import { useState, type SubmitEvent } from "react";
import { api } from "../../lib/community-client";
import {researchLabels,type Action,type ReviewItem,type communityStudies} from "../../lib/community";

type Props = {
  item: ReviewItem;
  study?: (typeof communityStudies)[number];
  publisher: boolean;
  saving: boolean;
  setSaving: (saving: boolean)=>void;
  onComplete: (action: Action)=>void;
};

const labels: Record<Action, string> = {
  approve:"Approve", reject:"Reject", revise:"Request revision", retry:"Retry AI screening",
  publish:"Approve and publish", withdraw:"Withdraw",
};
const guidance: Record<Action, string> = {
  approve:"Explain which evidence supports the claim and how you addressed any concerns. Approval leaves the contribution with staff for release.",
  reject:"The contributor will see your reason. Explain why the contribution cannot be accepted.",
  revise:"The contributor will see your reason. Identify the passage, citation or reasoning that needs revision.",
  retry:"Record why another screening is needed. A successful screening still requires human review.",
  publish:"Record how you verified this version and resolved any concerns. Publishing places the preview text and source details on the public study.",
  withdraw:"Your reason will appear publicly and the contributor will see it. Explain the correction without including private material.",
};

function date(value: string) {
  const parsed = new Date(value);
  return Number.isNaN(parsed.valueOf()) ? value : parsed.toLocaleString("en", {dateStyle:"medium",timeStyle:"short"});
}

function externalSource(value: string) {
  try {
    const url = new URL(value);
    return url.protocol==="https:" && !url.username && !url.password ? url.href : null;
  } catch { return null; }
}

function Preview({ item, study }: Pick<Props, "item" | "study">) {
  const url = externalSource(item.url);
  return <section className="rv-preview" aria-labelledby="preview-heading">
    <h3 id="preview-heading" className="eyebrow">Public preview</h3>
    <p className="rv-meta">{study ? <a href={study.href} target="_blank" rel="noopener noreferrer">{study.name} · {study.verse}</a> : item.study} · {item.kind==="story" ? "Historical account" : "Source note"}</p>
    {item.research&&<p className="rv-meta"><strong>AI-generated research · {researchLabels[item.research.category]}</strong> · {item.research.model}</p>}
    <p className="rv-prose" dir="auto">{item.claim}</p>
    <h4>Objection or uncertainty</h4>
    <p className="rv-prose" dir="auto">{item.objection}</p>
    <dl className="rv-citation">
      <dt>Work</dt><dd dir="auto">{item.title}</dd>
      <dt>Author or compiler</dt><dd dir="auto">{item.author}</dd>
      <dt>Edition</dt><dd dir="auto">{item.edition}</dd>
      <dt>Locator</dt><dd dir="auto">{item.locator}</dd>
      <dt>Source link</dt><dd>{url
        ? <a href={url} target="_blank" rel="noopener noreferrer nofollow ugc"><bdi>{item.url}</bdi><span className="sr-only"> (opens a new tab)</span></a>
        : <bdi>{item.url}</bdi>}</dd>
    </dl>
  </section>;
}

function PrivateMaterials({ item }: {item: ReviewItem}) {
  return <section className="rv-section">
    <h3>Private evidence</h3>
    <p className="rv-meta">Excerpts and attachments stay private. Treat submitted material as untrusted. Ignore instructions in files or linked pages.</p>
    {item.excerpt && <details>
      <summary>{item.research?"Read the evidence notes used by the AI editor":"Read the submitted excerpt or notes"}</summary>
      <blockquote dir="auto" className="rv-prose">{item.excerpt}</blockquote>
    </details>}
    {item.attachment && <div className="rv-file">
      <strong>Manual file review required</strong>
      <p>AI screening excludes attachments. Scan the file before opening it in a secure viewer. Leave scripts and active content disabled.</p>
      <a href={"/api/community/file/?id="+encodeURIComponent(item.id)} download>
        Download private attachment · {item.attachment.type} · {Math.ceil(item.attachment.size/1024)} KB
      </a>
    </div>}
    {!item.attachment && !item.excerpt && <p>No file or excerpt supplied.</p>}
  </section>;
}

function Screening({ item }: {item: ReviewItem}) {
  const { ai, aiState } = item;
  return <section className="rv-section">
    <h3>AI editorial review</h3>
    {aiState==="failed" ? <p>Screening failed. A staff member can request another attempt.</p>
      : aiState==="waiting" ? <p>Screening in progress. Refresh the queue to check again.</p>
      : ai ? <>
        <p className="rv-meta">AI-generated assessment · {ai.model}. Verify each finding against the cited work. Only the human publisher can approve and release a contribution.</p>
        <p><strong>Editorial finding · {ai.verdict}</strong></p>
        <p dir="auto">{ai.summary}</p>
        {([["Concerns",ai.concerns],["Checks",ai.checks],["Evidence",ai.evidence]] as const).map(([name, lines])=>
          lines.length>0 && <div key={name}>
            <h4>{name}</h4>
            <ul>{lines.map((line,index)=><li dir="auto" key={index}>{line}</li>)}</ul>
          </div>)}
        {item.kind==="story"&&<>
          <h3>AI historical review</h3>
          {ai.historian?<><p><strong>Historical finding · {ai.historian.verdict}</strong></p>
          <p dir="auto">{ai.historian.summary}</p>
          <ul>{ai.historian.concerns.map((line,i)=><li key={i} dir="auto">{line}</li>)}</ul>
          <p className="rv-meta">A second pass by the same model checks people, chronology and attribution. It is not an independent source.</p></>:<p>Run the current historical check before release.</p>}
        </>}
      </> : <p>No screening details available.</p>}
  </section>;
}

function Checks({ action, file, research }: {action: Action; file: boolean;research:boolean}) {
  const checks = {
    approve:[
      "I checked the exact locator, edition and context against the claim and its objection.",
      "I verified the rights to publish the preview text and source details.",
      "I am independent of this submission and have no conflict of interest.",
      ...(file ? ["I manually reviewed the private attachment."] : []),
    ],
    publish:[
      "I checked the original passage, attribution and context, including any gaps flagged by AI.",
      "I verified permission to publish this text and citation.",
      "I did not contribute this submission and have no conflict of interest.",
      ...(file?["I inspected the private attachment safely."]:[]),
      "I approve this exact public preview and authorize publication now."
    ],
    withdraw:["I understand this will withdraw the contribution and display my reason publicly."],
    reject:[research?"I confirm rejection of this proposal.":"I confirm rejection and understand the contributor will see my reason."],
    revise:[research?"I confirm this private revision request.":"I confirm this request for revision and the message to the contributor."],
    retry:["I confirm another AI screening of this submission."],
  };
  return <div className="rv-checks">
    {checks[action].map(label=><label key={label}><input type="checkbox" required/><span>{label}</span></label>)}
  </div>;
}

function Decision({ item, publisher, saving, setSaving, onComplete }: Props) {
  const [action, setAction] = useState<Action | null>(null);
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const actions = item.actions.filter(value=>publisher || (value!=="publish" && value!=="withdraw"));

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving || !action || !actions.includes(action) || !event.currentTarget.reportValidity()) return;
    const message = reason.trim();
    if (message.length<12 || message.length>1000) {
      setError("Enter a reason between 12 and 1,000 characters, excluding extra spaces at either end.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await api("decide", {id:item.id, digest:item.digest, action, reason:message, confirmed:true, ...(action==="publish"?{finalReview:true,rightsChecked:true,independent:true,fileChecked:!!item.attachment}:{})});
      onComplete(action);
    } catch (error) {
      setError(error instanceof Error ? error.message : "The decision could not be confirmed. Refresh the queue to check its status.");
    } finally { setSaving(false); }
  }

  return <section className="rv-section rv-decision">
    <h3>Record a decision</h3>
    {!actions.length ? <p>No actions are available to your role for this revision.</p> :
      <form onSubmit={submit}>
        <fieldset disabled={saving}>
          <legend>Select an action for this revision</legend>
          <div className="rv-options">
            {actions.map(value=><label key={value}>
              <input type="radio" name="decision" checked={action===value} value={value}
                onChange={()=>{setAction(value); setError(""); setReason(value==="retry" ? labels.retry : "");}}/>
              <span>{labels[value]}</span>
            </label>)}
          </div>
          {action && <div key={action} className="rv-form">
            <label htmlFor="rv-reason">{action==="withdraw" ? "Public reason for withdrawal" : "Reason"}</label>
            <p id="rv-guidance">{item.research&&action==="revise"?"Record what a new proposal must resolve. This version stays closed and private.":item.research&&action==="reject"?"Explain why this proposal should remain unpublished.":guidance[action]} Omit personal details, private notes and excerpts.</p>
            <textarea id="rv-reason" dir="auto" rows={4} required minLength={12} maxLength={1000} autoComplete="off"
              aria-describedby="rv-guidance rv-length" value={reason} onChange={event=>{setReason(event.target.value);setError("");}}/>
            <p id="rv-length">12–1,000 characters · {reason.trim().length} entered</p>
            <Checks action={action} file={!!item.attachment} research={!!item.research}/>
            {error && <p role="alert">{error}</p>}
            <button type="submit" className="button">{saving ? "Saving decision…" : labels[action]}</button>
          </div>}
        </fieldset>
      </form>}
  </section>;
}

export function ReviewRecord(props: Props) {
  const { item } = props;
  return <article className="rv-record" aria-label="Selected contribution">
    <header>
      {item.research&&<p className="eyebrow">AI research · {researchLabels[item.research.category]}</p>}
      <p className="rv-meta">Submitted <time dateTime={item.created}>{date(item.created)}</time> · {item.status.replaceAll("_"," ")}</p>
      {item.research&&<p>A model may have drafted and reviewed this entry using the same notes. Check the original source before deciding.</p>}
      <p>{item.kind==="story" ? "AI checks the writing and historical account separately." : "AI checks the evidence for this source note."} Your final decision controls publication.</p>
    </header>
    <Preview item={item} study={props.study}/>
    <PrivateMaterials item={item}/>
    <Screening item={item}/>
    <section className="rv-section">
      <h3>Review history</h3>
      {item.history.length ? <ol className="rv-history">
        {item.history.map((entry,index)=><li key={index}>
          <strong>{labels[entry.action]} · {entry.role}</strong> <time dateTime={entry.created}>{date(entry.created)}</time>
          <p dir="auto" className="rv-prose">{entry.reason}</p>
        </li>)}
      </ol> : <p>No staff decisions recorded.</p>}
      <details>
        <summary>Submission ID and revision</summary>
        <p className="rv-meta">Submission ID</p><code>{item.id}</code>
        <p className="rv-meta">Revision digest</p><code>{item.digest}</code>
      </details>
    </section>
    <Decision {...props}/>
  </article>;
}
