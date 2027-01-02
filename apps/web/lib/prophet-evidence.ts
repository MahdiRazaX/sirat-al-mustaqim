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
 },
 {
  id:"PH-ADM-01",kind:"Thematic comparison",title:"Restraint is not the same as refusing self-defence",verses:["5:27","5:28","5:29"],
  reading:"In 5:28 one son of Ādam refuses to respond to the threat of murder in kind because he fears God. Ibn Kathīr reads this as pious restraint and relates it to reports about civil strife. Nūr al-Qurʾān emphasizes that the refusal to murder comes from reverence for God rather than inability. Distinguishing this refusal from relinquishing legitimate self-defence is an editorial question, not an explicit ruling in that commentary. The two readings give a useful distinction for studying the ethical choices of al-Ḥusayn and his companions.",
  limit:"The Quran does not name either son here, nor does it identify the events of Karbala. The comparison is editorial, not a report that al-Ḥusayn interpreted this verse. A command to abstain from murder cannot by itself settle the law of self-defence or each historical action.",
  sources:[["Ibn Kathīr · abridged English · 5:27–31","https://quran.com/5:28/tafsirs/en-tafisr-ibn-kathir"],["Nūr al-Qurʾān · 5:28","https://thaqalayn.com/quran/5/28"],["Mizan · The companions’ choice","/mizan/companions-choice/"]]
 },
 {
  id:"PH-IDR-01",kind:"Thematic comparison",title:"Truthfulness before speculation about identity",verses:["19:56","19:57","21:85"],
  reading:"Maryam praises Idrīs for truthfulness and prophethood and describes an elevated station. Ibn Kathīr discusses accounts of elevation, including the fourth heaven in the ascension narrative and an alternative interpretation of paradise. Nūr al-Qurʾān distinguishes spiritual rank from reported ascent and records later traditions of his continuing life. The shared ethical comparison is steadfastness, not a claim that Idrīs and an Imam were the same person.",
  limit:"The short Quranic account does not give a date, duration of earthly life or an explicit link to al-Ḥusayn or the Qāʾim. The later reports in the commentary require their own source and chain checks before supporting a doctrine of continued life.",
  sources:[["Ibn Kathīr · abridged English · 19:56–57","https://quran.com/19:56/tafsirs/en-tafisr-ibn-kathir"],["Nūr al-Qurʾān · 19:56–57","https://thaqalayn.com/quran/19/56"],["Biography · al-Qāʾim","/timeline/household/mahdi/"]]
 },
 {
  id:"PH-HUD-01",kind:"Thematic comparison",title:"Reliance upon God and justice",verses:["11:54","11:55","11:56"],
  reading:"Hūd declares his reliance upon God in the face of his people’s rejection. Ibn Kathīr explains the assertion of divine power together with justice: nothing escapes God’s governance. Nūr al-Qurʾān also connects that reliance with just governance and draws a wider lesson about prophetic and Imam-led guidance. These readings offer a framework for considering the distinction between firm conviction and the possession of political power.",
  limit:"11:56 speaks in Hūd’s own context, not of the allegiance dispute at Karbala. The commentary’s extension to Imams is interpretation; a claim about the precise statements or motives of al-Ḥusayn needs a specific historical witness.",
  sources:[["Ibn Kathīr · abridged English · 11:53–56","https://quran.com/11:56/tafsirs/en-tafisr-ibn-kathir"],["Nūr al-Qurʾān · 11:56","https://thaqalayn.com/quran/11/56"],["Mizan · Allegiance to Yazīd","/mizan/yazid-pledge/"]]
 },
 {
  id:"PH-SAL-01",kind:"Thematic comparison",title:"Collective responsibility and the named comparison with ʿAlī",verses:["91:12","91:13","91:14"],
  reading:"The Quran mentions an individual instigator and then describes the people’s act in the plural. Ibn Kathīr transmits Qatādah’s account of communal assent. Nūr al-Qurʾān explains the plural as collective complicity, cites a saying attributed to ʿAlī on acquiescence, and separately relates a comparison naming the killer of ʿAlī, not al-Ḥusayn. The distinction between agency and approval is useful when reading the sources for Karbala.",
  limit:"Neither the cited attribution to Qatādah nor the commentary’s report is a contemporary witness to Thamūd. The named comparison is not a transmitted identification of al-Ḥusayn with the she-camel. It does not justify assigning collective guilt by affiliation; each historical claim requires evidence of conduct or assent.",
  sources:[["Ibn Kathīr · abridged English · 91:11–15","https://quran.com/91:14/tafsirs/en-tafisr-ibn-kathir"],["Nūr al-Qurʾān · 91:11–15, especially 91:14 and note 7","https://thaqalayn.com/quran/91/14"],["Mizan · Access to water","/mizan/water-order/"],["Biography · ʿAlī","/timeline/household/ali/"]]
 },
 {
  id:"PH-SUL-01",kind:"Thematic comparison",title:"Gratitude rather than power as an end",verses:["27:18","27:19"],
  reading:"The ant’s warning and Sulaymān’s response put the ruler’s power beside his prayer for gratitude and right action. Ibn Kathīr situates the episode within the extraordinary gifts bestowed on Dāwūd and Sulaymān. Nūr al-Qurʾān draws out the ruler’s openness to criticism and interprets the prayer as valuing righteous deeds above the survival of a powerful administration. These are two interpretive accounts of the same Quranic scene, not independent testimony about the rulers of 61 AH.",
  limit:"The incident is not a direct statement about Yazīd or al-Ḥusayn. Testing the moral contrast requires the separately transmitted evidence for the allegiance dispute. The verse does not establish a particular order of succession.",
  sources:[["Ibn Kathīr · abridged English · 27:15–19","https://quran.com/27:19/tafsirs/en-tafisr-ibn-kathir"],["Nūr al-Qurʾān · 27:19","https://thaqalayn.com/quran/27/19"],["Mizan · Allegiance to Yazīd","/mizan/yazid-pledge/"]]
 },
 {
  id:"PH-LUT-01",kind:"Thematic comparison",title:"Family ties and individual responsibility",verses:["11:81","66:10"],
  reading:"The promise of safety to Lūṭ and his family includes an exception. Ibn Kathīr records two traditions: his wife stayed behind, or departed and turned back. Nūr al-Qurʾān presents her as disobeying the instruction because she inclined toward the wrongdoers. Neither version makes marriage itself a guarantee of righteousness. This is distinct from the separately transmitted account of al-Ḥusayn releasing his companions from their obligation to stay.",
  limit:"The Quran identifies the exception but the precise circumstances differ in commentary. 66:10 explicitly distinguishes the fate of Lūṭ’s and Nūḥ’s wives from the standing of their husbands. The parallel concerns choice and moral responsibility, not a claim equating any person at Karbala with Lūṭ’s wife.",
  sources:[["Ibn Kathīr · abridged English · 11:81–83","https://quran.com/11:81/tafsirs/en-tafisr-ibn-kathir"],["Nūr al-Qurʾān · 11:81","https://thaqalayn.com/quran/11/81"],["Karbala narrative · The companions’ choice and its historical sources","/mizan/companions-choice/"]]
 },
 {
  id:"PH-ISH-01",kind:"Thematic comparison",title:"A blessed lineage does not erase individual accountability",verses:["37:112","37:113"],
  reading:"The Quran names Isḥāq as a righteous prophet and then distinguishes righteous and unjust descendants. Ibn Kathīr argues from the sequence of the announcements that the earlier unnamed son was Ismāʿīl. Nūr al-Qurʾān likewise distinguishes the two announcements and specifically rejects ancestry alone as a guarantee of honour. A separate prophetic report through Yaʿlā ibn Murrah attests love for al-Ḥusayn. Ibn Mājah and Ibn Qūlawayh preserve overlapping transmission, not two independent Companion witnesses.",
  limit:"The two commentaries agree on the identity of the earlier son, but this is an exegetical inference, not his explicit name in the sacrifice verses. The Yaʿlā report conveys a particular family relationship and exhortation to love; it does not comment on 37:113 or establish every descendant’s authority. Ibn Mājah 144 displays ḥasan without a named grader on this entry; no individual grade for Ibn Qūlawayh 14.11 was established here. The two routes share Saʿīd ibn Abī Rāshid and Yaʿlā; earlier name variants still require identification (ADR 0059).",
  sources:[["Ibn Kathīr · abridged English · 37:99–113","https://quran.com/37:113/tafsirs/en-tafisr-ibn-kathir"],["Nūr al-Qurʾān · vol. 15, section 3 · 37:112–113","https://al-islam.org/enlightening-commentary-light-holy-quran-vol-15/section-3-great-sacrifice-shifted"],["Ibn Mājah 144 · displayed ḥasan, grader not named","https://sunnah.com/ibnmajah:144"],["Ibn Qūlawayh · Kāmil al-Ziyārāt 24/2/14/11","https://thaqalayn.com/hadith/24/2/14/11"]]
 },
 {
  id:"PH-AYY-01",kind:"Thematic comparison",title:"Suffering, prayer and different outcomes",verses:["21:83","21:84"],
  reading:"Ayyūb calls on divine mercy in distress and the next verse narrates his restoration. Ibn Kathīr expands upon his trials through transmitted accounts, including several explanations of restoration of his family. Nūr al-Qurʾān focuses on the scope of affliction and the prayer’s humility, and cites a report attributed to al-Ṣādiq interpreting his calamity as a test of gratitude rather than punishment. Karbala remembrance also invites reflection on suffering and prayer.",
  limit:"The Quran gives no detailed medical diagnosis. The report attributed to al-Ṣādiq in the commentary needs its own route and grade. Ayyūb’s restoration is explicit; using that outcome to describe al-Ḥusayn’s fate or declaring that every calamity signals the same divine purpose would exceed both accounts.",
  sources:[["Ibn Kathīr · abridged English · 21:83–84","https://quran.com/21:83/tafsirs/en-tafisr-ibn-kathir"],["Nūr al-Qurʾān · 21:83–84","https://thaqalayn.com/quran/21/83"],["Mizan · The eve of ʿĀshūrāʾ","/mizan/ashura-eve/"]]
 },
 {
  id:"PH-SHU-01",kind:"Thematic comparison",title:"From fair dealings to a broader question of justice",verses:["11:84","11:85","11:86"],
  reading:"Shuʿayb commands full measures and prohibits depriving people of what belongs to them. Ibn Kathīr contrasts lawful earnings with obtaining gain by wrongful means. Nūr al-Qurʾān views economic fairness as part of social order and reads the prohibition of corruption more broadly. These principles provide a question to put to the documented accounts of deprivation and injustice at Karbala.",
  limit:"The passage concerns commercial dealings and corruption within Shuʿayb’s community; the Karbala water dispute is not a commercial transaction. The thematic extension cannot establish the facts of a blockade, its author, or a direct revealed reference to Karbala.",
  sources:[["Ibn Kathīr · abridged English · 11:84–86","https://quran.com/11:85/tafsirs/en-tafisr-ibn-kathir"],["Nūr al-Qurʾān · 11:85","https://thaqalayn.com/quran/11/85"],["Mizan · Access to water","/mizan/water-order/"]]
 },
 {
  id:"PH-KIF-01",kind:"Thematic comparison",title:"Patience is explicit; the identity is disputed",verses:["21:85","21:86","38:48"],
  reading:"Dhū al-Kifl is listed with patient and upright people. Ibn Kathīr’s Arabic commentary at 21:85 infers prophethood from the company in which he is mentioned, while preserving Mujāhid’s contrary view that he was a righteous man, not a prophet. Nūr al-Qurʾān similarly reports both views and refers through Majmaʿ al-Bayān to a report attributed to Imam al-Jawād that calls him a messenger. It records differing explanations of his title including surety and a share of reward.",
  limit:"The exact Arabic KSU commentary was surfaced by its indexed passage; the full page could not be opened in this check. Its abridged parallel at 38:45–48 only restates the collective praise. The Majmaʿ report’s full chain and grade remain unchecked. The link to al-Ḥusayn is a reader’s comparison of patience, not a documented identity or a transmitted interpretation.",
  sources:[["Ibn Kathīr · Arabic · 21:85 (indexed passage; full page access incomplete)","https://quran.ksu.edu.sa/tafseer/katheer/sura21-aya85.html"],["Ibn Kathīr · abridged English · 38:45–48","https://quran.com/38:47/tafsirs/en-tafisr-ibn-kathir"],["Nūr al-Qurʾān · 21:85–86","https://thaqalayn.com/quran/21/85"],["Biography · al-Jawād","/timeline/household/jawad/"],["Biography · al-Ḥusayn","/timeline/household/husayn/"]]
 },
 {
  id:"PH-ILY-01",kind:"Thematic comparison",title:"The warning against Baʿl is not a claim about every later ruler",verses:["37:123","37:125","37:130"],
  reading:"The Quran presents Ilyās calling people away from Baʿl to the Creator. Ibn Kathīr transmits readings of baʿl as lord or a particular object of worship; Nūr al-Qurʾān also records the alternative explanations and the suggested association with Baalbek. Both discuss the wording of Ilyās’s name in 37:130. Their agreement is about a prophetic call to worship God; the precise location and etymology remain interpretive.",
  limit:"Neither direct commentary witnesses the allegiance controversy of 61 AH. A ruler’s political authority and worship of an idol are not the same proposition; compare the historical evidence separately rather than transferring the description of Ilyās’s people to a later community.",
  sources:[["Ibn Kathīr · abridged English · 37:123–132","https://quran.com/37:125/tafsirs/en-tafisr-ibn-kathir"],["Nūr al-Qurʾān · vol. 15, section 4 · 37:123–132","https://al-islam.org/enlightening-commentary-light-holy-quran-vol-15/section-4-allahs-blessings-moses"],["Mizan · Allegiance to Yazīd","/mizan/yazid-pledge/"]]
 },
 {
  id:"PH-YAS-01",kind:"Thematic comparison",title:"Al-Yasaʿ in the list, and a separate argument about descendants",verses:["6:85","6:86","6:87"],
  reading:"Al-Yasaʿ is included in the list of people favoured by God. Ibn Kathīr’s group commentary records Yaḥyā ibn Yaʿmar’s argument to al-Ḥajjāj: the inclusion of ʿĪsā despite having no human father supports describing al-Ḥasan and al-Ḥusayn as descendants of the Prophet through Fāṭimah. Nūr al-Qurʾān discusses the listed prophets and their righteous character. Its explanation does not supply a detailed biography of al-Yasaʿ. The lineage argument concerns ʿĪsā’s inclusion, not an attributed saying by al-Yasaʿ.",
  limit:"The later exchange attributed to Yaḥyā is a tafsir report, not Quran wording; its transmission is not newly graded here. A maternal line of descent is distinct from designation to an office. The verse does not identify al-Yasaʿ with al-Ḥusayn or establish a parallel life history.",
  sources:[["Ibn Kathīr · abridged English · 6:84–90, account from Ibn Abī Ḥātim","https://quran.com/6:86/tafsirs/en-tafisr-ibn-kathir"],["Nūr al-Qurʾān · 6:85–87","https://thaqalayn.com/quran/6/86"],["Biography · Fāṭimah","/timeline/household/fatima/"],["Biography · al-Ḥusayn","/timeline/household/husayn/"]]
 }
];
