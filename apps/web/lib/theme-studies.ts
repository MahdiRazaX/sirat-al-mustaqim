// Original readings, with links to the specific editions consulted. No corpus text.
export type ReadingSource=[string,string];
export interface ThemeStudy {
  revised?:string;
  id:string;title:string;word:string;category:string;verses:string[];search:string;related:string[];
  comparison?:{question:string;entries:[[string,string],[string,string]];method:string};
  scene:string;shia:string;sunni:string;argument:string;limit:string;sources:ReadingSource[];
}
const th=(key:string,title:string):ReadingSource=>[title+" · "+key,"https://thaqalayn.com/hadith/"+key];
const ik=(v:string):ReadingSource=>["Ibn Kathīr · abridged English · "+v,"https://quran.com/"+v+"/tafsirs/en-tafisr-ibn-kathir"];
const mk=(v:string):ReadingSource=>["Ibn Kathīr · Arabic · "+v,"https://quran.ksu.edu.sa/tafseer/katheer/sura"+v.replace(":","-aya")+".html"];
const narration=(id:string,label:string):ReadingSource=>[label,"https://sunnah.com/"+id];
const mizan=(n:number):ReadingSource=>["Al-Mīzān · 16:65–77 · traditions, no. "+n,"https://almizan.org/chapter-16-al-nahl/verses-65-77"];
const light=th("1/4/13/5","Al-Kāfī");
const trusts=narration("tirmidhi:3788","Al-Tirmidhī 3788");
const family=narration("muslim:2404d","Muslim 2404d · account of Saʿd");
const two=th("28/1/33/1","Maʿānī al-Akhbār");
export const studies:ThemeStudy[]=[
 {
  id:"light",category:"Parables",word:"نور",title:"The niche, the lamp and the glass",
  verses:["24:35","24:36","33:46","57:12"],search:"light candle lantern mishkat olive tree Fatima Hasan Husayn مصباح زجاجة مشكاة",
  related:["purification","thaqalayn"],
  scene:"Follow the objects from the outside in. A niche contains a lamp. Glass surrounds the flame and catches the light like a star. The closing words turn the reader from the objects to the One who guides. What might it mean for a person to carry that guidance?",
  shia:"Al-Kāfī 1/4/13/5 attributes to Imam al-Ṣādiq (peace be upon him) a reading that relates the niche to Lady Fāṭimah, the lamp to al-Ḥasan and the glass to al-Ḥusayn (peace be upon them). The succession of lights becomes a succession of Imams. In al-Tawḥīd 14/2/15/5, a report from Imam al-Bāqir instead places the lamp in the Prophet’s breast, understands it as knowledge and identifies the glass with Imam ʿAlī.",
  sunni:"Ibn Kathīr discusses more than one referent for the light. In one reading the clear glass evokes the believer’s heart, illuminated by faith and revelation. This too is a symbolic reading. Its subject is the recipient of guidance.",
  argument:"The two Twelver accounts ask different questions. One traces guidance through a family. The other asks how the Prophet’s knowledge is held and transmitted. Quran 33:46 already uses the image of a radiant lamp for a human messenger. That makes a personal application intelligible.",
  limit:"The verse does not name the family members. Treat the two mappings as attributed applications, each requiring its own chain assessment. Neither justifies turning every instance of the word light into a personal name.",
  sources:[light,th("14/2/15/5","Al-Ṣadūq · al-Tawḥīd"),th("14/2/15/1","Al-Tawḥīd · light as guidance"),ik("24:35"),["Nūr al-Qurʾān · 24:35","https://thaqalayn.com/quran/24/35"]]
 },
 {
  id:"bee",category:"Parables",word:"النحل",title:"What does the bee teach about guidance?",
  verses:["16:68","16:69","16:66","28:7"],search:"honey knowledge bees inspiration revelation wahi wahy شفاء عسل أوحى",
  related:["infallibility","thaqalayn"],
  scene:"The bee receives direction, makes a home, follows a path and produces something from which others benefit. The preceding image of milk also moves from a hidden process to a gift people receive. How far can this pattern travel?",
  shia:"In the traditions on 16:65–77, al-Ṭabāṭabāʾī cites a report through Tafsīr al-Qummī from Imam al-Ṣādiq (peace be upon him). The bees figure teachers of the Household, and what reaches others figures knowledge. Al-Ṭabāṭabāʾī explicitly calls this kind of reading metaphorical. He records a variant application to the Prophet.",
  sunni:"Ibn Kathīr understands the inspiration as direction given to the bee. He considers how it finds its way back and why a reader should reflect on the benefit that comes from so small a creature.",
  argument:"The analogy has a sequence. A teacher receives guidance, follows it and then benefits other people. The comparison is especially suggestive for a tradition that treats the lives of the Ahlul Bayt as teachings. Compare the direction given to the mother of Moses in 28:7. The recipient and task affect the meaning of inspiration.",
  limit:"The observation about bees stands on its own. Establishing a particular teacher’s authority requires more than this analogy. Al-Mīzān quotes an earlier report, so reading both books does not produce two separate witnesses.",
  sources:[mizan(3),ik("16:68"),["Al-Burhān · commentary on 16:68–69","https://www.altafsir.com/Tafasir.asp?LanguageId=1&UserProfile=0&tAyahNo=68&tDisplay=yes&tMadhNo=4&tSoraNo=16&tTafsirNo=110"]]
 },
 {
  revised:"30 December 2026",id:"unseen",category:"Belief",word:"الغيب",title:"What counts as belief in the unseen?",
  verses:["2:3","2:4","10:20","72:26","72:27"],search:"Qaim al-Qāʾim ghayb hidden proof occultation Mahdi ghayba غيبة القائم",
  related:["occultation","absence-birth","reappearance-date"],
  scene:"At the start of al-Baqarah, faith in what is unseen appears alongside prayer and spending. The next verse names earlier revelation and the hereafter. The description moves between an unseen reality and practices others can see.",
  shia:"In Kamāl al-Dīn 39/1/5/3, a question put to Imam al-Ṣādiq (peace be upon him) receives a particular application. The faithful are identified with the followers of ʿAlī and the unseen with God’s hidden proof. The report brings 10:20 into the argument about waiting for a sign. Nūr al-Qurʾān also explains that the word has broad scope and covers realities beyond the senses.",
  sunni:"Ibn Kathīr collects readings that include God, angels, resurrection and the final meeting with God. He treats these as examples of a wider category. A reader need not witness an event personally to believe reliable testimony about it.",
  argument:"A general class can have a specific instance. If a hidden Imam is established on independent grounds, the first reading explains how waiting faithfully can have a place within the verse. The practices named beside belief give that waiting a visible shape.",
  limit:"The logic cannot run backwards. The existence of things unseen does not establish the birth, identity or present state of a specific person. Those questions need their own evidence.",
  comparison:{
   question:"Do the two references supply two independent witnesses?",
   entries:[["https://thaqalayn.com/hadith/39/1/5/2","Al-Ṣadūq records a response attributed to Imam al-Ṣādiq (peace be upon him) which applies belief in the unseen to affirming the rising of al-Qāʾim."],
    ["https://thaqalayn.com/hadith/39/2/31/19","The second occurrence quotes the shorter clause at 2:3 and gives the same application. Its English rendering uses the language of an uprising."]],
   method:"Count one route. Both transmissions pass through Muḥammad ibn Mūsā ibn al-Mutawakkil, Muḥammad ibn Yaḥyā al-ʿAṭṭār, Aḥmad ibn Muḥammad ibn ʿĪsā, ʿUmar ibn ʿAbd al-ʿAzīz and unnamed intermediaries before Dāwūd al-Raqqī. Identifying those intermediaries could change the assessment. The adjacent report about the hidden proof follows a different route and makes a different claim."
  },
  sources:[th("39/1/5/3","Al-Ṣadūq · Kamāl al-Dīn"),th("39/1/5/2","Al-Ṣadūq · Kamāl al-Dīn"),th("39/2/31/19","Al-Ṣadūq · Kamāl al-Dīn"),ik("2:3"),["Nūr al-Qurʾān · English · scope of the unseen at 2:3","https://thaqalayn.com/quran/2/3"]]
 },
 {
  id:"openings",category:"Letters",word:"الم",title:"Why begin with Alif, Lām, Mīm?",
  verses:["2:1","2:2","3:1","29:1","30:1","31:1","32:1","42:1","42:2"],search:"letters alif lam mim meem muqattaat huruf initials disconnected alphabet حروف مقطعة",
  related:["straight-path","infallibility"],
  scene:"Try reading the first two verses of chapters 2 and 29 in turn. Both sound out the same letters. One continues by introducing the Book, the other by asking whether a claim to faith will go untested. The opening invites the ear to notice what follows.",
  shia:"Nūr al-Qurʾān records a tradition associating the scattered letters with the divine name. It also sets out an argument attributed to Imam al-Riḍā (peace be upon him) that the revelation uses the very letters available to its hearers. The challenge concerns what is composed from them.",
  sunni:"Ibn Kathīr reports views that reserve their meaning to God, as well as readings that treat the letters as names or openings. He distinguishes uncertainty about their meaning from a claim that they are meaningless.",
  argument:"The material shared by speaker and hearer can itself make a point about revelation. A reading about the divine name asks a different question about who knows its meaning. Reading the six Alif Lām Mīm openings together allows both questions to be kept in view.",
  limit:"Counting letters describes this specific written text under a stated convention. It cannot validate a decoding key, date a future event or decide which transmitted explanation is authentic.",
  sources:[["Nūr al-Qurʾān · 2:1, discussion of the abbreviated letters","https://thaqalayn.com/quran/2/1"],ik("2:1")]
 },
 {
  id:"trusts",
  category:"Textual comparison",
  word:"أطيعوا",
  title:"Quran and Sunnah or Quran and Ahlul Bayt?",
  verses:["4:59","3:103","33:21","33:33"],
  search:"Quran and Sunnah Sunna Quran and Ahlul Bayt Thaqalayn two weighty things Itrah family household Malik Muwatta balagh Tirmidhi Jabir Arafah Khumm عترتي أهل بيتي سنة نبيه الثقلين",
  related:["two-trusts-words","thaqalayn","imamate"],
  scene:"Quran 4:59 directs believers to refer disputes to God and His Messenger. How can they do that after the death of the Prophet Muḥammad (peace and blessings be upon him and his family)? Start with a smaller question. When the reports describe what he left behind, what do they pair with the Book?",
  comparison:{"question":"What accompanies the Book?","entries":[["https://sunnah.com/malik/46/3","The Prophet’s Sunnah. Mālik says the report reached him. This entry leaves the intervening transmitters unnamed."],["https://sunnah.com/tirmidhi:3786","The Prophet’s kindred, identified as his household. Jābir places the address at ʿArafah."]],"method":"Compare the wording first. The two records do not establish that one was edited into the other."},
  shia:"In Maʿānī al-Akhbār 28/1/33/1, the Prophet pairs the Book with his kindred and says the two will remain together until they meet him at the Pool. A listener then asks who the kindred are. It is Abū Saʿīd al-Khudrī who answers that they are the Household. Al-Kāfī 1/4/64/1 goes further. Imam Jaʿfar al-Ṣādiq (peace be upon him) is reported to apply 4:59 to ʿAlī, al-Ḥasan and al-Ḥusayn (peace be upon them). Asked why the verse gives no names, he points to prayer. The Prophet taught its number of units. He could likewise explain whom to obey.",
  sunni:"Mālik’s Muwaṭṭaʾ 46/3 pairs the Book with the Prophet’s Sunnah. Mālik introduces this as a balāgh, a report that reached him, without naming the transmitters between him and the Prophet. In al-Tirmidhī 3786, Jābir recalls a sermon at ʿArafah pairing the Book with the Prophet’s kindred. Here the identification of the kindred as the Household appears inside the reported speech. Al-Tirmidhī 3788 adds the image of a rope and the promise that the two remain together until the Pool. Muslim 2408a locates a sermon at Khumm and distinguishes an appeal to hold to the Book from repeated reminders about duties to the family.",
  argument:"Ibn Kathīr reads obedience to the Messenger in 4:59 as following his Sunnah. The Twelver question is who can teach that Sunnah when believers disagree. Al-Tirmidhī’s accounts put the Household alongside the Book in a promise of protection from error. That gives a reason to seek their teaching. The account in al-Kāfī makes the further case for the authority of particular teachers.",
  limit:"Compare the Arabic chains. One branch of al-Tirmidhī 3788 and the report in Maʿānī both run through ʿAṭiyyah from Abū Saʿīd. Counting the books as wholly independent witnesses would overstate the evidence. The gap in Mālik’s entry concerns that route alone. These differences neither establish deliberate replacement of a phrase nor settle whether the Household alone has authority to interpret the Sunnah.",
  sources:[["Quran 4:59 · disputes and obedience","https://quran.com/4/59"],["Mālik · al-Muwaṭṭaʾ · book 46, report 3","https://sunnah.com/malik/46/3"],["Al-Tirmidhī 3786 · Jābir at ʿArafah","https://sunnah.com/tirmidhi:3786"],["Al-Tirmidhī 3788 · Arabic routes through Abū Saʿīd and Zayd","https://sunnah.com/tirmidhi:3788"],["Muslim 2408a · Zayd’s account of Khumm","https://sunnah.com/muslim:2408a"],["Al-Ṣadūq · Maʿānī al-Akhbār · 28/1/33/1","https://thaqalayn.com/hadith/28/1/33/1"],["Al-Kulaynī · al-Kāfī · 1/4/64/1","https://thaqalayn.com/hadith/1/4/64/1"],["Ibn Kathīr · abridged English commentary on 4:59","https://quran.com/4:59/tafsirs/en-tafisr-ibn-kathir"]]
 },
 {
  id:"household",
  category:"Textual comparison",
  word:"البيت",
  title:"Who answered the question about the wives?",
  verses:["33:33","33:32","33:34","4:59"],
  search:"Zayd ibn Arqam Khumm wives Umm Salama charity zakat sadaqa Banu Hashim family أهل البيت أزواج النبي زيد",
  related:["thaqalayn","purification","ghadir-khumm"],
  scene:"The Prophet Muhammad (peace and blessings be upon him and his family) speaks at Khumm. Later, visitors ask Zayd ibn Arqam whom the Prophet meant by his household. In the two accounts below, keep track of when the sermon ends and Zayd begins to answer.",
  comparison:{"question":"How does Zayd answer?","entries":[["https://sunnah.com/muslim:2408a","Through Abū Ḥayyān, Zayd first includes the wives in the household. He then distinguishes the kin subject to the restriction on charity."],["https://sunnah.com/muslim:2408d","Through Saʿīd ibn Masrūq, Zayd answers in the negative. He reasons from the possibility of divorce and stresses enduring kinship."]],"method":"Follow both routes back to Yazīd ibn Ḥayyān. The sermon and the visitors’ later questions have different speakers."},
  shia:"In al-Kāfī 1/4/64/1, Imam Jaʿfar al-Ṣādiq (peace be upon him) is asked about obedience in 4:59. His answer describes the Prophet drawing ʿAlī, Fāṭimah, al-Ḥasan and al-Ḥusayn (peace be upon them) under a cloak. Umm Salamah receives reassurance while the Prophet singles out the four. The report uses that act to explain who can interpret and carry forward his guidance.",
  sunni:"Muslim 2424 also names the four under the cloak. In his commentary on 33:33, Ibn Kathīr includes the wives on the basis of the surrounding address. In Muslim 2408a, Zayd names the families of ʿAlī, ʿAqīl, Jaʿfar and al-ʿAbbās when he discusses the restriction on receiving charity. That is a wider group than the four under the cloak.",
  argument:"Ask a different question of each passage. Who is addressed in the surrounding verses? Who is gathered for the prayer? Which kin are subject to a rule about charity? The strongest point for a distinct role for the four is the Prophet’s deliberate action. The Twelver report connects it to authority through 4:59. The rule about charity alone cannot do that work.",
  limit:"Both versions in Muslim pass through Yazīd ibn Ḥayyān from Zayd. The answers about wives belong to Zayd’s conversation with his visitors. The two routes preserve different wording within one collection. To show that a later editor altered either route would require dated copies of that same route.",
  sources:[["Muslim 2408a · Book 44, report 55","https://sunnah.com/muslim:2408a"],["Muslim 2408d · Book 44, report 58","https://sunnah.com/muslim:2408d"],["Al-Kāfī · 1/4/64/1","https://thaqalayn.com/hadith/1/4/64/1"],["Muslim 2424 · account of ʿĀʾishah","https://sunnah.com/muslim:2424"],["Ibn Kathīr · 33:33 · abridged English","https://quran.com/33:33/tafsirs/en-tafisr-ibn-kathir"]]
 },
 {
  id:"paper",
  category:"Textual comparison",
  word:"كتاب",
  title:"The Thursday request · Who said what?",
  verses:["4:59"],
  search:"Thursday pen paper ink document will calamity writing illness succession Ibn Abbas Umar Abu Bakr Ali Aisha dispute قرطاس رزية الخميس حسبنا كتاب الله",
  related:["last-document","thaqalayn"],
  scene:"During his final illness, the Prophet Muḥammad (peace and blessings be upon him and his family) asked to write something that would keep his hearers from going astray. Ibn ʿAbbās remembered the dispute that followed as a calamity. Read 4:59 alongside the scene. Where does the verse direct believers when they disagree?",
  comparison:{"question":"Which objection is attributed to a named speaker?","entries":[["https://sunnah.com/bukhari:5669","ʿUmar is named in connection with the Prophet’s pain and the sufficiency of the Book. The people present disagree over what to do."],["https://sunnah.com/bukhari:4431","The words questioning lucidity are reported in the plural. Ibn ʿAbbās does not name an individual speaker here."]],"method":"A name from one version cannot simply be attached to a different sentence in the other."},
  shia:"A Twelver reader can ask how an appeal to the Quran could settle a dispute while the Messenger himself was giving a direction. Al-Kāfī 1/4/126/1 offers a reason to consider succession. In a separate encounter at the Sacred Mosque, a visitor identified as al-Khiḍr (peace be upon him) testifies that Imam ʿAlī (peace be upon him) is the Prophet’s executor and traces the line of Imams. Al-Majlisī grades this report ṣaḥīḥ in Mirʾāt al-ʿUqūl 6/203. It gives no account of Thursday.",
  sunni:"Follow the two routes from Ibn ʿAbbās. Through ʿUbayd Allāh ibn ʿAbd Allāh, Bukhārī 114 and 5669 and Muslim 1637c name ʿUmar as saying the Prophet was in severe pain and the Book of God sufficed. Through Saʿīd ibn Jubayr, Bukhārī 4431 and Muslim 1637a report a question about the Prophet’s lucidity. Muslim 1637b gives a statement instead. These three versions use the plural “they” without identifying a speaker.",
  argument:"The named objection can be examined on its own. Attributing the words about lucidity to ʿUmar requires another link. The two routes also lead back to one narrator, Ibn ʿAbbās. Counting each appearance in a collection as a separate witness would inflate the evidence.",
  limit:"Muslim 2387 gives a serious alternative. ʿĀʾishah recalls a request to summon Abū Bakr and her brother for a document concerning rival claims. She gives no Thursday date. Identifying the two requests as one event requires further evidence. Neither that account nor the testimony in al-Kāfī recovers the intended wording. The differences between reports alone cannot establish deliberate editing.",
  sources:[["Al-Kāfī · 1/4/126/1 · report and grading","https://thaqalayn.com/hadith/1/4/126/1"],["Bukhārī 114 · writing knowledge","https://sunnah.com/bukhari:114"],["Bukhārī 5669 · disagreement in the room","https://sunnah.com/bukhari:5669"],["Muslim 1637c · named objection","https://sunnah.com/muslim:1637c"],["Bukhārī 4431 · Thursday","https://sunnah.com/bukhari:4431"],["Muslim 1637a · question","https://sunnah.com/muslim:1637a"],["Muslim 1637b · statement","https://sunnah.com/muslim:1637b"],["Muslim 2387 · account of ʿĀʾishah","https://sunnah.com/muslim:2387"]]
 },
 {
  id:"fatima",
  category:"Textual comparison",
  word:"يؤذون",
  title:"Whose hurt does the Prophet share?",
  verses:["33:57","17:26"],
  search:"Fatima Fatimah anger distress hurt displeasure Fadak gift inheritance Abu Bakr marriage ʿAli غضب فاطمة فدك أذى",
  related:["fadak","purification"],
  scene:"Quran 33:57 warns against harming God and His Messenger. The verb yuʾdhūna shares its root with yuʾdhīnī, “hurts me”, in Muslim 2449b. There the Prophet Muḥammad (peace and blessings be upon him and his family) describes how deeply he shares the hurt of Lady Fāṭimah (peace be upon her). How far does that bond reach?",
  comparison:{"question":"What changes when the same root appears in a second account?","entries":[["https://sunnah.com/bukhari:3714","Aghḍabahā describes someone causing Fāṭimah’s anger. The Prophet connects her anger with his own."],["https://sunnah.com/bukhari:3092","Fa-ghaḍibat describes her reaction when the inheritance claim is refused. The speaker reporting her response is ʿĀʾishah."]],"method":"The root gh–ḍ–b connects a general saying with a reported event. Applying one to the other requires a further argument."},
  shia:"Al-Mufīd records a report through Saʿd ibn Abī Waqqāṣ that goes in both directions. Those who bring her joy bring the Prophet joy, and those who distress her distress him. In al-Ṣadūq’s account, the Prophet addresses Imam ʿAlī (peace be upon him) in a family gathering and asks him to care for her after his death.",
  sunni:"In Bukhārī 3714, al-Miswar ibn Makhramah relates a brief saying connecting her anger to the Prophet’s. In Bukhārī 5230 and Muslim 2449a, the same narrator places the language of shared hurt in a pulpit address about a proposed second marriage for ʿAlī. Muslim 2449b gives the bond in a single sentence without that setting.",
  argument:"A Twelver argument about Fadak can begin within Bukhārī itself. Compare aghḍabahā, “made her angry”, in 3714 with fa-ghaḍibat, “she became angry”, in 3092–93. In the latter, ʿĀʾishah describes Fāṭimah’s reaction when Abū Bakr refused her inheritance claim. The parallel account in 4240–41 uses a different verb, wajadat ʿalā, for her displeasure. If the Prophet’s warning applies generally, how should that sustained grievance weigh in judging the refusal?",
  limit:"Abū Bakr appeals to a prophetic rule treating the estate as charity. A lifetime gift would raise a different legal question. Al-Kāfī links such a grant to 17:26, though al-Majlisī grades this report majhūl (unknown). The verbal parallel alone cannot establish ownership, intent or whether the warning in 33:57 applies to a particular person.",
  sources:[["Quran · 33:57","https://quran.com/33/57"],["Quran · 17:26","https://quran.com/17/26"],["Al-Mufīd · Al-Amālī · 13/31/2/1","https://thaqalayn.com/hadith/13/31/2/1"],["Al-Ṣadūq · Al-Amālī · 29/1/73/18","https://thaqalayn.com/hadith/29/1/73/18"],["Al-Bukhārī 3714 · anger","https://sunnah.com/bukhari:3714"],["Al-Bukhārī 5230 · pulpit address","https://sunnah.com/bukhari:5230"],["Muslim 2449a · marriage proposal","https://sunnah.com/muslim:2449a"],["Muslim 2449b · brief form","https://sunnah.com/muslim:2449b"],["Al-Bukhārī 3092–93 · inheritance","https://sunnah.com/bukhari:3092"],["Al-Bukhārī 4240–41 · Fadak","https://sunnah.com/bukhari:4240"],["Al-Kāfī · 1/4/130/5 · lifetime gift","https://thaqalayn.com/hadith/1/4/130/5"],["Al-Majlisī · Mirʾāt al-ʿuqūl 6/267 · grade under report 5","https://thaqalayn.com/ar/hadith/1/4/130/5"]]
 },
 {
  id:"sent-light",category:"Textual comparison",word:"النور",title:"A verse number that needs checking",
  verses:["64:8","68:4","7:157"],search:"al Kafi mismatch editions citation correction reference discrepancy Abu Khalid light",
  related:["infallibility","thaqalayn"],
  scene:"The English page for al-Kāfī 1/4/13/1 directs the reader to 68:4. Read both verses. The declaration about character is in 68:4, while the instruction to believe in God, His Messenger and the light sent down occurs at 64:8. The Arabic report preserves the latter wording.",
  shia:"The reply attributed to Imam al-Bāqir (peace be upon him) describes the Imams as a light that illuminates believers’ hearts. The Arabic record gives al-Majlisī’s assessment in Mirʾāt al-ʿUqūl 2/352 as weak according to the prevalent view.",
  sunni:"Ibn Kathīr’s Arabic and abridged English commentaries on 64:8 both identify the revealed light here with the Quran. That fits the act of sending down in this passage.",
  argument:"First establish which verse the narrator is discussing. Then compare a reading about revelation with one about the guides who bring its teaching into a life. Correctly locating the verse makes a fair comparison possible even when the report is contested.",
  limit:"This is a cross-reference discrepancy observed in the linked digital edition. Determining when it arose would require dated witnesses to the same passage. The discrepancy supplies no evidence of intent.",
  sources:[th("1/4/13/1","Al-Kāfī · English reference as consulted"),["Al-Kāfī · Arabic and grading · 1/4/13/1","https://thaqalayn.com/ar/hadith/1/4/13/1"],mk("64:8"),ik("64:8")]
 },
 {
  id:"walk",category:"Textual comparison",word:"نورا",title:"One report, two judgements about its chain",
  verses:["57:28","28:52","28:53","28:54"],search:"double mercy walking light grading Majlisi Behbudi sanad imam نور",
  related:["imamate","infallibility"],
  scene:"A listener in al-Kāfī 1/4/13/3 asks about people who received scripture before the Quran and the double reward described in al-Qaṣaṣ. The response turns to the double mercy and light by which a person walks in al-Ḥadīd.",
  shia:"The report from Imam al-Bāqir (peace be upon him) applies the light to the Imam a person follows. The linked edition cites al-Majlisī, Mirʾāt 2/356, as judging the report weak and al-Behbūdī, Ṣaḥīḥ al-Kāfī 1:28, as judging it sound.",
  sunni:"Ibn Kathīr records an explanation through Saʿīd ibn Jubayr that relates the two rewards to the two communities and the light to guidance out of ignorance.",
  argument:"Both readings make light something a person uses to move wisely. The Twelver account supplies a particular way that guidance becomes practicable, through following a living teacher. Its distinctive claim is about the guide’s identity.",
  limit:"Two judgements about one chain remain two judgements. One cannot add them up as independent transmissions or silently pick the more favourable one. The reasons for the disagreement require the critics’ full arguments.",
  sources:[th("1/4/13/3","Al-Kāfī · both gradings below report 3"),mk("57:28")]
 },
 {
  id:"follow-light",category:"Belief",word:"النور",title:"Following the light sent with the Messenger",
  verses:["7:157","7:158","64:8","33:21"],search:"light revelation messenger prophetic example Ali follow",
  related:["thaqalayn","prophetic-choice"],
  scene:"The verbs in 7:157 distinguish believing the Messenger, supporting him and following the light sent with him. A reader can ask what is followed and who can teach it after his death.",
  shia:"Al-Kāfī 1/4/13/2 applies the light to Imam ʿAlī (peace be upon him) and the Imams after him. The edition records al-Majlisī’s label mursal in Mirʾāt 2/354, signalling a gap in transmission.",
  sunni:"Ibn Kathīr understands the light here as the Quran and revealed Sunnah conveyed by the Prophet Muhammad (peace and blessings be upon him and his family).",
  argument:"The two trusts tradition gives a reason to ask whether fidelity to revelation includes attention to teachers from the Prophet’s house. That argument can grant the importance of the Sunnah while asking whose practice reliably explains it.",
  limit:"The distinction between a text and its teachers is an interpretive bridge. The verse by itself does not enumerate teachers. The gap noted in the report increases the need for separate corroboration.",
  sources:[th("1/4/13/2","Al-Kāfī · al-Majlisī’s assessment"),ik("7:157"),trusts]
 },
 {
  id:"resurrection",category:"Parables",word:"نورهم",title:"A light that goes before the believers",
  verses:["57:12","57:13","66:8","24:35"],search:"resurrection Day judgement light path right hands",
  related:["divine-justice","imamate"],
  scene:"In 57:12 light moves ahead of believers and at their right. In the next verse others ask to borrow it. This scene asks what it means for guidance to belong to someone when another person needs it.",
  shia:"Toward the end of al-Kāfī 1/4/13/5, the light going ahead is applied to the Imams leading the faithful. The same narration has already applied the lamp and glass of 24:35 to members of the Household.",
  sunni:"Ibn Kathīr cites reports connecting the reach of the light to a person’s deeds. The image expresses the consequences of what believers themselves did during life.",
  argument:"On a Twelver reading a path is visible because a guide walks ahead, but following requires the traveller’s own action. The picture of someone asking to borrow light sharpens the distinction between having access to a guide and actually following.",
  limit:"One report interprets both images. Their agreement within that account illustrates a consistent reading, while establishing independent testimony requires another route.",
  sources:[light,ik("57:12")]
 },
 {
  id:"descendants",category:"Ahlul Bayt",word:"ذرية",title:"Can a daughter’s children be called sons?",
  verses:["6:84","6:85","16:72","3:61"],search:"Jesus Isa Mary Maryam Hasan Husayn Fatima sons Mubahila lineage grandchildren",
  related:["mubahilah","purification"],
  scene:"When 3:61 invites each side to bring its sons, who belongs in that description? Before approaching a debate about authority, compare the Quran’s use of descent in a different family.",
  shia:"Al-Mīzān on 16:65–77 transmits, in tradition 6, an explanation attributed to Imam al-Ṣādiq (peace be upon him) through al-ʿAyyāshī. He includes the sons of daughters and applies the relationship to the Prophet’s descendants. The following two entries preserve different accounts of the kinship term.",
  sunni:"Ibn Kathīr on 6:85 points out that Jesus (peace be upon him) appears among the descendants through his mother. He explicitly draws the inference that a daughter’s children count as progeny. Muslim 2404d names al-Ḥasan and al-Ḥusayn among those summoned.",
  argument:"This is a useful agreement across traditions. An objection based solely on descent through Lady Fāṭimah (peace be upon her) has to explain the example of Jesus. It also has to account for who actually came when the Prophet called his family.",
  limit:"Kinship answers one objection. To move from kinship to a special authority to teach, the case must draw separately on the words and conduct of the Prophet.",
  sources:[mizan(6),mizan(7),mizan(8),ik("6:85"),family]
 },
 {
  id:"rope",category:"Ahlul Bayt",word:"حبل",title:"What does it mean to hold fast together?",
  verses:["3:103","3:102","3:104","4:59"],search:"rope Quran family Book Sunnah Thaqalayn tawhid unity unity division kin",
  related:["thaqalayn","two-trusts-words"],
  scene:"The command to hold fast is addressed to a community. The verse recalls what it felt like to be enemies and then become brothers. If the rope holds people together, how are competing readings of the Book to be reconciled?",
  shia:"In Maʿānī al-Akhbār 28/1/33/1, the Book is pictured as a rope extending from heaven to earth. The account pairs it with the Prophet’s kindred. The closing identification of the kindred as the Household comes in Abū Saʿīd’s reply to a question.",
  sunni:"Ibn Kathīr records the covenant reading and emphasizes unity. Al-Tirmidhī 3788 also brings together the image of the Book as a rope and the Prophet’s household. Muslim 2408a emphasizes adherence to the Book and obligations toward the family.",
  argument:"The close wording in al-Tirmidhī and Maʿānī gives a common starting point. The Twelver case asks what practical work the reference to the family does if following the Book requires resolving disagreements over how to read it.",
  limit:"A call to honour the Household and an instruction to follow its teaching are distinguishable claims. The named versions must be weighed in their own wording. The image alone does not determine every later dispute about authority.",
  sources:[two,trusts,narration("muslim:2408a","Muslim 2408a"),ik("3:103")]
 },
 {
  id:"cloak",category:"Ahlul Bayt",word:"البيت",title:"Two gatherings and the same four names",
  verses:["3:61","33:33","4:59"],search:"Mubahilah Mubahala Najran purification people of the cloak kisa family Ahlul Bayt أهل البيت",
  related:["mubahilah","purification","imamate"],
  scene:"A delegation’s challenge and an intimate gathering under a cloak answer different questions. Comparing the names in the reports helps identify a recurring group without merging the events.",
  shia:"Al-Kāfī 1/4/64/1 attributes to Imam al-Ṣādiq (peace be upon him) an account of the cloak in the house of Umm Salamah. He relates the Prophet’s identification of his family to a question about how the Quran specifies the bearers of authority.",
  sunni:"In Muslim 2404d Saʿd recalls that the Prophet called ʿAlī, Fāṭimah, al-Ḥasan and al-Ḥusayn (peace be upon them) in connection with 3:61. In Muslim 2424 ʿĀʾishah recalls the four coming beneath the cloak and the recitation of the purification passage.",
  argument:"The same four are central in a public religious encounter and in the explanation of a Quranic passage. This gives the Twelver argument a stronger starting point than a family tree alone. The Prophet’s actions show whom he chose to represent his house on these occasions.",
  limit:"Naming the four does not decide every use of the term household or the scope of authority after the Prophet. Neither cited Muslim report supplies a three-day transcript of the Najrān exchange.",
  sources:[family,narration("muslim:2424","Muslim 2424 · account of ʿĀʾishah"),th("1/4/64/1","Al-Kāfī · discussion of 4:59")]
 },
 {
  id:"love",category:"Ahlul Bayt",word:"أسوة",title:"How the Prophet showed love to al-Ḥusayn",
  verses:["33:21","5:8","33:33"],search:"Husayn Hussain Hussein Karbala child love Ya'la maqtal grandson",
  related:["water-order","hurr-prayer","kufa-court"],
  scene:"In Ibn Mājah 144 the child runs in the street and the Prophet Muhammad (peace and blessings be upon him and his family) makes him laugh. The saying about their bond comes after a gesture of tenderness. What does that setting add to the words?",
  shia:"Kāmil al-Ziyārāt preserves the bond between the Prophet and Imam al-Ḥusayn (peace be upon him) and the connection between love of the child and divine love. A distinct report immediately before it addresses guidance through his descendants.",
  sunni:"Al-Tirmidhī 3775 gives the saying succinctly. Ibn Mājah 144 retains the scene of play. Both go back to Yaʿlā ibn Murrah, who is also named in Kāmil al-Ziyārāt 2/14/11.",
  argument:"Quran 33:21 asks readers to see an example in the Messenger. Read against Karbala, this remembered conduct asks how a community should have treated the person he publicly cherished. The moral question has force even before disagreements about political office are resolved.",
  limit:"Three collection entries share a witness. They cannot be counted as three eyewitnesses. To describe killing al-Ḥusayn as striking at the Prophet’s mission is an inference, distinct from the wording of these narrations.",
  sources:[narration("ibnmajah:144","Ibn Mājah 144"),narration("tirmidhi:3775","Al-Tirmidhī 3775"),th("24/2/14/11","Kāmil al-Ziyārāt"),th("24/2/14/10","Kāmil al-Ziyārāt · separate report")]
 },
{
  "id": "awaited-sign",
  "revised": "30 December 2026",
  "category": "Belief",
  "word": "آيات",
  "title": "When does belief come too late?",
  "verses": [
    "6:158"
  ],
  "search": "Mahdi Qaim Qaem signs al-Qāʾim judgement rising القائم المهدي جعفر الصادق",
  "related": [
    "occultation",
    "reappearance-date"
  ],
  "scene": "At the close of al-Anʿām the audience has already received a book and clear guidance. What more are they waiting to see? The question turns on a point of no return. If belief begins only after certain signs arrive, what has the person freely chosen?",
  "shia": "In Kamāl al-Dīn, al-Ṣadūq transmits through his father, Saʿd ibn ʿAbd Allāh, Muḥammad ibn al-Ḥusayn ibn Abī al-Khaṭṭāb, al-Ḥasan ibn Maḥbūb and ʿAlī ibn Riʾāb. The answer attributed to Imam al-Ṣādiq (peace be upon him) identifies the signs with the Imams and the awaited sign with al-Qāʾim. The later discussion of Yūsuf on that page is al-Ṣadūq’s own argument. Nūr al-Qurʾān explains the closing of repentance at the threshold of resurrection, when circumstances compel assent.",
  "sunni": "Ibn Kathīr brings together reports about signs of the Hour, including the sun rising from the west. The force of the warning is already intelligible if an unmistakable sign removes the choice to believe before seeing it.",
  "argument": "The strongest Twelver evidence here is the particular identification attributed to al-Ṣādiq. It gives a practical meaning to recognition before the rising. The more general reading preserves the warning’s force across other signs.",
  "limit": "The verse gives no personal name. A second early route with the same identification or evidence about the reliability of this chain would change its weight. Even a reliable application would leave open whether other signs are included. No date follows from it.",
  "sources": [
    [
      "Al-Ṣadūq · Kamāl al-Dīn · 39/1/5/4, opening report and subsequent author’s comment",
      "https://thaqalayn.com/hadith/39/1/5/4"
    ],
    [
      "Nūr al-Qurʾān · English · vol. 5, section 18, at 6:158",
      "https://al-islam.org/fr/node/29395"
    ],
    [
      "Ibn Kathīr · abridged English · signs of the Hour at 6:158",
      "https://quran.com/al-anam/158/tafsirs/en-tafisr-ibn-kathir"
    ]
  ]
},
{
  "id": "receding-water",
  "revised": "30 December 2026",
  "category": "Belief",
  "word": "ماء",
  "title": "What if the water sank out of reach?",
  "verses": [
    "67:30"
  ],
  "search": "Imamate Qaim Mahdi water absence hidden Imam Musa Kazim Baqir ghayba occultation القائم ماء غورا",
  "related": [
    "occultation",
    "absence-birth"
  ],
  "scene": "The final question of al-Mulk starts with something a household can lose. Water has receded below the reach of those who depend on it. Who could bring running water back? Two reports apply that question to access to guidance.",
  "comparison": {
    "question": "What does each report add to the image?",
    "entries": [
      [
        "https://thaqalayn.com/hadith/27/1/27/3",
        "Through Abū Baṣīr, Imam al-Bāqir (peace be upon him) is reported to apply the verse to Imamate. The explanation asks who could bring a visible Imam able to convey knowledge of divine law."
      ],
      [
        "https://thaqalayn.com/hadith/27/1/27/5",
        "ʿAlī ibn Jaʿfar reports a question from his brother Imam Mūsā al-Kāẓim (peace be upon him). What would the listeners do if they lost sight of their Imam? The question puts the burden on the listeners."
      ]
    ],
    "method": "Both routes pass through Saʿd ibn ʿAbd Allāh. One reaches Abū Baṣīr through ʿAlī ibn Abī Ḥamza. The other reaches ʿAlī ibn Jaʿfar through a different sequence. The reports have a shared transmitter, different speakers and different claims."
  },
  "shia": "Nūr al-Qurʾān preserves the ordinary sense of life-giving water and presents a further transmitted reading. An Imam’s knowledge and justice sustain society. The commentary connects the comparison to the promised Imam. The wording displayed in reports 115 and 117 speaks more generally about losing access to an Imam.",
  "sunni": "Ibn Kathīr describes water sinking so deep that human tools cannot reach it. God alone can make it flow again. The chapter ends by testing the listener’s confidence in control over a necessity of life.",
  "argument": "The image makes dependence vivid. An inaccessible source of guidance can still exist. The traditional application gives that distinction a place in the experience of occultation.",
  "limit": "The analogy alone leaves the identity and lifespan of the Imam undecided. An early report naming a specific Imam in this context would narrow the application. The two routes still need evaluation before making a historical claim.",
  "sources": [
    [
      "Al-Ṭūsī · Kitāb al-Ghayba · no. 115 · 27/1/27/3",
      "https://thaqalayn.com/hadith/27/1/27/3"
    ],
    [
      "Al-Ṭūsī · Kitāb al-Ghayba · no. 117 · 27/1/27/5",
      "https://thaqalayn.com/hadith/27/1/27/5"
    ],
    [
      "Nūr al-Qurʾān · vol. 18, final commentary at 67:30",
      "https://al-islam.org/enlightening-commentary-light-holy-quran-vol-18/surah-al-mulk-chapter-67"
    ],
    [
      "Ibn Kathīr · abridged English · 67:30",
      "https://quran.com/al-mulk/30/tafsirs/en-tafisr-ibn-kathir"
    ]
  ]
},
{
  "id": "promise-of-guidance",
  "revised": "30 December 2026",
  "category": "Belief",
  "word": "ليظهره",
  "title": "When is the promise fulfilled?",
  "verses": [
    "9:33",
    "61:9"
  ],
  "search": "Mahdi Qaem Qaim universal mission ascendancy promised guidance li yuzhirahu victory القائم المهدي",
  "related": [
    "religion-promise",
    "earth-inheritance"
  ],
  "scene": "In two surahs the effort to put out God’s light is followed by the same statement about the Messenger and the religion of truth. The repeated words establish the aim of the mission. Can its spread already be visible while its full realization is still ahead?",
  "shia": "Al-Ṣadūq transmits a report through Ibn Abī ʿUmayr, ʿAlī ibn Abī Ḥamza and Abū Baṣīr, attributed to Imam al-Ṣādiq (peace be upon him). It places the full realization of the promise at the rising of al-Qāʾim. Nūr al-Qurʾān at 9:33 relates an application to the Mahdī from al-Bāqir. At 61:9 it distinguishes the spread already witnessed from its final stage.",
  "sunni": "Ibn Kathīr cites reports about the geographical reach of the community and the spread of its message at 9:33. At 61:9 he directs the reader back to the earlier discussion in al-Tawbah. This is a single interpretive argument across two passages.",
  "argument": "The Twelver account makes room for historical expansion and a future culmination. Its distinctive claim rests on the reports identifying a future agent. The purpose clause itself describes what the mission is to accomplish.",
  "limit": "Because the same clause occurs twice, the quotation alone cannot decide which occurrence the speaker had in mind. The report counts once. A dated independent route identifying the agent or evidence that the author treats the outcome as already complete would alter this assessment.",
  "sources": [
    [
      "Al-Ṣadūq · Kamāl al-Dīn · 39/2/55/16 · Abū Baṣīr’s account",
      "https://thaqalayn.com/hadith/39/2/55/16"
    ],
    [
      "Ibn Kathīr · abridged English · 9:33",
      "https://quran.com/9:33/tafsirs/en-tafisr-ibn-kathir"
    ],
    [
      "Nūr al-Qurʾān · English · 9:33",
      "https://thaqalayn.com/quran/9/33"
    ],
    [
      "Ibn Kathīr · abridged English · 61:9",
      "https://quran.com/61:9/tafsirs/en-tafisr-ibn-kathir"
    ],
    [
      "Nūr al-Qurʾān · English · 61:9",
      "https://thaqalayn.com/quran/61/9"
    ]
  ]
}
];
export function readingsFor(ref:string){return studies.filter(s=>s.verses.includes(ref))}
