"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { api, signIn } from "../../lib/community-client";
import { researchLabels, type Action, type Identity, type ReviewItem, type communityStudies } from "../../lib/community";
import { ReviewRecord } from "./review-record";

type StudyList = { studies: typeof communityStudies };
const filters = { pending:"Awaiting your decision", published:"Published", closed:"Closed", all:"All" };
type Filter = keyof typeof filters;
type Source = "all"|"research"|"community"|keyof typeof researchLabels;
type Summary = {category:string;total:number}[];
const lanes={all:"All entries",community:"Community",research:"AI research"};
const completed: Record<Action, string> = {
  approve:"Approval recorded. A publisher must release the note after all required reviews.",
  reject:"Contribution rejected. The contributor can read your reason.",
  revise:"Revision requested. The contributor can read your reason.",
  retry:"Screening requested. Refresh the queue to see the result.",
  publish:"Contribution published.",
  withdraw:"Contribution withdrawn. Your reason is now public.",
};

function failure(error: unknown) {
  return error instanceof Error ? error.message : "The request failed. Please try again.";
}

function StaffEntry({ onSignIn }: { onSignIn: (user: Identity) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function enter(invite?: string) {
    setBusy(true);
    setError("");
    try { onSignIn(await signIn(invite !== undefined, invite)); }
    catch (error) { setError(failure(error)); }
    finally { setBusy(false); }
  }

  return <div className="rv-access">
    <section>
      <h2>Publisher sign in</h2>
      <p>Use your registered passkey to open the private review queue.</p>
      <button type="button" className="button" onClick={()=>enter()} disabled={busy}>Sign in with a passkey</button>
      <details>
        <summary>Accept a publisher invitation</summary>
        <form onSubmit={event=>{
          event.preventDefault();
          const invite = String(new FormData(event.currentTarget).get("invite") ?? "").trim();
          if (invite) void enter(invite);
          else setError("Enter the code from your invitation.");
        }}>
          <label htmlFor="invite">Invitation code</label>
          <input id="invite" name="invite" type="password" required autoComplete="off" disabled={busy}/>
          <button className="button outline" disabled={busy}>Register a passkey</button>
        </form>
      </details>
      {busy && <p role="status">Follow the passkey prompt on your device.</p>}
      {error && <p role="alert">{error}</p>}
    </section>
    <aside>
      <p className="eyebrow">The review process</p>
      <p>The private queue collects community submissions and AI research proposals. Every entry receives an editorial check. Stories also receive a historical check. The publisher reviews both the evidence and the exact text before anything appears publicly.</p>
      <p>Contributing a source? <Link href="/contribute/">Open the contribution desk</Link>.</p>
    </aside>
  </div>;
}

export function ReviewDesk({ studies }: StudyList) {
  const [user, setUser] = useState<Identity|null>(null);
  const [error, setError] = useState("");
  const [leaving, setLeaving] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(()=>{
    let active = true;
    api<Identity>("me").then(user=>{ if (active) setUser(user); })
      .catch(error=>{ if (active) setError(failure(error)); });
    function restore(event: PageTransitionEvent) {
      if (event.persisted) window.location.reload();
    }
    window.addEventListener("pageshow", restore);
    return ()=>{
      active = false;
      window.removeEventListener("pageshow", restore);
    };
  }, []);

  async function logout() {
    setLeaving(true);
    setError("");
    try {
      await api("logout");
      setUser({ enabled:true, signedIn:false, role:null, receipts:[] });
    } catch (error) { setError("Sign out failed. " + failure(error)); }
    finally { setLeaving(false); }
  }

  if (!user) return error ? <div className="rv-notice">
    <p role="alert">{error}</p>
    <button className="button outline" onClick={()=>window.location.reload()}>Try again</button>
  </div> : <p role="status">Checking staff access…</p>;

  if (!user.enabled) return <p className="rv-notice">Community review is unavailable on this site.</p>;
  if (!user.signedIn) return <StaffEntry onSignIn={setUser}/>;
  const role = user.role;
  return <>
    <div className="rv-account">
      <span>Signed in as <strong>{role ?? "reader"}</strong></span>
      <button type="button" className="rv-link" disabled={leaving || saving} onClick={logout}>{leaving ? "Signing out…" : "Sign out"}</button>
    </div>
    {error && <p role="alert">{error}</p>}
    {!leaving && (role === "publisher"
      ? <Queue studies={studies} publisher={role==="publisher"} saving={saving} setSaving={setSaving}/>
      : <div className="rv-notice">
        <h2>Publisher access required</h2>
        <p>You can <Link href="/contribute/#contributor-access">check your contributions</Link> with this account. Sign out to use your publisher passkey.</p>
      </div>)}
  </>;
}

type QueueProps = StudyList & { publisher: boolean; saving: boolean; setSaving: (saving: boolean)=>void };

function Queue({ studies, publisher, saving, setSaving }: QueueProps) {
  const [query, setQuery] = useState<{status: Filter; page: number;source:Source}>({status:"pending", page:1,source:"all"});
  const [overview,setOverview]=useState<Summary>([]);
  const activeLane=query.source==="all"||query.source==="community"?query.source:"research";
  function pending(source:string){
    return overview.filter(row=>source==="all"||(source==="research"?row.category!=="community":row.category===source))
      .reduce((count,row)=>count+row.total,0);
  }
  const [rows, setRows] = useState<ReviewItem[] | null>(null);
  const [selected, setSelected] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const current = rows?.find(item=>item.id===selected) ?? rows?.[0];

  function choose(id: string) {
    setSelected(id);
    setNotice("");
    if (preview.current && preview.current.getBoundingClientRect().top < 100) {
      preview.current.focus({preventScroll:true});
      preview.current.scrollIntoView({block:"start"});
    }
  }

  useEffect(()=>{
    let active = true;
    Promise.all([api<ReviewItem[]>("queue",query),api<Summary>("overview")])
      .then(([rows,counts])=>{ if (active) {setRows(rows);setOverview(counts);} })
      .catch(error=>{ if (active) setError(failure(error)); });
    return ()=>{ active = false; };
  }, [query]);

  function refresh(status:Filter, page:number, message="",source:Source=query.source) {
    setRows(null);
    setError("");
    setNotice(message);
    if (message || status!==query.status || page!==query.page || source!==query.source) setSelected("");
    setQuery({status, page,source});
    heading.current?.focus({preventScroll:true});
    heading.current?.scrollIntoView({block:"start"});
  }

  return <section className="rv-queue" aria-labelledby="queue-heading">
    <div className="rv-row">
      <h2 id="queue-heading" ref={heading} tabIndex={-1}>Review queue</h2>
      <button className="rv-link" disabled={saving || (!error && !rows)} onClick={()=>refresh(query.status,query.page)}>Refresh queue</button>
    </div>
    <div className="rv-lanes" role="group" aria-label="Filter by origin">
      {(Object.keys(lanes) as (keyof typeof lanes)[]).map(lane=><button key={lane}
        type="button" aria-pressed={activeLane===lane} disabled={saving}
        onClick={()=>refresh(query.status,1,"",lane)}>
        {lanes[lane]} <small>{rows?pending(lane)+" pending":"…"}</small>
      </button>)}
    </div>
    {activeLane==="research"&&<div className="rv-research">
      <label>Research type
        <select value={query.source} disabled={saving} onChange={e=>refresh(query.status,1,"",e.target.value as Source)}>
          <option value="research">All research</option>
          {Object.entries(researchLabels).map(([k,label])=><option key={k} value={k}>{label} · {pending(k)} pending</option>)}
        </select>
      </label>
      <p>Check each proposal against its cited edition. Approval adds a labelled research note to the linked study. Changes to Mizan findings need a separate revision.</p>
    </div>}
    <div className="rv-filters" role="group" aria-label="Filter contributions by status">
      {(Object.keys(filters) as Filter[]).map(status=><button key={status}
        type="button" aria-pressed={query.status===status} disabled={saving}
        onClick={()=>{if (query.status!==status) refresh(status,1);}}>{filters[status]}</button>)}
    </div>
    {notice && <p role="status" className="rv-notice">{notice}</p>}
    {error && <p role="alert">{error}</p>}
    {!error && !rows && <p role="status">Loading the review queue…</p>}
    {rows && <>
      <div className="rv-row rv-pages">
        <span role="status">Page {query.page} · {rows.length} {rows.length===1 ? "entry" : "entries"}</span>
        <div>
          <button type="button" className="rv-link" disabled={saving || query.page===1} onClick={()=>refresh(query.status,query.page-1)}>Previous</button>
          <button type="button" className="rv-link" disabled={saving || rows.length<12} onClick={()=>refresh(query.status,query.page+1)}>Next</button>
        </div>
      </div>
      {!current ? <div className="rv-notice">
        <h3>{query.page===1 ? "No entries in this view" : "No more entries"}</h3>
        <p>{query.page===1 ? "Check another status or refresh the queue later." : "Use Previous to return to the last page."}</p>
      </div> :
      <div className="rv-layout">
        <div>
          <nav aria-label="Contributions on this page" className="rv-list">
            {rows.map((item,index)=><button key={item.id} type="button" aria-current={item.id===current.id ? "true" : undefined}
              disabled={saving} onClick={()=>choose(item.id)}>
              <span>{index+1} · {studies.find(s=>s.id===item.study)?.name ?? item.study}</span>
              <bdi dir="auto">{item.title}</bdi>
              <small>{item.research?"AI · "+researchLabels[item.research.category]:item.kind==="source" ? "Community source" : "Community history"} · {item.status==="pending"&&item.aiState==="complete"?"Ready for review":item.status.replaceAll("_"," ")}{item.aiState==="failed" ? " · AI failed" : ""}</small>
            </button>)}
          </nav>
          <label className="rv-compact">Choose an entry
            <select value={current.id} disabled={saving} onChange={event=>choose(event.target.value)}>
              {rows.map((item,index)=><option key={item.id} value={item.id}>{index+1} · {studies.find(s=>s.id===item.study)?.name ?? item.study} · {item.research?"AI · ":""}{item.title}</option>)}
            </select>
          </label>
        </div>
        <div tabIndex={-1} ref={preview}>
          <ReviewRecord key={current.id+current.digest} item={current} study={studies.find(s=>s.id===current.study)}
            publisher={publisher} saving={saving} setSaving={setSaving}
            onComplete={action=>refresh(query.status,query.page,current.research&&action!=="retry"?
              ({reject:"Proposal rejected.",revise:"Revision requested. The proposal remains private.",publish:"Research note published.",withdraw:"Research note withdrawn.",approve:"Decision recorded."})[action]
              :completed[action])}/>
        </div>
      </div>}
    </>}
  </section>;
}
