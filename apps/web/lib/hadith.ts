export type Language = "en" | "ar";
export type Report = {id:string; text:string; arabic?:string; grade?:string; attribution?:string};
export function hadithQuery(input:unknown){
  if(typeof input!=="string")return null;
  const query=input.trim();
  if([...query].length<3 || [...query].length>120 || !/\p{L}/u.test(query) || /[\p{Cc}<>]/u.test(query))return null;
  return {query,language:/\p{Script=Arabic}/u.test(query)?"ar" as const:"en" as const};
}
function plain(value:unknown){
  if(typeof value!=="string" || !value.trim() || value.length>60000)throw Error("Invalid source text");
  return value;
}
export function reports(input:unknown,requested?:string):Report[]{
  const rows=requested?[input]:input;
  if(!Array.isArray(rows))throw Error("Source unavailable");
  return rows.map(r=>{
    if(!r || typeof r.id!=="string" || !/^\d{1,9}$/.test(r.id) || (requested && r.id!==requested))throw Error("Invalid report locator");
    return requested ? {id:r.id,text:plain(r.hadeeth),arabic:plain(r.hadeeth_ar),grade:r.grade?plain(r.grade):undefined,attribution:r.attribution?plain(r.attribution):undefined}
      : {id:r.id,text:plain(r.hadith_text)};
  });
}
export async function lookup(query:string,language:Language,id?:string){
  const params=new URLSearchParams(id?{id,language}:{phrase:query,language});
  const res=await fetch("https://hadeethenc.com/api/v1/hadeeths/"+(id?"one":"search")+"/?"+params,
    {signal:AbortSignal.timeout(9000),redirect:"error",cache:"no-store"});
  if(!res.ok)throw Error("Source unavailable");
  return reports(await res.json(),id);
}
