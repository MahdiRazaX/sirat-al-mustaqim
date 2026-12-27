import {originals,debateFor} from "./debates";
import {topics} from "./topics";
import {notesById} from "./words";
import {evidenceFor} from "./evidence-views";
import {testsByStudy} from "./foundation-notes";
import pins from "./foundation-revisions.json";
import {byId} from "./report-directory";
import {reportKey} from "./report-path";
import type {VerseStudy} from "./verse-study";

const revision=new Map(Object.entries(pins));
export const foundations=Array.from(originals.values(),c=>({...c,topic:topics.find(t=>t.id===c.id)!}));
export const dossierPath=(id:string)=>"/turath/dossiers/"+id+"/";

type Citation=VerseStudy["references"][number];
function tafsir(id:string,verse:string,url:string,note:string):Citation{
  const sunni=id.startsWith("ibn-");
  return {id,work:sunni?"Ibn Kathīr":"Nūr al-Qurʾān · An Enlightening Commentary",
    locator:verse,edition:sunni?"Quran.com · abridged English":url.includes("al-islam.org")?"Al-Islam.org · English · volume 9":"Thaqalayn · English",
    tradition:sunni?"Sunni":"Twelver Shia",url,note,checked:"2026-12-27",question:note};
}
const comparisons:Record<string,Citation[]>={
  manzilah:[
    tafsir("ibn-manzilah","20:29 · Moses’ request for help","https://quran.com/20:29/tafsirs/en-tafisr-ibn-kathir",
      "Ibn Kathīr treats the request as assistance from Aaron and separately reports a view on the timing of his prophethood."),
    tafsir("nur-manzilah","Ṭā Hā · verses 29–32 · fourth request","https://al-islam.org/book/export/html/29507#:~:text=Since%20carrying%20on%20the%20heavy%20responsibility",
      "The commentary describes Aaron’s assistance with the burden of the mission. The later use of the analogy for ʿAlī requires a report.")
  ],
  thaqalayn:[tafsir("nur-thaqalayn","4:59 · explanation of those in authority","https://thaqalayn.com/quran/4/59",
    "This reading identifies the holders of authority with the Ahlul Bayt. That identification is an interpretive premise in the debate over the two trusts.")],
  "ayat-al-kursi":[tafsir("nur-ayat-al-kursi","2:255 · discussion of Kursī and ʿarsh","https://thaqalayn.com/quran/2/255",
    "The commentary relates the image to encompassing knowledge and also transmits the ring analogy. Repetition of that image is not a new independent chain.")]
};
export function dossierFor(study:VerseStudy){
  const id=study.id, review=originals.get(id), decision=debateFor(study);
  const word=notesById.get(id), test=testsByStudy[id];
  if(!review||!decision||!word||word.verse!==study.edition?.verse||!test||
     revision.get(id)!==decision.reassessment.revision)return null;
  const focus=byId.get(test.report);
  if(!focus?.reading||!focus.links.some(l=>l.topic.id===id&&l.role!=="Thematic link"))return null;
  const used=evidenceFor(study,"all",decision), quran=evidenceFor(study,"quran",decision);
  if(!used||!quran)return null;
  const verses=[...new Set([...quran.verses,word.parallel,...test.passages.map(([v])=>v)])];
  const entries=[...study.references,...(comparisons[id]??[])];
  if(!entries.some(r=>reportKey(r.url)===focus.id)){
    if(!focus.links.some(l=>l.topic.id===id&&l.role==="Dossier comparison"))return null;
    entries.push({id:focus.id,url:focus.url,work:focus.work,edition:focus.edition,tradition:focus.tradition,
      locator:focus.locator,checked:"2026-12-27",question:focus.reading.title});
  }
  const seen=new Set<string>();
  const sources=entries.flatMap(ref=>{
    const key=reportKey(ref.url), unique=key??ref.url;
    if(seen.has(unique))return [];
    seen.add(unique);
    const report=key?byId.get(key):undefined;
    const selected=used.records.some(r=>r.url===ref.url||(key&&reportKey(r.url)===key));
    const group=report?ref.tradition+" reports":ref.tradition==="Arabic grammar"?"Arabic grammar":
      /^(glimpses-|baladhuri-|nahj-|tarikh-|irshad-|tabari-26)/.test(ref.id)?"History and studies":"Tafsir";
    return [{ref,report,selected,group}];
  });
  return {study,decision,review,word,test,focus,reading:focus.reading,sources,verses};
}
