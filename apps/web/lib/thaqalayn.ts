import type {Language} from "./hadith";

const provider="https://api.thaqalayn.com/v1/";
const license="CC BY 4.0";
const attribution="Thaqalayn (Stichting Thaqalayn)";
type Credit={author:string;translator:string};
export type ShiaReport=Credit & {title:string;url:string;text:string};
export type ShiaPage={reports:ShiaReport[];more:boolean};

function record(value:unknown){
  if(!value || typeof value!=="object" || Array.isArray(value))throw Error("Invalid record");
  return value as Record<string,unknown>;
}
function label(value:unknown){
  if(typeof value!=="string" || !value.trim() || value.length>400)throw Error("Invalid label");
  return value;
}
function unpack(input:unknown){
  const root=record(input),meta=record(root.meta);
  if(meta.license!==license || meta.attribution!==attribution || !Array.isArray(root.data))
    throw Error("Unverified source");
  return {rows:root.data as unknown[],pagination:root.pagination};
}

export function readThaqalayn(input:unknown,books:unknown,page:number):ShiaPage{
  const credits=new Map<string,Credit>();
  for(const item of unpack(books).rows){
    const book=record(item);
    if(!Array.isArray(book.volumes))throw Error("Missing volume data");
    for(const raw of book.volumes){
      const volume=label(record(raw).url_pointer);
      if(credits.has(volume))throw Error("Ambiguous volume");
      credits.set(volume,{author:label(record(book.author).name_en),
        translator:book.translator?label(record(book.translator).name_en):""});
    }
  }
  const {rows,pagination}=unpack(input),p=record(pagination);
  if(p.page!==page || typeof p.has_more!=="boolean" || rows.length>5)throw Error("Invalid page");
  const reports=rows.map(raw=>{
    const row=record(raw);
    const url=label(row.url);
    const volume=/^https:\/\/thaqalayn\.com\/(?:ar\/)?hadith\/(\d+)\/\d+\/\d+\/\d+$/.exec(url)?.[1];
    const credit=volume && credits.get(volume);
    if(!credit || row.type!=="hadith" || typeof row.text!=="string" || !row.text.trim() || row.text.length>120000)
      throw Error("Unverified report");
    return {...credit,url,title:label(row.title),text:row.text};
  });
  return {reports,more:p.has_more};
}

async function get(resource:string,seconds:number):Promise<unknown>{
  const response=await fetch(provider+resource,{redirect:"error",signal:AbortSignal.timeout(7500),
    next:{revalidate:seconds}});
  if(!response.ok)throw Error("Thaqalayn unavailable");
  return response.json();
}
export async function searchShia(query:string,language:Language,page:number){
  const params=new URLSearchParams({q:query,types:"hadiths",limit:"5",page:String(page),language});
  const [results,books]=await Promise.all([get("search?"+params,3600),get("books",86400)]);
  return readThaqalayn(results,books,page);
}
