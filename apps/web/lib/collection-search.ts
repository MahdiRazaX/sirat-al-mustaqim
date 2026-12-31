// Public, authored index entries only. These links do not assess the claims.
import {topics} from "./topics";
import {findReports} from "./report-directory";
import {reportPath} from "./report-path";
import {findTexts,guidePath,textGuide,key as guideKey} from "./turath-paths";
import {findWorks,listVolume,parsePointer} from "./library";
import {evidenceKey} from "./evidence-search";
import {chapters} from "./chapters";
import {verseReference,westernDigits} from "./quran-reference";

type Hit={title:string;detail:string;href:string;rank:number};
export type SearchGroup={name:string;hits:Hit[]};
const words=(q:string,s:string)=>!!q&&q.split(" ").every(w=>s.split(" ").includes(w));
function rank(fields:string[],q:string,normalize=evidenceKey){
 const key=normalize(q);
 if(!key)return -1;
 const values=fields.map(normalize);
 if(values.includes(key))return 0;
 if(values.some(value=>(" "+value+" ").includes(" "+key+" ")))return 1;
 if(words(key,values.join(" ")))return 2;
 return -1;
}
function group(name:string,hits:Hit[]):SearchGroup {
 return {name,hits:[...new Map(hits.map(h=>[h.href,h])).values()].sort((a,b)=>a.rank-b.rank||a.title.localeCompare(b.title,"en"))};
}
export function invalidVerseInput(query:string){
 const q=westernDigits(query.trim());
 if(!/^\d+\s*[:：]/.test(q)&&!/^\d+\s*\/[^/]*$/.test(q))return false;
 const ref=verseReference(q);
 return !ref||ref.ayah>(chapters[ref.surah-1]?.ayahCount??0);
}
export function directCollectionSearch(query:string):SearchGroup[]{
 const q=westernDigits(query.trim());
 if(!evidenceKey(q)||verseReference(q)||invalidVerseInput(q))return [];
 const pointer=/^\d+\/\d+\/\d+\/\d+\/?$/.test(q);
 const numeric=/^\d+[a-z]?$/i.test(q);
 const studies=pointer||numeric?[]:topics.flatMap(t=>{
  const r=rank([t.name,t.id,...t.aliases],q);
  return r<0?[]:[{title:t.name,detail:"Quran "+t.verse+" · Comparative AI study",href:"/mizan/"+t.id+"/",rank:r}];
 });
 const reports=findReports(q,"","","").flatMap(r=>{
  const score=pointer||numeric?0:rank([r.id,r.work,r.locator,r.label],q);
  return score<0?[]:[{title:r.label,detail:r.tradition+" · "+r.edition,href:reportPath(r.id),rank:score}];
 });
 const libraryPointer=pointer?parsePointer(q.replace(/\/$/,"")):[];
 if(libraryPointer.length===4&&!reports.length&&listVolume(libraryPointer,1).total===1){
  reports.push({title:libraryPointer.join("/"),detail:"Twelver report locator · Indexed edition",href:"/turath/library/?q="+encodeURIComponent(libraryPointer.join("/")),rank:0});
 }
 const guides:Hit[]=[];
 if(!numeric){
  const {entries,texts}=findTexts(q.replace(/\/$/,""));
  for(const text of texts){
   const g=textGuide(text);
   if(g&&rank([text.title,text.arabic,text.id],q,guideKey)>=0)entries.push(g);
  }
  for(const g of entries){
   const score=pointer?0:rank([g.id,g.title,g.author,g.locator],q,guideKey);
   if(score>=0)guides.push({title:g.title,detail:g.category+" · "+g.author+" · "+g.locator,href:guidePath(g),rank:score});
  }
 }
 const works=pointer||numeric?[]:findWorks(q).flatMap(w=>{
  const score=rank([w.title,w.arabic,w.author],q);
  return score<0?[]:[{title:w.title,detail:w.author+" · Edition index",href:"/turath/library/?q="+encodeURIComponent(w.title),rank:score}];
 });
 return (pointer||numeric?[group("Reports",reports),group("Reading guides",guides)]:[
  group("Mizan studies",studies),group("Reports",reports),group("Books and works",works),group("Reading guides",guides)
 ]).filter(g=>g.hits.length);
}
