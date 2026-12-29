// A reading connection is a prompt to compare evidence, not a second witness to a date.
import {household} from "./household";
import {observances,type Observance} from "./observances";
import {events} from "./history";
import {researchGuides,guidePath} from "./turath-paths";
import {storyForId,storyPath} from "./quran-stories";
import external from "./occasion-sources.json";
import supplemental from "./calendar-reviewed.json";

export type Citation={url:string;label:string;locator:string;note?:string};
const references:Record<string,Citation>[]=[external,supplemental];
export function citations(e:Observance){
 const result: Citation[]=[];
 for(const file of references){
  const row=file[e.heading];
  if(row&&!result.some(c=>c.url===row.url))result.push(row);
 }
 return result;
}
type Reading={title:string;href:string};
const byPerson:Record<string,string>={
 muhammad:"prophet-hasan hijrah prophet-birth masjid-nabi khadija-marriage first-revelation mabath khadija-passing badr mecca khandaq uhud ghadir mubahilah",
 ali:"ali-birth ziyarat-ali ali-wounding ali-passing nahrawan siffin jamal khandaq ghadir mubahilah ali-fatima",
 fatima:"fatima-rabi fatima-jumada-awwal fatima-jumada-thani fatima-birth mubahilah ali-fatima",
 hasan:"hasan-birth hasan-passing prophet-hasan mubahilah",
 husayn:"karbala-arrival karbala-water tasua ashura habib-zuhayr ziyarat-ashura karbala-burial ziyarat-husayn arbaeen ziyarat-arbaeen husayn-birth ziyarat-husayn-shaban husayn-departure dua-arafah muslim-hani mubahilah",
 sajjad:"sajjad-birth sajjad-passing ashura karbala-burial",
 baqir:"baqir-birth baqir-passing",sadiq:"sadiq-birth sadiq-passing",kazim:"kadhim-birth kadhim-passing",
 rida:"rida-birth rida-passing ziyarat-rida",jawad:"jawad-birth jawad-passing",hadi:"hadi-birth hadi-birth-dhul-hijjah hadi-passing",
 askari:"askari-birth askari-passing minor-occultation",mahdi:"mahdi-birth minor-occultation major-occultation eid-zahra"
};
const occasions=(id:string)=>byPerson[id]?.split(" ")??[];
export const forPerson=(id:string)=>observances.filter(e=>occasions(id).includes(e.id));
const byEvent:Record<string,string>={
 "event-0":"hijrah masjid-nabi","event-1":"ghadir","event-2":"prophet-hasan",
 "event-jamal":"jamal","event-6":"siffin","event-7":"nahrawan","event-8":"ali-wounding ali-passing",
 "event-9":"ashura karbala-arrival karbala-water tasua habib-zuhayr ziyarat-ashura karbala-burial ziyarat-husayn arbaeen ziyarat-arbaeen husayn-departure muslim-hani"
};
export const forTimeline=(anchor:string)=>observances.filter(e=>byEvent[anchor]?.split(" ").includes(e.id));
const otherDates:Record<string,string>={
 "hadi-birth":"Rizvi’s tenth biography also records 5 Rajab. The calendar also lists the observances in Rajab and Dhu al-Hijjah.",
 "hadi-birth-dhul-hijjah":"Rizvi’s tenth biography also records 5 Rajab. Compare the accounts in the biography.",
 "kadhim-passing":"The calendar marks 25 Rajab. Compare the chapter notice in al-Kāfī, which records 6 Rajab. Both readings are linked in the biography.",
 "rida-passing":"Compare the 17 Ṣafar account with the end-of-Ṣafar account discussed in the biography.",
 "rida-birth":"Compare Rizvi’s eighth biography, which prints 11 Dhū al-Ḥijjah. The observance here follows the cited calendar.",
 "sajjad-passing":"Rizvi records 94 and 95 AH. The annual date does not resolve the difference in year."
};
export const rizvi="https://al-islam.org/islam-faith-practice-history-sayyid-muhammad-rizvi/lesson-17-twelve-caliphs-or-imams";
export const dateNote=(id:string)=>otherDates[id];
type Context={verse?:string;guide?:string;story?:string;question?:string};
const entries:Record<string,Context>={};
function connect(ids:string,c:Context){for(const id of ids.split(" "))entries[id]=c}
connect("new-year",{verse:"9:36",question:"How does the verse describe the months of the year?"});
connect("karbala-arrival karbala-water tasua ashura habib-zuhayr ziyarat-ashura karbala-burial ziyarat-husayn husayn-departure muslim-hani",{verse:"5:8",guide:"ziyarat-ashura",story:"justice",question:"How should a reader apply the Quran’s demand for justice when weighing reports about Karbala?"});
connect("arbaeen ziyarat-arbaeen",{guide:"ziyarat-arbaeen"});
connect("ziyarat-husayn-shaban",{guide:"ziyarat-husayn-shrine"});
connect("hijrah",{verse:"9:40",story:"muhammad"});
connect("prophet-birth prophet-hasan masjid-nabi",{verse:"33:21",story:"muhammad"});
connect("fatima-birth fatima-rabi fatima-jumada-awwal fatima-jumada-thani",{verse:"33:33",story:"purification",guide:"visit-zahra-medina"});
connect("ali-birth ali-wounding ali-passing ziyarat-ali",{story:"wilayah",guide:"ziyarat-amin-allah"});
connect("first-revelation mabath",{verse:"96:1",story:"muhammad",question:"How do the opening verses connect reading, creation and teaching? The passage gives no calendar date."});
connect("minor-occultation major-occultation mahdi-birth eid-zahra",{guide:"dua-nudba"});
connect("ramadan eid-fitr",{verse:"2:185",guide:"sahifa-44"});
connect("raghaib rajab-white-13 rajab-white-14 rajab-white-15 dua-ummdawud dahw-al-ard",{verse:"2:186",story:"ayyub"});
connect("dua-kumayl kumayl",{verse:"39:53",guide:"dua-kumayl"});
connect("qadr-19 qadr-21 qadr-23 dua-jawshan",{verse:"97:1",question:"Surah al-Qadr describes the night. Which details about its observance come from reports?"});
connect("dua-iftitah",{guide:"dua-iftitah",verse:"2:186"});
connect("eid-adha ibrahim-birth",{verse:"37:102",story:"ibrahim"});
connect("isa-birth",{verse:"19:16",story:"isa"});
connect("arafah dua-arafah",{verse:"2:198",guide:"dua-arafah-husayn"});
connect("tarwiyah tashriq",{verse:"2:203",story:"ibrahim"});
connect("mubahilah",{verse:"3:61",story:"mubahilah",guide:"hayat-mubahilah-days",question:"Whom did the Prophet (peace and blessings be upon him and his family) bring? Compare the wording of the invitation with reports naming the participants."});
connect("ghadir",{verse:"5:67",story:"wilayah",question:"Which reports connect the verse to Ghadīr, and what do they establish about the meaning of mawlā?"});
connect("ali-fatima",{verse:"33:33",story:"purification"});
connect("ziyarat-rida rida-birth rida-passing",{guide:"visit-rida-third"});
connect("baqi",{guide:"visit-baqi-entrance"});
connect("abbas-birth",{guide:"visit-abbas-shrine"});
connect("zaynab-birth zaynab-passing",{guide:"visit-zaynab"});
connect("umm-banin",{guide:"visit-umm-banin"});
connect("khadija-marriage khadija-passing",{guide:"visit-khadija-mecca"});
connect("masuma-birth masuma-passing ziyarat-masuma-rabi ziyarat-masuma-qidah",{guide:"ziyarat-fatima-masuma"});
connect("badr",{verse:"3:123",story:"muhammad"});
connect("uhud hamza",{verse:"3:152",guide:"visit-hamza-uhud"});
connect("mecca",{verse:"110:1",story:"muhammad"});
export function occasionReading(id:string){
 const context=entries[id]??{};
 const links:Reading[]=[];
 const add=(title:string,href:string)=>links.push({title,href});
 if(context.verse)add("Quran · "+context.verse,"/quran/"+context.verse.replace(":","/")+"/");
 const s=context.story&&storyForId(context.story);
 if(s)add("Quran stories · "+s.title,storyPath(s.id));
 if(id==="mubahilah"){
  add("Turath · The encounter with Najran","/turath/stories/mubahilah/");
  add("Mizan · The argument from 3:61","/mizan/mubahilah/");
  add("Hadith · The people of the cloak","/explore/cloak/");
 }
 if(id==="ghadir")add("Mizan · Ghadīr Khumm","/mizan/ghadir-khumm/");
 const historic=events.find(e=>byEvent[e[5]]?.split(" ").includes(id));
 if(historic)add("Timeline · "+historic[1],"/timeline/#"+historic[5]);
 if(historic?.[5]==="event-9"||["mukhtar","ruqayya","ali-akbar-birth"].includes(id)){
  add("Turath · The story of Karbala","/turath/stories/karbala/");
  if(["ashura","karbala-water"].includes(id))add("Mizan · Water at Karbala","/mizan/water-order/");
 }
 if(context.guide){
  const g=researchGuides.find(x=>x.id===context.guide);
  if(g)add("Turath · "+g.title,guidePath(g));
 }
 const people=household.filter(p=>occasions(p.id).includes(id));
 if(!links.length&&people.length){
  for(const person of people)add("Timeline · "+person.name,"/timeline/imams/#"+person.id);
 }
 return {question:context.question,links,people};
}
