import { readEdition, readStudies, type VerseStudy } from "./verse-study";
import crossReadings from "./cross-readings.json";
import { debateFor, originals } from "./debates";
import comparisonSources from "./comparison-sources.json";

const supplements = [
  [
    "manzilah",
    "maani-30-1",
    "Al-Ṣadūq · Maʿānī al-akhbār",
    "Book 1 · Chapter 30 · Report 1",
    "https://thaqalayn.com/hadith/28/1/30/1",
    "Yaḥyā ibn Kathīr|his father|Abū Hārūn al-ʿAbdī|Jābir ibn ʿAbd Allāh",
    "Jābir is asked what the analogy means. The extension beyond death belongs to his attributed answer. The quoted prophetic wording ends earlier."
  ],
  [
    "manzilah",
    "maani-30-2",
    "Al-Ṣadūq · Maʿānī al-akhbār",
    "Book 1 · Chapter 30 · Report 2",
    "https://thaqalayn.com/hadith/28/1/30/2",
    "Jaʿfar ibn Muḥammad ibn ʿUmārah|his father|Abū Khālid al-Kābulī",
    "The response attributed to Imam ʿAlī ibn al-Ḥusayn (peace be upon him) cites Saʿīd ibn al-Musayyib from Saʿd. That embedded citation returns to the Companion in the Sunni versions."
  ],
  [
    "manzilah",
    "bukhari-3706",
    "Ṣaḥīḥ al-Bukhārī",
    "Hadith 3706",
    "https://sunnah.com/bukhari:3706",
    "Shuʿbah|Saʿd|Ibrāhīm ibn Saʿd|Saʿd ibn Abī Waqqāṣ",
    "This short form preserves the analogy without specifying the expedition or the exception. Silence in a shorter version cannot disprove the longer wording."
  ],
  [
    "manzilah",
    "muslim-2404b",
    "Ṣaḥīḥ Muslim",
    "Hadith 2404b",
    "https://sunnah.com/muslim:2404b",
    "Shuʿbah|al-Ḥakam|Muṣʿab ibn Saʿd|Saʿd ibn Abī Waqqāṣ",
    "Tabuk and the exception concerning prophecy occur together. Different sons transmitting from Saʿd still represent one Companion."
  ],
  [
    "mubahilah",
    "uyun-23-1",
    "Al-Ṣadūq · ʿUyūn akhbār al-Riḍā",
    "Volume 1 · Book 2 · Chapter 23 · Report 1 · Third verse",
    "https://thaqalayn.com/hadith/11/2/23/1",
    "Muḥammad ibn ʿAbd Allāh al-Ḥimyarī|his father|al-Rayyān ibn al-Ṣalt",
    "The debate attributes the identification of ʿAlī to Imam al-Riḍā (peace be upon him). His interlocutors take the term to mean the Prophet himself. This preserves an interpretive dispute."
  ],
  [
    "saqifah",
    "bukhari-7219",
    "Ṣaḥīḥ al-Bukhārī",
    "Hadith 7219",
    "https://sunnah.com/bukhari:7219",
    "Maʿmar|al-Zuhrī|Anas ibn Mālik",
    "Anas distinguishes a pledge at Saqīfah from a public pledge at the pulpit. The latter cannot tell us who had a voice in the first meeting."
  ],
  [
    "ghadir-khumm",
    "ibnmajah-116",
    "Sunan Ibn Mājah",
    "Introduction · Hadith 116",
    "https://sunnah.com/ibnmajah:116",
    "Ḥammād ibn Salamah|ʿAlī ibn Zayd ibn Judʿān|ʿAdī ibn Thābit|al-Barāʾ ibn ʿĀzib",
    "The question about priority precedes the declaration. This version names neither 5:67 nor Khumm. Abū Ḥātim would record Ibn Judʿān’s reports but would not rely on him alone.",
    "Darussalam grades this report weak (ḍaʿīf)."
  ],
  [
    "thaqalayn",
    "muslim-2408d",
    "Ṣaḥīḥ Muslim",
    "Hadith 2408d",
    "https://sunnah.com/muslim:2408d",
    "Saʿīd ibn Masrūq|Yazīd ibn Ḥayyān|Zayd ibn Arqam",
    "This variant stresses the Book and gives a narrower answer about household membership. The answer to the visitors belongs to Zayd."
  ]
];

