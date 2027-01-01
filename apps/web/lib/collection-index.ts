// One reference per reading, even when its Arabic and English links point to
// the same registered report. A link means a citation or a shared verse only.
import {book,chapterPath,verseKeys,evidenceFor} from "./book";
import {imamVerseProvenance} from "./imam-verse-provenance";
import {imamReadings} from "./imam-readings";
import {household} from "./household";
import {stories} from "./stories";
import {reportKey,reportPath} from "./report-path";
import {byId} from "./report-directory";
import {notesById,termPath} from "./words";
import {topics} from "./topics";

export type ReadingLink={href:string;label:string};
export const imams=imamReadings.map((r,i)=>({
 ...r,number:i+1,person:household.find(p=>p.id===r.id)!,href:"/book/imams/#"+r.id
}));
export const karbalaArt:Record<string,[string,string,string[]]>={
 letters:["letters","Folded letters above a town",["sulayman-and-the-letter"]],
 mecca:["road","A winding road between the hills",["musa-road"]],
 "water-given":["waterskin","A leather waterskin and a basin",["water"]],
 prayer:["mats","Woven prayer mats spread on the sand",[]],
 halt:["halt","Tents on an open plain",[]],
 pledge:["seal","A scroll, a seal and an inkwell",[]],
 river:["river","Palms along the river",["water","salih-and-the-calf"]],
 negotiation:["meeting","Two camps across open ground",[]],
 night:["night","Lantern light under a crescent moon",["night"]],
 choice:["freedom","A clear path out of the tent at night",["companions"]],
 return:["paths","Two paths across the dunes",["allegiance"]],
 martyrdom:["standard","A green standard at sunset",["adam-arrow","hud-trust","salih-and-the-calf"]],
 tents:["sandals","Sandals and a blanket in the shade of a tent",["tears-of-yaqub"]],
 kufa:["cane","A cane on the steps of a courtyard",["yahya"]],
 zaynab:["hall","Open doors to an audience hall",[]],
 memory:["memory","An illuminated lamp and a book at dusk",["yusuf-shirt"]]
};
const episodes=stories.find(s=>s.id==="karbala")!.chapters.flatMap(c=>c.entries);
const verseLinks=new Map<string,ReadingLink[]>(), citedBy=new Map<string,ReadingLink[]>(), linkedChapters=new Map<string,ReadingLink[]>(), studyLinks=new Map<string,ReadingLink[]>();
function add(map:Map<string,ReadingLink[]>,key:string,item:ReadingLink){
 const links=map.get(key)??[];
 if(!links.some(x=>x.href===item.href))links.push(item);
 map.set(key,links);
}
function linksForReports(urls:string[],reader:ReadingLink){
 const result=new Map<string,ReadingLink>();
 for(const url of urls){
  const key=reportKey(url.replace("thaqalayn.com/ar/hadith/","thaqalayn.com/hadith/"));
  const source=key&&byId.get(key);
  if(!source)continue;
  add(citedBy,source.id,reader);
  result.set(source.id,{href:reportPath(source.id),label:"Turath · "+source.label});
 }
 return [...result.values()];
}
const sourceLinks=new Map<string,ReadingLink[]>();
for(const c of book){
 const href=chapterPath(c),reader={href,label:"Book · "+c.title};
 sourceLinks.set(href,linksForReports(evidenceFor(c).sources.map(([url])=>url),reader));
}
for(const r of imams){
 const reader={href:r.href,label:r.person.name+" · "+r.title};
 sourceLinks.set(r.href,linksForReports(r.sources.map(([,url])=>url),reader));
 const keys=verseKeys(r.verses);
 for(const row of imamVerseProvenance[r.id])add(verseLinks,row.ref,{...reader,label:reader.label+" · "+row.relation});
 for(const id of r.chapters)add(linkedChapters,id,reader);
 for(const t of topics)if(keys.includes(t.verse))add(studyLinks,t.id,reader);
}
for(const e of episodes){
 const reader={href:"/turath/stories/karbala/#"+e.id,label:"Karbala · "+e.title};
 add(verseLinks,e.verse,reader);
 if(e.study)add(studyLinks,e.study,reader);
 for(const id of karbalaArt[e.id][2])add(linkedChapters,id,reader);
}
export {verseLinks,citedBy,linkedChapters,studyLinks,sourceLinks};
export function wordLinks(verses:string[]){
 const keys=new Set(verseKeys(verses));
 return [...notesById].filter(([,n])=>keys.has(n.verse)).map(([id,n])=>({href:termPath(id),label:"Dalālah · "+n.gloss+" · "+n.verse}));
}
