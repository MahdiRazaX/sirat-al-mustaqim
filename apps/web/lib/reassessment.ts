import studies from "./rereadings.json";
import sources from "./supplemental-sources.json";

export const reassessments=new Map(studies.map(r=>[r.id,r]));
export const sourcesById=new Map(sources.map(s=>[s.id,s]));
export const areas=Array.from(new Set(studies.map(s=>s.area)));
export const sections=Array.from(new Set(studies.map(s=>s.section)));
export const works=Array.from(new Set(sources.map(s=>s.work)));

export function supplement(id:string,digest:string){
  const review=reassessments.get(id);
  if(!review || review.base!==digest)return null;
  const further=review.refs.map(k=>sourcesById.get(k)!);
  if(!further.every(r=>r?.url && r.locator))return null;
  return {review,further};
}
export function studySources(id:string,digest:string){
  return supplement(id,digest)?.further.map(source=>({...source,question:source.note}))??[];
}
