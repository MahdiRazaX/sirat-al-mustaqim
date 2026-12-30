// No chapter or report text is bundled here. Locators point to the editions consulted.
export type Witness={title:string;locator:string;url:string;pointer?:string;grade?:string};
type Profile={
 id:string;chapter:number;place:string;milestone:string;title:string;dates:string;
 account:string;reading:string;challenge:string;witnesses:Witness[];
 connections:string[];further:[string,string][];
};
const base="https://thaqalayn.com/";
const kafi="Al-Kulaynī · al-Kāfī";
export function chronologyWitness(p:Profile,ar=false):Witness{
 return {title:kafi+" · "+(ar?"Arabic":"English"),locator:"1/4/"+p.chapter+" · opening notice",
  url:base+(ar?"ar/":"")+"chapter/1/4/"+p.chapter};
}
function report(ch:number,n=1,grade?:string):Witness{
 const pointer="1/4/"+ch+"/"+n;
 return {title:kafi,locator:pointer,url:base+"hadith/"+pointer,pointer,grade};
}
function majlisi(ch:number,page:string,assessment:string){
 return report(ch,1,"Al-Majlisī · "+assessment+" · Mirʾāt al-ʿuqūl "+page+".");
}
function iranica(id:string,locator:string,author="W. Madelung"):Witness{
 return {title:"Encyclopaedia Iranica"+(author?" · "+author:""),locator,url:"https://www.iranicaonline.org/articles/"+id+"/"};
}
function sunni(book:"muslim"|"bukhari"|"tirmidhi",n:string):Witness{
 return {title:{muslim:"Ṣaḥīḥ Muslim",bukhari:"Ṣaḥīḥ al-Bukhārī",tirmidhi:"Jāmiʿ al-Tirmidhī"}[book],
  locator:book==="bukhari"&&n==="4240"?"4240–4241":n,url:"https://sunnah.com/"+book+":"+n};
}
const ghadir=iranica("gadir-komm-","Ḡadīr Ḵomm · X/3, pp. 246–249 · opening two paragraphs","");
const summons=sunni("muslim","2404d");
const authority=report(64,1,"Al-Majlisī gives ṣaḥīḥ for both chains in Mirʾāt al-ʿuqūl 3/213. Al-Behbūdī also gives ṣaḥīḥ in Ṣaḥīḥ al-Kāfī 1/33–35.");
function appendix(row:number):Witness{
 return {title:"Al-Mīzān · chronology",locator:"Al-Islam.org · vol. 1 · Appendix A, introductory note and row "+row,
  url:"https://al-islam.org/al-mizan-exegesis-quran-volume-1-sayyid-muhammad-husayn-tabatabai/appendix-chronological-list-fourteen-infallibles"};
}
const pledge=sunni("bukhari","6830");
const karbala=iranica("hosayn-b-ali-i","Ḥosayn b. ʿAli i · XII/5, pp. 493–498 · birth and the battle on 10 Muḥarram");
const absence=iranica("gayba","Ḡayba · X/4, pp. 341–344 · division in 260 AH and al-Sāmarrī’s last days","S. A. Arjomand");

