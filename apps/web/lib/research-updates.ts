interface Update {
  id:string; base:string; issued:string; sources:string[];
  analysis:{answer:string;challenge:string;test:string;model:string};
}
export function validUpdates(input:unknown,editions:{id:string;digest:string;citations:{id:string;tradition:string}[]}[]):Update[]{
  if(!Array.isArray(input)||input.length>editions.length)throw Error("Invalid batch");
  const seen=new Set<string>();
  return input.map((u:Update)=>{
    const original=editions.find(r=>r.id===u.id&&r.digest===u.base);
    if(!original||seen.has(u.id)||!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(u.issued)
      || !Number.isFinite(Date.parse(u.issued))||Date.parse(u.issued)>Date.now()
      || !Array.isArray(u.sources)||!u.sources.every(id=>original.citations.some(c=>c.id===id))
      || !["Sunni","Twelver Shia"].every(t=>original.citations.some(c=>c.tradition===t&&u.sources.includes(c.id))))throw Error("Unverified citation set");
    if ((u.id.startsWith("context-") || original.citations.some(c=>c.id==="ibn-"+u.id)) &&
        !["ibn-","nur-"].every(prefix=>u.sources.includes(prefix+u.id)))
      throw Error("Both direct commentary locators required");
    const {answer,challenge,test,model}=u.analysis;
    if(![answer,challenge,test,model].every(s=>typeof s==="string"&&s.trim().length>=(s===model?3:32)&&s.length<=900&&!/[<>\r\n]|https?:/i.test(s)))throw Error("Invalid analysis");
    seen.add(u.id);
    return {id:u.id,base:u.base,issued:u.issued,sources:u.sources,analysis:{answer,challenge,test,model}};
  });
}
