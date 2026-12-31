// Identity comparison of two published calendar collections, not a second historical witness.
// Explicit pairs prevent matching different anniversaries solely by a shared day.
import {observances as annual} from "./observances";
import {observances as readings} from "./prophet-observances";

type Relation="same occasion"|"different date"|"combined record"|"named night";
const mapping:Record<string,string>={
 "karbala-arrival":"karbala-arrival", "karbala-water":"karbala-water", ashura:"ashura", "sajjad-death":"sajjad-passing",
 "hasan-death-7":"hasan-passing", "kazim-birth":"kadhim-birth", "rida-death":"rida-passing", arbain:"arbaeen",
 "prophet-death":"prophet-hasan", "hasan-death-28":"prophet-hasan", "askari-death":"askari-passing", "hijra-arrival":"hijrah",
 "mawlid-12":"prophet-birth", "mawlid-17":"prophet-birth", "sadiq-birth":"sadiq-birth", "fatimiyya-notice":"fatima-rabi",
 "askari-birth":"askari-birth", "masuma-death":"masuma-passing", "zaynab-birth":"zaynab-birth",
 "fatimiyya-1":"fatima-jumada-awwal", "fatimiyya-2":"fatima-jumada-thani", "umm-banin-death":"umm-banin", "fatima-birth":"fatima-birth",
 "baqir-birth":"baqir-birth", "hadi-birth-rajab":"hadi-birth", "hadi-death":"hadi-passing", "jawad-birth":"jawad-birth", "ali-birth":"ali-birth",
 "zaynab-death":"zaynab-passing", "kazim-death":"kadhim-passing", mabath:"mabath", "husayn-birth":"husayn-birth", "abbas-birth":"abbas-birth",
 "sajjad-birth":"sajjad-birth", "mahdi-birth":"mahdi-birth", "ramadan-start":"ramadan", "khadija-death":"khadija-passing",
 "hasan-birth":"hasan-birth", badr:"badr", "qadr-19":"qadr-19", "ali-wounded":"ali-wounding", "qadr-21":"qadr-21",
 "ali-death":"ali-passing", "qadr-23":"qadr-23", "eid-fitr":"eid-fitr", baqi:"baqi", "sadiq-death":"sadiq-passing",
 "rida-birth":"rida-birth", "baqir-death":"baqir-passing", "husayn-departure":"husayn-departure", arafah:"arafah",
 "muslim-aqil":"muslim-hani", "eid-adha":"eid-adha", "hadi-birth-hijjah":"hadi-birth-dhul-hijjah", ghadir:"ghadir", mubahalah:"mubahilah"
};
type SourceNote={text:string;href:string;locator:string};
const birthSources:SourceNote[]=[
 {text:"Subḥānī contrasts the 12th and 17th, presenting the latter as the better-known Shia date. His discussion is a later historical argument, not a record of the birth.",href:"https://al-islam.org/message-jafar-subhani/chapter-5-birth-prophet",locator:"The Message, ch. 5, Year, Month and Date of Birth; Which of the Two Versions is Correct?"},
 {text:"Al-Kulaynī’s chapter introduction records the 12th and Friday, illustrating variation inside Twelver literature itself. This is introductory chronology, not a numbered transmission with its own chain. The digital record shows it was not selected by al-Behbūdī.",href:"https://thaqalayn.net/hadith/1/4/111/0",locator:"Al-Kāfī, 1/4/111/0 (chapter notice), Thaqalayn digital edition"},
 {text:"Abū Qatādah’s report associates the birth and reception of revelation with Monday; it supplies neither a date of the month nor a year. It cannot settle 12 versus 17 by itself.",href:"https://sunnah.com/muslim:1162e",locator:"Ṣaḥīḥ Muslim 1162e, book 13, report 256"}
];
const fatimaSources:SourceNote[]=[
 {text:"The shrine announces remembrance on 7 Rabīʿ II 1441 AH, describing it as the first account.",href:"https://alkafeel.net/news/index?id=9615&lang=en",locator:"Al-ʿAbbās Shrine news 9615, opening paragraph"},
 {text:"The second notice records the procession on 8 Rabīʿ II 1441 AH. The two reports describe the same commemorative context, not two independent historical witnesses or proof of two annual death dates.",href:"https://alkafeel.net/news/index?id=9618&lang=en",locator:"Al-ʿAbbās Shrine news 9618, opening paragraph"}
];
const hasanSource:SourceNote={text:"I.M.A.M. documents both 7 and 28 Ṣafar as community observances. The article offers explanations for variation, not a chain-based adjudication of the precise date.",href:"https://imam-us.org/why-are-there-varying-dates-for-some-islamic-events",locator:"13 January 2021, opening example"};
const exceptions:Record<string,{relation:Relation;note:string;sources?:SourceNote[]}>={
 "mawlid-12":{relation:"different date",note:"The reading records 12 Rabīʿ I; the annual record observes 17 Rabīʿ I. Preserve both, and do not assign either weekday to a calculated date.",sources:birthSources},
 "mawlid-17":{relation:"same occasion",note:"The annual calendar and this reading agree on 17 Rabīʿ I. The 12 Rabīʿ I reading remains a separate variant; agreement here is not independent attestation.",sources:birthSources},
 "fatimiyya-notice":{relation:"different date",note:"The reading records the shrine’s 7 Rabīʿ II notice. The annual record lists 8 Rabīʿ II. The documented procession on the 8th is not by itself evidence for another death date.",sources:fatimaSources},
 "prophet-death":{relation:"combined record",note:"The annual card combines remembrance of the Prophet and Imam al-Ḥasan. The reading singles out the Prophet. These are distinct people and events."},
 "hasan-death-28":{relation:"combined record",note:"This reading singles out Imam al-Ḥasan in the combined annual card. The 7 Ṣafar entry is a separate observance.",sources:[hasanSource]},
 "hasan-death-7":{relation:"same occasion",note:"The annual and reading records agree on this observance of 7 Ṣafar; a separate 28 Ṣafar reading is preserved.",sources:[hasanSource]},
 "muslim-aqil":{relation:"combined record",note:"The annual card remembers Muslim ibn ʿAqīl and Hānī ibn ʿUrwah; the reading singles out Muslim ibn ʿAqīl."},
};
for(const id of ["qadr-19","qadr-21","qadr-23"])exceptions[id]={relation:"named night",note:"The daytime number identifies the named Hijri night. The annual calendar displays its starting evening; compare the time-zone and moon-sighting notes, not just the Gregorian date."};

