// Source-specific editorial audits of existing proposals, not illustrated chapters or Mizan decisions.
export type SurveyAudit={
 guide:string;people:{name:string;href:string}[];context:string;comparison:string;challenge:string;
 sources:{name:string;locator:string;url:string}[];
};
export const surveyAudits:Record<string,SurveyAudit>={
 garden:{
  guide:"garden-harvest",people:[{name:"Jaʿfar al-Ṣādiq",href:"/timeline/household/sadiq/"},{name:"Muḥammad al-Bāqir",href:"/timeline/household/baqir/"}],
  context:"In 68:17–33 the owners agree to gather the orchard’s produce early. They explicitly intend to exclude the poor (68:24). Their ruined orchard leads to recognition of wrongdoing. Ibn Kathīr explains the story as a comparison for Quraysh; Nūr associates it with a formerly generous owner whose heirs exclude the needy. Both connect the narrative to withholding charity. Neither the location nor the father’s biography is supplied by the Quran itself.",
  comparison:"Al-Kāfī 3/5/45/3 attributes to al-Ṣādiq an instruction to avoid harvesting in darkness so people in need can approach, explaining it by 6:142. The named route passes through Ibn Muskān and Abū Baṣīr. Al-Majlisī calls it weak; al-Behbūdī includes it as ṣaḥīḥ. A separate account (3/5/45/5) through Murāzim and Muṣādif places the Imam on his own land during harvest, directing that aid be given before a refusal. Al-Majlisī grades this ḥasan and al-Behbūdī does not select it. Al-Bāqir’s report 2 describes distribution at harvest and is ḥasan according to al-Majlisī, ṣaḥīḥ according to al-Behbūdī. Bukhārī 1483 independently gives different mandatory crop contributions according to the method of irrigation.",
  challenge:"The Imams’ reported instruction and practice fit the moral contrast in the garden story, but the linked report 3 expressly cites 6:142 rather than 68:17. Report 5 does not expressly quote either verse. Obligatory crop dues and voluntary aid at harvest are not interchangeable. The English translation of report 5 interprets giving three as giving the same person three times; the Arabic leaves the object unspecified. A print collation and closer narrator studies, including the diverging named grades, could change the weight of each witness. The digital Mirʾāt locators 6:120 and 16:121 require volume verification; no textual alteration is established.",
  sources:[
   {name:"Ibn Kathīr · Arabic digital commentary",locator:"68:17 · Quraysh and the garden owners",url:"https://quran.com/al-qalam/17/tafsirs/ar-tafsir-ibn-kathir"},
   {name:"Nūr al-Qurʾān · An Enlightening Commentary",locator:"Vol. 18 · 68:17–20, 21–25 and following verses",url:"https://al-islam.org/ur/node/29778"},
   {name:"Al-Kulaynī · al-Kāfī",locator:"3/5/45/3 · al-Ṣādiq’s instruction; Mirʾāt as displayed 6:120; Behbūdī vol. 2, pp. 40–41",url:"https://thaqalayn.com/hadith/3/5/45/3"},
   {name:"Al-Kulaynī · al-Kāfī",locator:"3/5/45/5 · Muṣādif’s harvest account; Mirʾāt as displayed 16:121",url:"https://thaqalayn.com/hadith/3/5/45/5"},
   {name:"Al-Kulaynī · al-Kāfī",locator:"3/5/45/2 · al-Bāqir on 6:142; Mirʾāt as displayed 6:120; Behbūdī vol. 2, p. 40",url:"https://thaqalayn.com/hadith/3/5/45/2"},
   {name:"Ṣaḥīḥ al-Bukhārī",locator:"1483 · Sālim from his father, crop dues",url:"https://sunnah.com/bukhari:1483"}
  ]
 },
 luqman:{
  guide:"luqman-advice",people:[{name:"ʿAlī ibn Abī Ṭālib",href:"/timeline/household/ali/"},{name:"Al-Ḥasan ibn ʿAlī",href:"/timeline/household/hasan/"}],
  context:"31:12–19 moves from gratitude and worship of God alone to responsibility before Him, prayer, public moral responsibility, endurance and modest conduct. Ibn Kathīr reads 31:16–19 as advice for all readers, explaining that correcting wrong can provoke hostility. Nūr interprets prayer and social obligation as related parts of parental instruction; it notes that the demonstrative in 31:17 may refer to patience particularly or all the preceding duties.",
  comparison:"In Nahj al-Balāghah, letter 31 ascribed to ʿAlī addresses a son (identified in the edition heading as al-Ḥasan). The letter begins with God-consciousness and remembrance, then encourages moral correction by deed and speech, restraint when speaking without knowledge, and endurance. Its later discussion of how one treats others turns the ethical counsel inward. Muslim 2626 records Abū Dharr receiving a parallel exhortation to regard even an approachable expression as a good deed. That Sunni report is not an account of the letter.",
  challenge:"The overlapping progression from devotion to responsible speech is an interpretive comparison, not a demonstration that the letter quotes Luqmān or that either text records the same occasion. The letter is an attributed literary text compiled by al-Sharīf al-Raḍī; the presentation is not a complete transmission chain. An earlier textual witness and a documented comparison of its addressee and wording are needed to establish provenance. The Sunni report supports an ethical theme but cannot independently authenticate letter 31.",
  sources:[
   {name:"Ibn Kathīr · English abridgement",locator:"31:16–19 · instruction and patience",url:"https://quran.com/31:17/tafsirs/en-tafisr-ibn-kathir"},
   {name:"Nūr al-Qurʾān · An Enlightening Commentary",locator:"Vol. 14, section 2 · 31:17",url:"https://thaqalayn.com/quran/31/17"},
   {name:"Nahj al-Balāghah · Al-Islam digital edition",locator:"Letter 31 · opening counsel, moral correction, and the passage beginning with treating oneself as the measure",url:"https://al-islam.org/nahjul-balagha-part-2-letters-and-sayings/letter-31-advice-one-his-sons-after-returning-battle"},
   {name:"Ṣaḥīḥ Muslim",locator:"2626 · Abū Dharr, good conduct",url:"https://sunnah.com/muslim:2626"}
  ]
 },
 ruins:{
  guide:"ruined-town",people:[{name:"Muḥammad al-Mahdī",href:"/timeline/household/mahdi/"},{name:"Jaʿfar al-Ṣādiq",href:"/timeline/household/sadiq/"}],
  context:"2:259 presents an unnamed traveller who asks about the revival of a ruined town. God causes him to die for a century and then restores his life. His food and drink and the restoration of bones offer different signs of divine power. Ibn Kathīr cites identifications with ʿUzayr attributed to ʿAlī and others, and another account from Mujāhid placing the man among the Israelites. Nūr likewise distinguishes the name supplied by later reports from the verse’s demonstration of resurrection.",
  comparison:"In Kamāl al-Dīn 39/1/7/2 the report attributed to al-Ṣādiq through ʿAlī ibn Riʾāb concerns the sign of al-Qāʾim in 6:158. It is al-Ṣadūq’s subsequent commentary, not the Imam’s quoted explanation, that brings together 23:50 and 2:259 to argue that God can make a person His sign or proof. Abū Dāwūd 4282 has a separate Sunni report from Ibn Masʿūd regarding the awaited just leader from the Prophet’s family; al-Albānī grades it ḥasan ṣaḥīḥ. Its wording includes versions and a patronymic that calls for separate textual comparison rather than silent harmonization.",
  challenge:"The Twelver author creates a real thematic connection, not an explicit verse naming al-Qāʾim. It concerns proof and signhood; 2:259 describes death followed by revival, not continuous survival in occultation. The Sunni report supports expectation of a future figure but does not establish the identity, birth or continuous life of the Twelfth Imam. The digital Kamāl al-Dīn page gives the chain but no named grading; a complete route and print-edition check are needed. Independent testimony about the disputed biography or a direct text concerning prolonged life would address the further claim.",
  sources:[
   {name:"Ibn Kathīr · English abridgement",locator:"2:259 · the story of ʿUzayr and differing identifications",url:"https://quran.com/2:259/tafsirs/en-tafisr-ibn-kathir"},
   {name:"Nūr al-Qurʾān · An Enlightening Commentary",locator:"Vol. 3, section 34 · 2:259 and resurrection",url:"https://thaqalayn.com/quran/2/259"},
   {name:"Al-Ṣadūq · Kamāl al-Dīn wa tamām al-niʿmah",locator:"39/1/7/2 · al-Ṣādiq on 6:158; author’s subsequent note on 23:50 and 2:259",url:"https://thaqalayn.com/hadith/39/1/7/2"},
   {name:"Sunan Abī Dāwūd",locator:"4282 · Ibn Masʿūd, versions of awaited leader report; al-Albānī ḥasan ṣaḥīḥ",url:"https://sunnah.com/abudawud:4282"}
  ]
 }
};
