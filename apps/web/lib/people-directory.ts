import {people} from "./history";
import {household,householdFor} from "./household";
import {prophetRecords} from "./prophet-records";
import {evidenceKey} from "./evidence-search";

const names:Record<string,[string,string]>={
 "abu-bakr":["أبو بكر الصديق","Abubakr Abu Bakr Abu Bakr Siddiq أبو بكر عبدالله بن أبي قحافة ابوبكر ابي بكر"],
 umar:["عمر بن الخطاب","Umar Omar ibn al Khattab Umar al Faruq Omar Khattab"],
 uthman:["عثمان بن عفان","Uthman Osman Othman Usman ibn Affan"],
 muawiyah:["معاوية بن أبي سفيان","Muawiya Muawiyah Muavia Muawiyah ibn Abi Sufyan معاويه"],
 aisha:["عائشة بنت أبي بكر","Aisha Ayesha Aishah Aesha عائشه"]
};
const historical=people.filter(p=>!household.some(h=>h.id===p.id));
export function biographyPath(id:string){
 return household.find(h=>h.id===id)?.href??"/people/"+id+"/";
}
export function peopleGroups(query:string){
 const term=evidenceKey(query);
 const terms=term.split(" ").filter(Boolean);
 function match(s:string){
  const pieces=evidenceKey(s).split(" ");
  return terms.every(t=>pieces.includes(t)||t.length>=4&&pieces.some(p=>p.startsWith(t)));
 }
 const profiles=householdFor({query}).map(p=>({href:p.href,name:p.name,arabic:p.arabic}));
 const history=historical.filter(p=>match([p.id,p.name,...names[p.id]].join(" ")))
  .map(p=>({href:biographyPath(p.id),name:p.name,arabic:names[p.id][0]}));
 const prophets=prophetRecords.filter(p=>p.id!=="muhammad"&&match(["prophet","النبي",p.name,p.arabic,p.aliases].join(" ")))
  .map(p=>({href:"/prophets/"+p.id+"/",name:p.name,arabic:p.arabic}));
 return [{name:"The Prophet and his household",items:profiles},{name:"Early Islamic history",items:history},{name:"Other Quranic figures",items:prophets}];
}
export function peopleResults(query:string){
 const term=evidenceKey(query);
 if(term.length<3||/^\d+$/.test(term))return [];
 return peopleGroups(query).flatMap(g=>g.items);
}
