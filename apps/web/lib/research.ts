import {searchQuranStories,storyPath} from "./quran-stories";
import {observances} from "./observances";
import {occasionLink,occasionMatches} from "./calendar";
import {publishedStudies} from "./archive-records";
import {collectionDossier,series,searchDossiers} from "./dossier-collection";
import {cumulative} from "./cumulative";
import {comparisonFor,type Passage} from "./witnesses";
import {publicResearch,released} from "./public-reader";
import {evidenceKey} from "./evidence-search";
import {evidenceOptions} from "./evidence-views";
import {findReports} from "./report-directory";
import {reportKey,reportPath} from "./report-path";
import {chapters,findChapters} from "./chapters";
import {readerURL,verseReference,westernDigits} from "./quran-reference";
import {events,people} from "./history";
import {householdFor} from "./household";
import {findTexts,guidePath,textGuide} from "./turath-paths";
import type {TextIndex} from "./text-study";
import catalogue from "./library-works.json";

export const paths=[
  {id:"household",title:"Who belongs to the Household?",label:"The Household",intro:"Begin with a pronoun. Follow the people named in the reports, then ask what membership implies.",
    steps:[["mubahilah","Who did the Prophet bring?","Read the three groups named in the verse. Which identities come from the reports?"],
      ["purification","Who is addressed?","Compare the surrounding address with the account of the cloak. Does inclusion settle the boundary?"],
      ["thaqalayn","What duty follows?","Look for a change from identifying the family to describing what believers owe them."]]},
  {id:"appointment",title:"Who chooses a leader?",label:"Divine appointment",intro:"Follow the language of appointment from Adam to Abraham and the community.",
    steps:[["context-2-30","Who does the appointing?","Identify the speaker and the office. What would carry this example into a later period?"],
      ["imamate","Who is excluded?","Separate the making of a leader from the conditions attached to the covenant."],
      ["context-21-73","How do leaders guide?","Compare the verb of appointment with the work expected of a leader."],
      ["ghadir-khumm","What was announced?","Distinguish the wording of the verse from the reports connecting it with Ghadīr."]]},
  {id:"consultation",title:"What makes a pledge binding?",label:"Consultation",intro:"Compare a command to consult, the first gathering and the later public pledge.",
    steps:[["context-3-159","Who takes the decision?","Read what comes immediately after the instruction to consult."],
      ["saqifah","Who was present?","Place the first gathering beside the wider pledge. What does each tell us about consent?"],
      ["delayed-pledge","When did assent come?","Compare what a delay might establish with what the witnesses actually explain."],
      ["prophetic-choice","Was the choice open?","Test whether accounts of earlier decisions settle the question of succession."]]},
  {id:"karbala",title:"From Kufa to Karbala",label:"Karbala",intro:"Trace invitations, constrained choices and testimony. The verses in this journey are thematic parallels.",
    steps:[["kufa-letters","Who wrote from Kufa?","Distinguish the number of letters from the number of independent witnesses."],
      ["route-blocked","Could the party turn back?","Look for the point at which an invitation becomes a constraint."],
      ["water-order","Who controlled the water?","Separate an instruction from its transmission and execution."],
      ["ashura-eve","Why one more night?","What does a witness tell us about the request, and what does the verse illuminate?"],
      ["kufa-court","How many witnesses?","Follow the names behind the accounts. Which sources repeat a single route?"]]},
  {id:"worship",title:"How do revealed commands become worship practices?",label:"Worship and law",intro:"Compare an act of purification, the timing of prayers and the language of dawn. Separate the verse, reported practice and legal inference.",
    steps:[["wudu-feet","Wiping or washing?","Inspect the grammatical attachment of the feet and the two differently attributed descriptions of ablution."],
      ["combined-prayers","What does combining establish?","Compare the purpose attributed to the Prophet with the limits of a legal permission."],
      ["fasting-dawn","What does a metaphor specify?","Compare the two traditions' reading of dawn and identify the common transmitter in the explanatory story."]]},
  {id:"mahdi",title:"What identifies the promised Mahdi?",label:"Al-Qāʾim",intro:"Test three distinct propositions: descent, the naming variants, and the evidence for a particular hidden Imam. The Quran passages provide related contexts, not a list of names.",
    steps:[["mahdi-lineage","What does descent establish?","Distinguish a prediction concerning Fāṭimah's descendants from a specifically identified line."],
      ["mahdi-name","Which wording names a father?","Compare the compiler's labelled versions before treating the additional wording as unanimous."],
      ["absence-birth","Does a prediction prove a birth?","Distinguish the prediction of an absence, the reports about a disputed birth, and evidence that a particular birth occurred."]]},
  {id:"kinship-property",title:"What does kinship establish about rights and property?",label:"Kinship and inheritance",intro:"Distinguish family membership, succession in knowledge, inheritance of property and a claimed gift before death. Compare the fifth of gains as a different legal question, not an automatic extension of the Fadak dispute.",
    steps:[["household-heirs","Who counts for which purpose?","Compare the wives and kinship clauses with the definition supplied in a report about charity and a reported interpretation of succession."],
      ["context-19-6","What kind of inheritance?","Read Zakariyyā’s request and compare two reports about knowledge. Test whether their context establishes a universal estate rule."],
      ["fadak","Estate or prior gift?","Distinguish Abū Bakr’s attributed rule and the later report of a gift. Ask which issue each would settle if its provenance were established."],
      ["khums-gains","What counts as a gain?","Read the Badr setting, then compare the delegation instruction and the letter about ordinary gains. Separate the category of property from the rule applied to it."]]}
];
export function url(params:Record<string,string>={}){
  const query=new URLSearchParams(Object.entries(params).filter(([,v])=>v)).toString();
  return "/research/"+(query?"?"+query:"");
}
export function compare(study:string,mode="all"){
  return url({view:"compare",study,mode:mode==="all"?"":mode});
}
export function readAt(path:string,step:number){
  return url({path,step:String(step)});
}
export type Query=Record<string,string|string[]|undefined>;
export function selection(p:Query){
  const path=paths.find(x=>x.id===p.path)??paths[0];
  const step=typeof p.step==="string"&&/^[1-9]$/.test(p.step)&&Number(p.step)<=path.steps.length?Number(p.step):1;
  const q=typeof p.q==="string"?p.q.trim().slice(0,160):"";
  const view=["read","explore","compare","path"].find(k=>k===p.view)??(q?"explore":"read");
  const mode=evidenceOptions.find(([k])=>k===p.mode)?.[0]??"all";
  const id=typeof p.study==="string"?p.study:"mubahilah";
  return {path,step,q,view,mode,id};
}
export async function collection(only?:string){
  if(!released)return [];
  const data=await publicResearch();
  const rows=publishedStudies(only===undefined?data:{studies:data.studies.filter(s=>s.id===only),editions:data.editions.filter(e=>e.id===only)});
  const current=new Map(rows.map(s=>[s.id,s]));
  return series.flatMap(entry=>{
    const study=current.get(entry.id);
    const dossier=study&&collectionDossier(study);
    if(!dossier)return [];
    const note=cumulative(dossier);
    if(!note)return [];
    const witness=comparisonFor(note);
    return [{...entry,dossier,note,witness}];
  });
}
export type Entry=Awaited<ReturnType<typeof collection>>[number];
const eventMap=new Map([["siffin-responsibility","event-6"],["basra-authority","event-jamal"],
 ["delayed-pledge","event-2"],["pledge-kinship","event-2"],["successor-precedents","event-3"],
 ["prophetic-choice","event-2"],["mawla-meaning","event-1"]]);
