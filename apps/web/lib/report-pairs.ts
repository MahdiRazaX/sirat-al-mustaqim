import {evidenceKey} from "./evidence-search";
import {topics} from "./topics";

// Selected edition locators, checked 2026-12-26 and 2026-12-27. These are thematic links,
// not an assertion that both records transmit a single underlying report.
const pairs=[
  ["Intention","intentions deeds actions النية نية الأعمال","bukhari:1","Al-Kāfī","2/1/43/1","context-2-177"],
  ["Seeking knowledge","learning teacher العلم طلب العلم","muslim:2699a","Al-Kāfī","1/2/1/1","context-16-44"],
  ["Prayer","salah worship الصلاة العبادة","bukhari:8","Al-Kāfī","3/4/1/1","context-1-5"],
  ["Mercy","compassion رحمة الرحمة","bukhari:6013","Al-Kāfī","2/1/34/1","divine-justice"],
  ["Supplication","prayer dua الدعاء دعاء","bukhari:1145","Al-Kāfī","2/2/59/2","context-2-186"],
  ["Charity and zakat","alms giving الزكاة صدقة","bukhari:1417","Al-Kāfī","3/5/1/1","context-2-177"],
  ["Injustice","oppression justice ظلم الظلم العدل","muslim:2577a","Al-Kāfī","2/1/136/5","context-4-135"],
  ["The opening prayer","Fatiha guidance الفاتحة الصراط","muslim:395a","Maʿānī al-Akhbār","28/1/22/3","straight-path"],
  ["Ayat al-Kursi","throne verse الكرسي","muslim:810","Al-Kāfī","8/1/143/1","ayat-al-kursi"],
  ["The two weighty things","Thaqalayn thaqalain Quran family الثقلين","muslim:2408a","Maʿānī al-Akhbār","28/1/33/1","thaqalayn"],
  ["Holding fast","thaqalayn Quran family الثقلين","tirmidhi:3788","Muʿjam al-Aḥādīth al-Muʿtabara","9/2/5/12","thaqalayn"],
  ["Ghadir Khumm","wilayah Ali mawla غدير الغدير مولى علي","tirmidhi:3713","Al-Amālī","29/1/26/2","ghadir-khumm"],
  ["The household and the cloak","purification ahl al bayt الكساء أهل البيت التطهير","muslim:2424","Al-Kāfī","1/4/64/1","purification"],
  ["The position of Aaron","manzilah moses Ali Tabuk المنزلة هارون","bukhari:4416","Maʿānī al-Akhbār","28/1/30/1","manzilah"],
  ["Fadak","Fatima inheritance فدك فاطمة الميراث","bukhari:4240","Al-Kāfī","1/4/130/5","fadak"],
  ["Twelve leaders","successors imams caliphs اثنا عشر الأئمة","muslim:1821a","Al-Kāfī","1/4/126/18","twelve-successors"],
  ["The Prophet and al-Ḥusayn","Hussein Husain Husayn Karbala الحسين حسين كربلاء","tirmidhi:3775","Kāmil al-Ziyārāt","24/2/14/11","kufa-court"],
  ["Ablution and the feet","wudu washing wiping الوضوء المسح","bukhari:159","Tahdhīb al-aḥkām","41/1/4/28","wudu-feet"],
  ["The Mahdi","occultation ghayba المهدي الغيبة","abudawud:4284","Al-Kāfī","1/4/80/1","occultation"]
] as const;
const names:Record<string,string>={bukhari:"Ṣaḥīḥ al-Bukhārī",muslim:"Ṣaḥīḥ Muslim",abudawud:"Sunan Abī Dāwūd",tirmidhi:"Jāmiʿ al-Tirmidhī"};
export function reportPairs(query=""){
  const terms=evidenceKey(query).split(" ");
  return pairs.flatMap(([title,aliases,sunni,book,shia,study])=>{
    const [work,id]=sunni.split(":");
    const topic=topics.find(t=>t.id===study)!;
    const key=evidenceKey([title,aliases,sunni,names[work],book,shia,topic.name,topic.verse,...topic.aliases].join(" "));
    if(!terms.every(term=>key.includes(term)))return [];
    return [{title,topic,sunni:names[work]+" "+id,shia:book+" "+shia,
      sunniURL:"https://sunnah.com/"+sunni,shiaURL:"https://thaqalayn.com/hadith/"+shia}];
  });
}
