import type {Audit} from "./report-transmission-audits";

// Individual digital readings of the seven reports in al-Kāfī 1/4/59 and a Sunni parallel.
// The chapter heading is editorial context, not necessarily the wording of each report.
const checked="31 December 2026";
const context={
 verse:"4:58",
 explanation:"Quran 4:58 orders the return of trusts to their owners and just judgment. Nūr treats leadership of the household as one application within a general rule; Ibn Kathīr also emphasizes the general duty. Neither the verse nor the story of the key names a sequence of Imams."
};
const sunni="bukhari-4400";
const k=(n:number)=>"thaqalayn-1-4-59-"+n;
const work="Al-Kāfī";
const prefix=["al-Ḥusayn ibn Muḥammad","Muʿallā ibn Muḥammad","al-Ḥasan ibn ʿAlī al-Washshāʾ"];
const yahya="Muḥammad ibn Yaḥyā",ahmad="Aḥmad ibn Muḥammad";
const sadiq="Abū ʿAbd Allāh al-Ṣādiq",rida="Abū al-Ḥasan al-Riḍā",baqir="Abū Jaʿfar al-Bāqir";
const ya="ʿAbd Allāh ibn Abī Yaʿfūr",kh="al-Muʿallā ibn Khunays",j="Muḥammad ibn ʿAbd al-Jabbār";
const direct=[
 {label:"Ibn Kathīr · Arabic commentary · 4:58 (KSU)",url:"https://quran.ksu.edu.sa/tafseer/katheer/sura4-aya58.html"},
 {label:"Nūr al-Qurʾān · Vol. 4 §8 · 4:58",url:"https://al-islam.org/enlightening-commentary-light-holy-quran-vol-4/section-8-surah-nisa-verses-51-59-leaning-injustice-evil-be-avoided"},
 {label:"Nūr · same commentary, digital verse mirror",url:"https://thaqalayn.com/quran/4/58"}
];
const sources=(...ns:number[])=>[...direct,...ns.map(n=>({label:work+" 1/4/59/"+n+" · adjacent report",url:"https://thaqalayn.com/hadith/1/4/59/"+n}))];
const weak=(p:string)=>"Al-Majlisī · weak according to the prevalent view (ḍaʿīf ʿalā al-mashhūr), Mirʾāt al-ʿuqūl "+p+"; al-Behbūdī did not select it. As displayed in the digital edition.";
const common={checked,context,focus:"Trust and succession"};
const authorTest="A securely transmitted explicit interpretation with an independent route, or a dated account of a named transfer, could strengthen the proposed application. General succession doctrine alone does not establish the exegesis.";
export const trustAudits: [string,Audit][]=[
 [k(1),{...common,checked:"1 January 2027",people:[{id:"baqir",name:"Imam al-Bāqir"}],title:"Books, knowledge and the trust of succession",terms:"الأمانات العلم السلاح بريد العجلي الباقر ائمة trust succession",
 finding:"Burayd al-ʿIjlī attributes to al-Bāqir a reading of 4:58 in which the trust comprises books, knowledge and arms passed to the next Imam. The report continues with an argument about obedience in 4:59. Its first three collection-side transmitters are identical to report 2, but the two attributed speakers differ.",
 limit:"The report is weak under the displayed prevalent grading. Its reported recitation of 4:59 adds a reference to authorities in the return-of-disputes clause. Do not replace the Quran with that attributed wording. Report 5 has a different route graded ṣaḥīḥ by both named graders but does not quote 4:58. An application to Imams does not exclude other trusts.",
 routes:[[...prefix,"Aḥmad ibn ʿĀʾidh","Ibn Udhayna","Burayd al-ʿIjlī",baqir]],grade:weak("3/179"),shared:prefix,parallels:[k(2),k(3),k(4),k(5),k(7),sunni],sources:sources(2,5,7),test:authorTest+" Compare the variant wording of 4:59 in identified print editions before drawing a conclusion about textual change."}],
 [k(2),{...common,people:[{id:"rida",name:"Imam al-Riḍā"}],title:"Al-Riḍā: the next Imam is the intended recipient",terms:"الرضا أحمد بن عمر الأمانة لا يخص succession deposit",
 finding:"Aḥmad ibn ʿUmar attributes to al-Riḍā an explicit application of 4:58 to the household's Imams. The duty is to pass on the trust to the successor rather than divert or withhold it. The upper route matches report 1; the lower route is not the same.",
 limit:"This wording is narrower than the general duties in the Quran and does not specify what is transferred. Report 3 repeats the substance through a different route to the same Imam; neither grade makes the two automatically independent or sound.",
 routes:[[...prefix,"Aḥmad ibn ʿUmar",rida]],grade:weak("3/181"),shared:[...prefix,rida],parallels:[k(1),k(3),k(4),k(5),sunni],sources:sources(1,3),test:authorTest}],
 [k(3),{...common,people:[{id:"rida",name:"Imam al-Riḍā"}],title:"A second route to al-Riḍā on the trust",terms:"محمد بن الفضيل الحسين بن سعيد الرضا الأمانات succession",
 finding:"Muḥammad ibn al-Fuḍayl narrates a closely matching application to the next Imam. The upper transmitters differ from those of report 2. Reports 3 and 4 share their first two named transmitters and then diverge.",
 limit:"Al-Majlisī labels this route majhūl; the grade does not become sound because the wording matches report 2. Dependence of the two al-Riḍā accounts remains untested. Report 5 supports appointment practice without quoting 4:58.",
 routes:[[yahya,ahmad,"al-Ḥusayn ibn Saʿīd","Muḥammad ibn al-Fuḍayl",rida]],grade:"Al-Majlisī · majhūl · Mirʾāt al-ʿuqūl 3/183; al-Behbūdī did not select it.",shared:[yahya,ahmad,rida],parallels:[k(2),k(4),k(5),sunni],sources:sources(2,4,5),test:authorTest}],
 [k(4),{...common,people:[{id:"sadiq",name:"Imam al-Ṣādiq"}],title:"Al-Ṣādiq: transferring everything held in trust",terms:"المعلى بن خنيس ابن أبي يعفور كل شيء الصادق الأمانات",
 finding:"Al-Muʿallā ibn Khunays attributes the verse application to al-Ṣādiq. The scope is everything the previous Imam holds rather than a short specified list. Ibn Abī Yaʿfūr transmits from al-Muʿallā here, whereas in report 5 he narrates from al-Ṣādiq.",
 limit:"Report 4 is weak under the named grade. The routes of 4 and 6 share the same immediate witness from al-Ṣādiq. Their differing wording and two paths to that witness do not amount to two direct witnesses of the verse interpretation.",
 routes:[[yahya,ahmad,"Muḥammad ibn Sinān","Isḥāq ibn ʿAmmār",ya,kh,sadiq]],grade:weak("3/182"),shared:[yahya,ahmad,ya,kh,sadiq],parallels:[k(1),k(3),k(5),k(6),k(7),sunni],sources:sources(5,6),test:authorTest}],
 [k(5),{...common,people:[{id:"sadiq",name:"Imam al-Ṣādiq"}],title:"Knowing who receives the testament",terms:"عبد الله بن أبي يعفور يوصي الإمام صحيح successor testament",
 finding:"Ibn Abī Yaʿfūr attributes to al-Ṣādiq the rule that an Imam knows the successor before death and entrusts a testament to him. Both displayed named graders classify this individual version as ṣaḥīḥ. It supplies a stronger graded premise for the succession doctrine than the weak direct exegesis reports.",
 limit:"The report does not quote 4:58 or list any successors. It does not explicitly state who supplies the knowledge. Report 7 does attribute the knowledge to Allah, but uses a different noun for its recipient; compare its wording rather than importing it.",
 routes:[[yahya,"Muḥammad ibn al-Ḥusayn","Ibn Maḥbūb","al-ʿAlāʾ ibn Razīn",ya,sadiq]],grade:"Al-Majlisī · ṣaḥīḥ, Mirʾāt al-ʿuqūl 3/182; al-Behbūdī · ṣaḥīḥ, Ṣaḥīḥ al-Kāfī 1/31–32.",shared:[yahya,ya,sadiq],parallels:[k(3),k(4),k(6),k(7),sunni],sources:sources(4,6,7),test:"Verify the identities and dates of the transmitters, and seek contemporary evidence of specific appointments. The two named grades apply to the same report, not two independent witnesses."}],
 [k(6),{...common,people:[{id:"sadiq",name:"Imam al-Ṣādiq"}],title:"Knowing and appointing a successor: a second wording",terms:"المعلى بن خنيس ابن أبي عثمان صفوان يوصي الإمام",
 finding:"Al-Muʿallā ibn Khunays also transmits this short statement concerning knowledge of the next Imam and a testament. Its collection route differs from report 4, but the final al-Muʿallā to al-Ṣādiq link is common. The Arabic names Ibn Abī ʿUthmān, retained here as printed.",
 limit:"The prevalent grade is weak. The English parentheses around part of Ibn Abī ʿUthmān's name are not an extra transmitter. The body does not cite 4:58. It cannot upgrade report 4’s explicit verse interpretation.",
 routes:[["Aḥmad ibn Idrīs",j,"Ṣafwān ibn Yaḥyā","Ibn Abī ʿUthmān",kh,sadiq]],grade:weak("3/182"),shared:[j,kh,sadiq],parallels:[k(4),k(5),k(7),sunni],sources:sources(4,5,7),test:"Collate the printed Arabic naming of Ibn Abī ʿUthmān, evaluate the route and establish whether this is a separate occasion from the report through al-Muʿallā in 4."}],
 [k(7),{...common,people:[{id:"sadiq",name:"Imam al-Ṣādiq"}],title:"Who gives the knowledge of the next recipient?",terms:"ما مات عالم يعلمه الله سليمان بن خالد فضالة صحيح divine knowledge testament",
 finding:"Sulaymān ibn Khālid attributes to al-Ṣādiq divine disclosure of the person who should receive the testament. Both named grades are ṣaḥīḥ. The body uses ʿālim (knower or scholar), not imām; the English parenthesis interprets the term in light of the chapter.",
 limit:"The report directly supports divine knowledge of a testament recipient but does not explicitly quote 4:58 or name the Twelve. Its witness differs from 5 and 6, while 6 shares Muḥammad ibn ʿAbd al-Jabbār. The first transmitter in 7 is simply Aḥmad; do not identify him by assumption.",
 routes:[["Aḥmad (not further specified here)",j,"Abū ʿAbd Allāh al-Barqī","Faḍāla ibn Ayyūb","Sulaymān ibn Khālid",sadiq]],grade:"Al-Majlisī · ṣaḥīḥ, Mirʾāt al-ʿuqūl 3/182; al-Behbūdī · ṣaḥīḥ, Ṣaḥīḥ al-Kāfī 1/32.",shared:[j,sadiq],parallels:[k(1),k(4),k(5),k(6),sunni],sources:sources(5,6),test:"Identify Aḥmad in the print context and test the chapter's interpretation of ʿālim against separately transmitted usage. A named, contemporary transfer would connect the general rule to a historical appointment."}],
 [sunni,{...common,people:[{id:"muhammad",name:"Prophet Muḥammad"}],title:"The sanctuary key: what the Sunni report actually says",terms:"عثمان بن طلحة المفتاح فتح مكة ابن عمر key trust",
 finding:"Ibn ʿUmar reports the Prophet obtaining the Kaʿba key from ʿUthmān ibn Ṭalḥa. His subsequent account of prayer inside comes from asking Bilāl. This is relevant to the key narrative in both commentaries; it is not a report of succession.",
 limit:"Bukhārī 4400 neither narrates handing the key back nor quotes 4:58, so it does not establish the revelation occasion by itself. Ibn Kathīr and Nūr do recount the return; that common later narrative is not two independent chains. Its general duty is compatible with, but does not establish, the specific Imamate reading.",
 routes:[["Muḥammad (not further specified here)","Surayj ibn al-Nuʿmān","Fulayḥ","Nāfiʿ","Ibn ʿUmar"]],grade:"Al-Bukhārī · included in his Ṣaḥīḥ; digital Book 64, report 423 (4400). No separate modern grade asserted.",parallels:[k(1),k(2),k(3),k(4),k(5),k(6),k(7)],sources:sources(1,5,7),test:"Compare the explicit return/revelation reports cited by Ibn Kathīr with their own chains. A separately authenticated account linking the verse to the key could establish an occasion without restricting the verse's general wording."}]
];

// Supplemental locations are independent of the generated, assessment-linked bibliography.
// The existing 1/4/59/1 location is kept verbatim; a supplement is not a new vote.
export const trustReportLocations=trustAudits.filter(([id])=>id!==k(1)).map(([id,a])=>{
 const n=Number(id.split("-").at(-1));
 const isSunni=id===sunni;
 return {id,url:isSunni?"https://sunnah.com/bukhari/64/423":"https://thaqalayn.com/hadith/1/4/59/"+n,
 work:isSunni?"Ṣaḥīḥ al-Bukhārī":work,locator:isSunni?"4400 · Book 64 · report 423":"1/4/59/"+n,
 tradition:isSunni?"Sunni":"Twelver Shia",edition:(isSunni?"Sunnah.com":"Thaqalayn")+" · digital Arabic · checked "+checked,
 links:[{study:"context-4-58",role:"Supplement · "+(isSunni?"Historical context":n<=4?"Verse application":"Succession practice")}],
 routes:[],note:"",assessment:a.grade??""};
});
