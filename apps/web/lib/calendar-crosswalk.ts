// Identity comparison of two published calendar collections, not a second historical witness.
// Explicit pairs prevent matching different anniversaries solely by a shared day.
import {observances as annual} from "./observances";
import {observances as readings} from "./prophet-observances";

type Relation="same occasion"|"different date"|"combined record"|"named night";
const mapping:Record<string,string>={
 "masjid-nabi":"masjid-nabi","ali-fatima":"ali-fatima","mecca":"mecca","uhud":"uhud","hamza":"hamza",
 "jamal":"jamal","nahrawan":"nahrawan","jawad-passing":"jawad-passing",
 "minor-occultation":"minor-occultation","major-occultation":"major-occultation",
 "rajab-white-13":"rajab-white-13","rajab-white-14":"rajab-white-14","rajab-white-15":"rajab-white-15",
 "first-revelation":"first-revelation","dahw-al-ard":"dahw-al-ard",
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
// All locators below refer to the linked digital editions, with named grades as displayed.
const whiteDaysSources:SourceNote[]=[
 {text:"Abū Dharr reports the three numbered lunar days through Mūsā b. Ṭalḥah, Yaḥyā b. Sām and al-Aʿmash. Darussalam grades this report ḥasan on the digital edition.",href:"https://sunnah.com/nasai/22/335",locator:"Sunan al-Nasāʾī 2424 · book 22, report 335"},
 {text:"The report from Qatādah b. Milḥān gives the same days via his son and a different named route; al-Albānī grades it ṣaḥīḥ. Distinct named witnesses are not a complete demonstration of transmission independence.",href:"https://sunnah.com/abudawud/14/137",locator:"Sunan Abī Dāwūd 2449 · book 14, report 137"},
 {text:"Al-Ḥalabī’s report from Imam al-Ṣādiq describes a monthly schedule of two Thursdays and a Wednesday and invokes Quran 6:160. Al-Majlisī grades it ḥasan (Mirʾāt 6/257); al-Behbūdī did not select it. It does not specify the three numbered days.",href:"https://thaqalayn.com/hadith/4/2/13/6",locator:"Al-Kāfī 4/2/13/6"},
 {text:"The contemporary Twelver legal compilation lists both monthly schedules and Rajab/Shaʿbān separately. This records the jurist’s view; it is not early historical attestation, an independent isnād or an instruction from this website.",href:"https://www.sistani.org/english/book/48/2299/",locator:"Sistani, Islamic Laws, ruling 1716, items 1–3"}
];
const missionSource:SourceNote={text:"The report attributed to Imam al-Kāẓim via Sahl b. Ziyād and unnamed people dates the sending of Muḥammad to 27 Rajab. Al-Majlisī grades it weak according to the prevalent view (Mirʾāt 6/365); not selected by al-Behbūdī. It does not specify the first Quranic verses.",href:"https://thaqalayn.com/hadith/4/2/63/2",locator:"Al-Kāfī 4/2/63/2"};
const revelationSources:SourceNote[]=[
 missionSource,
 {text:"The report from al-Ḥasan b. Rāshid attributed to Imam al-Ṣādiq likewise concerns the mission, not the calendar day on which al-ʿAlaq was first recited. Al-Majlisī grades it weak (Mirʾāt 6/364); not selected by al-Behbūdī.",href:"https://thaqalayn.com/hadith/4/2/63/1",locator:"Al-Kāfī 4/2/63/1"},
 {text:"ʿĀʾishah’s account via ʿUrwah and al-Zuhrī describes the episode in Ḥirāʾ and the opening of al-ʿAlaq. This Ṣaḥīḥ collection report gives no calendar day.",href:"https://sunnah.com/bukhari:3",locator:"Ṣaḥīḥ al-Bukhārī 3 · book 1, report 3"},
 {text:"Subḥānī discusses the 27 Rajab mission tradition and different accounts of the descent of the Quran, including the distinction between a total and gradual revelation and the possibility of a mission preceding the first verses. These are later interpretive reconciliations, not another early witness.",href:"https://al-islam.org/ar/message-jafar-subhani/chapter-12-first-revelation",locator:"The Message, ch. 12, first section and replies on the timing of revelation"}
];
const mahdiParallel:SourceNote={text:"Umm Salamah’s report through Saʿīd b. al-Musayyib concerns the Mahdī’s descent from Fāṭimah. Al-Albānī grades it ṣaḥīḥ. It gives neither of the occultation dates, a list of deputies, nor the identity of al-ʿAskarī’s son.",href:"https://sunnah.com/abudawud/38/6",locator:"Sunan Abī Dāwūd 4284 · book 38, report 6"};
const uhudSources:SourceNote[]=[
 {text:"Al-ʿAskarī dates the encounter to 15 Shawwāl, but in the following account places the day after the return from Uḥud on 8 Shawwāl. This is an internal chronological tension in the linked edition, not evidence of a deliberate alteration.",href:"https://al-islam.org/role-holy-imams-revival-religion-vol-3-sayyid-murtadha-al-askari/migration-medina",locator:"The Role of Holy Imams, vol. 3 · Migration to Medina, Uḥud account and following account"},
 {text:"Al-Jibouri gives 7 Shawwāl 3 AH. The later histories offer conflicting dates; their sources and print editions would need to be collated before adjudication.",href:"https://al-islam.org/muhammad-yasin-t-al-jibouri/prophet-madina-622-ad",locator:"Muhammad · The Prophet in Madina · Uḥud section"},
 {text:"Jaʿfar b. ʿAmr b. Umayyah transmits Waḥshī's recollection of Ḥamzah's death. Collection attribution: Ṣaḥīḥ al-Bukhārī; no numbered month-day is provided.",href:"https://sunnah.com/bukhari:4072",locator:"Ṣaḥīḥ al-Bukhārī 4072 · al-Maghāzī, chapter on Ḥamzah"}
];
const exceptions:Record<string,{relation:Relation;note:string;sources?:SourceNote[]}>={
 "masjid-nabi":{relation:"same occasion",note:"The 18 Rabīʿ I commemoration is not independently established as the exact foundation date. Distinguish the migration, the mosque at Qubāʾ and the later foundation in Medina.",sources:[
  {text:"The crescent committee's published notice names 18 Rabīʿ I in the first Hijri year. This documents the observance, not a chain of historical transmission.",href:"https://imam-us.org/the-crescent-moon-of-the-month-of-rabi-al-awwal-1448-a-h",locator:"I.M.A.M., Rabīʿ I 1448 AH · events list, 18 Rabīʿ I"},
  {text:"Anas's account describes a stay of fourteen nights and the subsequent arrangements for the mosque on land belonging to Banū al-Najjār. Collection attribution: Ṣaḥīḥ al-Bukhārī. The account does not specify the absolute lunar day.",href:"https://sunnah.com/bukhari:428",locator:"Ṣaḥīḥ al-Bukhārī 428 · Kitāb al-Ṣalāh, chapter 48"}]},
 "ali-fatima":{relation:"same occasion",note:"Preserve the first-day annual observance alongside the sixth-day historical alternative. Marriage, the gift and the later family narrative are different propositions.",sources:[
  {text:"Al-Qummī attributes the first-day date to al-Ṭūsī's Miṣbāḥ al-Mutahajjid and reports a sixth-day alternative. This is a later quotation of the work; its underlying edition and chain have not been independently collated here.",href:"https://al-islam.org/house-sorrows-life-sayyidah-fatimah-al-zahra-and-her-grief-shaykh-abbas-qummi/chapter-2-some-virtues",locator:"House of Sorrows, ch. 2, concluding paragraph and note 21"},
  {text:"ʿAlī's account comes through Ibn ʿAbbās, ʿIkrimah, Ayyūb and Ḥammād. It concerns a gift before consummation, not a wedding date. Darussalam grades the report ṣaḥīḥ.",href:"https://sunnah.com/nasai:3375",locator:"Sunan al-Nasāʾī 3375 · book 26, report 180 (English serial 3377)"}]},
 "mecca":{relation:"same occasion",note:"The twentieth is the commemorated date in the later narrative. The Sunni report independently witnesses Ramadan, not the day; a full date-variant collation remains open.",sources:[
  {text:"Al-Jibouri dates the conquest to 20 Ramadan 8 AH. This is a later biographical account, not a separately graded early transmission.",href:"https://al-islam.org/printpdf/book/export/html/17011#page=174",locator:"Muhammad · PDF viewer p. 174, conquest account"},
  {text:"Ibn ʿAbbās's report via ʿUbayd Allāh b. ʿAbd Allāh and al-Zuhrī names Ramadan. Al-Zuhrī also mentions Ibn al-Musayyab; the two statements meet in al-Zuhrī's transmission. Collection attribution: Ṣaḥīḥ al-Bukhārī. Neither establishes the twentieth.",href:"https://sunnah.com/bukhari:4275",locator:"Ṣaḥīḥ al-Bukhārī 4275 · al-Maghāzī, chapter 47"}]},
 "uhud":{relation:"same occasion",note:"The annual date, 15 Shawwāl, and the seventh-day alternative are not equivalent historical claims. The two Uḥud and Ḥamzah cards share one date investigation.",sources:uhudSources},
 "hamza":{relation:"same occasion",note:"The annual remembrance follows the Uḥud calendar date. It shares one date investigation with the Uḥud card; the report of Ḥamzah’s death is a separate proposition and does not settle 7 versus 15 Shawwāl.",sources:uhudSources},
 "jamal":{relation:"same occasion",note:"The annual date is 10 Jumādā I 36 AH. The second lunar month of Jumādā is named by other historical accounts; the reports of the conflict do not necessarily establish its date.",sources:[
  {text:"The Alavi Shrine account names 10 Jumādā I 36 AH. It is a modern presentation rather than an independent eyewitness.",href:"https://en.imamali.net/1770/the-first-rebellion-against-imam-ali-peace-be-upon-him/",locator:"The First Rebellion Against Imam Ali · 1 November 2025, opening paragraph"},
  {text:"This later Sunni historical compilation cites Khalīfah b. Khayyāṭ through Qatādah for the middle of Jumādā II, and al-Ṭabarī through al-Wāqidī for 10 Jumādā II. These are reported attributions in a secondary source; the underlying original editions and transmission grades still need collation.",href:"https://mahajjah.com/wp-content/uploads/2015/05/Battle-of-Jamal-14-04-2025.pdf#page=95",locator:"Battle of Jamal · 2025 PDF viewer p. 95, date alternatives"},
  {text:"Abū Maryam ʿAbd Allāh b. Ziyād relates the address by al-Ḥasan and ʿAmmār in Kufa, preserving both respect for ʿĀʾishah and the demand for obedience to God. Collection attribution: Ṣaḥīḥ al-Bukhārī. This does not date the battle or settle every disputed historical claim.",href:"https://sunnah.com/bukhari:7100",locator:"Ṣaḥīḥ al-Bukhārī 7100 · Kitāb al-Fitan, chapter 18"}]},
 "nahrawan":{relation:"same occasion",note:"The annual date follows a 9 Ṣafar 38 AH account. Distinguish the year variant, the day, and the reported religious disagreement.",sources:[
  {text:"The Twelver historical survey gives 9 Ṣafar 38 AH; this is a later chronology with a footnote, not an independently graded early report.",href:"https://al-islam.org/shia-islam-belief-system-leadership-and-history/62-caliphate",locator:"Section 6.2, The Caliphate · Battle of Nahrawan, note 26"},
  {text:"Ibn Kathīr reports that the event is placed in 37 AH but favours 38 AH alongside al-Ṭabarī. The digital translation shows the difference in year, not an exact lunar day.",href:"https://kutub.io/en/book/30097/3667",locator:"Al-Bidāyah wa-al-Nihāyah · Kutub digital edition, vol. 7, p. 521"},
  {text:"ʿAlī's report distinguishes what he attributes to the Prophet from his own statements. Its description of the Khārijites is not a date statement. Collection attribution: Ṣaḥīḥ Muslim.",href:"https://sunnah.com/muslim:1066a",locator:"Ṣaḥīḥ Muslim 1066a · Kitāb al-Zakāh, chapter 48"}]},
 "jawad-passing":{relation:"different date",note:"The dedicated reading is specifically the 29 Dhū al-Qaʿdah variant. The annual rule remains the final day of the month, which can be 29 or 30; the calculated display does not adjudicate what day fell in 220 AH.",sources:[
  {text:"The later Brief History specifies 29 Dhū al-Qaʿdah 220 AH and attributes poisoning to the caliph. Its date and causal claim are not independently established by this reading.",href:"https://al-islam.org/brief-history-fourteen-infallibles/eleventh-infallible-ninth-imam",locator:"The Eleventh Infallible, The Ninth Imam · Death"},
  {text:"The Arabic chapter notice in al-Kāfī says the end of Dhū al-Qaʿdah, 220 AH. It does not specify 29. This is an unchained introduction; al-Behbūdī did not select it.",href:"https://thaqalayn.com/hadith/1/4/122/0",locator:"Al-Kāfī 1/4/122/0 · chapter notice"},
  {text:"The Sunni biographical historian al-Khaṭīb preserves contrasting dates through Muḥammad b. Sinān and Ibn Saʿd, 6 and 5 Dhū al-Ḥijjah in 220 AH respectively. Neither route has a named grade in the linked text; the two accounts differ and do not corroborate the final day of the preceding month.",href:"https://www.ihyaussunnah.co.uk/kutub/tarikh-baghdad/207",locator:"Tārīkh Baghdād, Arabic digital section 207, entry immediately before no. 998, concluding notices"},
  {text:"Louis Medoff's modern historical survey places the death in Dhū al-Qaʿdah 220 AH, and notes al-Mufīd's doubt about the evidence for poisoning by Umm al-Faḍl. The month and cause are distinct claims.",href:"https://www.iranicaonline.org/articles/mohammad-al-jawad/",locator:"Moḥammad al-Jawād, 2016 · final paragraphs before bibliography"}]},
 "minor-occultation":{relation:"same occasion",note:"The annual ninth is the commemorative date following the reported death on 8 Rabīʿ I 260 AH. It is not independently established as the exact start of the deputation. The following reports concern different propositions.",sources:[
  {text:"The Arabic chapter introduction dates Imam al-ʿAskarī’s death to Friday, the eighth of Rabīʿ I 260. It is an unchained chronological notice, not a numbered transmission independently graded; the edition records it as not selected by al-Behbūdī.",href:"https://thaqalayn.com/hadith/1/4/124/0",locator:"Al-Kāfī 1/4/124/0 · chapter notice"},
  {text:"An account attributed to Imam al-ʿAskarī through Abū Ghānim, Muḥammad b. Aḥmad al-Madāʾinī and Jaʿfar b. Muḥammad b. Mālik predicts division in 260 AH; the following narrative describes factions after his death. No named grade is shown. It does not establish the ninth as an exact start date.",href:"https://thaqalayn.com/hadith/39/2/36/18",locator:"Ibn Bābawayh, Kamāl al-Dīn 39/2/36/18"},
  {text:"The report through ʿUbayd b. Zurārah from Imam al-Ṣādiq speaks of two occultations. Al-Majlisī grades the route weak or unknown (Mirʾāt 4/47); al-Behbūdī did not select it. It gives no absolute date.",href:"https://thaqalayn.com/hadith/1/4/80/12",locator:"Al-Kāfī 1/4/80/12"},
  mahdiParallel]},
 "major-occultation":{relation:"same occasion",note:"The two calendar records agree on the annual day, not the historical year: 329 and 328 AH occur in the Arabic witnesses below. The date statement and the reported final letter are distinct evidence.",sources:[
  {text:"Al-Ṭūsī transmits through Ibn Bābawayh, Ṣāliḥ b. Shuʿayb and Aḥmad b. Ibrāhīm b. Mukhallad. The account of Ibn Bābawayh’s father’s death closes with the mid-Shaʿbān 329 date for al-Samarrī. The narration is dated 339 AH; no named grade is displayed.",href:"https://thaqalayn.com/hadith/27/1/46/5",locator:"Al-Ṭūsī, Kitāb al-Ghaybah 27/1/46/5 · H364"},
  {text:"The next report, through Ibn Bābawayh and al-Ḥasan b. Aḥmad al-Mukattib, attributes a final letter to the Imam. It says not to appoint a successor and anticipates death after six days. The letter does not give an absolute year; no named grade is displayed.",href:"https://thaqalayn.com/hadith/27/1/46/6",locator:"Al-Ṭūsī, Kitāb al-Ghaybah 27/1/46/6 · H365"},
  {text:"The Arabic pagination gives mid-Shaʿbān 328, followed by the same al-Mukattib letter account. This is a later textual witness, not a new independent eyewitness or evidence of deliberate alteration. A comparison of print editions and manuscripts is still needed.",href:"https://najafdesertlibrary.com/book/%D8%A5%D8%B9%D9%84%D8%A7%D9%85-%D8%A7%D9%84%D9%88%D8%B1%D9%89-%D8%A8%D8%A3%D8%B9%D9%84%D8%A7%D9%85-%D8%A7%D9%84%D9%87%D8%AF%D9%89/v/2/p/260",locator:"Al-Ṭabrisī, Iʿlām al-Warā, vol. 2, p. 260 · Najaf Desert Library"},
  mahdiParallel]},
 "first-revelation":{relation:"same occasion",note:"This annual card and its reading retain the commemoration. The separate Mabʿath card is about the mission, while the first Quranic verses are a distinct chronological proposition. The evidence does not conclusively date both to 27 Rajab.",sources:revelationSources},
 "mabath":{relation:"same occasion",note:"The annual event names the mission on 27 Rajab. Compare the first-revelation reading separately; shared report references are not independent attestations.",sources:revelationSources},
 "dahw-al-ard":{relation:"same occasion",note:"The annual observance and reading agree on 25 Dhū al-Qaʿdah. The date, the first sanctuary, and the spreading of the earth are separate claims.",sources:[
  {text:"Al-Riḍā is reported through Muḥammad b. ʿAbd Allāh al-Ṣayqal, Ḥamdān b. al-Naḍr, Yūsuf al-Sukht and Sahl b. Ziyād. The report associates several events with the date. Al-Majlisī marks it weak (Mirʾāt 16/366 as displayed); al-Behbūdī did not select it.",href:"https://thaqalayn.com/hadith/4/2/63/4",locator:"Al-Kāfī 4/2/63/4"},
  {text:"The earlier report in the chapter connects the House to the twenty-fifth. It too travels through Sahl b. Ziyād; the downstream route differs and includes unnamed transmitters. Al-Majlisī grades it weak according to the prevalent view (Mirʾāt 6/365). It does not independently affirm all the events listed in report 4.",href:missionSource.href,locator:"Al-Kāfī 4/2/63/2"},
  {text:"Abū Dharr's report in Muslim names the sacred mosque first and al-Aqṣā second, with forty years between them. Its branches unite at al-Aʿmash. Collection attribution: Ṣaḥīḥ Muslim. It does not date the spreading of the earth.",href:"https://sunnah.com/muslim:520a",locator:"Ṣaḥīḥ Muslim 520a · book 5, report 1"},
  {text:"This later legal compilation lists 25 and 29 Dhū al-Qaʿdah among recommended days; it is evidence of a juristic position rather than historic chronology.",href:"https://www.sistani.org/english/book/48/2299/",locator:"Sistani, Islamic Laws, ruling 1716, item 6"}]},
 "mawlid-12":{relation:"different date",note:"The reading records 12 Rabīʿ I; the annual record observes 17 Rabīʿ I. Preserve both, and do not assign either weekday to a calculated date.",sources:birthSources},
 "mawlid-17":{relation:"same occasion",note:"The annual calendar and this reading agree on 17 Rabīʿ I. The 12 Rabīʿ I reading remains a separate variant; agreement here is not independent attestation.",sources:birthSources},
 "fatimiyya-notice":{relation:"different date",note:"The reading records the shrine’s 7 Rabīʿ II notice. The annual record lists 8 Rabīʿ II. The documented procession on the 8th is not by itself evidence for another death date.",sources:fatimaSources},
 "prophet-death":{relation:"combined record",note:"The annual card combines remembrance of the Prophet and Imam al-Ḥasan. The reading singles out the Prophet. These are distinct people and events."},
 "hasan-death-28":{relation:"combined record",note:"This reading singles out Imam al-Ḥasan in the combined annual card. The 7 Ṣafar entry is a separate observance.",sources:[hasanSource]},
 "hasan-death-7":{relation:"same occasion",note:"The annual and reading records agree on this observance of 7 Ṣafar; a separate 28 Ṣafar reading is preserved.",sources:[hasanSource]},
 "muslim-aqil":{relation:"combined record",note:"The annual card remembers Muslim ibn ʿAqīl and Hānī ibn ʿUrwah; the reading singles out Muslim ibn ʿAqīl."},
};
for(const day of [13,14,15])exceptions["rajab-white-"+day]={
 relation:"same occasion",note:"This is one of the three Rajab White Days. The numbered days are a general monthly pattern in the Sunni reports; the Twelver monthly schedule and the later legal treatment are compared below. All three date cards share this research, not independent confirmations.",sources:whiteDaysSources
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
