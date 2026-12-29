import {encounters} from "./book-encounters";
import {storyChapters} from "./book-stories";
import {imamChapters} from "./book-imams";
import {passageBounds} from "../app/prophets/references";
import {evidenceItems} from "./prophet-evidence";
import {readingPaths} from "./prophet-paths";
import type {BookChapter} from "./book-types";

export const bookTitle="Imam Ḥusayn in the Quran";
export const parts=[
 {title:"The prophets and Karbala",chapters:storyChapters},
 {title:"The Imams and the Quran",chapters:imamChapters},
 {title:"Water, justice and witness",chapters:encounters}
];
export const book=parts.flatMap(part=>part.chapters);
export const chapterPath=(chapter:BookChapter)=>"/book/"+chapter.id+"/";
export const leaf=(chapter:BookChapter)=>String(book.indexOf(chapter)+1).padStart(2,"0");
export const partFor=(chapter:BookChapter)=>parts.find(part=>part.chapters.includes(chapter))!;
export function verseKeys(passages:string[]){
 const keys=new Set<string>();
 for(const ref of passages){
  const {surah,first,last}=passageBounds(ref);
  for(let i=first;i<=last;i++)keys.add(surah+":"+i);
 }
 return [...keys];
}
export const chaptersByVerse=new Map<string,BookChapter[]>();
for(const chapter of book){
 for(const key of verseKeys(chapter.verses)){
  chaptersByVerse.set(key,[...(chaptersByVerse.get(key)??[]),chapter]);
 }
}
export function evidenceFor(chapter:BookChapter){
 const notes=evidenceItems.filter(e=>chapter.related?.includes(e.id));
 const sources=new Map<string,string>();
 for(const [label,href] of [...chapter.sources,...notes.flatMap(n=>n.sources)]){
  if(!sources.has(href))sources.set(href,label);
 }
 return {notes,sources:[...sources],paths:readingPaths.filter(p=>p.evidence.some(id=>chapter.related?.includes(id)))};
}

const plates:Record<string,[string,string]>={
 "salih-and-the-calf":["camel", "A she-camel and her calf beside a desert pool"],
 "salih-and-ali":["niche", "Light falling on an empty prayer niche"],
 "adam-arrow":["raven", "A raven beside freshly turned soil"],
 "hud-trust":["bridle", "A bridle beside a straight road through the hills"],
 "lut-refuge":["door", "An open doorway with a lamp in the courtyard"],
 "three-patient":["cypress", "Three trees in a rainstorm above a valley"],
 "ayyub-and-the-spring":["spring", "A clear spring emerging from rocks"],
 "shuayb-in-the-market":["scales", "A balance and a basket of dates in the market"],
 "dawud-and-the-dispute":["ewes", "A lone ewe and a flock beneath a walled sanctuary"],
 "sulayman-and-the-letter":["hoopoe", "A hoopoe beside a rolled and tied letter"],
 "ilyas-and-the-greeting":["temple", "Ancient columns on a hill beyond a cedar branch"],
 "alyasa-and-the-sign":["olive", "A walking stick beside an arch overlooking an olive grove"],
 "yusuf-shirt":["shirt","A woven shirt beside a well"],
 "musa-road":["road","A winding road between two hills"],
 "water":["river","Palms growing along a river"],
 "night":["night","A campsite beneath a crescent moon"],
 "sacrifice":["mountain","A tree on a mountain overlooking the valley"],
 "ark":["ark","A wooden vessel among high waves"],
 "maryam":["garden","A date palm by a stream"],
 "yahya":["lilies","Three flowers beside water"],
 "mother":["cradle","An empty cradle beside a cloth"],
 "allegiance":["paths","Two paths across the dunes"],
 "companions":["boats","Fishing boats drawn up together on the shore"],
 "mubahalah":["cloak","A green cloth against a distant town"],
 "aaron-at-tabuk":["staff","A staff beside a mountain pass"],
 "hasan-and-the-boat":["scroll","A blank document and an olive branch"],
 "tears-of-yaqub":["cup","A vessel of water in the light of a window"],
 "jawad-and-the-child":["lamp","An oil lamp above a collection of manuscripts"],
 "rida-at-court":["city","A walled city among mountains"],
 "unrecognised":["market","The shaded arcades of a market"],
 "ismail-promise":["desert","An open valley at dusk"]
};
export function plate(chapter:BookChapter){
 const [name,caption]=plates[chapter.id]??["front","An open book in a valley"];
 return {url:"/folio/"+name+".webp",caption};
}

// A theme can point to a completed chapter or an open research question.
export const themes=[
 ["Ṣāliḥ and Thamūd","salih-and-ali"],["Water and thirst","water"],["Migration and exile","musa-road"],["The night before","night"],
 ["The bloodstained shirt","yusuf-shirt"],["The great sacrifice","sacrifice"],
 ["The faithful minority","companions"],["The heads of Yaḥyā and al-Ḥusayn","yahya"],
 ["Children at Karbala","salih-and-the-calf"],["The courts of tyrants","stories/#pharaoh-believer"],
 ["Repentance and redemption","allegiance"],["The tears of the prophets","tears-of-yaqub"],
 ["Divine appointment and guidance","aaron-at-tabuk"]
] as const;