const routes: Record<string,string[]> = {
  "muslim-2404d":["Ḥātim ibn Ismāʿīl|Bukayr ibn Mismār|ʿĀmir ibn Saʿd|Saʿd ibn Abī Waqqāṣ","The third merit identifies the family as a group."],
  "tirmidhi-2999":["Ḥātim ibn Ismāʿīl|Bukayr ibn Mismār|ʿĀmir ibn Saʿd|Saʿd ibn Abī Waqqāṣ","The Arabic chain describes Bukayr as trustworthy (thiqah). That appraisal concerns one transmitter.","Al-Tirmidhī calls the report ḥasan gharīb ṣaḥīḥ in the concluding notice."],
  "muslim-2408a":["Abū Ḥayyān|Yazīd ibn Ḥayyān|Zayd ibn Arqam","Compare the command concerning the Book with the reminder about duties toward the family."],
  "tirmidhi-3788":["al-Aʿmash|ʿAṭiyyah|Abū Saʿīd;al-Aʿmash|Ḥabīb ibn Abī Thābit|Zayd ibn Arqam","Two Companion lines pass through al-Aʿmash. The combined presentation leaves the exact wording of each branch uncertain.","Al-Tirmidhī calls it ḥasan gharīb. Darussalam grades it ṣaḥīḥ."],
  "kafi-1-4-64-4":["Ibn Abī ʿUmayr|ʿUmar ibn Udhaynah|Zurārah|Abū Jaʿfar;Ibn Abī ʿUmayr|ʿUmar ibn Udhaynah|al-Fuḍayl ibn Yasār|Abū Jaʿfar","Two of six named branches are shown. Ibn Udhaynah gathers these accounts from students of the same Imam.","Al-Majlisī, Mirʾāt al-ʿuqūl 3/250, grades it ḥasan. Al-Behbūdī omits it without a reason here."],
  "kafi-1-4-64-1":["Yūnus|Ibn Muskān|Abū Baṣīr|Abū ʿAbd Allāh;Yaḥyā ibn ʿImrān al-Ḥalabī|Ayyūb ibn al-Ḥurr|Abū Baṣīr|Abū ʿAbd Allāh","Both paths converge at Abū Baṣīr. The second refers back to the first text, limiting word-by-word comparison.","Al-Majlisī grades both chains ṣaḥīḥ in Mirʾāt al-ʿuqūl 3/213. Al-Behbūdī also records it as ṣaḥīḥ."],
  "tirmidhi-3713":["Shuʿbah|Salamah ibn Kuhayl|Abū al-Ṭufayl|Abū Sarīḥah or Zayd ibn Arqam","Shuʿbah is uncertain which Companion was named in this route. Treat the alternatives as a single attribution."],
};
export const relationships: Record<string,string> = {
  manzilah:"The Tabuk reports converge on Saʿd. Jābir’s attributed explanation supplies the stronger succession reading. An independent, reliable report placing that extension in the Prophet’s own words would carry more weight.",
  mubahilah:"Muslim 2404d and Tirmidhī 2999 share the same line from Ḥātim to Saʿd. The debate in ʿUyūn assigns a specific role explicitly, but reports a later interpretation. Compare it with an independent account of the event.",
  saqifah:"Bukhārī 7219 separates two pledges. Evidence of later public assent cannot establish the scope of earlier consultation. Look for testimony identifying the participants and procedure.",
  "ghadir-khumm":"Ibn Mājah 116 supports the sequence of the authority argument with a different named Companion, subject to a weak chain. Al-Kāfī supplies the verse connection. An independent report joining both elements would strengthen the inference.",
  thaqalayn:"Muslim 2408a and 2408d share Yazīd and Zayd. Tirmidhī 3788 adds another Companion line. To establish an identical command for both objects, isolate the wording of each branch.",
  purification:"The paths in al-Kāfī converge on Abū Baṣīr. Even a sound chain for inclusion leaves a separate question about exclusion. Look for explicit language defining the group’s limits.",
  wilayah:"Al-Kāfī brings several students together under one transmitter. Multiple students may corroborate an interpretation without establishing separate eyewitness accounts of the occasion."
};
const checked = "2026-12-25";
export function enrich(study: VerseStudy) {
  if (!study.edition || study.guide) return;
  for (const [topic,id,work,locator,url] of supplements) {
    if (topic!==study.id || study.references.some(r=>r.id===id||r.url===url)) continue;
    const shia=url.startsWith("https://thaqalayn.com/");
    study.references.push({id,work,locator,url,checked,question:work,tradition:shia?"Twelver Shia":"Sunni",edition:shia?"Thaqalayn · Supplement":"Sunnah.com · Supplement"});
  }
  // Add individually inspected cross-study records to the reader only.
  // No supplementary witness changes the original catalogue or its permissions.
  const decision=originals.get(study.id);
  if (decision?.digest===study.edition.digest) {
    for (const [id,reference] of Object.entries(comparisonSources)) {
      if (decision.refs.includes(id) && !study.references.some(r=>r.id===id || r.url===reference.url)) {
        study.references.push({id,...reference,question:reference.work,checked:"2026-12-26"});
      }
    }
  }
  const reading=crossReadings.find(d=>d.id===study.id && d.digest===study.edition?.digest);
  for (const ref of study.references) {
    if(reading && ref.id===reading.refs[0])ref.note=reading.sunni;
    if(reading && ref.id===reading.refs[1])ref.note=reading.shia;
    // Verified alternate locators in the same editions. Preserve the published catalogue
    // and its digest. The treebank endpoint for 53:3 currently opens 1:1.
    if (ref.id === "grammar-infallibility" && ref.url === "https://corpus.quran.com/treebank.jsp?chapter=53&verse=3") {
      ref.url = "https://corpus.quran.com/grammar.jsp?chapter=53&verse=3";
      ref.locator = "53:3 · Grammar (إعراب)";
      ref.checked = checked;
    }
    if (ref.id === "muslim-1759a" && ref.url === "https://sunnah.com/muslim:1759a") {
      ref.url = "https://sunnah.com/muslim/32/61";
      ref.checked = checked;
    }
    if (study.id==="mubahilah" && ref.id === "muslim-2404d" && ref.url === "https://sunnah.com/muslim:2404d") {
      ref.url = "https://sunnah.com/muslim/44/50";
      ref.checked = checked;
    }
    if (ref.id === "bukhari-7222" && ref.url === "https://sunnah.com/bukhari:7222") {
      ref.url = "https://sunnah.com/bukhari/93/82";
      ref.locator = "Hadith 7222–7223 · Book 93 · Report 82";
      ref.checked = "2026-12-26";
    }
    const row=supplements.find(r=>r[1]===ref.id);
    const info=row?.slice(5) ?? routes[ref.id];
    if(info) ref.transmission={routes:info[0].split(";").map(s=>s.split("|")),note:info[1],checked};
  }
}
export function publishedStudies(data: {studies:unknown; editions?:unknown}) {
  const index = readStudies(data.studies);
  const notes = Array.isArray(data.editions) ? data.editions.map(readEdition) : [];
  for (const s of index) {
    s.edition = notes.find(e => e.id === s.id && e.verse === s.surah+":"+s.ayah);
    enrich(s);
  }
  return index;
}

