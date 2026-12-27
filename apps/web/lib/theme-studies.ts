// Original readings, with links to the specific editions consulted. No corpus text.
export type ReadingSource=[string,string];
export interface ThemeStudy {
  id:string;title:string;word:string;category:string;verses:string[];search:string;related:string[];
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
  id:"unseen",category:"Belief",word:"الغيب",title:"What counts as belief in the unseen?",
  verses:["2:3","2:4","10:20","72:26","72:27"],search:"ghayb hidden proof occultation Mahdi ghayba غيبة القائم",
  related:["occultation","absence-birth","reappearance-date"],
  scene:"At the start of al-Baqarah, faith in what is unseen appears alongside prayer and spending. The next verse names earlier revelation and the hereafter. The description moves between an unseen reality and practices others can see.",
  shia:"In Kamāl al-Dīn 39/1/5/3, a question put to Imam al-Ṣādiq (peace be upon him) receives a particular application. The faithful are identified with the followers of ʿAlī and the unseen with God’s hidden proof. The report brings 10:20 into the argument about waiting for a sign.",
  sunni:"Ibn Kathīr collects readings that include God, angels, resurrection and the final meeting with God. He treats these as examples of a wider category. A reader need not witness an event personally to believe reliable testimony about it.",
  argument:"A general class can have a specific instance. If a hidden Imam is established on independent grounds, the first reading explains how waiting faithfully can have a place within the verse. The practices named beside belief give that waiting a visible shape.",
  limit:"The logic cannot run backwards. The existence of things unseen does not establish the birth, identity or present state of a specific person. Those questions need their own evidence.",
  sources:[th("39/1/5/3","Al-Ṣadūq · Kamāl al-Dīn"),ik("2:3")]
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
 }
];
export function readingsFor(ref:string){return studies.filter(s=>s.verses.includes(ref))}
