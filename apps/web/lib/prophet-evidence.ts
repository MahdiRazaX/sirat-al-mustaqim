// Original reading notes and links to individual public witnesses. Evidence
// types describe the connection under study. They never rank a chain.
export type ConnectionKind = "Identification"|"Historical account"|"Transmitted reading"|"Thematic comparison";
export type EvidenceItem = {
 id:string; kind:ConnectionKind; title:string; verses:string[];
 reading:string; limit:string; sources:[label:string,url:string][];
};
export const evidenceItems:EvidenceItem[]=[
 {
  id:"PH-MUB-01",kind:"Identification",title:"Who came to Mubāhalah?",verses:["3:61"],
  reading:"The verse invites both sides to summon their families. Saʿd names ʿAlī, Fāṭimah, al-Ḥasan and al-Ḥusayn as the four the Prophet called. In the debate attributed to Imam al-Riḍā, the two grandsons correspond to “our sons” and ʿAlī to “ourselves”.",
  limit:"Muslim and al-Tirmidhī share the line through Ḥātim, Bukayr, ʿĀmir and his father Saʿd. Count that testimony once. Al-Riḍā’s interpretation addresses the roles. Inferring equality in every office would require a further argument.",
  sources:[
   ["Al-Ṣadūq · ʿUyūn Akhbār al-Riḍā · book 2, 23.1 · third argument","https://thaqalayn.com/ar/chapter/11/2/23"],
   ["Ṣaḥīḥ Muslim · 2404d · third merit","https://sunnah.com/muslim:2404d"],
   ["Al-Tirmidhī · 2999 · commentary on Āl ʿImrān","https://sunnah.com/tirmidhi:2999"],
   ["Dalālah · Anfusanā","/dalalah/mubahilah/"],["Mizan · Mubāhalah","/mizan/mubahilah/"],
   ["Calendar · 24 Dhū al-Ḥijjah","/calendar/readings/?event=mubahalah"]
  ]
 },
 {
  id:"PH-MUS-01",kind:"Historical account",title:"Leaving in fear, setting out in hope",verses:["28:21","28:22"],
  reading:"Mūsā leaves the city fearing pursuit and turns toward Madyan. Al-Mufīd places the first verse on al-Ḥusayn’s departure from Medina and the second as he approaches Mecca.",
  limit:"The account gives the two recitations different settings. The words can illuminate how the journey was remembered without changing the speaker in the Quran. A digital al-Irshād reads ولا توجه where Nafas, citing al-Mufīd, has ولما توجه. That difference warrants a print check. The later quotation depends on al-Mufīd.",
  sources:[["Al-Mufīd · al-Irshād · vol. 2, pp. 35–36","https://najafdesertlibrary.com/book/الإرشاد/v/2/p/35"],["Al-Qummī · Nafas al-Mahmūm · p. 73, nn. 3 and 5 (PDF)","https://download.almohsinlibrary.com/SerM/SeEHussain/SerMEHus061.pdf#page=73"],["Turath · The later journey to Karbala","/turath/stories/karbala/"]]
 },
 {
  id:"PH-IBR-01",kind:"Transmitted reading",title:"What does the sacrifice mean for Ibrāhīm?",verses:["37:102","37:103","37:107"],
  reading:"The narrative moves from a dream to submission and ransom. In a report through al-Faḍl ibn Shādhān, al-Riḍā describes Ibrāhīm grieving for al-Ḥusayn. The comparison turns on what a father endures.",
  limit:"The report already assumes a ram and identifies the son as Ismāʿīl. The verses here leave him unnamed. The report’s account of grief cannot by itself establish a literal substitution of al-Ḥusayn for the son. Its chain still needs assessment.",
  sources:[["Al-Ṣadūq · ʿUyūn Akhbār al-Riḍā · book 2, 17.1","https://thaqalayn.com/ar/chapter/11/2/17"],["ʿUyūn · vol. 1, pp. 187–188 · Najaf Desert Library","https://najafdesertlibrary.com/book/عيون-أخبار-الرضا-عليه-السلام/v/1/p/187"],["Life of Ismāʿīl","/prophets/ismail/"]]
 },
 {
  id:"PH-NUH-01",kind:"Transmitted reading",title:"Who is compared to the ark?",verses:["11:37","11:40","11:42","11:43"],
  reading:"Nūḥ builds the ark and calls to a son who trusts the mountain. A report through Ibn ʿAbbās compares ʿAlī and the Imams of his line collectively to the ark as a means of safety.",
  limit:"The analogy includes a group. Restricting it to al-Ḥusayn alone or treating the flood account as a description of Karbala goes beyond this wording. The line of transmission remains to be graded.",
  sources:[["Al-Ṣadūq · al-Amālī · session 45, report 18","https://thaqalayn.com/ar/hadith/29/1/45/18"],["Life of Nūḥ","/prophets/nuh/"]]
 },
 {
  id:"PH-YUS-01",kind:"Thematic comparison",title:"Two shirts and a claim for justice",verses:["12:18","12:25","12:93","12:96"],
  reading:"In Yūsuf’s story a shirt first carries a false sign, later gives evidence and finally heralds reunion. In a report in al-Mufīd’s Amālī, Fāṭimah brings her son’s bloodied shirt on the Day of Judgment to ask for justice.",
  limit:"Hādī al-Najafī rates the chain sound. That judgment concerns the report. The comparison to Yūsuf is editorial, as the report does not mention him.",
  sources:[["Al-Mufīd · al-Amālī · session 15, no. 6, p. 130","https://babelmadina.com/livre/mamali/16"],["Al-Najafī · Mawsūʿat Aḥādīth Ahl al-Bayt · 1:456, no. 991, n. 2","https://najafdesertlibrary.com/book/موسوعة-أحاديث-أهل-البيت-عليهم-السلام/v/1/p/456"],["Report and attributed grading · Thaqalayn 13/15/6/1","https://thaqalayn.com/hadith/13/15/6/1"]]
 },
 {
  id:"PH-YAH-01",kind:"Historical account",title:"Remembering Yaḥyā on the road",verses:["19:7","19:12","19:15"],
  reading:"Maryam describes Yaḥyā’s birth, character and death. Ibn Ṭāwūs presents al-Ḥusayn speaking to Ibn ʿUmar. In Manāqib his son recalls repeated mentions of Yaḥyā along the route.",
  limit:"The Quranic passage gives no account of a head being presented. Compare the wording and attribution of each historical witness before reconstructing what al-Ḥusayn said. A later citation may transmit an earlier work.",
  sources:[["Ibn Ṭāwūs · al-Luhūf · p. 22","https://najafdesertlibrary.com/book/اللهوف-في-قتلى-الطفوف/v/1/p/22"],["Ibn Shahrāshūb · Manāqib · Najaf edition, 1376 AH, 3:237","https://babelmadina.com/livre/manaqib/72"],["Al-Qummī · Nafas al-Mahmūm · p. 167, n. 4 (PDF)","https://download.almohsinlibrary.com/SerM/SeEHussain/SerMEHus061.pdf#page=167"]]
 },
 {
  id:"PH-PRE-01",kind:"Transmitted reading",title:"A mother’s hardship in al-Aḥqāf",verses:["46:15"],
  reading:"The verse asks children to consider what their mothers endured. A report attributed to al-Ṣādiq applies that hardship to Fāṭimah’s foreknowledge of her son’s killing. Two routes meet at al-Washshāʾ. Thaqalayn lists al-Majlisī’s assessment as disputed.",
  limit:"The hadith quotation reads حُسْناً on Thaqalayn. The editor of the Rafed edition prints إِحْساناً and records the competing reading in note 9. This difference concerns the transmitted quotation. The verse retains its wider address to children and parents.",
  sources:[["Al-Kulaynī · al-Kāfī · 1/4/116/3 · Arabic and grade","https://thaqalayn.com/ar/hadith/1/4/116/3"],["Al-Kāfī · report 1262, pp. 505–506, note 9 · Rafed","https://lib.rafed.net/view.php?b_id=825&page=505&type=c_fbook"],["Fāṭimah al-Zahrāʾ · biography","/timeline/household/fatima/"]]
 },
 {
  id:"PH-TAL-01",kind:"Thematic comparison",title:"A river and a denied water supply",verses:["2:249","2:250","2:251"],
  reading:"Ṭālūt tests his army by limiting how much water they may take. At Karbala the question is who prevented access to water. Reading the accounts together draws attention to the difference between restraint and deprivation.",
  limit:"A link to al-ʿAbbās would require evidence about his actions and a source making the interpretive connection. The river episode alone supplies neither.",
  sources:[["Mizan · The order concerning water","/mizan/water-order/"],["Calendar · Access to water","/calendar/readings/?event=karbala-water"]]
 },
 {
  id:"PH-HUR-01",kind:"Thematic comparison",title:"Changing allegiance under threat",verses:["7:124","7:125","7:126"],
  reading:"Pharaoh’s magicians stand by their new allegiance under threat. Their prayer gives language to the cost of changing sides. Al-Ḥurr’s encounters with the travelling party raise a separate historical question about choice.",
  limit:"The reports of al-Ḥurr praying with the party and blocking the route concern different actions. A claim about his later motives needs a witness to that decision. Neither episode proves a transmitted interpretation of al-Aʿrāf.",
  sources:[["Mizan · Al-Ḥurr and prayer","/mizan/hurr-prayer/"],["Mizan · The blocked route","/mizan/route-blocked/"]]
 },
 {
  id:"PH-ISA-01",kind:"Transmitted reading",title:"What follows a pledge to help?",verses:["3:52","61:14"],
  reading:"ʿĪsā asks who will stand with him. A report attributed to al-Ṣādiq compares the disciples’ pledge with the actions of people who defended the Prophet’s household.",
  limit:"Al-Majlisī rates the report majhūl (unknown). The report speaks collectively. Applying it to the companions of Karbala is a further comparison.",
  sources:[["Al-Kulaynī · al-Kāfī · vol. 8, no. 396","https://thaqalayn.com/ar/hadith/8/1/396/1"],["Al-Majlisī · Mirʾāt al-ʿUqūl · vol. 26, p. 266, no. 396","https://lib.rafed.net/view.php?b_id=1117&page=266&type=c_fbook"],["Mizan · The companions’ choice","/mizan/companions-choice/"]]
 },
 {
  id:"TH-WATER-01",kind:"Transmitted reading",title:"Remembering al-Ḥusayn when drinking",verses:["2:249","14:37"],
  reading:"Dāwūd al-Raqqī reports that al-Ṣādiq remembered al-Ḥusayn while drinking. Al-Ṣadūq’s account specifies cold water. The version in Kāmil al-Ziyārāt differs in its closing description of the reward.",
  limit:"Both versions run through al-Khashshāb, ʿAlī ibn Ḥassān, ʿAbd al-Raḥmān ibn Kathīr and Dāwūd. A parallel in al-Kāfī has an unnamed link and is graded weak by al-Majlisī. That judgment applies to its own route. The verses offer comparisons about water. Neither report interprets those verses.",
  sources:[["Ibn Qūlawayh · Kāmil al-Ziyārāt · chapter 34, first report and parallel","https://thaqalayn.com/ar/chapter/24/2/34"],["Al-Ṣadūq · al-Amālī · session 29, report 7","https://thaqalayn.com/hadith/29/1/29/7"],["Al-Kulaynī · al-Kāfī · 6/6/11/6 · parallel and grade","https://thaqalayn.com/hadith/6/6/11/6"],["Mizan · Water at Karbala","/mizan/water-order/"]]
 },
 {
  id:"PH-ZAK-01",kind:"Transmitted reading",title:"The opening letters of Maryam",verses:["19:1","19:2","19:3"],
  reading:"A report attributed to Saʿd ibn ʿAbd Allāh al-Qummī links the five letters to Karbala, the family’s destruction, Yazīd, thirst and patience. Maryam then turns to the prayer of Zakariyyā.",
  limit:"The account of the meeting and the transmitters are disputed. A modern discussion cites al-Khūʾī’s severe criticism of the chain. The symbolic reading cannot establish dictionary meanings for the letters.",
  sources:[["Al-Ṣadūq · Kamāl al-Dīn · 43.21, pp. 454–455 and 461","https://babelmadina.com/livre/kamal/83"],["Madārik · Secondary discussion of the chain","https://madarek.al-7awza.org/فهم-وتحليل-روايات-تأويل-آية-كهيعص-بو/"]]
 },
 {
  id:"PH-YUS-02",kind:"Transmitted reading",title:"The language of grief",verses:["12:84","12:85","12:86"],
  reading:"A report groups five figures who wept, among them Yaʿqūb and ʿAlī ibn al-Ḥusayn. The latter’s response while mourning echoes Yaʿqūb’s appeal to God. Here the comparison appears in the report itself.",
  limit:"The transmitter uses a formula that leaves intervening names unspecified. The duration also varies between twenty and forty years in this account. Neither number should be treated as settled.",
  sources:[["Al-Ṣadūq · al-Amālī · session 29, report 5","https://thaqalayn.com/hadith/29/1/29/5"],["ʿAlī ibn al-Ḥusayn · biography","/timeline/household/sajjad/"]]
 },
 {
  id:"TH-NIGHT-01",kind:"Thematic comparison",title:"Why ask for one more night?",verses:["21:87","21:88","73:2","73:4"],
  reading:"Yūnus calls out in darkness. Al-Muzzammil describes measured recitation at night. Al-Mufīd’s account associates al-Ḥusayn’s request for a delay with prayer, recitation and seeking forgiveness.",
  limit:"The account supplies a reason for seeking time. It does not equate that evening with the experience of Yūnus. Dating the exchange and weighing its transmission are separate historical questions.",
  sources:[["Al-Mufīd · al-Irshād · vol. 2, pp. 90–91","https://books.rafed.net/view/429/page/91"],["Mizan · The eve of ʿĀshūrāʾ","/mizan/ashura-eve/"]]
 }
];
