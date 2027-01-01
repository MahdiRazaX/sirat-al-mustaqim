import type {Audit} from "./report-transmission-audits";

const checked="1 January 2027";
const [bukhari,demonstration,ammar,muslim,combined,times,travel,permission,shortening]=[
 "bukhari-338","thaqalayn-3-1-40-1","thaqalayn-3-1-40-4","muslim-705d","thaqalayn-3-4-9-1","thaqalayn-34-1-30-1","muslim-686a","thaqalayn-34-1-59-1","thaqalayn-43-2-7-12"
];
const sources=(ref:string,nur:string)=>[
 {label:"Ibn Kathīr · English abridgment · "+ref,url:"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir"},
 {label:"Nūr al-Qurʾān · commentary · "+ref,url:nur}
];
const purification=sources("4:43","https://al-islam.org/enlightening-commentary-light-holy-quran-vol-4/section-7-surah-nisa-verses-36-50");
const timing=sources("17:78","https://al-islam.org/enlightening-commentary-light-holy-quran-vol-8/section-9-times-prayer-and-midnight-prayer");
const journey=[...sources("4:101","https://al-islam.org/enlightening-commentary-light-holy-quran-vol-4/section-15-surah-nisa-verses-101-104-cut-short-prayer-while-travelling"),
 {label:"Al-Tibyān · Arabic · vol. 3 p. 307 · alternate edition, registered locator unavailable",url:"https://najafdesertlibrary.com/book/%D8%A7%D9%84%D8%AA%D8%A8%D9%8A%D8%A7%D9%86-%D9%81%D9%8A-%D8%AA%D9%81%D8%B3%D9%8A%D8%B1-%D8%A7%D9%84%D9%82%D8%B1%D8%A2%D9%86/v/3/p/307"}];
