import shelf from "./phase2-shelf.json";
import furtherPrayers from "./phase2-prayers.json";
import reportGuides from "./phase2-reports.json";
import moreBooks from "./phase2-books.json";
import moreDevotions from "./phase2-devotions.json";
import {westernDigits} from "./quran-reference";
import books from "./turath-books.json";
import guides from "./turath-guides.json";
import prayers from "./devotions.json";
import {evidenceKey} from "./evidence-search";

export type Section="books"|"duas"|"ziyarat";
export const sections:Record<Section,string>={books:"Books",duas:"Duas",ziyarat:"Ziyarat"};
export type Guide={
 id:string;category:string;title:string;author:string;edition:string;locator:string;url:string;
 description:string;related:string[];verses:string[];
};
export const destination=(section:Section)=>"/turath/"+section+"/";
export const sectionOf=(category:string):Section=>category==="Dua"?"duas":category==="Ziyarat"?"ziyarat":"books";
export const cardURL=(e:Guide)=>destination(sectionOf(e.category))+"#"+e.id;
export const devotionalURL=(id:string,ar=false)=>"https://thaqalayn.com/"+(ar?"ar/":"")+"duas/"+id;
export const indexURL=(p:typeof prayers[number])=>destination(p.section==="Ziyarat"?"ziyarat":"duas")+"#text-"+p.id;

function report(id:string,category:"Dua"|"Ziyarat",title:string,description:string,verses:string[],related:string[]):Guide{
 const kafi=id.startsWith("2/");
 return {id:"report-"+id.replaceAll("/","-"),category,title,description,verses,related,locator:id,
  url:"https://thaqalayn.com/hadith/"+id,
  author:kafi?"Al-Kulaynī · al-Kāfī":"Ibn Qūlawayh · Kāmil al-Ziyārāt",
  edition:"Thaqalayn · "+(kafi?"Muhammad Sarwar":"Sayyid Mohsen al-Husayni al-Milani")};
}
export const devotionalReports=[
 report("2/2/52/1","Dua","After the noon prayer",
  "In this report about Imam ʿAlī (peace be upon him), distinguish the One addressed from those named when seeking nearness. Al-Majlisī describes the chain as ḥasan ka-l-ṣaḥīḥ in Mirʾāt al-ʿuqūl 12/335. The other entry records non-inclusion by al-Behbūdī, which by itself supplies no negative grade.",["5:35","2:186"],["context-2-186","context-1-5"]),
 report("2/2/52/2","Dua","Remembering God after sunset",
  "Read the three repetitions in their setting after Maghrib. Thaqalayn records two appraisals. Al-Majlisī gives majhūl (unknown), while al-Behbūdī gives ṣaḥīḥ (sound), Ṣaḥīḥ al-Kāfī 1/146. Which part of the report would require a study of transmission before deriving a rule?",["33:41","33:42"],["context-2-186"]),
 report("2/2/60/2","Dua","Daily needs and the hereafter",
  "The petition brings the needs of a household into a prayer about the last day. Compare the two judgements displayed for this chain. Al-Majlisī gives majhūl in Mirʾāt al-ʿuqūl 12/449. Al-Behbūdī gives ṣaḥīḥ in Ṣaḥīḥ al-Kāfī 1/149. An inspiring theme and a chain assessment answer different questions.",["2:201","2:186"],["context-2-186","reading-resurrection"]),
 report("24/2/71/1","Ziyarat","ʿĀshūrāʾ by the grave",
  "The comparison between the visitor and those who died alongside Imam al-Ḥusayn (peace be upon him) invites a question about solidarity. Check the translator’s alternative reading about time and place. What difference does that variant make?",["3:169"],["ashura-eve","reading-love"]),
 report("24/2/71/3","Ziyarat","What does knowing his right mean?",
  "Compare the condition attached to the visit with the preceding report in chapter 71. Does the wording specify what knowledge of the Imam’s right entails? Keep the devotional comparison distinct from a claim about physical location.",["42:11","42:23"],["reading-love","context-42-11"]),
 report("24/2/71/4","Ziyarat","The unnamed transmitter",
  "Follow the chain to Muḥammad ibn Jumhūr. The next intermediary is left unnamed in this account. Compare the image of the visitor with report 1. Similar imagery cannot by itself identify that intermediary or establish independent transmission.",["3:169"],["reading-love","companions-choice"])
];

export const researchGuides:Guide[]=[...books,...moreBooks,...shelf,...reportGuides,...guides,...furtherPrayers,...moreDevotions,...devotionalReports];
export const devotions=prayers;
export function key(s:string){
 return evidenceKey(s).replace(/\b(?:ziarat|ziyarah|ziara|ziyarats|ziyarat|ziyara|ziyrat)\b/g,"ziyarat")
  .replace(/\b(?:duaa|duas|duah)\b/g,"dua").replace(/\b(?:komeil|kumail)\b/g,"kumayl")
  .replace(/\b(?:ashoura|aashura|ashora)\b/g,"ashura").replace(/\b(?:sahifah|sahifa)\b/g,"sahifa")
  .replace(/\b(?:hussein|hussain|husain)\b/g,"husayn");
}
export function findTexts(q:string){
 const terms=key(q).split(" ").filter(Boolean);
 const locator=westernDigits(q.trim());
 if(locator&&!terms.length)return {entries:[],texts:[]};
 if(/^\d+\s*:\s*\d+$/.test(locator))return {entries:researchGuides.filter(r=>r.verses.includes(locator.replace(/\s/g,""))),texts:[]};
 const pointer=locator.replace(/\s*[:./]\s*/g,"/");
 if(/^\d+\/\d+\/\d+\/\d+$/.test(pointer))return {entries:researchGuides.filter(r=>r.locator.split(' · ')[0]===pointer),texts:[]};
 const has=(text:string)=>{const s=key(text);return terms.every(t=>s.includes(t))};
 const entries=researchGuides.filter(r=>has([r.category,r.title,r.author,r.edition,r.locator,r.id,r.description,...r.verses].join(" ")));
 const texts=devotions.filter(p=>has([p.title,p.arabic,p.id,p.section,p.section!=="Ziyarat"?"Dua دعاء":"زيارة"].join(" ")));
 return {entries,texts};
}
export const guidePath=(e:Guide)=>"/turath/reading/"+e.id+"/";

const guideAliases:Record<string,string>={
 "dua-al-iftitah":"dua-iftitah","ziyrat-aale-yasin":"ziyarat-al-yasin","ziyarat-warith":"ziyarat-waritha"
};
const sahifa=devotions.filter(p=>p.section==="Sahifa");
export function textGuide(text:typeof devotions[number]){
 if(text.section==="Sahifa"){
  const number=sahifa.findIndex(p=>p.id===text.id)+1;
  return researchGuides.find(g=>g.title.startsWith("Ṣaḥīfah "+number+" ·"));
 }
 return researchGuides.find(g=>g.id===(guideAliases[text.id]??text.id));
}
