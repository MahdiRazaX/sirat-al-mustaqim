import type {Audit} from "./report-transmission-audits";

const checked="31 December 2026";
const kafi=(ptr:string)=>"thaqalayn-"+ptr.replaceAll("/","-");
const [zaynab,creator,letter,selected,prayer,forgery,office]=["8/1/143/1","1/3/2/4","1/3/10/10","9/4/2/7","3/4/2/15","2/1/139/9","1/4/64/4"].map(kafi);
const otherLetter=kafi("1/3/10/9");
const intercede="muslim-193a",hearing="muslim-2704a",convey="bukhari-3461";
const sadiq={id:"sadiq",name:"Imam al-Ṣādiq"},muhammad={id:"muhammad",name:"Prophet Muḥammad"};
const sources=(s:number,a:number,book:string)=>[
 {label:"Ibn Kathīr · Arabic digital commentary · "+s+":"+a,url:s===5?"https://tafsir.app/ibn-katheer/5/99":"https://quran.ksu.edu.sa/tafseer/katheer/sura"+s+"-aya"+a+".html"},
 {label:"Nūr al-Qurʾān · English commentary · "+s+":"+a,url:s===5?"https://al-islam.org/sw/node/29373":"https://thaqalayn.com/quran/"+s+"/"+a},
 {label:(book==="almizan"?"Al-Mīzān":"Majmaʿ al-Bayān")+" · focal Arabic commentary",url:"https://holyquran.net/tafseer/view.php?book="+book+"&ch="+s+"&vr="+a}
];
const permission={verse:"20:109",explanation:"God must approve the intercessor and speech. Ibn Kathīr reads this alongside 2:255; Nūr distinguishes conditions for both parties. This report is a comparison about permission or qualification, not a quotation of 20:109."};
const transcendence={verse:"42:11",explanation:"The verse denies likeness while affirming divine hearing and seeing. Ibn Kathīr contrasts the Creator and the pairs He creates; Nūr applies the denial to essence and attributes."};
const proclamation={verse:"5:99",explanation:"The verses distinguish conveying the message and divine judgment of the recipient. Ibn Kathīr describes the closing warning to the recipient; Nūr and Majmaʿ stress responsibility for acceptance. The report is relevant to truthful transmission, not a direct verse quotation."};
const path=["A number of unnamed collection-side transmitters","Aḥmad ibn Muḥammad ibn Khālid al-Barqī","His father","Al-Naḍr ibn Suwayd","Yaḥyā al-Ḥalabī","Ibn Muskān","Zurārah ibn Aʿyan","Imam al-Ṣādiq"];
const it=["Abū ʿAwānah","Qatādah","Anas ibn Mālik"];
const hear=["ʿĀṣim","Abū ʿUthmān","Abū Mūsā"];
const sourceKafi={label:"Al-Kāfī 1/3/2/4 · source of the later selection",url:"https://thaqalayn.com/hadith/1/3/2/4"};
const sourceMujam={label:"Muʿjam al-Aḥādīth al-Muʿtabara 4/2/7, selection 317/7",url:"https://thaqalayn.com/hadith/9/4/2/7"};
export const intercessionAudits:[string,Audit][]=[
 [intercede,{checked,context:permission,title:"Intercession granted with a limit",focus:"Conditions of intercession",people:[muhammad],sources:sources(20,109,"almizan"),
  terms:"أنس بن مالك قتادة شفاعة الشفاعة حد إذن intercession",
  finding:"Anas attributes an account of the Day of Judgment to the Prophet. After approaching other prophets, people approach Muḥammad; he asks permission, prostrates and is permitted to speak and intercede. Each repeated grant is bounded by a limit set for him. The two upper transmitters are named, with Abū Kāmil’s wording preferred.",
  limit:"Ibn ʿUbayd’s wording differs in the initial account of the people’s inspiration, and a narrator explicitly cannot recall whether the final exchange was the third or fourth. The additional explanation at the end is Qatādah’s. These differences must not be erased. The upper paths converge at Abū ʿAwānah, not two independent Companion witnesses. The report does not name the Imams as intercessors or establish permission independent of God.",
  routes:[["Abū Kāmil Fuḍayl ibn Ḥusayn al-Jaḥdarī",...it],["Muḥammad ibn ʿUbayd al-Ghubarī",...it]],shared:it,
  grade:"Muslim · included in his Ṣaḥīḥ · book 1, report 381 (193a). Collection attribution, not a separate modern grade.",parallels:[prayer,zaynab],
  test:"Check promises of intercession to specific speakers and recipients in other early reports. The repeated permission in this version cannot itself be extended to every claimant."}],
 [prayer,{checked,context:permission,title:"Intercession and the obligation of prayer",focus:"Conditions of intercession",people:[sadiq,{id:"kazim",name:"Imam al-Kāẓim"}],sources:sources(20,109,"almizan"),
  terms:"أبو بصير أبو الحسن الأول الصلاة شفاعتنا ابن مسكان",
  finding:"Abū Baṣīr attributes to the first Abū al-Ḥasan (al-Kāẓim) a recollection of his father’s final warning: a person who treats prayer as insignificant will not receive their intercession. The recorded moral restriction challenges the idea of unrestricted intercession for adherents.",
  limit:"The report gives a restriction, not a complete definition of all beneficiaries. It does not cite 20:109 or say intercession operates independently. The identity of the Abū Baṣīr in this path and a matched print chain still require verification. Al-Behbūdī’s non-selection is not an individual negative grade.",
  routes:[["Muḥammad ibn Yaḥyā","Aḥmad ibn Muḥammad","Muḥammad ibn Ismāʿīl","Abū Ismāʿīl al-Sarrāj","Ibn Muskān","Abū Baṣīr","Imam al-Kāẓim","Attributed deathbed statement of Imam al-Ṣādiq"]],
  grade:"Al-Majlisī · ṣaḥīḥ ʿalā al-ẓāhir (apparently sound) · Mirʾāt 15/18; al-Behbūdī did not select it, as displayed.",parallels:[intercede],
  test:"Find independent testimony of the claimed intercessors and their promised beneficiaries. The scope of the pronoun and the conditions must be separately established."}],
 [creator,{checked,context:transcendence,title:"The Creator is not one of His creations",focus:"Divine incomparability",people:[sadiq],sources:[...sources(42,11,"almizan"),sourceMujam],
  terms:"زرارة النضر بن سويد ليس كمثله شيء خلو البرقي",
  finding:"Zurārah attributes to al-Ṣādiq an explanation distinguishing the Creator from created things, and quoting the denial of likeness and the affirmation of hearing and seeing in 42:11. The Arabic names the collection-side path after an unnamed group.",
  limit:"Al-Muḥsinī’s later selection names al-Kāfī as the source and repeats the entire displayed path. It is not an independent transmission. The statement concerns the Creator’s distinctness; it does not in itself resolve the nature of the Kursī or the mechanism of hearing. The displayed mention of al-Tawḥīd is a lead needing an edition and route check.",
  routes:[path],shared:path,grade:"Al-Majlisī · ṣaḥīḥ · Mirʾāt 1/284; al-Behbūdī · ṣaḥīḥ · vol. 1 p. 13, as displayed.",parallels:[selected,letter,hearing,zaynab],
  test:"Compare the al-Tawḥīd passage against this exact path before counting another source. A later critical selection is a grade attribution, not a new witness."}],
 [selected,{checked,context:transcendence,title:"A later selection of the same al-Kāfī path",focus:"Divine incomparability",people:[sadiq],sources:[...sources(42,11,"almizan"),sourceKafi],
  terms:"معجم الأحاديث المعتبرة المحسني معتبر زرارة النضر",
  finding:"Al-Muḥsinī’s selection 317/7 cites al-Kāfī and repeats its path from the unnamed group through al-Barqī and the subsequent transmitters to Zurārah. The substance is the Creator’s distinction from created things; the Arabic closes with the 42:11 clause.",
  limit:"The English rendering of the first clause differs from al-Kāfī’s English rendering; the Arabic repeats the same central expression. This is a translation difference, not a demonstrated change in the Arabic report. The cited source and matching chain make this a duplicate witness for transmission purposes, not an independent transmission.",
  routes:[path],shared:path,grade:"Al-Muḥsinī · muʿtabar · Muʿjam al-Aḥādīth al-Muʿtabara, book 4, chapter 2, selection 317/7, as displayed.",parallels:[creator,letter],
  test:"Collate the cited al-Tawḥīd version and printed editions; distinguish the later evaluator's judgment from the independence of his cited evidence."}],
 [letter,{checked,context:transcendence,title:"A disputed dated reply rejecting body and form",focus:"Divine incomparability",people:[{id:"askari",name:"Imam al-ʿAskarī"}],sources:[...sources(42,11,"almizan"),{label:"Al-Kāfī 1/3/10/9 · preceding chapter entry",url:"https://thaqalayn.com/hadith/1/3/10/9"}],
  terms:"سهل أبو محمد جسم صورة خمس وخمسين ومائتين",
  finding:"The Arabic begins with Sahl saying he wrote in 255 AH to Abū Muḥammad. In the attributed written reply, divine uniqueness is contrasted with the creation of bodies and forms, and the denial of likeness in 42:11 is invoked. The report claims a date and handwriting, rather than naming an eyewitness to the writing other than the correspondent.",
  limit:"The displayed text begins at Sahl, not a separately complete collection-to-correspondent route. In the preceding report Sahl instead relates Bishr ibn Bashshār’s letter to an unnamed addressee. The two entries are distinct attributed letters that share the name Sahl; identity and collection-side provenance need checking. No autograph or independently dated letter has been checked. Its weak grade and non-selection are preserved; agreement with the better graded Zurārah report does not prove the correspondence or its date. The identification as al-ʿAskarī follows the title and date in the host edition.",
  routes:[["Sahl (as named in this entry)","Attributed written reply of Abū Muḥammad al-ʿAskarī"]],
  grade:"Al-Majlisī · ḍaʿīf · Mirʾāt 1/352; al-Behbūdī did not select it, as displayed.",parallels:[creator,selected,hearing,otherLetter],
  test:"Read the earlier entries’ chains and a print commentary to identify Sahl and establish provenance for this dated attribution; do not infer the certainty of a historical event from doctrinal agreement."}],
 [otherLetter,{checked,context:transcendence,title:"An earlier chapter entry with an unnamed addressee",focus:"Divine incomparability",sources:[...sources(42,11,"almizan"),{label:"Al-Kāfī 1/3/10/10 · next entry",url:"https://thaqalayn.com/hadith/1/3/10/10"}],
  terms:"سهل بشر بن بشار النيسابوري الرجل جسم صورة",
  finding:"Sahl relates Bishr ibn Bashshār al-Naysābūrī’s correspondence about disputes over divine body and form. The attributed reply denies limits and resemblance and closes with 42:11. Unlike the next entry, the letter is addressed only to the man (the Arabic title), without a date.",
  limit:"This entry begins with Sahl transmitting from Bishr; in 10 Sahl claims to have written himself. The two share the name Sahl but are not the same asserted correspondent or reply. The recipient’s identity is not specified in 9. Both displayed grades are weak; matching doctrinal content does not establish the letters’ provenance.",
  routes:[["Sahl (as named in this entry)","Bishr ibn Bashshār al-Naysābūrī","Attributed written reply of an unnamed addressee"]],
  grade:"Al-Majlisī · ḍaʿīf · Mirʾāt 1/352; al-Behbūdī did not select it, as displayed.",parallels:[letter,creator],
  test:"Identify the unnamed recipient and the beginning of the collection-side route; distinguish parallel formulations from two independently authenticated documents."}],
 [hearing,{checked,context:{...transcendence,explanation:transcendence.explanation+" The link is thematic: this report is about invocation during travel, not a quotation of 42:11."},title:"Invoking a God who hears",focus:"Divine incomparability",people:[muhammad],sources:sources(42,11,"almizan"),
  terms:"أبو موسى أبو عثمان عاصم سميع قريب لا حول",
  finding:"Abū Mūsā relates an instruction during travel to lower the voices raised in remembrance, because God is neither deaf nor absent. The accompanying instruction directs reliance on God. Two named paths from Ibn Abī Shaybah converge at ʿĀṣim.",
  limit:"The two branches have the same Abū ʿUthmān and Abū Mūsā, not independent Companion witnesses. The report does not characterize divine hearing as a physical organ or explain what nearness means ontologically. It is a distinct proposition from the rejection of body and form in the attributed letter.",
  routes:[["Abū Bakr ibn Abī Shaybah","Muḥammad ibn Fuḍayl",...hear],["Abū Bakr ibn Abī Shaybah","Abū Muʿāwiya",...hear]],shared:["Abū Bakr ibn Abī Shaybah",...hear],
  grade:"Muslim · included in his Ṣaḥīḥ · book 48, report 56 (2704a). Collection attribution.",parallels:[creator,letter],
  test:"Compare the actual words about nearness with explicit statements about likeness; do not infer an organ or an entire metaphysical theory from the language of devotion."}],
 [zaynab,{checked,context:{verse:"2:255",explanation:"The verse distinguishes divine knowledge, permission and the extent of the Kursī. Al-Mīzān's application of the intercession clause to the Imams is separate from this narrative's scale comparisons."},title:"The ring and the desert: attribution and variant order",focus:"Kursī",people:[sadiq,muhammad],sources:sources(2,255,"almizan"),
  terms:"كرسي عرش زينب العطارة الحولاء خلف بن حماد",
  finding:"Al-Ṣādiq is attributed a narrative in which Zaynab the perfume seller asks the Prophet about God’s greatness. In successive scale comparisons the report distinguishes the Kursī and the Throne and cites 2:255 and 20:5; it begins with advice against deception in trade. The written closing variant explicitly changes where veils occur in the sequence.",
  limit:"The full displayed chain ends at al-Ṣādiq, who relates the earlier prophetic encounter; an intervening historical witness is not named. This does not establish scientific cosmology, a physical location for God or the independence of intercession. The English uses throne language for distinct Arabic words. The additional variant is marked by the report, not a demonstrated Quran alteration.",
  routes:[["Muḥammad ibn Yaḥyā","Aḥmad ibn Muḥammad","ʿAbd al-Raḥmān ibn Abī Najrān","Ṣafwān","Khalaf ibn Ḥammād","Al-Ḥusayn ibn Zayd al-Hāshimī","Imam al-Ṣādiq","Attributed earlier encounter of Zaynab and the Prophet"]],
  grade:"Al-Majlisī display begins majhūl; the trailing phrase and displayed Mirʾāt 2/5 need a matched print check. Al-Behbūdī did not select it. No stronger grade assigned.",parallels:[creator,intercede,"muslim-810"],
  test:"Compare the alternate ending and print grade; establish the original narration of Zaynab’s encounter independently. Do not use a spatial analogy to supply an unstated premise about divine essence."}],
 [convey,{checked,context:proclamation,title:"Conveying and not falsely attributing",focus:"Truthful proclamation",people:[muhammad],sources:sources(5,99,"majma"),
  terms:"بلغوا عني آية الأوزاعي أبو كبشة عبد الله بن عمرو كذب",
  finding:"ʿAbd Allāh ibn ʿAmr attributes a three-part instruction to the Prophet: communicate even a small portion of his message, allow narration of Israelite accounts, and do not intentionally ascribe lies to him.",
  limit:"This report does not quote 5:99, identify a particular command of 5:67 or give automatic authentication to every Israelite narrative. The permission to transmit and the warning about false attribution have different scopes. Twelver and Sunni reports here address overlapping ethics, not a shared chain or an identical legal consequence.",
  routes:[["Abū ʿĀṣim al-Ḍaḥḥāk ibn Makhlad","Al-Awzāʿī","Ḥassān ibn ʿAṭiyyah","Abū Kabshah","ʿAbd Allāh ibn ʿAmr"]],
  grade:"Al-Bukhārī · included in his Ṣaḥīḥ · book 60, report 128 (3461). Collection attribution.",parallels:[forgery,office],
  test:"Keep transmitting and authenticating distinct. A particular announcement must be established at its own historical locator."}],
 [office,{checked,context:{verse:"5:67",explanation:"Al-Kāfī explicitly cites 5:67 in the narrative of a particular announcement, not 5:99. The latter establishes the general duty of proclamation; the cited report separately asserts what was announced."},title:"A particular proclamation and the grouped student witnesses",focus:"Divine appointment",people:[{id:"baqir",name:"Imam al-Bāqir"},muhammad,{id:"ali",name:"Imam ʿAlī"}],
  sources:[...sources(5,99,"majma"),{label:"Ibn Kathīr · Arabic commentary · 5:67",url:"https://quran.ksu.edu.sa/tafseer/katheer/sura5-aya67.html"},{label:"Nūr al-Qurʾān · 5:67",url:"https://thaqalayn.com/quran/5/67"}],
  terms:"عمر بن أذينة أبو الجارود غدير خم ولاية علي",
  finding:"Al-Bāqir is attributed a narrative joining 5:55, the duty of explaining authority as other obligations were explained, and the command of 5:67 with the proclamation at Khumm. It groups six named students through ʿUmar ibn Udhaynah. The concluding account of 5:3 is expressly reported through the group excluding Abū al-Jārūd.",
  limit:"The six named students do not constitute six independently accessible collection-to-witness transmissions: the compiler preserves them within one shared upper line. The final part about 5:3 excludes one witness in Arabic; the digital English transition is unclear. The report is a later attributed explanation, not a newly established eyewitness to Khumm. Collection-side chain grading does not, by itself, prove the precise historical occasion of revelation.",
  routes:["Zurārah","Al-Fuḍayl ibn Yasār","Bukayr ibn Aʿyan","Muḥammad ibn Muslim","Burayd ibn Muʿāwiyah","Abū al-Jārūd"].map(n=>["ʿAlī ibn Ibrāhīm","His father","Ibn Abī ʿUmayr","ʿUmar ibn Udhaynah",n,"Abū Jaʿfar"]),
  shared:["ʿAlī ibn Ibrāhīm","His father","Ibn Abī ʿUmayr","ʿUmar ibn Udhaynah","Abū Jaʿfar"],grade:"Al-Majlisī · ḥasan · Mirʾāt 3/250; al-Behbūdī did not select it, as displayed.",parallels:[convey,forgery,"tirmidhi-3713"],
  test:"Examine independent witnesses for the actual announcement, its date, the specific revelation and the interpretation of authority separately. The general duty in 5:99 cannot decide the particular claim."}],
 [forgery,{checked,context:proclamation,title:"False attribution in a discussion of fasting",focus:"Truthful proclamation",people:[sadiq],sources:sources(5,99,"majma"),
  terms:"الكذب الصائم أبو بصير منصور بن يونس الأئمة",
  finding:"Abū Baṣīr attributes to al-Ṣādiq a clarification about lies affecting the fast. The qualification narrows the discussion to false attribution to God, the Messenger and the Imams. The wording has a specifically Twelver scope beyond the Bukhārī instruction.",
  limit:"Neither this report nor Bukhārī 3461 cites 5:99. The latter speaks of deliberate false attribution to the Prophet, while this report addresses fasting. Agreement on the wrongness of fabrication neither authenticates the other route nor equates their legal consequences. The added explanatory phrase about the Imams in the English rendering is not a separate Arabic clause in this report.",
  routes:[["ʿAlī ibn Ibrāhīm","His father","Ibn Abī ʿUmayr","Manṣūr ibn Yūnus","Abū Baṣīr","Imam al-Ṣādiq"]],
  grade:"Al-Majlisī · muwaththaq · Mirʾāt 10/331; al-Behbūdī did not select it, as displayed.",parallels:[convey,office],
  test:"Compare parallel fasting reports and distinguish critical grading, ethics of attribution and juristic rulings. Do not authenticate an appointment through a general prohibition of lying."}]
];
const k=(id:string,ptr:string,study:string,role:string,work="Al-Kulaynī · al-Kāfī")=>({id,url:"https://thaqalayn.com/hadith/"+ptr,work,locator:work.startsWith("Al-Muḥsinī")?"Volume 1 · Book 4 · Chapter 2 · Report 7 (317/7)":"Volume "+ptr.split("/")[0]+" · Book "+ptr.split("/")[1]+" · Chapter "+ptr.split("/")[2]+" · Report "+ptr.split("/")[3],tradition:"Twelver Shia",edition:"Thaqalayn · Arabic and English digital edition; checked "+checked,links:[{study,role}],routes:[],note:"",assessment:""});
const s=(id:string,ptr:string,work:string,locator:string,study:string,role:string)=>({id,url:"https://sunnah.com/"+ptr,work,locator,tradition:"Sunni",edition:"Sunnah.com · Arabic and English digital edition; checked "+checked,links:[{study,role}],routes:[],note:"",assessment:""});
export const intercessionReportLocations=[
 s(intercede,"muslim:193a","Ṣaḥīḥ Muslim","Hadith 193a · book 1, report 381","context-20-109","Supplement · Permitted intercession"),
 k(prayer,"3/4/2/15","context-20-109","Supplement · Qualification of recipients"),
 k(creator,"1/3/2/4","context-42-11","Supplement · Direct quotation"),
 k(selected,"9/4/2/7","context-42-11","Supplement · Later selection of the same witness","Al-Muḥsinī · Muʿjam al-Aḥādīth al-Muʿtabara"),
 k(otherLetter,"1/3/10/9","context-42-11","Supplement · Unnamed addressee"),
 k(letter,"1/3/10/10","context-42-11","Supplement · Attributed dated reply"),
 s(hearing,"muslim:2704a","Ṣaḥīḥ Muslim","Hadith 2704a · book 48, report 56","context-42-11","Supplement · Thematic comparison"),
 s(convey,"bukhari:3461","Ṣaḥīḥ al-Bukhārī","Hadith 3461 · book 60, report 128","context-5-99","Supplement · Transmission ethics"),
 k(forgery,"2/1/139/9","context-5-99","Supplement · Different legal setting")
];