export function moments(row:Pick<Entry,"group"|"id">){
  const point=row.group==="Karbala and the Umayyads"?"event-9":eventMap.get(row.id);
  return events.filter(e=>point?e[5]===point:e[4]===row.id);
}
export function linked(entry:Entry,rows:Entry[]){
  const {dossier:d,id,topic}=entry;
  const refs=new Map(d.sources.map(s=>[s.report?.id??s.ref.url,s.ref.work+" · "+s.ref.locator]));
  return rows.flatMap(other=>{
    if(other.id===id)return [];
    const shared=other.dossier.sources.map(s=>refs.get(s.report?.id??s.ref.url)).filter(Boolean);
    const reason=topic.verse===other.topic.verse?"Same verse · "+topic.verse:
      shared.length?"Shared source · "+shared[0]:
      d.parent===other.id||other.dossier.parent===id?"Parent and context study":
      d.related===other.id||other.dossier.related===id?"Related dossier":
      d.verses.includes(other.topic.verse)?"Related verse · "+other.topic.verse:"";
    return reason?[{id:other.id,title:other.topic.name,reason}]:[];
  });
}
export type Hit={title:string;detail:string;href:string};
export type Section={name:string;hits:Hit[]};
const aliases:Record<string,string>={
  husayn:"Hussain Hussein حسين الحسين",ali:"علي علي بن أبي طالب",fatima:"Fatima Fatimah فاطمة الزهراء",
  muhammad:"Muhammad Mohammed محمد",hasan:"Hassan الحسن",aisha:"Aisha عائشة",umar:"Omar عمر",
  "abu-bakr":"Abubakr أبو بكر",uthman:"Osman عثمان",muawiyah:"معاوية"
};
export function passageMatches(p:Passage,input:string){
  const q=westernDigits(input).trim().toLowerCase();
  if(/^\d+\/\d+\/\d+\/\d+\/?$/.test(q))return p.url==="https://thaqalayn.com/hadith/"+q.replace(/\/$/,"");
  if(/^\d+[a-z]?$/.test(q))return p.edition.startsWith("Sunnah.com")&&p.at.toLowerCase().split(/[^a-z0-9]+/).includes(q);
  const key=evidenceKey(q);
  const body=evidenceKey([p.work,p.at,p.term,...p.via].join(" "));
  return !!key&&key.split(" ").every(t=>body.includes(t));
}
export function discover(q:string,rows:Entry[],index:TextIndex|null):Section[]{
  const input=westernDigits(q.trim());
  const key=evidenceKey(input);
  if(!key)return [];
  const terms=key.split(" ");
  const match=(...fields:string[])=>{
    const value=evidenceKey(fields.join(" "));
    return terms.every(t=>value.includes(t));
  };
  const exact=verseReference(input);
  const locator=/^\d+\/\d+\/\d+\/\d+\/?$/.test(input);
  const numeric=/^\d+[a-z]?$/i.test(input);
  if(!exact&&!locator&&/^\d+\s*[:：/]/.test(input))return [];
  const hit=exact?index?.byRef.get(exact.surah+":"+exact.ayah):null;
  if(exact&&!hit)return [];
  const byId=new Set(rows.map(r=>r.id));
  const verses=hit?[hit]:locator||numeric?[]:index?.lookup(input)??[];
  const chapterHits=hit||locator?[]:findChapters(input);
  const quran:Hit[]=[
    ...chapterHits.map(c=>({title:c.name+" · "+c.arabic,detail:"Surah "+c.number+" · "+c.ayahCount+" verses",href:"/quran/"+c.number+"/"})),
    ...verses.map(v=>({title:chapters[v.surah-1].name+" · "+v.ref,detail:"Read Arabic and English",href:readerURL(v.surah,v.ayah)}))
  ];
  const reports=findReports(input,"","","").filter(r=>r.links.some(l=>byId.has(l.topic.id)));
  const mapped=new Set(reports.flatMap(r=>r.links.map(l=>l.topic.id)));
  const indexed=new Set(reports.map(r=>r.id));
  const additional=new Map<string,Hit>();
  for(const r of rows){
    if(!r.witness||exact)continue;
    for(const passage of r.witness.passages){
      if(!passageMatches(passage,input))continue;
      mapped.add(r.id);
      const id=reportKey(passage.url);
      if(id&&indexed.has(id))continue;
      additional.set(passage.url,{title:passage.work+" · "+passage.at,
        detail:passage.tradition+" · "+passage.edition,href:passage.url});
    }
  }
  const topics=new Set(searchDossiers(input,"").map(s=>s.id));
  const literal=!!exact||locator||numeric;
  const names=(id:string)=>aliases[id]??"";
  const foundPeople=people.filter(p=>!literal&&match(p.name,p.id,p.short,names(p.id)));
  // Existing biography pages link to their longer household reading. List each person once.
  const profiles=locator||numeric?[]:householdFor(hit?{verse:hit.ref}:{query:input})
    .filter(p=>!foundPeople.some(other=>other.id===p.id));
  const personHits:Hit[]=[
    ...foundPeople.map(p=>({title:p.short,detail:p.years+" CE · Biography",href:"/people/"+p.id+"/"})),
    ...profiles.map(p=>({title:p.name,detail:p.arabic+" · Household biography",href:p.href}))
  ];
  // Reuse Turath's public search and exact pointers. A devotional title and its guide
  // can both match a name, so only return the guide once.
  const guideHits:Hit[]=[];
  if(!numeric){
    const {entries,texts}=findTexts(hit?.ref??(locator?input.replace(/\/$/,""):input));
    const guides=new Map(entries.map(g=>[g.id,g]));
    for(const text of texts){
      const guide=textGuide(text);
      if(guide)guides.set(guide.id,guide);
    }
    for(const g of guides.values()){
      guideHits.push({title:g.title,detail:g.category+" · "+g.author+" · "+g.locator,href:guidePath(g)});
    }
  }
  const selected=rows.filter(r=>mapped.has(r.id)||(!numeric&&!locator&&topics.has(r.id))||
    (!literal&&foundPeople.some(p=>p.topics.includes(r.id))));
  const scholars:Hit[]=[];
  const seen=new Set<string>();
  if(!literal){
    for(const w of catalogue.works){
      if(match(w.author,w.title,w.arabic))scholars.push({title:w.author,detail:w.title+" · "+w.arabic,href:w.url});
    }
    for(const r of rows)for(const {ref:f} of r.dossier.sources){
      if(!match(f.work)&&!match(f.edition))continue;
      if(seen.has(f.work))continue;
      seen.add(f.work);
      scholars.push({title:f.work,detail:f.edition+" · "+f.locator,href:f.url});
    }
  }
  const book={name:"Reports",hits:[...reports.map(r=>({title:r.label,detail:r.tradition+" · "+(r.audit?.title??r.reading?.title??r.edition),href:reportPath(r.id)})),...additional.values()]};
  const scripture={name:"Quran",hits:quran};
  const studies={name:"Studies",hits:selected.map(r=>{
    const indirect=exact&&r.topic.verse!==hit?.ref;
    const context=indirect?"Linked through a report · ":locator||numeric?"Report cited · ":"";
    return {title:r.question,detail:context+r.topic.name+" · Quran "+r.topic.verse,href:compare(r.id)};
  })};
  return [
    ...((locator||numeric)?[book,scripture,studies]:exact?[scripture,studies,book]:[studies,scripture,book]),
    {name:"Quran stories",hits:locator||numeric?[]:searchQuranStories(hit?.ref??input).map(s=>({href:storyPath(s.id),title:s.title,detail:s.subtitle+" · "+s.focus}))},
    {name:"Calendar",hits:literal?[]:observances.filter(e=>occasionMatches(e,input)).map(e=>({href:occasionLink(e.id),title:e.title,detail:"Annual observance · "+e.rule}))},
    {name:"Reading guides",hits:guideHits},
    {name:"People",hits:personHits},
    {name:"Events",hits:events.filter(e=>!exact&&!locator&&match(e[0],e[1],e[2],...e[3].map(id=>id+" "+names(id)),e[5]==="event-9"?"كربلاء":""))
      .map(e=>({title:e[1],detail:e[0]+" CE · Timeline",href:url({view:"explore",event:e[5]})}))},
    {name:"Authors & works",hits:scholars}
  ].filter(s=>s.hits.length);
}
