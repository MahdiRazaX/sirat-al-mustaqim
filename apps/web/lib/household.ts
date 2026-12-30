// Small cross-link index for the reader. Full biographical evidence stays server-side.
export type HouseholdPerson={
 id:string;name:string;arabic:string;aliases:string[];verses:string[];studies:string[];href:string;
};
function person(id:string,name:string,arabic:string,aliases:string[],verses:string[],studies:string[]):HouseholdPerson{
 return {id,name,arabic,aliases,verses,studies,href:"/timeline/household/"+id+"/"};
}
export const household:HouseholdPerson[]=[
 person("muhammad","Prophet Muḥammad","محمد رسول الله",["Mohammad","Mohammed","Muhammed","Rasulullah","Messenger","النبي","الرسول","Ghadir","Saqifah"],
  ["3:61","33:33","5:67","42:38","4:59"],["mubahilah","purification","ghadir-khumm","saqifah","thaqalayn"]),
 person("fatima","Fāṭimah al-Zahrāʾ","فاطمة الزهراء",["Lady Fatima","Sayyida Fatima","Fatima","Fatimah","Fatemeh","Zahra","Fadak","فدك"],
  ["3:61","33:33","27:16","19:6"],["fadak","context-19-6","mubahilah","purification"]),
 person("ali","ʿAlī ibn Abī Ṭālib","علي بن أبي طالب",["Ali","Ali ibn Abi Talib","Amir al Muminin","Ghadir","Saqifah","غدير"],
  ["3:61","33:33","5:55","5:67","4:59","42:38"],["wilayah","ghadir-khumm","mawla-meaning","saqifah","delayed-pledge","mubahilah","purification"]),
 person("hasan","Al-Ḥasan ibn ʿAlī","الحسن بن علي",["Hassan","al Mujtaba","المجتبى","Kufa"],
  ["3:61","33:33","49:9","4:59"],["civil-conflict","succession","mubahilah","purification"]),
 person("husayn","Al-Ḥusayn ibn ʿAlī","الحسين بن علي",["Hussain","Hussein","Hussayn","Husain","Karbala","Ashura","كربلاء","عاشوراء"],
  ["3:61","33:33","33:23","73:20","5:8","49:6","3:169"],["ashura-eve","water-order","companions-choice","kufa-letters","mubahilah","purification"]),
 person("sajjad","ʿAlī Zayn al-ʿĀbidīn","علي زين العابدين",["Ali ibn al Husayn","Sajjad","السجاد","Karbala","Kufa","Sahifa","Zain ul Abideen","الصحيفة"],
  ["33:33","2:186","33:23"],["kufa-court","context-2-186","companions-choice"]),
 person("baqir","Muḥammad al-Bāqir","محمد الباقر",["Baqer","Baqir","Medina","المدينة"],
  ["4:58","5:6","28:5"],["context-4-58","wudu-feet","imamate"]),
 person("sadiq","Jaʿfar al-Ṣādiq","جعفر الصادق",["Jafar","Jaafar","Jaffar","Sadeq","Sadiq","Medina","المدينة"],
  ["28:4","28:5","4:59","33:33"],["context-28-4","imamate","obedience-scope","purification"]),
 person("kazim","Mūsā al-Kāẓim","موسى الكاظم",["Musa","Kadhim","Kazem","Baghdad","بغداد"],
  ["32:24","4:58","2:124"],["context-32-24","context-4-58","imamate"]),
 person("rida","ʿAlī al-Riḍā","علي الرضا",["Reza","Raza","Ridha","Mashhad","Tus","طوس"],
  ["3:61","33:33","35:32","4:59"],["mubahilah","delegation-rank","purification","prophetic-choice"]),
 person("jawad","Muḥammad al-Jawād","محمد الجواد",["Taqi","التقي","Baghdad","بغداد"],
  ["19:30","19:12","2:124","4:59"],["imamate","prophetic-choice"]),
 person("hadi","ʿAlī al-Hādī","علي الهادي",["Naqi","النقي","Samarra","سامراء"],
  ["4:58","49:6","2:124"],["context-4-58","imamate"]),
 person("askari","Al-Ḥasan al-ʿAskarī","الحسن العسكري",["Hasan Askari","Hassan Askari","Samarra","سامراء","Ghayba"],
  ["4:58","28:5","33:33"],["absence-birth","mahdi-lineage","occultation"]),
 person("mahdi","Muḥammad al-Mahdī","محمد المهدي",["Mehdi","Mahdi","al Qaim","Qaem","Qaaim","al Muntazar","صاحب الزمان","Sahib al Zaman","Twelfth Imam","12th Imam","Imam 12","Last Imam","القائم","occultation","ghaybah","الغيبة"],
  ["28:5","21:105","7:187","33:33"],["occultation","absence-birth","earth-inheritance","reappearance-date","mahdi-lineage"])
];
function normal(text:string){
 return text.normalize("NFD").toLowerCase().replace(/[\p{M}ʿʾ’'ʻ]/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim();
}
export function householdFor({verse,study,query}:{verse?:string;study?:string;query?:string}={}){
 const terms=normal(query??"").split(" ").filter(Boolean);
 if(query?.trim()&&!terms.length)return [];
 const matches=household.filter(p=>{
  if(verse&&!p.verses.includes(verse))return false;
  if(study&&!p.studies.includes(study))return false;
  if(!terms.length)return true;
  const rank=household.indexOf(p)-1;
  const role=rank>0?"Imam الإمام امام "+rank:"";
  const label=normal([role,p.id,p.name,p.arabic,...p.aliases].join(" "));
  return terms.every(t=>/^\d+$/.test(t)?String(rank)===t:label.includes(t));
 }).map(p=>p.id==="rida"&&(verse==="3:61"||study==="mubahilah"||study==="delegation-rank")
   ? {...p,name:p.name+" · later commentator"}:p);
 if(!query?.trim())return matches;
 // Prefer the person over a relative whose full name contains the same term.
 const key=normal(query).replace(/^(?:imam|الامام|امام) /u,"");
 const weight=(p:HouseholdPerson)=>[p.id,p.name,p.arabic,...p.aliases].some(v=>normal(v)===key)?0:1;
 return matches.sort((a,b)=>weight(a)-weight(b));
}
