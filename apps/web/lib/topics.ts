import crossReadings from "./cross-readings.json";
import {extended} from "./expanded";
export const topics = [
  { id: "straight-path", name: "The meaning of Ṣirāṭ al-Mustaqīm", verse: "1:6", aliases: ["straight path", "sirat al mustaqim", "fatiha", "الصراط المستقيم"] },
  { id: "ayat-al-kursi", name: "Ayat al-Kursi", verse: "2:255", aliases: ["ayat ul kursi", "throne verse", "آية الكرسي"] },
  { id: "wilayah", name: "The Verse of Wilayah", verse: "5:55", aliases: ["wilaya", "walayah", "الولاية"] },
  { id: "purification", name: "The Verse of Purification", verse: "33:33", aliases: ["tathir", "tatheer", "cloak", "التطهير"] },
  { id: "thaqalayn", name: "Hadith al-Thaqalayn", verse: "4:59", aliases: ["thaqalain", "two weighty things", "الثقلين"], related: true },
  { id: "mubahilah", name: "Mubahilah", verse: "3:61", aliases: ["mubahala", "mubahalah", "المباهلة"] },
  { id: "ghadir-khumm", name: "Ghadir Khumm", verse: "5:67", aliases: ["ghadir khum", "ghadeer", "غدير خم"], related: true },
  { id: "manzilah", name: "Hadith al-Manzilah", verse: "20:29", aliases: ["manzila", "manzilah", "Tabuk", "حديث المنزلة"], related: true },
  {"id": "saqifah", "name": "Saqifah", "verse": "42:38", "aliases": ["saqifa", "السقيفة", "saqifah"], "related": true},
  {"id": "fadak", "name": "Fadak", "verse": "27:16", "aliases": ["inheritance", "فدك", "fadak"], "related": true},
  {"id": "imamate", "name": "Imamate and divine leadership", "verse": "2:124", "aliases": ["imamah", "الإمامة", "imamate"], "related": true},
  {"id": "succession", "name": "Succession after the Prophet", "verse": "26:214", "aliases": ["family summons", "يوم الدار", "succession"], "related": true},
  {"id": "twelve-successors", "name": "The Twelve Successors", "verse": "5:12", "aliases": ["twelve caliphs", "الخلفاء الاثنا عشر", "twelve-successors"], "related": true},
  {"id": "divine-justice", "name": "Divine justice", "verse": "4:40", "aliases": ["adl", "العدل", "divine-justice"], "related": true},
  {"id": "infallibility", "name": "Prophetic infallibility", "verse": "53:3", "aliases": ["ismah", "العصمة", "infallibility"], "related": true},
  {"id": "occultation", "name": "Occultation and Imam Mahdi", "verse": "28:5", "aliases": ["ghaybah", "الغيبة", "occultation"], "related": true},
  ...[...extended.values()].map(({id,name,verse,question,group})=>({
    id,name,verse,aliases:[question,group,id,...(id==="prophetic-choice"?["succession","Ghadir","Saqifah","خلافة"]:[])],related:true
  })),
  ...crossReadings.map(({id,name,verse})=>({id,name,verse,aliases:[name],related:false})),
];

function searchKey(value: string) {
  return value.normalize("NFD").replace(/[\p{M}\s\p{P}]/gu, "").toLowerCase();
}
export function matchingTopics(query: string, exact = false) {
  const key = searchKey(query);
  return topics.filter(topic => [topic.name, topic.verse, ...topic.aliases].some(name => exact ? searchKey(name) === key : searchKey(name).includes(key)));
}
