"use client";

import Link from "next/link";
import {useState} from "react";
import {reassessments, sourcesById, works} from "../lib/reassessment";
import {topics} from "../lib/topics";
import {evidenceKey} from "../lib/evidence-search";

const aliases:Record<string,string>={
  almizan:"الميزان الميزان في تفسير القرآن طباطبائي",majma:"مجمع البيان الطبرسي",tebyan:"التبيان الطوسي tibyan",
  qummi:"تفسير القمي",ayyashi:"تفسير العياشي",burhan:"البرهان البحراني",
  faqih:"من لا يحضره الفقيه الصدوق",tahdhib:"تهذيب الأحكام الطوسي",istibsar:"الاستبصار الطوسي",
  kamil:"كامل الزيارات حسين الحسين كربلاء",bihar:"بحار الأنوار المجلسي الحسين",
  wasail:"وسائل الشيعة الحر العاملي",tirmidhi:"جامع الترمذي الحسين",malik:"موطأ مالك السنة",bukhari:"صحيح البخاري فاطمة"
};
const entries=[...sourcesById.values()].map(r=>{
  const related=[...reassessments.values()].filter(a=>a.refs.includes(r.id)).map(a=>topics.find(t=>t.id===a.id)!);
  const key=evidenceKey([r.work,aliases[r.id.split("-")[0]],r.locator,r.note,r.tradition,r.kind,
    ...related.flatMap(t=>[t.name,t.verse,...t.aliases])].join(" "));
  return {...r,related,key};
});
const sorted=[...works].sort((a,b)=>a.localeCompare(b,"en"));
export function ReadingIndex(){
  const [q,query]=useState("");
  const [kind,select]=useState("");
  const words=evidenceKey(q).split(" ");
  const results=entries.filter(r=>(!kind||r.kind===kind)&&words.every(w=>r.key.includes(w)));
  return <section className="reading-index" id="books" tabIndex={-1}>
    <h2>Books and passages</h2>
    <p>Search these additions by work, verse or study. Each entry links to the digital edition. A verse locator identifies the relevant commentary section. Only entries with specific reading notes discuss its contents.</p>
    <div className="search-options">
      <label>Book, topic or verse<input type="search" dir="auto" placeholder="al-Mizan, الحسين, 5:6…" value={q} onChange={e=>query(e.target.value)}/></label>
      <label>Type<select value={kind} onChange={e=>select(e.target.value)}><option value="">All books</option><option>Tafsir</option><option>Hadith</option></select></label>
      {(q||kind)&&<button type="button" className="text-link" onClick={()=>{query("");select("")}}>Clear filters</button>}
    </div>
    <p role="status" className="credit">{new Set(results.map(r=>r.work)).size} of {works.length} works · {results.length} of {entries.length} references</p>
    {sorted.map(work=>{
      const list=results.filter(r=>r.work===work);
      if(!list.length)return null;
      return <details key={work+q+kind} open={Boolean(q.trim())&&results.length<12}>
        <summary>{work} <span>{list[0].tradition} · {list[0].kind} · {list.length}</span></summary>
        {list.map(r=><article key={r.id}>
          <h3><a href={r.url}>{r.locator} ↗</a></h3>
          <p>{r.note}</p><p className="credit">{r.edition} · Checked {r.checked}</p>
          <nav className="study-links" aria-label={"Studies for "+r.locator}>{r.related.map(t=>
            <Link key={t.id} prefetch={false} href={"/mizan/"+t.id+"/"}>{t.name} →</Link>)}</nav>
        </article>)}
      </details>;
    })}
  </section>;
}
