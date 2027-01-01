import {linkedReadings} from "./passage-readings";
import {dossierReports} from "./dossier-reports";
import {publishedStudies, grade} from "./archive-records";
import {reportKey} from "./report-path";
import {reportPairs} from "./report-pairs";
import {authentication} from "./evidence-views";
import {debateFor} from "./debates";
import {sourcesById} from "./reassessment";

type Entry = {
  id:string; url:string; work:string; locator:string; tradition:string; edition:string;
  links: {study:string; role:string}[]; routes:string[][]; note:string; assessment:string;
};

// Build only public, link-only metadata from the same records as the study reader.
export function register(data:{studies:unknown;editions:unknown}){
  const records=new Map<string,Entry>();
  function attach(entry:Entry,study:string,role:string){
    const saved=records.get(entry.id)??entry;
    if(!saved.links.some(x=>x.study===study))saved.links.push({study,role});
    if(!saved.routes.length && entry.routes.length){
      saved.routes=entry.routes;
      saved.note=entry.note;
    }
    if(!saved.assessment)saved.assessment=entry.assessment;
    records.set(entry.id,saved);
  }
  for(const s of publishedStudies(data)){
    if(s.id.startsWith("context-"))continue;
    const d=debateFor(s);
    for(const ref of s.references){
      const id=reportKey(ref.url);
      if(!id)continue;
      const source=sourcesById.get(ref.id);
      const selected=d && [...d.records,...d.further].some(x=>x.id===ref.id);
      attach({id,url:ref.url,work:ref.work,locator:ref.locator,tradition:ref.tradition,edition:ref.edition,
        links:[],routes:ref.transmission?.routes??[],note:ref.transmission?.note??source?.note??"",
        assessment:grade(ref.id)??authentication(ref)??""},s.id,selected?"Comparison record":"Further reading");
    }
  }
  for(const {study,...source} of dossierReports){
    const id=reportKey(source.url);
    if(!id)throw new Error("Invalid dossier locator "+source.url);
    attach({...source,id,links:[],routes:[],note:"",assessment:""},study,"Dossier comparison");
  }
  for(const p of reportPairs()){
    for(const [url,label,tradition] of [[p.sunniURL,p.sunni,"Sunni"],[p.shiaURL,p.shia,"Twelver Shia"]]){
      const id=reportKey(url);
      if(!id) throw new Error("Missing report locator: "+label);
      const split=label.lastIndexOf(" ");
      attach({id,url,work:label.slice(0,split),locator:label.slice(split+1),tradition,edition:new URL(url).hostname+" · digital edition",
        links:[],routes:[],note:"",assessment:""},p.topic.id,"Thematic link");
    }
  }
  // Retain existing thematic and decision roles when a passage is read again.
  for(const c of linkedReadings)for(const p of c.sources){
    if(!p.key)continue;
    const {id,url,work,locator,tradition,edition}=p;
    attach({id,url,work,locator,tradition,edition,links:[],routes:p.route.length?[p.route]:[],
      note:p.summary,assessment:p.grade},c.study,"Supplement · "+(c.study==="hatib-letter"&&id==="thaqalayn-2-1-43-1"?"Ethical principle":c.fit));
  }
  return [...records.values()].sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
}