const dry={verse:"4:43",explanation:"The Quran provides for dry purification when water is unavailable. The reports describe practice or demonstration; the verse itself does not specify every movement or settle the competing interpretations of touch."};
const time={verse:"17:78",explanation:"The Quran describes prayer from the sun's decline into night and the dawn recitation. The commentators distinguish the five obligations from the question of permissible and preferred times."};
const short={verse:"4:101",explanation:"The verse explicitly mentions journeying and fear. The transmitted explanations and subsequent legal interpretations address shortening in safety; the Quran's permission wording alone does not settle every disputed legal condition."};
const prophet={id:"muhammad",name:"Prophet Muḥammad"},baqir={id:"baqir",name:"Imam al-Bāqir"},sadiq={id:"sadiq",name:"Imam al-Ṣādiq"};
const commonTime=["al-Aʿmash","Ḥabīb ibn Abī Thābit","Saʿīd ibn Jubayr","Ibn ʿAbbās"];
const commonJourney=["ʿAbd Allāh ibn Idrīs","Ibn Jurayj","Ibn Abī ʿAmmār","ʿAbd Allāh ibn Bābayh","Yaʿlā ibn Umayyah","ʿUmar ibn al-Khaṭṭāb"];
export const practiceAudits:[string,Audit][]=[
 [bukhari,{checked,context:dry,people:[prophet],sources:purification,title:"ʿAmmār’s recollection of dry purification",focus:"Dry purification",terms:"عمار عبد الرحمن بن أبزى شعبة الحكم ذر تيمم",
 finding:"The account transmitted by ʿAbd al-Raḥmān ibn Abzā describes ʿAmmār recalling to ʿUmar what the Prophet taught him. The episode concerns purification without water; the narrator and participants are not identical roles.",
 limit:"The al-Kāfī 3/1/40/4 version also names ʿAmmār, but its route ends at al-Ṣādiq rather than showing a continuous separately attested chain back to ʿAmmār. A shared historical subject does not establish independent transmission or identical legal details.",
 routes:[["Ādam","Shuʿbah","al-Ḥakam","Dharr","Saʿīd ibn ʿAbd al-Raḥmān ibn Abzā","ʿAbd al-Raḥmān ibn Abzā"]],
 grade:"Al-Bukhārī · included in his Ṣaḥīḥ · 338, book 7 report 5. Collection attribution, not a separate modern grade.",
 parallels:[ammar,demonstration],test:"Collate hand and forehead wording and compare the context of the demonstration before inferring identical procedural details."}],
 [demonstration,{checked,context:dry,people:[baqir],sources:purification,title:"A separate demonstration attributed to al-Bāqir",focus:"Dry purification",terms:"زرارة ابن بكير أحمد بن محمد بن أبي نصر التيمم",
 finding:"Two opening transmission paths converge on Aḥmad ibn Muḥammad ibn Abī Naṣr, Ibn Bukayr and Zurārah; the teaching is attributed to al-Bāqir. It is a separate demonstration rather than the Prophet's historical exchange with ʿAmmār.",
 limit:"The displayed parallel upper paths do not constitute two separate Imams' teachings. The named graders classify the same record differently. The English digital spelling Afi for ʿAlī in the opening second path needs print collation, not a claim of textual alteration.",
 routes:[["ʿAlī ibn Ibrāhīm","His father","Aḥmad ibn Muḥammad ibn Abī Naṣr","Ibn Bukayr","Zurārah","Imam al-Bāqir"],["ʿAlī ibn Muḥammad","Sahl","Aḥmad ibn Muḥammad ibn Abī Naṣr","Ibn Bukayr","Zurārah","Imam al-Bāqir"]],
 shared:["Aḥmad ibn Muḥammad ibn Abī Naṣr","Ibn Bukayr","Zurārah","Imam al-Bāqir"],
 grade:"Al-Majlisī · ḥasan or muwaththaq · Mirʾāt 13/171; al-Behbūdī · ṣaḥīḥ · vol. 1 p. 205, as displayed.",
 parallels:[bukhari,ammar],test:"Compare both reported demonstrations and the Arabic narrator spelling against the print witnesses before independent assessment."}],
 [ammar,{checked,context:dry,people:[sadiq,prophet],sources:purification,title:"Two paths to al-Ṣādiq’s account of ʿAmmār",focus:"Dry purification",terms:"أبو أيوب الخزاز عمار يونس ابن أبي عمير التيمم",
 finding:"Abū Ayyūb al-Khazzāz recounts his question and al-Ṣādiq's response, which includes ʿAmmār's story and a demonstration. The upper paths through Yūnus and Ibn Abī ʿUmayr meet at the same questioner.",
 limit:"The Imam’s retelling is not a separately documented continuous chain to the original participant. The two upper paths meet at al-Khazzāz; they are not two independent witnesses of the original event. The two grades distinguish paths, not two unrelated events.",
 routes:[["ʿAlī ibn Ibrāhīm","Muḥammad ibn ʿĪsā","Yūnus","Abū Ayyūb al-Khazzāz","Imam al-Ṣādiq"],["ʿAlī ibn Ibrāhīm","His father","Ibn Abī ʿUmayr","Abū Ayyūb al-Khazzāz","Imam al-Ṣādiq"]],shared:["Abū Ayyūb al-Khazzāz","Imam al-Ṣādiq"],
 grade:"Al-Majlisī · first ṣaḥīḥ, second ḥasan · Mirʾāt 13/174; al-Behbūdī · ṣaḥīḥ · vol. 1 p. 205, as displayed.",
 parallels:[bukhari,demonstration],test:"Read Bukhārī 338 alongside the Arabic descriptions; corroborated general substance does not by itself resolve differences in the details."}],
 [muslim,{checked,context:time,people:[prophet],sources:timing,title:"Combining prayers and the avoidance of hardship",focus:"Prayer times",terms:"جمع ابن عباس الأعمش حبيب بن أبي ثابت سعيد بن جبير",
 finding:"Ibn ʿAbbās reports combining two pairs in Medina without fear or rain and explains the conduct in terms of avoiding hardship. Four upper combinations involve two teachers and converge on al-Aʿmash and the same Companion.",
 limit:"The four upper paths are not four independent Companion witnesses. This supports combining in the described circumstances, but does not alone establish identical preferred windows, an obligation to combine, or a reduction to three prayers.",
 routes:[["Abū Bakr ibn Abī Shaybah","Abū Muʿāwiyah"],["Abū Kurayb","Abū Muʿāwiyah"],["Abū Kurayb","Wakīʿ"],["Abū Saʿīd al-Ashajj","Wakīʿ"]].map(p=>[...p,...commonTime]),shared:commonTime,
 grade:"Muslim · included in his Ṣaḥīḥ · 705d, book 6 report 64. Collection attribution, no separate modern grade asserted.",
 parallels:[combined,times],test:"Separate event testimony from subsequent legal explanations and the Quran's five-prayer interpretation."}],
 [combined,{checked,context:time,people:[sadiq,prophet],sources:timing,title:"Combining without a special cause in al-Kāfī",focus:"Prayer times",terms:"جمع رسول الله من غير علة زرارة عبد الله بن بكير",
 finding:"Zurārah transmits al-Ṣādiq’s attribution of Prophetic combining without a special cause. The reported practice converges in substance with Muslim's report.",
 limit:"The displayed route stops at the Imam; the source of his event information is not specified. That is not a proven independent eyewitness account of the same event. Non-selection by al-Behbūdī is not a separate negative grade.",
 routes:[["Muḥammad ibn Yaḥyā","Aḥmad ibn Muḥammad","ʿAlī ibn al-Ḥakam","ʿAbd Allāh ibn Bukayr","Zurārah","Imam al-Ṣādiq"]],
 grade:"Al-Majlisī · muwaththaq · Mirʾāt 15/51; al-Behbūdī did not select it, as displayed.",
 parallels:[muslim,times],test:"Compare the legal scope of absence of special cause with Ibn ʿAbbās’s explanation of hardship; preserve disagreements on the preferred times."}],
 [times,{checked,context:time,people:[baqir],sources:timing,title:"The five prayers in al-Bāqir’s explanation of 17:78",focus:"Prayer times",terms:"زرارة بن أعين دلوك الشمس غسق الليل قرآن الفجر",
 finding:"The report attributes an explicit four-plus-one interpretation of the verse to al-Bāqir via Zurārah, including a boundary at midnight and the noon starting point. This is an exegetical proposition distinct from the historical combining reports.",
 limit:"The digital passage starts with Zurārah; no earlier collection-side transmitters are supplied here. A later chain reconstruction would require the relevant edition's transmission appendix. Non-selection is not an individual grade. The verse does not itself enumerate five named prayers.",
 routes:[["Collection-side route not displayed","Zurārah ibn Aʿyan","Imam al-Bāqir"]],
 grade:"Al-Behbūdī did not select it, as displayed; no individual named grade established here.",
 parallels:[muslim,combined],test:"Compare the exact four-plus-one explanation with the narrative about combining and identify the omitted route using the edition apparatus."}],
 [travel,{checked,context:short,people:[prophet],sources:journey,title:"Yaʿlā’s question concerning shortening in safety",focus:"Travel prayer",terms:"يعلى بن أمية عمر بن الخطاب ابن جريج ابن أبي عمار صدقة",
 finding:"Yaʿlā ibn Umayyah asks ʿUmar about the explicit fear condition when people are safe. ʿUmar recounts having asked the Prophet, who describes the concession as a gift. The four opening paths converge on Ibn Idrīs.",
 limit:"Ibn Kathīr and al-Ṭūsī cite this report, not additional eyewitnesses. The Arabic Yaʿlā differs from an English heading naming Yahya; that digital discrepancy is not evidence of deliberate alteration. The concession does not decide every distance or the disputed force of shortening.",
 routes:["Abū Bakr ibn Abī Shaybah","Abū Kurayb","Zuhayr ibn Ḥarb","Isḥāq ibn Ibrāhīm"].map(n=>[n,...commonJourney]),shared:commonJourney,
 grade:"Muslim · included in his Ṣaḥīḥ · 686a, book 6 report 4. Collection attribution; Arabic checked on the beta edition.",
 parallels:[permission,shortening],test:"Collate the Arabic and print editions; compare the transmitted concession with the Twelver argument for obligation rather than assuming identical legal conclusions."}],
 [permission,{checked,context:short,people:[baqir,prophet],sources:journey,title:"Permission wording and the pilgrimage analogy",focus:"Travel prayer",terms:"زرارة محمد بن مسلم لا جناح الصفا المروة التقصير",
 finding:"Al-Bāqir is attributed an argument comparing the permission wording of 4:101 with 2:158 and the established Prophetic pilgrimage practice. The report gives a reason for treating shortening as obligatory in the Twelver reading.",
 limit:"The displayed combined attribution to Zurārah and Muḥammad ibn Muslim is not two separately presented chains. The prior collection-side route is omitted. The reasoning is an interpretive and legal argument, not an explicit obligation word in the Quran or a judgment of other communities.",
 routes:[["Collection-side route not displayed","Zurārah and Muḥammad ibn Muslim","Imam al-Bāqir"]],
 grade:"Al-Behbūdī did not select it, as displayed; no individual named grade established here.",
 parallels:[travel,shortening],test:"Compare the cited wording of 2:158 and 4:101, the distinct practice reports and the edition's omitted chain apparatus."}],
 [shortening,{checked,context:short,people:[baqir],sources:journey,title:"Distinguishing travel and fear in the Tahdhīb report",focus:"Travel prayer",terms:"سعد أحمد علي بن حديد عبد الرحمن بن أبي نجران حماد حريز زرارة",
 finding:"The report from al-Bāqir via Zurārah distinguishes travel from the fear condition. Two upper alternatives through ʿAlī ibn Ḥadīd and ʿAbd al-Raḥmān ibn Abī Najrān converge at Ḥammād.",
 limit:"These are alternatives within one displayed transmission to the same Imam, not independent historical eyewitnesses. The distinction supports the legal analysis but does not settle all conditions of shortening by itself.",
 routes:[["Saʿd","Aḥmad","ʿAlī ibn Ḥadīd","Ḥammād","Ḥarīz","Zurārah","Imam al-Bāqir"],["Saʿd","Aḥmad","ʿAbd al-Raḥmān ibn Abī Najrān","Ḥammād","Ḥarīz","Zurārah","Imam al-Bāqir"]],shared:["Ḥammād","Ḥarīz","Zurārah","Imam al-Bāqir"],
 grade:"Al-Ghaffārī · ṣaḥīḥ · Tahdhīb 3/334; al-Behbūdī did not select it, as displayed.",
 parallels:[travel,permission],test:"Compare the exact distinction with 4:101–103 and the related travel reports, keeping the named grade specific to this entry."}]
];
const loc=(id:string,pointer:string,work:string,study:string)=>({id,url:"https://thaqalayn.com/hadith/"+pointer,work,locator:pointer,tradition:"Twelver Shia",edition:"Thaqalayn · Arabic and English digital edition; checked "+checked,links:[{study,role:"Supplement · Practice comparison"}],routes:[],note:"",assessment:""});
export const practiceReportLocations=[
 loc(ammar,"3/1/40/4","Al-Kāfī","dry-ablution"),
 loc(times,"34/1/30/1","Man lā yaḥḍuruhu al-Faqīh","combined-prayers"),
 loc(shortening,"43/2/7/12","Tahdhīb al-aḥkām","travel-prayer")
];
