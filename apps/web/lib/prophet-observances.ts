// These Hijri dates document observances, not universal historical dates or
// local moon sightings. Verse and reading links give context, not date proofs.
// Only bibliographic references, factual dates and original study notes appear here.
export type Observance = {
  id:string; month:number; day:number; title:string;
  kind:"History"|"Remembrance"|"Worship"|"Celebration";
  note:string; source:string; locator:string; related?:string;
  people?:string[]; verses?:string[]; studies?:string[]; prophets?:string[];
  event?:string; reading?:string; additionalSource?:{source:string;locator:string};
};

const months = [
  ["Muḥarram","muharram"],["Ṣafar","safar"],["Rabīʿ I","rabi-al-awwal"],
  ["Rabīʿ II","rabi-al-akhir"],["Jumādā I","jumada-al-ula"],["Jumādā II","jumada-al-akhira"],
  ["Rajab","rajab"],["Shaʿbān","shaban"],["Ramaḍān","ramadan"],["Shawwāl","shawwal"],
  ["Dhū al-Qaʿdah","dhu-al-qidah"],["Dhū al-Ḥijjah","dhu-al-hijjah"]
] as const;
export const calendarSources:Record<string,{title:string;url:string}> = {
  ...Object.fromEntries(months.map(([name,slug])=>[slug,{
    title:"I.M.A.M. North America · Crescent moon notice · "+name+" 1447 AH",
    url:"https://imam-us.org/"+(slug==="rabi-al-akhir"?"the-crescent-moon-of-rabi-al-akhir-1447":
      slug==="ramadan"?"the-crescent-moon-of-the-holy-month-of-ramadan-1447-a-h":
      "the-crescent-moon-of-the-month-of-"+slug+"-1447-a-h")
  }])),
  "white-days":{title:"Al-Nasāʾī · Sunan · Sunnah.com",url:"https://sunnah.com/nasai/22/335"},
  "mabath-reports":{title:"Al-Kulaynī · Al-Kāfī · Thaqalayn",url:"https://thaqalayn.com/hadith/4/2/63/2"},
  "askari-chronology":{title:"Al-Kulaynī · Al-Kāfī · Thaqalayn",url:"https://thaqalayn.com/hadith/1/4/124/0"},
  "samari-chronology":{title:"Al-Ṭūsī · Kitāb al-Ghaybah · Thaqalayn",url:"https://thaqalayn.com/hadith/27/1/46/5"},
  "dahw-report":{title:"Al-Kulaynī · Al-Kāfī · Thaqalayn",url:"https://thaqalayn.com/hadith/4/2/63/4"},
  "varying-dates":{
    title:"I.M.A.M. · Why Are There Varying Dates for Some Islamic Events?",
    url:"https://imam-us.org/why-are-there-varying-dates-for-some-islamic-events"
  },
  "subhani":{
    title:"Jaʿfar Subḥānī · The Message · Al-Islam.org",
    url:"https://al-islam.org/message-jafar-subhani/chapter-5-birth-prophet"
  },
  "fatima-notice":{
    title:"Al-ʿAbbās Shrine · Al-Kafeel · Mourning notice 9615",
    url:"https://alkafeel.net/news/index?id=9615&lang=en"
  },
  "fatima-procession":{
    title:"Al-ʿAbbās Shrine · Al-Kafeel · Procession report 9618",
    url:"https://alkafeel.net/news/index?id=9618&lang=en"
  }
};

function entry(month:number,day:number,id:string,kind:Observance["kind"],title:string,note:string,
  links:Omit<Observance,"id"|"title"|"note"|"kind"|"month"|"day"|"source"|"locator">&{
    source?:string; locator?:string
  }):Observance{
  const [label,source]=months[month-1];
  return {month,day,id,kind,title,note,source,
    locator:"Important Islamic Events this Month · "+day+" "+label,...links};
}
const reading=(id:string)=>"/turath/reading/"+id+"/";
const prophet={people:["muhammad"],prophets:["muhammad"]};
const fatimiyya={related:"fatimiyya",people:["fatima"],studies:["fadak"],reading:reading("khetia-fatima")};

