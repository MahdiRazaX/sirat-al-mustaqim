import {keyOf,type TextIndex,type VerseRow} from "./text-study";
import {westernDigits} from "./quran-reference";

export type Family="nafs"|"purity";
export type Match={row:VerseRow;position:number;form:string;key:string;group:string};
export const familyPath="/dalalah/compare/";
export function familyOf(id:string){
  if(["mubahilah","delegation-rank"].includes(id))return "nafs";
  if(["purification","rijs"].includes(id))return "purity";
}
export const views:Record<Family,[string,string][]>={
  nafs:[["ours","Our selves"],["yours","Your selves"],["noun","All nouns"],["other","Other forms"],["all","Whole root"]],
  purity:[["pair","33:33 pair"],["verb","Form II verbs"],["emphasis","Verbal noun"],["other","Other forms"],["all","Whole root"]]
};

// These rules target two reviewed families in the approved Uthmani index.
// They are not an Arabic stemmer. Retain the original token and its 1-based position.
const nonNouns=new Map([["81:18:3","تنفس"],["83:26:5","فليتنافس"],["83:26:6","المتنفسون"]]);
const causative=new Set(["2:125:17","3:42:8","5:6:56","5:41:57","8:11:11","9:103:5","22:26:11","33:33:24","74:4:2"]);
function classify(root:Family,key:string,loc:string){
  if(root==="nafs"){
    if(nonNouns.get(loc)===key)return "other";
    if(!/^(?:و|ف)?[بكل]?(?:ال|ل)?(?:نفس|انفس|نفوس)(?:ا|ي|ى|نا|ك|كم|كما|كن|ه|ها|هم|هن|هما)?$/u.test(key))return;
    if(key.endsWith("انفسنا"))return "ours";
    if(key.endsWith("انفسكم"))return "yours";
    return "noun";
  }
  if(!/(?:طهر|طهور|تطهير)/u.test(key))return;
  if(key==="تطهيرا"&&loc==="33:33:25")return "emphasis";
  return causative.has(loc)?"verb":"other";
}
export function scanFamily(index:TextIndex,root:Family){
  const hits:Match[]=[];
  for(const row of index.rows)row.tokens.forEach(({form,key},i)=>{
    const group=classify(root,key,row.ref+":"+(i+1));
    if(group)hits.push({row,position:i+1,form,key,group});
  });
  return hits;
}

export function inView(h:Match,view:string){
  if(view==="all")return true;
  if(view==="pair")return h.row.ref==="33:33"&&(h.group==="verb"||h.group==="emphasis");
  if(view==="noun")return ["ours","yours","noun"].includes(h.group);
  return h.group===view;
}

const anchors:Record<Family,Record<string,string>>={
  nafs:{"3:61:17":"وانفسنا","3:61:18":"وانفسكم","6:130:18":"انفسنا","7:23:4":"انفسنا",
    "24:61:15":"انفسكم","24:61:63":"انفسكم","49:11:25":"انفسكم",...Object.fromEntries(nonNouns)},
  purity:{"33:33:24":"ويطهركم","33:33:25":"تطهيرا","3:42:8":"وطهرك","5:6:56":"ليطهركم","8:11:11":"ليطهركم"}
};
export function validFamily(hits:Match[],root:Family){
  const locations=new Map(hits.map(h=>[h.row.ref+":"+h.position,h.key]));
  if(hits.length!==locations.size||!Object.entries(anchors[root]).every(([loc,key])=>locations.get(loc)===key))return false;
  const count=(view:string)=>hits.filter(h=>inView(h,view)).length;
  return root==="nafs"?hits.length===298&&count("noun")===295&&count("ours")===3:
    hits.length===31&&count("verb")===9&&count("emphasis")===1&&count("pair")===2;
}

export function findInFamily(hits:Match[],query:string){
  const q=westernDigits(query).trim().replace(/\s*:\s*/g,":");
  if(!q)return hits;
  if(/^\d+(?::\d+){0,2}$/.test(q)){
    const [s,v,p]=q.split(":").map(Number);
    return hits.filter(h=>h.row.surah===s&&(v===undefined||h.row.ayah===v)&&(p===undefined||h.position===p));
  }
  if(!/^[\p{Script=Arabic}\p{M}]+$/u.test(q))return [];
  const k=keyOf(q);
  return k?hits.filter(h=>h.key.includes(k)):[];
}

export function pageOf(hits:Match[],page:string){
  const perPage=12;
  const pages=Math.max(1,Math.ceil(hits.length/perPage));
  const n=Number(page);
  const current=Number.isSafeInteger(n)&&n>=1?Math.min(n,pages):1;
  return {pages,current,start:(current-1)*perPage,items:hits.slice((current-1)*perPage,current*perPage)};
}
