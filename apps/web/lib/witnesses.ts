import {createHash} from "node:crypto";
import {cumulative} from "./cumulative";
import {collectionDossier} from "./dossier-collection";
import {publishedStudies} from "./archive-records";
import {publicResearch,released} from "./public-reader";
import {verseReference,westernDigits} from "./quran-reference";
import {evidenceKey} from "./evidence-search";
import {topics} from "./topics";
import {byId} from "./report-directory";
import data from "./witnesses.json";
import pins from "./witness-pins.json";

type Data=typeof data;
type Review=ReturnType<typeof cumulative>;
export type Passage=Data["sources"][number];
export const groups=["Karbala","Authority","The Mahdi"];
export const questions=data.cards;
const seals:Record<string,string>=pins;
const topicById=new Map(topics.map(t=>[t.id,t]));

// Only expose a comparison against the exact reviewed finding and cited passages.
export function comparisonFor(note:Review, records:Data=data){
  if(!note)return null;
  const matches=records.cards.filter(c=>c.id===note.id);
  if(matches.length!==1)return null;
  const card=matches[0],topic=topicById.get(card.id);
  if(!topic||topic.verse!==card.verse||new Set(card.refs).size!==card.refs.length)return null;
  const passages=card.refs.flatMap(id=>records.sources.filter(r=>r.id===id));
  const commentary=Object.entries(records.tafsir).find(([v])=>v===card.verse)?.[1]??[];
  if(passages.length!==card.refs.length||passages.some((p,i)=>p.id!==card.refs[i]||
    !p.url.startsWith("https://")||!p.at||!p.grade||!p.term||
    (p.record&&byId.get(p.record)?.url!==p.url))||
    !["Sunni","Twelver Shia"].every(t=>passages.some(p=>p.tradition===t)))return null;
  const check=card.recheck;
  if(check&&(!check.label||!check.why||!check.remaining||!check.outcome||
    !check.exclude.length||check.exclude.length>=card.refs.length||
    new Set(check.exclude).size!==check.exclude.length||
    check.exclude.some(key=>!card.refs.includes(key))))return null;
  const setAside=check?passages.filter(p=>check.exclude.includes(p.id)):[];
  const retained=passages.filter(p=>!setAside.includes(p));
  const snapshot=[note.id,note.status,note.pin,note.reason,note.refs,card,passages,commentary];
  if(createHash("sha256").update(JSON.stringify(snapshot)).digest("hex")!==seals[note.id])return null;
  const group=card.id==="mahdi-lineage"?groups[2]:commentary.length?groups[1]:groups[0];
  return {card,topic,passages,commentary,group,note,setAside,retained};
}
export type Comparison=NonNullable<ReturnType<typeof comparisonFor>>;

export async function availableComparisons(){
  if(!released)return [];
  const data=await publicResearch();
  const studies=new Map(publishedStudies(data).map(s=>[s.id,s]));
  return questions.flatMap(({id})=>{
    const study=studies.get(id), dossier=study&&collectionDossier(study);
    const entry=dossier&&comparisonFor(cumulative(dossier));
    return entry?[entry]:[];
  });
}

export function matchesQuery(row:Comparison,query:string){
  const {card,topic,passages,commentary}=row;
  const digits=westernDigits(query.trim());
  const ref=verseReference(digits);
  if(ref)return card.verse===ref.surah+":"+ref.ayah;
  if(/^\d+\/\d+\/\d+\/\d+\/?$/.test(digits)){
    const locator=digits.replace(/\/$/,"");
    return passages.some(p=>p.url==="https://thaqalayn.com/hadith/"+locator);
  }
  if(/^\d+[a-z]?$/i.test(digits))return passages.some(p=>
    p.edition.startsWith("Sunnah.com")&&p.at.toLowerCase().split(/[^a-z0-9]+/).includes(digits.toLowerCase()));
  const haystack=evidenceKey([card.title,card.verse,card.tags,card.id,topic.name,...topic.aliases,card.episode,
    ...passages.flatMap(p=>[p.work,p.at,p.term,p.detail,...p.via,p.grade]),...commentary.map(t=>t.title)].join(" "));
  return evidenceKey(query).split(" ").every(token=>haystack.includes(token));
}

type Choice=string|string[]|undefined;
// The GET form and shared URLs can be edited. Only allow two distinct entries on this card.
export function choosePair(passages:Passage[],a:Choice,b:Choice){
  const first=passages.find(p=>p.id===a)??passages[0];
  const second=passages.find(p=>p.id===b&&p!==first)??passages.find(p=>p!==first)!;
  const shared=new Set(first.via.filter(name=>second.via.includes(name)));
  return {first,second,shared,adjusted:(a!==undefined&&a!==first.id)||(b!==undefined&&b!==second.id)};
}