export const observances:Observance[] = [
  entry(1,2,"karbala-arrival","History","Arrival at Karbala",
    "Imam al-Ḥusayn (peace be upon him) reached Karbala in 61 AH. Follow the accounts of the road from Mecca and the interception of his party.",
    {people:["husayn"],event:"event-9",studies:["route-blocked","hurr-prayer"],reading:"/turath/stories/karbala/"}),
  entry(1,7,"karbala-water","History","Access to water at Karbala",
    "The calendar marks the restriction on water for Imam al-Ḥusayn (peace be upon him) and his camp. The linked study asks who gave the order and what the reports establish.",
    {people:["husayn"],event:"event-9",studies:["water-order"],verses:["5:8"],reading:"/turath/history/#karbala"}),
  entry(1,10,"ashura","Remembrance","ʿĀshūrāʾ · Karbala",
    "The tenth marks the killing of Imam al-Ḥusayn (peace be upon him) and his companions in 61 AH. Their last night and the decisions of the companions are separate questions in the historical record.",
    {people:["husayn","sajjad"],event:"event-9",studies:["ashura-eve","companions-choice"],verses:["3:169","33:23"],reading:reading("ziyarat-ashura")}),
  entry(1,25,"sajjad-death","Remembrance","Martyrdom of Imam Zayn al-ʿĀbidīn",
    "The committee commemorates Imam ʿAlī ibn al-Ḥusayn (peace be upon him) on this date. The account of Kufa follows his life in the aftermath of Karbala.",
    {people:["sajjad"],studies:["kufa-court"],reading:reading("visit-sajjad-baqi")}),

  entry(2,7,"hasan-death-7","Remembrance","Martyrdom of Imam al-Ḥasan",
    "The committee observes the seventh for Imam al-Ḥasan (peace be upon him). Its separate discussion of differing dates also records the twenty-eighth.",
    {related:"hasan-death",people:["hasan"],reading:reading("qurashi-hasan")}),
  entry(2,7,"kazim-birth","Celebration","Birth of Imam Mūsā al-Kāẓim",
    "The birth of Imam Mūsā al-Kāẓim (peace be upon him) shares this date with a mourning observance. Both appear in the same notice.",
    {people:["kazim"],reading:reading("kamil-ziyarat-100")}),
  entry(2,17,"rida-death","Remembrance","Martyrdom of Imam al-Riḍā",
    "I.M.A.M. places the commemoration of Imam ʿAlī al-Riḍā (peace be upon him) on this day in its 1447 AH notice. The linked visitation is a devotional source.",
    {people:["rida"],reading:reading("visit-rida-third")}),
  entry(2,20,"arbain","Remembrance","Arbaʿīn · The fortieth day",
    "This commemoration remembers Imam al-Ḥusayn (peace be upon him) on the fortieth day. The observance alone cannot establish the itinerary of the surviving family.",
    {people:["husayn","sajjad"],event:"event-9",verses:["3:169"],studies:["kufa-court"],reading:reading("ziyarat-arbaeen")}),
  entry(2,28,"prophet-death","Remembrance","Death of the Prophet",
    "The committee remembers the passing of Prophet Muḥammad (peace and blessings be upon him and his family) on 28 Ṣafar. Follow the accounts of the succession debate in Medina.",
    {...prophet,event:"event-2",studies:["saqifah","last-document"],verses:["3:144"],reading:reading("kamil-ziyarat-3")}),
  entry(2,28,"hasan-death-28","Remembrance","Martyrdom of Imam al-Ḥasan",
    "I.M.A.M. describes communities that commemorate Imam al-Ḥasan (peace be upon him) on 28 Ṣafar alongside those that observe the seventh.",
    {related:"hasan-death",people:["hasan"],reading:reading("kamil-ziyarat-15"),source:"varying-dates",locator:"13 January 2021 · Opening example · 7 and 28 Ṣafar"}),

  entry(3,8,"askari-death","Remembrance","Martyrdom of Imam al-ʿAskarī",
    "The death of Imam al-Ḥasan al-ʿAskarī (peace be upon him) in 260 AH anchors the Twelver discussion of succession and occultation.",
    {people:["askari","mahdi"],studies:["absence-birth","occultation"],reading:reading("visit-askari")}),
  entry(3,9,"minor-occultation","History","Minor occultation · Succession in 260 AH",
    "On 9 Rabīʿ I the annual calendar commemorates the transition following Imam al-ʿAskarī’s death. Al-Kāfī’s chapter notice dates his death to the eighth. Neither establishes the ninth as the exact day of the first contact with a deputy. The Twelver understanding of succession and mediated access is distinct from the chronology; compare the reports and their limits.",
    {source:"askari-chronology",locator:"1/4/124/0 · chapter introduction, Arabic death date",people:["askari","mahdi"],verses:["2:3","24:55"],studies:["absence-birth","occultation"],reading:reading("dua-nudba")}),
  entry(3,12,"hijra-arrival","History","Arrival in Medina",
    "The calendar places the arrival of Prophet Muḥammad (peace and blessings be upon him and his family) in Yathrib on this day. The Quran recalls the earlier episode in the cave.",
    {...prophet,event:"event-0",verses:["9:40"],reading:"/turath/stories/prophet/"}),
  entry(3,12,"mawlid-12","Celebration","Birth of the Prophet · 12 Rabīʿ I",
    "Jaʿfar Subḥānī describes a Sunni dating of the birth of Prophet Muḥammad (peace and blessings be upon him and his family) to the twelfth. He also records a Shia dating to the seventeenth.",
    {...prophet,related:"mawlid",verses:["21:107"],reading:reading("rizvi-prophet"),source:"subhani",locator:"Chapter 5 · Year, Month and Date of Birth of The Prophet of Islam · paragraph citing note 2"}),
  entry(3,17,"mawlid-17","Celebration","Birth of the Prophet · 17 Rabīʿ I",
    "The Twelver calendar used here observes the birth of Prophet Muḥammad (peace and blessings be upon him and his family) on the seventeenth. Compare the account for the twelfth.",
    {...prophet,related:"mawlid",verses:["33:21","21:107"],reading:reading("sahifa-2")}),
  entry(3,17,"sadiq-birth","Celebration","Birth of Imam Jaʿfar al-Ṣādiq",
    "The same notice also remembers the birth of Imam Jaʿfar al-Ṣādiq (peace be upon him). His biography gives this anniversary its own historical setting.",
    {people:["sadiq"],reading:reading("qurashi-sadiq")}),

  entry(4,7,"fatimiyya-notice","Remembrance","Fāṭimiyyah · Shrine notice",
    "A Karbala shrine notice names the seventh for the remembrance of Fāṭimah al-Zahrāʾ (peace be upon her). The procession on the eighth in 1441 AH was a local event. Its date does not establish a second annual commemoration.",
    {...fatimiyya,source:"fatima-notice",locator:"Opening paragraph · 7 Rabīʿ II 1441 AH · first account",additionalSource:{source:"fatima-procession",locator:"Opening paragraph · procession of 8 Rabīʿ II 1441 AH"}}),
  entry(4,8,"askari-birth","Celebration","Birth of Imam al-ʿAskarī",
    "The notice places the birth of Imam al-Ḥasan al-ʿAskarī (peace be upon him) in 232 AH. His life introduces the question of the line of Imams after him.",
    {people:["askari"],studies:["mahdi-lineage"],reading:reading("qurashi-askari")}),
  entry(4,10,"masuma-death","Remembrance","Passing of Fāṭimah al-Maʿṣūmah",
    "The notice commemorates Fāṭimah al-Maʿṣūmah (peace be upon her) in Qom. The linked biography introduces her brother, Imam al-Riḍā (peace be upon him).",
    {people:["rida"],reading:reading("ziyarat-fatima-masuma")}),

  entry(5,5,"zaynab-birth","Celebration","Birth of Zaynab bint ʿAlī",
    "The calendar remembers Zaynab bint ʿAlī (peace be upon her). Read the history of the captives in Kufa alongside the later devotional remembrance.",
    {studies:["kufa-court"],reading:reading("visit-zaynab")}),
  entry(5,13,"fatimiyya-1","Remembrance","Fāṭimiyyah · 13 Jumādā I",
    "I.M.A.M. identifies this as the second account of the death of Fāṭimah al-Zahrāʾ (peace be upon her). The other entries preserve different dates and the sources behind them.",
    {...fatimiyya}),
  entry(6,3,"fatimiyya-2","Remembrance","Fāṭimiyyah · 3 Jumādā II",
    "The committee calls this the third account of the death of Fāṭimah al-Zahrāʾ (peace be upon her). The linked visitation offers a devotional remembrance in Medina.",
    {...fatimiyya,reading:reading("visit-zahra-medina")}),
  entry(6,13,"umm-banin-death","Remembrance","Passing of Umm al-Banīn",
    "This observance remembers Umm al-Banīn (peace be upon her), mother of al-ʿAbbās (peace be upon him). The linked text is a visitation in her memory.",
    {reading:reading("visit-umm-banin")}),
  entry(6,20,"fatima-birth","Celebration","Birth of Fāṭimah al-Zahrāʾ",
    "Consider the place of Fāṭimah al-Zahrāʾ (peace be upon her) in the accounts of the cloak and the invitation to mutual invocation.",
    {people:["fatima"],studies:["purification","mubahilah"],verses:["33:33","3:61"],reading:"/turath/stories/mubahilah/"}),

  entry(7,1,"baqir-birth","Celebration","Birth of Imam al-Bāqir",
    "The Rajab notice opens with the birth of Imam Muḥammad al-Bāqir (peace be upon him). The biography follows his life and teaching.",
    {people:["baqir"],reading:reading("qurashi-baqir")}),
  entry(7,2,"hadi-birth-rajab","Celebration","Birth of Imam al-Hādī · Rajab",
    "One account places the birth of Imam ʿAlī al-Hādī (peace be upon him) on 2 Rajab. The same committee also lists a date in Dhū al-Ḥijjah.",
    {people:["hadi"],related:"hadi-birth",reading:reading("qurashi-hadi")}),
  entry(7,3,"hadi-death","Remembrance","Martyrdom of Imam al-Hādī",
    "The third of Rajab commemorates Imam ʿAlī al-Hādī (peace be upon him). His biography and the linked visitation offer two different ways of approaching his legacy.",
    {people:["hadi"],reading:reading("ziyarat-jamia-kabira")}),
  entry(7,10,"jawad-birth","Celebration","Birth of Imam al-Jawād",
    "The life of Imam Muḥammad al-Jawād (peace be upon him) raises a question about youth and authority. Compare the Quran’s description of wisdom given to John in childhood.",
    {people:["jawad"],prophets:["yahya"],verses:["19:12"],studies:["imamate"],reading:reading("jawad-newborn")}),
  entry(7,13,"ali-birth","Celebration","Birth of Imam ʿAlī",
    "Explore how accounts of Imam ʿAlī ibn Abī Ṭālib (peace be upon him) connect kinship, service and the debate over leadership.",
    {people:["ali"],studies:["manzilah","wilayah"],verses:["5:55","20:29"],reading:reading("qurashi-ali")}),
  ...([13,14,15] as const).map((day,i)=>entry(7,day,"rajab-white-"+day,"Worship","White Days · "+["First","Second","Third"][i]+" day",
    "This is day "+(i+1)+" of the three mid-month observances marked in Rajab. Abū Dharr’s report names the 13th, 14th and 15th of lunar months generally. Twelver reports also describe a different three-day monthly schedule; the later legal text lists both practices. Quran 6:160 concerns recompense, not a calendar schedule. These three entries share one source comparison, not three independent investigations.",
    {source:"white-days",locator:"Sunan al-Nasāʾī 2424 · book 22, report 335",related:"white-days",verses:["6:160","2:189"],people:["sadiq"]})),
  entry(7,15,"zaynab-death","Remembrance","Passing of Zaynab bint ʿAlī",
    "The committee marks the passing of Zaynab bint ʿAlī (peace be upon her). The linked visitation preserves a devotional account of her place in the household.",
    {studies:["kufa-court"],reading:reading("visit-zaynab")}),
  entry(7,25,"kazim-death","Remembrance","Martyrdom of Imam al-Kāẓim",
    "This observance recalls Imam Mūsā al-Kāẓim (peace be upon him). The linked report examines visits to the two Imams at al-Kāẓimiyyah.",
    {people:["kazim"],reading:reading("kamil-ziyarat-99")}),
  entry(7,27,"first-revelation","History","First revelation · Distinguish the mission and the first verses",
    "27 Rajab marks the Twelver observance of the Prophet’s mission. The reports in al-Kāfī date his sending, not explicitly the first recitation of Sūrat al-ʿAlaq. Bukhārī’s Ḥirāʾ account gives no day of the month. Quran 2:185 and 97:1 associate revelation with Ramadan and the Night of Decree; whether the first verses coincide with the mission or a distinct stage remains a question of interpretation and chronology.",
    {...prophet,source:"mabath-reports",locator:"4/2/63/2 · Fasting on memorable days",verses:["96:1","96:5","2:185","97:1"],studies:["context-16-44"]}),
  entry(7,27,"mabath","History","Mabʿath · The call to prophethood",
    "The Twelver calendar marks the beginning of the mission of Prophet Muḥammad (peace and blessings be upon him and his family). Read the commands to recite and to warn.",
    {...prophet,verses:["96:1","74:2"],studies:["context-16-44"],reading:reading("shelf-seal-prophets-and-his-message")}),

  entry(8,3,"husayn-birth","Celebration","Birth of Imam al-Ḥusayn",
    "Read about Imam al-Ḥusayn (peace be upon him) in the reports of the Prophet’s household, then follow his later journey to Karbala.",
    {people:["husayn"],verses:["3:61","33:33"],studies:["mubahilah","purification"],reading:"/turath/stories/karbala/"}),
  entry(8,4,"abbas-birth","Celebration","Birth of al-ʿAbbās ibn ʿAlī",
    "The fourth marks the birth of Abū al-Faḍl al-ʿAbbās (peace be upon him). The reading follows his remembrance in the visitation literature of Karbala.",
    {reading:reading("visit-abbas-shrine")}),
  entry(8,5,"sajjad-birth","Celebration","Birth of Imam Zayn al-ʿĀbidīn",
    "The prayers attributed to Imam Zayn al-ʿĀbidīn (peace be upon him) offer a way into his life. The linked supplication explores the formation of character.",
    {people:["sajjad"],verses:["2:186"],studies:["context-2-186"],reading:reading("sahifa-makarim-al-akhlaq")}),
  entry(8,15,"mahdi-birth","Celebration","Birth of Imam al-Mahdī",
    "This anniversary expresses the Twelver account of Imam al-Mahdī (peace be upon him). The studies examine reports of his birth and the distinction between awaiting his return and predicting it.",
    {people:["mahdi","askari"],studies:["absence-birth","reappearance-date"],verses:["28:5"],reading:reading("ziyarat-al-yasin")}),

  entry(8,15,"major-occultation","History","Major occultation · End of the named deputation",
    "The annual date follows the mid-Shaʿbān 329 AH chronology of al-Ṭūsī. The linked Arabic digital edition of a later work, Iʿlām al-Warā, gives 328 AH. The final letter attributed to al-Mahdī forbids appointing a successor to al-Samarrī, but does not itself give the absolute year. The variant needs print collation; neither the date nor the identity of the Imam follows from a Quran verse alone.",
    {source:"samari-chronology",locator:"27/1/46/5 · H364, final date statement",people:["mahdi"],verses:["2:3","67:30"],studies:["occultation","reappearance-date"],reading:reading("dua-nudba")}),
  entry(9,1,"ramadan-start","Worship","Opening of Ramadan",
    "The Quran connects Ramadan with revelation and fasting. The opening prayer of the month in the Ṣaḥīfah offers a devotional reading of that connection.",
    {locator:"Moon-Sighting Committee · 17 February 2026 notice · first day set for 19 February",verses:["2:183","2:185","2:187"],studies:["fasting-dawn"],reading:reading("sahifa-44")}),
  entry(9,10,"khadija-death","Remembrance","Passing of Khadījah",
    "The calendar commemorates Khadījah (peace be upon her) before the migration to Medina. The linked visitation remembers her in Mecca.",
    {prophets:["muhammad"],reading:reading("visit-khadija-mecca")}),
  entry(9,15,"hasan-birth","Celebration","Birth of Imam al-Ḥasan",
    "Read the reports naming Imam al-Ḥasan (peace be upon him) among those brought by the Prophet for the mutual invocation.",
    {people:["hasan"],verses:["3:61"],studies:["mubahilah"],reading:reading("qurashi-hasan")}),
  entry(9,17,"badr","History","Battle of Badr",
    "The Quran names Badr in an appeal to remember help received in weakness. Read that passage alongside the description of the believers’ appeal for help.",
    {...prophet,verses:["3:123","8:9"],reading:"/turath/stories/prophet/"}),
  entry(9,19,"qadr-19","Worship","Night of Decree · 19 Ramadan",
    "The first of three vigils in the committee’s calendar begins on the preceding evening. Sūrat al-Qadr describes the night without naming a numbered day of Ramadan.",
    {related:"qadr",verses:["97:1","97:3"],reading:reading("dua-iftitah")}),
  entry(9,19,"ali-wounded","History","Attack on Imam ʿAlī in Kufa",
    "The notice places the attack on Imam ʿAlī (peace be upon him) in the mosque of Kufa on the nineteenth. It records his death two days later.",
    {people:["ali"],event:"event-8",reading:reading("qurashi-ali")}),
  entry(9,21,"qadr-21","Worship","Night of Decree · 21 Ramadan",
    "The second vigil begins on the evening before the twenty-first. The linked verses bring together the descent of the angels and the nearness of God to those who call.",
    {related:"qadr",verses:["97:4","2:186"],studies:["context-2-186"],reading:reading("dua-abu-hamza")}),
  entry(9,21,"ali-death","Remembrance","Martyrdom of Imam ʿAlī",
    "The committee commemorates the death of Imam ʿAlī (peace be upon him) in 40 AH. Follow the timeline to the change of leadership in Kufa.",
    {people:["ali","hasan"],event:"event-8",studies:["civil-conflict"],reading:reading("ziyarat-amin-allah")}),
  entry(9,23,"qadr-23","Worship","Night of Decree · 23 Ramadan",
    "The third vigil begins on the preceding evening. Read the description of peace until dawn alongside the Quran’s reference to a blessed night.",
    {related:"qadr",verses:["97:5","44:3"],reading:reading("sahifa-completing-quran")}),

  entry(10,1,"eid-fitr","Celebration","Eid al-Fiṭr",
    "The festival marks the completion of Ramadan. The Quran connects completing the prescribed period with gratitude. The Ṣaḥīfah includes a prayer for the end of the fast.",
    {verses:["2:185"],reading:reading("sahifa-46")}),
  entry(10,8,"baqi","History","The shrines at al-Baqīʿ",
    "This date recalls the destruction of the shrine at al-Baqīʿ in 1344 AH. The visitation reading introduces the Imams remembered there.",
    {people:["hasan","sajjad","baqir","sadiq"],reading:reading("visit-baqi-entrance")}),
  entry(10,25,"sadiq-death","Remembrance","Martyrdom of Imam al-Ṣādiq",
    "The committee observes the passing of Imam Jaʿfar al-Ṣādiq (peace be upon him) on this date. A separate reading follows his remembrance at al-Baqīʿ.",
    {people:["sadiq"],reading:reading("visit-sadiq-baqi")}),

  entry(11,11,"rida-birth","Celebration","Birth of Imam al-Riḍā",
    "The linked study considers how Imam ʿAlī al-Riḍā (peace be upon him) is reported to have interpreted the words of the mutual invocation generations after the event.",
    {people:["rida"],verses:["3:61"],studies:["delegation-rank"],reading:reading("qurashi-rida")}),

  entry(11,25,"dahw-al-ard","Worship","Daḥw al-Arḍ · The spreading of the earth",
    "The commemoration links the spreading of the earth to the sanctuary and divine mercy. Al-Kāfī 4/2/63/4 attributes the date to Imam al-Riḍā; al-Majlisī grades this transmission weak. Quran 79:30 and 3:96 concern the earth and the first House, without giving a day of the lunar year. The Sunni report in Muslim 520a offers a parallel about the order of sanctuaries, not a date for the spreading of the earth.",
    {source:"dahw-report",locator:"4/2/63/4 · Fasting on memorable days",people:["rida"],prophets:["adam","ibrahim"],verses:["79:30","3:96","2:125"]}),
  entry(12,7,"baqir-death","Remembrance","Martyrdom of Imam al-Bāqir",
    "The commemoration of Imam Muḥammad al-Bāqir (peace be upon him) provides a starting point for reading about his community and the transmission of his teachings.",
    {people:["baqir"],reading:reading("shelf-history-shia-time-imam-baqir")}),
  entry(12,8,"husayn-departure","History","From Mecca toward Iraq",
    "The calendar places the departure of Imam al-Ḥusayn (peace be upon him) on the eighth. Explore the letters from Kufa and the events that changed the route.",
    {people:["husayn"],event:"event-9",studies:["kufa-letters","route-blocked"],reading:"/turath/stories/karbala/"}),
  entry(12,9,"arafah","Worship","Day of ʿArafah",
    "Quran 2:198 names ʿArafāt in the sequence of pilgrimage. The prayer attributed to Imam al-Ḥusayn (peace be upon him) approaches the day through gratitude and dependence on God.",
    {verses:["2:198","2:199"],people:["husayn"],reading:reading("dua-arafah-husayn")}),
  entry(12,9,"muslim-aqil","Remembrance","Martyrdom of Muslim ibn ʿAqīl",
    "The committee also remembers Muslim ibn ʿAqīl (peace be upon him) on the ninth. The linked study examines the invitations sent from Kufa.",
    {studies:["kufa-letters"],reading:"/turath/stories/karbala/"}),
  entry(12,10,"eid-adha","Celebration","Eid al-Aḍḥā",
    "Read about the trial of Abraham (peace be upon him) and his son alongside the pilgrimage verses on sacrifice. The passage about the trial leaves the son unnamed.",
    {prophets:["ibrahim"],verses:["37:102","37:107","22:37"],reading:reading("sahifa-48")}),
  entry(12,15,"hadi-birth-hijjah","Celebration","Birth of Imam al-Hādī · Dhū al-Ḥijjah",
    "The notice explicitly attributes this date for Imam ʿAlī al-Hādī (peace be upon him) to a different account. The committee also lists 2 Rajab.",
    {people:["hadi"],related:"hadi-birth",reading:reading("qurashi-hadi")}),
  entry(12,18,"ghadir","Celebration","Eid al-Ghadīr",
    "Twelver Shia Muslims commemorate the declaration concerning Imam ʿAlī (peace be upon him) at Ghadīr Khumm. The studies compare the transmitted wording, the meaning of mawlā and the proposed links to revelation.",
    {people:["muhammad","ali"],prophets:["muhammad"],event:"event-1",verses:["5:67","5:3"],studies:["ghadir-khumm","mawla-meaning","context-5-3"],reading:reading("qazwini-ghadir")}),
  entry(12,24,"mubahalah","History","Day of Mubāhalah",
    "Quran 3:61 sets out the invitation to mutual invocation. The reports identify whom Prophet Muḥammad (peace and blessings be upon him and his family) brought. The calendar supplies the commemorative date.",
    {people:["muhammad","ali","fatima","hasan","husayn"],prophets:["muhammad","isa"],verses:["3:59","3:61"],studies:["mubahilah","delegation-rank"],reading:"/turath/stories/mubahilah/"})
];