export type CalendarConnection={readingId:string;readingTitle:string;readingDate:string;annualId:string;annualTitle:string;annualRule:string;relation:Relation;note:string;sources:SourceNote[]};
export const calendarConnections:CalendarConnection[]=readings.map(r=>{
 const a=annual.find(x=>x.id===mapping[r.id]);
 if(!a)throw new Error("Missing calendar identity: "+r.id);
 const date=r.day+" "+(["Muḥarram","Ṣafar","Rabīʿ I","Rabīʿ II","Jumādā I","Jumādā II","Rajab","Shaʿbān","Ramaḍān","Shawwāl","Dhū al-Qaʿdah","Dhū al-Ḥijjah"][r.month-1]);
 const e=exceptions[r.id];
 return {readingId:r.id,readingTitle:r.title,readingDate:date,annualId:a.id,annualTitle:a.title,annualRule:a.rule,relation:e?.relation??"same occasion",note:e?.note??"Both collections identify this occasion. Their links do not establish an independent date witness.",sources:e?.sources??[]};
});
export const annualConnections=(id:string)=>calendarConnections.filter(c=>c.annualId===id);
export const readingConnection=(id:string)=>calendarConnections.find(c=>c.readingId===id);
export const calendarCoverage={annual:annual.length,reading:readings.length,matchedAnnual:new Set(calendarConnections.map(c=>c.annualId)).size,differentDates:calendarConnections.filter(c=>c.relation==="different date").length};
