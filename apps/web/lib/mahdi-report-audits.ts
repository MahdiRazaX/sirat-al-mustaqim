import type {Audit} from "./report-transmission-audits";

const checked="31 December 2026";
const k=(chapter:number,n:number)=>"thaqalayn-1-4-"+chapter+"-"+n;
const a=k(80,1),b=k(80,2),j=k(80,4),z=k(80,5),d=k(82,1),t=k(82,2);
const abu="abudawud-4282",tir="tirmidhi-2230",line="abudawud-4284",reign="abudawud-4285",names=k(126,1);
const mahdi={id:"mahdi",name:"Imam al-Mahdī"},sadiq={id:"sadiq",name:"Imam al-Ṣādiq"},kazim={id:"kazim",name:"Imam al-Kāẓim"},baqir={id:"baqir",name:"Imam al-Bāqir"},husayn={id:"husayn",name:"Imam al-Ḥusayn"};
const context={verse:"28:5",explanation:"The immediate narrative concerns the Israelites under Pharaoh. Ibn Kathīr explains their historical deliverance; Nūr extends it to recurring deliverance culminating in the Mahdi. Al-Mīzān treats the present verb as narration of past circumstances and the Ahlul Bayt reports as later application. The verse does not identify a hidden individual or give a date."};
const joseph={verse:"12:90",explanation:"The brothers recognize Joseph after earlier encounters without recognizing him (12:58). Ibn Kathīr’s abridged reading also sees concealment and disclosure as occurring by divine command. Nūr cites an attributed report of al-Ṣādiq applying this pattern to the Qāʾim. Analogy shows a possibility, not the historical existence or duration of a later concealment."};
const timing={verse:"13:39",explanation:"The verse contrasts divine effacement and confirmation with the Mother Book. Ibn Kathīr records several explanations, including two registers and changing decrees; Nūr distinguishes conditional events from settled ones. Agreement on a form of conditional decree is not agreement that the dates in al-Kāfī were historically communicated."};
const basic=[
 {label:"Ibn Kathīr · Arabic commentary on 28:5",url:"https://quran.ksu.edu.sa/tafseer/katheer/sura28-aya5.html"},
 {label:"Nūr al-Qurʾān · 28:5–6 · historical and later applications",url:"https://thaqalayn.com/quran/28/5"},
 {label:"Al-Mīzān · Arabic 28:1–14 · grammar of 28:5 and report discussion",url:"https://holyquran.net/tafseer/view.php?book=almizan&ch=28&vr=5"}
];
const js=[
 {label:"Ibn Kathīr · English abridgment · 12:89–92",url:"https://quran.com/12:90/tafsirs/en-tafisr-ibn-kathir"},
 {label:"Nūr al-Qurʾān · 12:90 · note 2 cites Biḥār 12:283",url:"https://thaqalayn.com/quran/12/90"}
];
const ts=[
 {label:"Ibn Kathīr · Arabic 13:39 · multiple explanations",url:"https://quran.ksu.edu.sa/tafseer/katheer/sura13-aya39.html"},
 {label:"Nūr al-Qurʾān · 13:39 · two stages of decree",url:"https://thaqalayn.com/quran/13/39"}
];
const common={checked,context,focus:"Occultation",people:[mahdi,sadiq],sources:basic};
const notSelected="Al-Behbūdī did not select the report for Ṣaḥīḥ al-Kāfī in the displayed record; non-selection is not itself a second individual grade.";
const asim="ʿĀṣim",zir="Zirr",ibn="ʿAbd Allāh ibn Masʿūd",thawri="Sufyān al-Thawrī";
const tail=[asim,zir,ibn];
export const mahdiAudits:[string,Audit][]=[
 [a,{...common,title:"Holding to religion during an expected absence",terms:"غيبة صاحب هذا الأمر القتاد يمان التمار",
  finding:"The account through Yamān al-Tammār attributes to al-Ṣādiq a warning that maintaining religion during the absence will be painfully difficult. Two named collection-side transmitters converge at Jaʿfar al-Kūfī; the practical response is piety and adherence to religion.",
  limit:"The report neither names a father nor states the length of the absence. Two upper paths share all the remaining transmitters and Yamān, so they cannot be counted as two independent witnesses. The Arabic uses qatād, a thorny plant; the digital English cactus gloss should not be used as a botanical identification.",
  routes:["Muḥammad ibn Yaḥyā","Al-Ḥasan ibn Muḥammad"].map(n=>[n,"Jaʿfar ibn Muḥammad al-Kūfī","Al-Ḥasan ibn Muḥammad al-Ṣayrafī","Ṣāliḥ ibn Khālid","Yamān al-Tammār","Imam al-Ṣādiq"]),
  shared:["Jaʿfar ibn Muḥammad al-Kūfī","Al-Ḥasan ibn Muḥammad al-Ṣayrafī","Ṣāliḥ ibn Khālid","Yamān al-Tammār","Imam al-Ṣādiq"],
  grade:"Al-Majlisī · majhūl or weak according to the prevalent opinion · Mirʾāt 4/33. "+notSelected,
  parallels:[b,j,z,line],test:"Seek an independently dated and graded occurrence of the warning before treating it as established prior knowledge of the specific historical occultation."}],
 [b,{...common,people:[mahdi,kazim],title:"The fifth descendant of the seventh",terms:"الخامس من ولد السابع غيبة موسى بن جعفر",
  finding:"The report attributed to Mūsā ibn Jaʿfar speaks of the disappearance of a fifth descendant of the seventh and trials of those who believe. The interlocutor asks who the descendant is; the reported answer postpones his identification. On the usual Twelver succession count, the numerical expression fits the twelfth Imam.",
  limit:"The ordinal is a succession-dependent inference rather than a personal name in this wording. The displayed chain is a family transmission through ʿAlī ibn Jaʿfar; uncertainty in the named grade and historical attestation remain. The Sunni lineage report 4284 narrows ancestry but does not independently attest this ordinal.",
  routes:[["ʿAlī ibn Muḥammad","Al-Ḥasan ibn ʿĪsā ibn Muḥammad ibn ʿAlī ibn Jaʿfar","His father","His grandfather","ʿAlī ibn Jaʿfar","Imam al-Kāẓim"]],
  grade:"Al-Majlisī · majhūl · Mirʾāt 4/34. "+notSelected,parallels:[a,z,names,line],
  test:"Establish the named family transmitters and compare an early account specifying the numbered descent and the same person by name; do not infer historical birth from arithmetic alone."}],
 [j,{...common,context:joseph,sources:js,title:"Joseph’s unrecognized presence as an analogy",terms:"صاحب هذا الأمر شبه يوسف سدير الصيرفي ثمانية عشر",
  finding:"Sadir al-Ṣayrafī attributes to al-Ṣādiq an argument from Joseph’s unrecognized encounters. A person can be present without others recognizing his identity; the speaker applies that analogy to God’s proof. This is an explicit attributed application of the Quranic episode rather than merely an editorial thematic link.",
  limit:"The Arabic account gives eighteen days for the earlier distance from Joseph to his father, while the English display gives twenty-eight; the subsequent nine-day journey is separate. This is a digital translation discrepancy, not evidence of an Arabic deletion. Neither the verse nor the analogy identifies a present human observer, date or duration of occultation.",
  routes:[["ʿAlī ibn Ibrāhīm","Muḥammad ibn al-Ḥusayn","Ibn Abī Najrān","Faḍāla ibn Ayyūb","Sadir al-Ṣayrafī","Imam al-Ṣādiq"]],
  grade:"Al-Majlisī · ḥasan · Mirʾāt 4/37. "+notSelected,parallels:[a,b,z],
  test:"Collate the distance in an identified Arabic print edition and the Biḥār passage cited by Nūr; establish whether the latter is dependent on al-Kāfī. A plausible possibility is not independent proof that the particular historical event occurred."}],
 [z,{...common,title:"Competing birth claims, not a birth certificate",terms:"المنتظر زرارة ولادته غيبة بلا خلف",
  finding:"Zurārah’s reported conversation presents an absence before the rising, disagreement over whether and when a child was born, and a prayer seeking recognition of God, Messenger and proof. In the Arabic he expressly identifies al-Ṣādiq as his speaker; the English opening starts directly with the reported saying.",
  limit:"The alternatives concern disagreement, not equally verified historical dates. The Arabic briefly says pregnancy in one alternative; the English adds a more specific sequence. The report does not independently establish the infant’s identity or prove a date. It shares the attributed Imam with 80/1 and 80/4 but not their immediate interlocutors.",
  routes:[["ʿAlī ibn Ibrāhīm","Al-Ḥasan ibn Mūsā al-Khashshāb","ʿAbd Allāh ibn Mūsā","ʿAbd Allāh ibn Bukayr","Zurārah","Imam al-Ṣādiq"]],
  grade:"Al-Majlisī · majhūl · Mirʾāt 4/39. "+notSelected,parallels:[a,b,j,line,names],
  test:"Compare independently transmitted historical birth and succession testimony, preserving disagreement about identity and dates. An attributed prediction is not itself that historical testimony."}],
 [d,{checked,context:timing,focus:"Timing of reappearance",people:[mahdi,baqir,husayn,sadiq],sources:ts,title:"Earlier expectations and the explicit absence of a new date",terms:"أبو حمزة الثمالي أربعين ومائة يمحو الله وقت",
  finding:"Abū Ḥamza attributes to al-Bāqir earlier expectations associated with seventy and one hundred forty, followed by the statement that no further date was available to the Imams. He reports al-Ṣādiq’s confirmation of his account. The Arabic expressly invokes 13:39.",
  limit:"Three collection-side paths in two route groups converge at al-Ḥasan ibn Maḥbūb and Abū Ḥamza. The attributed confirmation is inside the same narration, not a directly attested separate route. The English supplies year for the first number; the Arabic does not give an era or recurrence formula. This account neither supplies a new deadline nor measures how long a future reign lasts.",
  routes:[["ʿAlī ibn Muḥammad","Sahl ibn Ziyād","Al-Ḥasan ibn Maḥbūb","Abū Ḥamza al-Thumālī","Imam al-Bāqir"],["Muḥammad ibn al-Ḥasan","Sahl ibn Ziyād","Al-Ḥasan ibn Maḥbūb","Abū Ḥamza al-Thumālī","Imam al-Bāqir"],["Muḥammad ibn Yaḥyā","Aḥmad ibn Muḥammad ibn ʿĪsā","Al-Ḥasan ibn Maḥbūb","Abū Ḥamza al-Thumālī","Imam al-Bāqir"],["Confirmation within Abū Ḥamza’s account","Abū Ḥamza al-Thumālī","Imam al-Ṣādiq"]],
  shared:["Sahl ibn Ziyād","Al-Ḥasan ibn Maḥbūb","Abū Ḥamza al-Thumālī","Imam al-Bāqir"],
  grade:"Al-Majlisī · ṣaḥīḥ · Mirʾāt 4/170 as displayed; grade is for the record, not each path separately. "+notSelected,parallels:[t,reign],
  test:"A separately authenticated and explicitly current date would be needed to support a prediction. Investigate the earlier historical expectations as distinct from the metaphysical explanation; neither 13:39 nor 4285 permits calculating a deadline."}],
 [t,{checked,context:timing,focus:"Timing of reappearance",people:[mahdi,sadiq],sources:ts,title:"A warning against setting a deadline",terms:"كذب الوقاتون مهزم عبد الرحمن بن كثير",
  finding:"The account attributed to al-Ṣādiq records Mihzam asking when the awaited matter will occur. The reply condemns assigning a time and encourages patience and submission. ʿAbd al-Raḥmān ibn Kathīr narrates witnessing the exchange.",
  limit:"The report has a different narrated speaker and route from 82/1, but has a weak named assessment. It does not quote 13:39 or give a specific number. The connection to that verse is thematic, via the adjacent report, not direct exegesis.",
  routes:[["Muḥammad ibn Yaḥyā","Salama ibn al-Khaṭṭāb","ʿAlī ibn Ḥassān","ʿAbd al-Raḥmān ibn Kathīr","Imam al-Ṣādiq (reply to Mihzam)"]],
  grade:"Al-Majlisī · ḍaʿīf · Mirʾāt 4/172. "+notSelected,parallels:[d,reign],
  test:"Seek a graded independent witness for the warning, rather than using its agreement with 82/1 to assign it a new grade."}],
 [abu,{checked,context,focus:"The name and father’s name",people:[mahdi],sources:basic,title:"Five paths, a disputed paternal-name clause",terms:"يواطئ اسمه اسمي اسم أبيه عاصم زر عبد الله زائدة فطر",
  finding:"Abū Dāwūd collects five branches converging through ʿĀṣim and Zirr to Ibn Masʿūd. He explicitly assigns the lengthening of the day to Zāʾida and the justice clause to Fiṭr. His collected wording includes a father’s-name clause; the separately stated Sufyān version contains the personal-name comparison only, with ʿUmar and Abū Bakr said to agree in meaning.",
  limit:"The longer paternal-name clause is material contrary evidence to an identification whose father was named al-Ḥasan rather than ʿAbd Allāh. The shorter Sufyān form and Tirmidhī 2230 complicate uniform attribution of the clause. The editor's grouping does not specify each branch's complete wording; do not assign the addition exclusively to Zāʾida or infer deliberate alteration.",
  routes:[["Musaddad","ʿUmar ibn ʿUbayd",...tail],["Muḥammad ibn al-ʿAlāʾ","Abū Bakr ibn ʿAyyāsh",...tail],["Musaddad","Yaḥyā",thawri,...tail],["Aḥmad ibn Ibrāhīm","ʿUbayd Allāh ibn Mūsā","Zāʾida",...tail],["Aḥmad ibn Ibrāhīm","ʿUbayd Allāh ibn Mūsā","Fiṭr",...tail]],
  shared:[thawri,...tail],grade:"Al-Albānī · ḥasan ṣaḥīḥ as displayed on Sunnah.com · book 38, report 4 (4282).",parallels:[tir,line,reign,names],
  test:"Collate early separately preserved versions for every branch, particularly the disputed clause; then assess the independent evidence for the later claimant’s parentage. Five paths are not five Companion witnesses."}],
 [tir,{checked,context,focus:"The name and father’s name",people:[mahdi],sources:basic,title:"Tirmidhī’s shorter name formula",terms:"يواطئ اسمه اسمي سفيان الثوري عاصم بهدلة زر",
  finding:"The Tirmidhī report through Sufyān al-Thawrī, ʿĀṣim ibn Bahdala and Zirr agrees with the separately identified shorter wording in Abū Dāwūd 4282. It requires a man from the Prophet’s family bearing a corresponding personal name. The compiler cites other Companion reports in the chapter without reproducing them here.",
  limit:"The report does not contain the father's-name clause. Omission can reflect abstraction, abbreviation or a genuinely different transmission; it is not positive evidence that a longer clause was added. It shares the Sufyān-to-Ibn Masʿūd line with 4282 and does not independently resolve the dispute.",
  routes:[["ʿUbayd ibn Asbāṭ ibn Muḥammad","His father",thawri,...tail]],shared:[thawri,...tail],
  grade:"Al-Tirmidhī · ḥasan ṣaḥīḥ in the Arabic closing; Darussalam · ḥasan as displayed · book 33, report 73 (2230).",parallels:[abu,line,names],
  test:"Check other named companion reports individually and establish what each actually says; an unspecified compiler cross-reference is not an independent chain displayed by this entry."}],
 [reign,{checked,context,focus:"The Mahdi and justice",people:[mahdi],sources:basic,title:"Justice and an attributed seven-year reign",terms:"المهدي قسطا عدلا سبع سنين أبو سعيد عمران القطان",
  finding:"Abū Saʿīd al-Khudrī’s report attributes to the Prophet a deliverer of his stock who restores justice and rules for seven years. The route names ʿImrān al-Qaṭṭān, Qatāda and Abū Naḍra; this differs from the Ibn Masʿūd and Umm Salama lines for the personal name and ancestry.",
  limit:"The seven years describe an attributed reign, not the interval before the reappearance. No father’s name, birth date, occultation or individual successor is specified. It supports a justice motif, not the chronology of al-Kāfī 82/1. The verse 28:5 does not quote this number.",
  routes:[["Sahl ibn Tammām ibn Bazīʿ","ʿImrān al-Qaṭṭān","Qatāda","Abū Naḍra","Abū Saʿīd al-Khudrī"]],
  grade:"Al-Albānī · ḥasan as displayed · book 38, report 7 (4285).",parallels:[abu,line,d,t],
  test:"Compare any independently graded variants of the reign duration on their own terms. Do not transform a stated duration of rule into a countdown to appearance."}],
];
const loc=(id:string,chapter:number,n:number,study:string,role:string)=>({
 id,url:"https://thaqalayn.com/hadith/1/4/"+chapter+"/"+n,work:"Al-Kāfī",
 locator:"Volume 1 · Book 4 · Chapter "+chapter+" · Report "+n,tradition:"Twelver Shia",
 edition:"Thaqalayn · Arabic and Muhammad Sarwar English digital edition; checked "+checked,
 links:[{study,role}],routes:[],note:"",assessment:""
});
export const mahdiReportLocations=[
 loc(b,80,2,"occultation","Supplement · numbered descendant"),
 loc(j,80,4,"occultation","Supplement · reported Quranic analogy"),
 loc(t,82,2,"reappearance-date","Supplement · warning against date-setting"),
 {id:tir,url:"https://sunnah.com/tirmidhi:2230",work:"Jāmiʿ al-Tirmidhī",locator:"Hadith 2230 · book 33, report 73",tradition:"Sunni",edition:"Sunnah.com · Arabic and English digital edition; checked "+checked,links:[{study:"mahdi-name",role:"Supplement · shorter name wording"}],routes:[],note:"",assessment:""}
];