export const biographies:Profile[]=[
 {
  id:"muhammad",chapter:111,place:"Medina",milestone:"Medinan years",title:"Whom did he call?",
  dates:"The chapter opening places the migration after thirteen years of preaching in Mecca. It assigns ten years to Medina. Its birth notice gives both noon and dawn on 12 Rabīʿ I in the Year of the Elephant. The appendix to al-Mīzān gives 17 Rabīʿ I for the birth. The two sources also differ on the death date, 12 Rabīʿ I in al-Kāfī and 28 Ṣafar 11 AH in the appendix.",
  account:"The invitation in Quran 3:61 speaks of children, women and selves. Which people took those places? Saʿd’s recollection in Muslim identifies four members of the household who answered the call. This is a report of a particular summons. It leaves the debates preceding it largely out of view.",
  reading:"The choice of companions matters for the Twelver reading. The Prophet involved them when the sincerity of his message was at stake. Al-Kāfī 1/4/64/1 offers a reason to read such acts alongside the Quran. It compares the Prophet’s role in identifying authority with his role in teaching the details of prayer.",
  challenge:"Representation on one occasion and authority after the Prophet’s death are different propositions. What further instruction would connect them? Follow the argument to Ghadir, then compare the consultations reported at Saqifah.",
  witnesses:[summons,authority,pledge,appendix(1)],connections:["ali","fatima","hasan","husayn"],
  further:[["Mubāhalah · the summons","/turath/stories/mubahilah/#summons"],["Saqifah · compare the accounts","/turath/history/#saqifah"]]
 },{
  id:"ali",chapter:113,place:"Ghadir Khumm",milestone:"10 AH",title:"What did mawlā convey?",
  dates:"Iranica places the declaration in the Shia account on 18 Dhū al-Ḥijjah 10 AH. The opening of al-Kāfī 1/4/113 places ʿAlī’s death in Ramaḍān 40 AH.",
  account:"On the road between Mecca and Medina, a public statement tied the standing of ʿAlī to that of the Prophet. Al-Tirmidhī 3713 preserves the compact formulation with the term mawlā. Its wording alone gives little of the scene. The historical reference supplies the setting and records disagreement about political appointment.",
  reading:"In al-Kāfī 1/4/65/1, congratulations express recognition of leadership. If that detail stands, it helps explain how those present understood the declaration. The report’s chain still needs scrutiny. At Saqifah, ʿUmar’s retrospective account in al-Bukhārī places ʿAlī outside his group.",
  challenge:"An affirmation of loyalty can carry weight without defining a political office. Which independently transmitted details settle the sense of mawlā? Keep the question of who attended Saqifah separate.",
  witnesses:[ghadir,sunni("tirmidhi","3713"),majlisi(65,"3/265","majhūl, uncertain standing"),pledge],connections:["muhammad","fatima","hasan","husayn"],
  further:[["Return from the pilgrimage","/timeline/#event-1"],["Saqifah and the public pledge","/timeline/#event-2"],["The supplication of Kumayl","/turath/duas/#dua-kumayl"]]
 },{
  id:"fatima",chapter:114,place:"Medina",milestone:"After the Prophet’s death",title:"A claim concerning Fadak",
  dates:"Al-Kāfī 1/4/114/1 gives an interval of 75 days between father and daughter. Al-Bukhārī 4240–4241 gives six months. The appendix to al-Mīzān gives 3 Jumādā II 11 AH. We leave the intervals as given.",
  account:"The family member called to Mubāhalah in Muslim’s report appears as a claimant in the account of Fadak. Al-Bukhārī names several assets in the request. It also gives Abū Bakr’s reason for declining to transfer them and records the resulting estrangement.",
  reading:"A Twelver argument can begin by taking the claimant seriously as a witness to her father’s conduct. The legal argument then turns on which property was his at death. Reading the inheritance passages about Solomon and Zechariah helps identify the questions that a proposed exception must answer.",
  challenge:"The competing case appeals to a special rule for prophetic estates. Could that rule resolve the status of a gift said to have taken effect earlier? Look for evidence about possession before deciding ownership.",
  witnesses:[summons,sunni("bukhari","4240"),majlisi(114,"5/314","ṣaḥīḥ, sound"),appendix(2)],connections:["muhammad","ali","hasan","husayn"],
  further:[["Fadak · gift and inheritance","/turath/history/#fadak"],["The Prophet’s welcome","/turath/stories/prophet/#welcome"]]
 },{
  id:"hasan",chapter:115,place:"Kufa",milestone:"41 AH",title:"An agreement and a trust",
  dates:"Al-Kāfī records two birth years, 2 and 3 AH. Madelung reports 15 Ramaḍān 3 AH and places the surrender of authority in Iraq in Rabīʿ II 41 AH. For the death, compare late Ṣafar 49 AH in al-Kāfī, 7 Ṣafar 50 AH in the al-Mīzān appendix and Madelung’s preference for 5 Rabīʿ I 50 AH.",
  account:"In al-Bukhārī’s account, two armed groups face each other. Negotiators approach al-Ḥasan, and reconciliation becomes possible. Read the negotiations alongside the earlier family scene in which al-Kāfī depicts ʿAlī appointing him executor in the presence of witnesses.",
  reading:"The distinction between a trust conferred by a predecessor and the ability to govern a territory explains how Twelver readers can understand a peace agreement as an exercise of the Imam’s judgement.",
  challenge:"An executor also has ordinary family responsibilities. Which objects or instructions in the will would indicate a wider office? Which terms of the settlement can be verified separately?",
  witnesses:[sunni("bukhari","2704"),appendix(4),majlisi(66,"3/291","apparently ḥasan, good"),iranica("hasan-b-ali","Ḥasan b. ʿAli · XII/1, pp. 26–28 · birth, truce at Kufa and death")],
  connections:["ali","fatima","husayn","baqir"],further:[["Kufa and the succession","/timeline/#event-8"],["A grandson and the Prophet","/turath/stories/prophet/#hasan"]]
 },{
  id:"husayn",chapter:116,place:"Karbala",milestone:"10 Muḥarram 61 AH",title:"A brother’s instructions, a daughter’s task",
  dates:"Al-Kāfī gives a birth year of 3 AH. The appendix to al-Mīzān has 3 Shaʿbān 4 AH. Madelung records 5 Shaʿbān 4 AH and an alternative in mid-Jumādā I 6 AH. The notice and first report in al-Kāfī 1/4/116 connect his death with ʿĀshūrāʾ in 61 AH.",
  account:"First read the instructions al-Ḥasan is reported to have entrusted to his brother concerning burial. Then move to Karbala. A second account describes al-Ḥusayn placing a sealed document in his daughter Fāṭimah’s care while his son lay ill. She is a different person from her grandmother, the Prophet’s daughter.",
  reading:"These reports bring two kinds of responsibility into view. One brother undertakes a burial. A daughter safeguards a document and passes it on. Both stories ask how the family carried obligations across a death.",
  challenge:"Al-Majlisī gives weak assessments for these two chains. Can another source support the transfer itself, beyond confirming the deaths or the son’s illness?",
  witnesses:[karbala,appendix(5),majlisi(116,"5/362","disputed, personally judged sound"),majlisi(67,"3/304","ḍaʿīf, weak"),majlisi(68,"3/320","ḍaʿīf, weak")],connections:["ali","fatima","hasan","sajjad"],
  further:[["Ashura and the final stand","/turath/stories/karbala/#martyrdom"],["Ziyārat ʿĀshūrāʾ","/turath/ziyarat/#ziyarat-ashura"],["The day of ʿArafah","/turath/duas/#dua-arafah-husayn"]]
 },{
  id:"sajjad",chapter:117,place:"Karbala to Kufa",milestone:"After ʿĀshūrāʾ",title:"The survivor in Kufa",
  dates:"Madelung records birth years of 33, 36, 37, 38 and 50 AH, with 38 the more frequent account. Al-Kāfī gives 38 AH and places his death in 95 AH. For the death Madelung records both 94 and 95 AH as common, with 92, 93, 99 and 100 AH also transmitted.",
  account:"Illness kept ʿAlī ibn al-Ḥusayn from the fighting. After Karbala he was led into Kufa as a captive. The account discussed by Madelung credits his aunt Zaynab with intervening when the governor threatened his life. The narrative then follows the captives to Damascus.",
  reading:"In the Twelver account a sick survivor becomes the next bearer of a trust. Al-Kāfī 1/4/68/1 gives his sister a decisive part in the transfer. The prayer for parents in the Ṣaḥīfah invites a second kind of reading, centred on what a child owes to those who raised him.",
  challenge:"A prayer attributed to the Imam can illuminate how later readers understood him. What independent record establishes the custody of the document or the precise words spoken in Kufa?",
  witnesses:[iranica("ali-b-hosayn-b-ali","ʿAlī b. Ḥosayn · I/8, pp. 849–850 · birth, Karbala, captivity and death dates"),majlisi(68,"3/320","ḍaʿīf, weak")],
  connections:["husayn","baqir"],further:[["The court in Kufa","/turath/stories/karbala/#kufa"],["Zaynab and the captives","/turath/stories/karbala/#zaynab"],["Ṣaḥīfah · prayer 24","/turath/duas/#sahifa-parents"]]
 },{
  id:"baqir",chapter:118,place:"Medina",milestone:"114, 117 or 118 AH",title:"Who inherits a chest?",
  dates:"Al-Kāfī gives 57–114 AH. Madelung also records births in 54 or 59 AH and death dates of 117 AH from al-Wāqidī and 118 AH from Khalīfah ibn Khayyāṭ. He rejects an inferred birth in 44 AH and a death in 125–126 AH.",
  account:"The chapter opening links al-Bāqir’s father to al-Ḥusayn and his mother to al-Ḥasan. One account places a chest in his care at his father’s death. The brothers’ request for a share turns the contents of that chest into a question of inheritance.",
  reading:"Read the chapter’s two entries side by side. The catalogue labels them 0 and 1. One mentions books alongside a weapon, the other mentions the weapon. In a tradition of family teaching, that difference matters. A separate report attributes a practical lesson on the sequence of ablution to al-Bāqir.",
  challenge:"A personal bequest may also explain exclusive possession. Does either version of the chest account say who may interpret the law for others?",
  witnesses:[iranica("baqer-abu-jafar-mohammad","Bāqer · III/7, pp. 725–726 · rival dates and residence"),{title:kafi,locator:"1/4/69 · entries 0 and 1",url:base+"chapter/1/4/69"},majlisi(69,"3/322","majhūl for entry 1"),
   {title:"Al-Ṣadūq · Man lā yaḥḍuruhu al-Faqīh",locator:"34/1/11/2",url:base+"hadith/34/1/11/2",pointer:"34/1/11/2",grade:"Al-Behbūdī’s non-inclusion gives no reason or grade here."}],
  connections:["hasan","sajjad","sadiq"],further:[["Sources on ablution","/mizan/wudu-feet/"]]
 },{
  id:"sadiq",chapter:119,place:"Medina",milestone:"148 AH",title:"Reading a promise across generations",
  dates:"Al-Kāfī gives 83 AH for the birth and Shawwāl 148 AH for the death. It names al-Baqīʿ in Medina as the burial place.",
  account:"A report depicts al-Bāqir watching Jaʿfar walk by and applying Quran 28:5 to him. Compare the way that short scene identifies a person with a longer argument attributed to Jaʿfar himself in al-Kāfī 1/4/64/1 about how the Prophet explained Quran 4:59.",
  reading:"Both arguments rely on an interpreter connecting a Quranic description to a particular person. The first raises a further question. Read verse 28:4 before 28:5 to see whose oppression the passage first describes.",
  challenge:"Robert Gleave documents conflicting appeals to Jaʿfar’s authority. What warrants extending the promise beyond its immediate setting, and how securely can we attribute this application to al-Bāqir?",
  witnesses:[majlisi(70,"3/325","ḍaʿīf, weak"),authority,iranica("jafar-al-sadeq-ii-teachings","Jaʿfar al-Ṣādeq ii · XIV/4, pp. 351–356 · opening discussion","R. Gleave")],
  connections:["baqir","kazim"],further:[["The household and the two trusts","/explore/household/"]]
 },
 {
  id:"kazim",chapter:120,place:"Basra to Baghdad",milestone:"179–183 AH",title:"A question before imprisonment",
  dates:"The chapter notice preserves 128 and 129 AH for the birth in al-Abwāʾ. It dates departure from Medina to 20 Shawwāl 179 AH and death in prison to 6 Rajab 183 AH. Compare 25 Rajab that year in the al-Mīzān appendix.",
  account:"In al-Kāfī a question about the future of the community receives a very concrete answer. A boy enters the room and the questioner is directed to him. The boy is Mūsā. The later biographical notice traces his removal from Medina under Hārūn, through confinement in Basra to imprisonment in Baghdad.",
  reading:"For a Twelver reader, designation could precede public leadership by many years and retain its force when access to the Imam became difficult. Quran 32:24 suggests a way to ask about the relationship between patience and guidance.",
  challenge:"How much weight can the remembered gesture bear? Test the identity of the child against other reports. The chronology of confinement cannot settle the earlier exchange.",
  witnesses:[appendix(9),majlisi(71,"3/329","ḍaʿīf, weak"),report(72,1,"Al-Behbūdī · ṣaḥīḥ, sound · Ṣaḥīḥ al-Kāfī 1/36–37.")],
  connections:["sadiq","rida","jawad"],further:[["The reports in al-Kāfī","/turath/library/?q=1%2F4%2F71"]]
 },{
  id:"rida",chapter:121,place:"Marv",milestone:"201 AH",title:"Two ways of naming an heir",
  dates:"Al-Kāfī gives 148 AH for the birth and Ṣafar 203 AH for the death. Madelung records births in 151 and 153 AH, with 159 AH a later possibility. He prefers the last day of Ṣafar 203 AH for the death, mentioning proposals from Ṣafar 202 to Dhū al-Qaʿdah 203 AH. The al-Mīzān appendix gives 17 Ṣafar 203 AH. For the public pledge in Marv he gives 2 Ramaḍān 201 AH from al-Ṭabarī and 5 Ramaḍān from al-Ṣūlī.",
  account:"A conversation reported in al-Kāfī turns on what Mūsā called his son. Hishām reads this language as an indication of succession. Years later al-Maʾmūn appointed al-Riḍā heir to the caliphate. A conversation among followers and a public ceremony at court recognise two different kinds of authority.",
  reading:"Al-Riḍā lived generations after Mubāhalah. He enters this study as a later interpreter of Quran 3:61. In the debate recorded by al-Ṣadūq, how does the Prophet’s choice of companions support an argument about the household’s standing?",
  challenge:"Hishām’s inference adds something to the words he heard reported. What evidence establishes that the father intended this interpretation? A later political appointment cannot answer for him.",
  witnesses:[appendix(10),report(72,1,"Al-Behbūdī · ṣaḥīḥ, sound · Ṣaḥīḥ al-Kāfī 1/36–37."),iranica("ali-al-reza","ʿAlī al-Reżā · I/8, pp. 877–880 · birth, appointment, ceremony at Marv and death at Ṭūs"),
   {title:"Al-Ṣadūq · ʿUyūn akhbār al-Riḍā",locator:"Al-Islam.org · vol. 1, ch. 23, report 23-1 · third verse on election",url:"https://al-islam.org/uyun-akhbar-ar-ridha-volume-1-shaykh-saduq/chapter-23-al-ridhas-debates-al-mamun-regarding"}],
  connections:["muhammad","kazim","jawad"],further:[["Read the debate in Turath","/turath/books/#uyun-akhbar-al-rida"],["Mubāhalah · the participants","/turath/stories/mubahilah/#summons"]]
 },{
  id:"jawad",chapter:122,place:"Baghdad",milestone:"220 AH",title:"The objection about age",
  dates:"The opening notice gives Ramaḍān 195 AH for his birth and the end of Dhū al-Qaʿdah 220 AH for his death. The al-Mīzān appendix gives 10 Rajab 195 AH for the birth instead. Al-Kāfī places his burial near his grandfather Mūsā in Baghdad.",
  account:"One report asks those leaving a gathering to renew their pledge to Abū Jaʿfar. Another puts the question of his youth directly to his father. The latter account answers through the example of Jesus (peace be upon him).",
  reading:"Compare the child speaking of prophethood in Quran 19:30 with the wisdom given to John (peace be upon him) in 19:12. The first comparison comes from the report. The second is a question for the reader. Together they test whether youth alone disqualifies a person from divine responsibility.",
  challenge:"An analogy can show possibility. What additional testimony identifies a particular child as the Imam? Check where the first narrator relies on an unnamed participant.",
  witnesses:[appendix(11),majlisi(73,"3/372","ḍaʿīf, weak"),report(73,13,"Al-Majlisī · majhūl, uncertain standing · Mirʾāt al-ʿuqūl 3/378.")],
  connections:["kazim","rida","hadi"],further:[["The reports in al-Kāfī","/turath/library/?q=1%2F4%2F73"]]
 },{
  id:"hadi",chapter:123,place:"Medina to Samarra",milestone:"252 or 254 AH",title:"When two editions differ",
  dates:"The notice gives 15 Dhū al-Ḥijjah 212 AH or Rajab 214 AH for his birth. For his death the Arabic gives late Jumādā II or Rajab, both in 254 AH. The linked English text gives 26 Jumādā II 252 AH for the first reading and Rajab 254 AH for the second. Compare the al-Mīzān appendix, which gives 2 Rajab 212 AH and 3 Rajab 254 AH for birth and death.",
  account:"The opening notice records his journey from Medina at the summons of al-Mutawakkil and his burial at home in Samarra. A separate report looks back to two earlier journeys of his father. A companion asked who would succeed him. The account distinguishes the reassurance given on one departure from the naming of ʿAlī on the other.",
  reading:"The second exchange offers a much more explicit identification than the one Hishām inferred in the account of al-Riḍā. Read the two accounts together and mark where a witness interprets an answer.",
  challenge:"The two digital presentations disagree about one year. Was the difference already present in the printed texts? Check the underlying editions before attributing it to a translator or a copyist.",
  witnesses:[appendix(12),majlisi(74,"3/383","ḥasan, good"),report(72)],connections:["jawad","rida","askari"],
  further:[["The next designation","/turath/library/?q=1%2F4%2F75%2F1"]]
 },{
  id:"askari",chapter:124,place:"Samarra",milestone:"260 AH",title:"Who was present at the will?",
  dates:"Al-Kāfī reports a difference between copies. Both give 232 AH for the birth, one in Ramaḍān and another in Rabīʿ I. The opening dates his death to 8 Rabīʿ I 260 AH. The al-Mīzān appendix prints 8 Rabīʿ II for both birth and death, an edition detail to verify.",
  account:"Yaḥyā ibn Yasār describes being called with others to witness a will concerning al-Ḥasan four months before his father’s death. Later the son would be buried in the same house as his father. The division after his own death raised the question of succession anew.",
  reading:"Compare the testimony of a group gathered at a will with the two messages reported by one recipient in the next chapter. What would each kind of testimony allow a community in Samarra to verify?",
  challenge:"One witness saying that others attended still leaves a single account here. Can any of the others be heard in a separate chain? Arjomand records competing explanations of what happened after 260 AH.",
  witnesses:[appendix(13),majlisi(75,"3/387","majhūl, uncertain standing"),majlisi(76,"4/1","disputed"),absence],connections:["hadi","mahdi"],
  further:[["The birth notice and reports","https://thaqalayn.com/chapter/1/4/125"]]
 },{
  id:"mahdi",chapter:125,place:"The two occultations",milestone:"260–329 AH",title:"When the last deputy died",
  dates:"Al-Kāfī opens with 15 Shaʿbān 255 AH. Report 1 in the same chapter gives 256 AH. The interval 260–329 AH marks the period from al-ʿAskarī’s death to the death of the last deputy in the Twelver account.",
  account:"The Twelver account identifies a son of al-ʿAskarī as the continuing Imam. A correspondent reports receiving notice about the succession twice. The brief report does not name the successor. Compare the birth notice and the first report of chapter 125 before drawing an identification.",
  reading:"In the account of the deputies, al-Sāmarrī received instructions shortly before his death to leave his office unfilled. This is the turning point between the lesser and greater occultations. It raises a practical question about how a community should weigh later claims to speak for the Imam.",
  challenge:"The historical evidence for a network of representatives and the theological case for a living Imam require different arguments. What establishes each? The cited dates provide no timetable for a return.",
  witnesses:[majlisi(76,"4/1","disputed"),majlisi(125,"6/171","weak according to the prevalent view"),absence],connections:["askari","hadi"],
  further:[["Ziyārat Āl Yāsīn","/turath/ziyarat/#ziyarat-al-yasin"],["Duʿāʾ al-Nudbah","/turath/duas/#dua-nudba"]]
 }
];

export const householdEdition={date:"2026-12-30",version:"2",method:"AI comparison v1"};
export function evidenceForPerson(id:string){return biographies.find(row=>row.id===id)}
