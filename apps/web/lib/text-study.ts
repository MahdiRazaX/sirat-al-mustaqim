// The search layer alone derives keys. Display copies always come from the named witness.
export interface TextVerse {surah:number;ayah:number;text:string;en:string}
export const openingChapters=[2,3,7,10,11,12,13,14,15,19,20,26,27,28,29,30,31,32,36,38,40,41,42,43,44,45,46,50,68];
export const keyOf=(s:string)=>s.normalize("NFC").replace(/[\p{M}\u0640\u06d6-\u06ed]/gu,"").replace(/[ٱأإآ]/gu,"ا").replace(/[^\u0621-\u063a\u0641-\u064a]/gu,"");
export function tokenize(v:TextVerse) {
 const tokens=v.text.split(/\s+/).map(form=>({form,key:keyOf(form)})).filter(t=>t.key);
 if(v.ayah===1&&v.surah!==1&&v.surah!==9&&tokens.slice(0,4).map(t=>t.key).join(" ")==="بسم الله الرحمن الرحيم")return tokens.slice(4);
 return tokens;
}
export function buildTextIndex(verses:TextVerse[]){
 const byWord=new Map<string,Set<number>>(),byPhrase=new Map<string,Set<number>>();
 function record(m:Map<string,Set<number>>,key:string,i:number){const a=m.get(key);if(a)a.add(i);else m.set(key,new Set([i]))}
 const rows=verses.map((v,i)=>{
   const tokens=tokenize(v);
   const keys=tokens.map(t=>t.key);
   const phrases:string[]=[];
   for(let j=0;j<keys.length;j++){
     record(byWord,keys[j],i);
     if(j+1<keys.length)phrases.push(keys[j]+" "+keys[j+1]);
   }
   for(const phrase of phrases)record(byPhrase,phrase,i);
   return {...v,i,ref:v.surah+":"+v.ayah,tokens,keys,phrases,english:v.en.toLowerCase().replace(/[^a-z0-9]+/g," ").trim()};
 });
 const byRef=new Map(rows.map(r=>[r.ref,r]));
 const pairs=[...byPhrase].filter(([,hits])=>hits.size>=2).map(([key,hits])=>{
   const list=Array.from(hits);
   const first=rows[list[0]],start=first.phrases.indexOf(key);
   return {key,list,first:first.ref,position:start+1,form:first.tokens.slice(start,start+2).map(t=>t.form).join(" "),surahs:new Set(list.map(n=>rows[n].surah)).size};
 });
 const pairMap=new Map(pairs.map(p=>[p.key,p]));
 function parallels(row:typeof rows[number]){
   return [...new Set(row.phrases)].flatMap(k=>{const p=pairMap.get(k);return p?[p]:[]}).sort((a,b)=>a.list.length-b.list.length);
 }
 function lookup(q:string){
   if(!q.trim())return [];
   if(/\p{Script=Arabic}/u.test(q)){
    const term=q.trim().split(/\s+/).map(keyOf).filter(Boolean).join(" ");
    return term?rows.filter(r=>r.keys.join(" ").includes(term)):[];
   }
   const terms=q.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
   return terms.length?rows.filter(r=>terms.every(t=>(" "+r.english+" ").includes(" "+t+" "))):[];
 }
 return {rows,byRef,byWord,pairs,pairMap,parallels,lookup};
}
export type TextIndex=ReturnType<typeof buildTextIndex>;
export type VerseRow=TextIndex["rows"][number];
export type PhraseRow=TextIndex["pairs"][number];
export function boundaries(key:string,rows:VerseRow[]){
 const left=new Map<string,number>(),right=new Map<string,number>();
 let occurrences=0;
 for(const r of rows)r.phrases.forEach((k,i)=>{
   if(k!==key)return;
   const before=r.keys[i-1]??"",after=r.keys[i+2]??"";
   left.set(before,(left.get(before)??0)+1);
   right.set(after,(right.get(after)??0)+1);
   occurrences++;
 });
 return {left,right,occurrences};
}