export function grade(id:string) {
  const extra:Record<string,string>={
    "ahmad-883":"Darussalam grades the family succession report weak in this edition.",
    "ahmad-1371":"Darussalam grades this report weak, citing the unknown standing of Rabīʿah ibn Nājidh.",
    "kafi-126-1":"Al-Majlisī, Mirʾāt al-ʿuqūl 6/203, grades it ṣaḥīḥ. Al-Behbūdī’s omission gives no reason here.",
    "kafi-130-5":"Al-Majlisī, Mirʾāt al-ʿuqūl 6/267, grades it majhūl (uncertain standing).",
    "kafi-80":"Al-Majlisī, Mirʾāt al-ʿuqūl 4/33, reports an uncertain or weak chain according to the common view.",
    "kafi-80-5":"Al-Majlisī, Mirʾāt al-ʿuqūl 4/39, grades it majhūl (uncertain standing).",
    "tirmidhi-3712":"Darussalam grades this report ḥasan in the linked edition.",
  };
  return extra[id] ?? routes[id]?.[2] ?? supplements.find(r=>r[1]===id)?.[7];
}


// A verdict counts only when its revision, assessment and cited records still match.
export function totals(studies:VerseStudy[]){
  const active=studies.filter(study=>debateFor(study)).length;
  return {studies:studies.length,active,pending:studies.length-active};
}
