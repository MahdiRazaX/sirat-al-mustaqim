import type {Audit} from "./report-transmission-audits";

const checked="31 December 2026";
const [mutual,warning,just,gift]=["thaqalayn-2-1-72-3","thaqalayn-2-1-136-5","muslim-1827","bukhari-2587"];
const sources=[
 {label:"Ibn Kathīr · English abridgment · 4:135",url:"https://quran.com/4:135/tafsirs/en-tafisr-ibn-kathir"},
 {label:"Ibn Kathīr · Arabic · 5:8",url:"https://quran.ksu.edu.sa/tafseer/katheer/sura5-aya8.html"},
 {label:"Nūr · 4:135",url:"https://thaqalayn.com/quran/4/135"},
 {label:"Nūr · 5:8",url:"https://thaqalayn.com/quran/5/8"}
];
const impartial={verse:"4:135",explanation:"The Quran requires impartial testimony even against oneself and relatives. Ibn Kathīr and Nūr distinguish this duty from affection or rank. The report is an ethical comparison, not a direct citation of this verse."};
const hostility={verse:"5:8",explanation:"The Quran commands justice despite hostility. Ibn Kathīr cites the family-gift episode as an illustration of ʿadl; Nūr distinguishes hostility from justice. The report does not establish the occasion of revelation."};
const common=["Sufyān ibn ʿUyaynah","ʿAmr ibn Dīnār","ʿAmr ibn Aws","ʿAbd Allāh ibn ʿAmr"];
const muhammad={id:"muhammad",name:"Prophet Muḥammad"};
export const justiceAudits:[string,Audit][]=[
 [mutual,{checked,context:impartial,title:"Brotherhood and the duties of trust",focus:"Impartial justice",people:[{id:"sadiq",name:"Imam al-Ṣādiq"}],sources,
  terms:"المؤمن أخو المؤمن لا يظلمه ابن فضال علي بن عقبة",
  finding:"Al-Ṣādiq is attributed a description of believers as mutually responsible: neither violating trust nor injuring, deceiving or breaking promises toward the other. The Arabic names Ibn Faḍḍāl followed by ʿAlī ibn ʿUqbah.",
  limit:"The ethical setting is explicitly mutual brotherhood. It does not limit the Quran's more general justice command to the believer's group or directly testify to a later historical incident. Al-Majlisī and al-Behbūdī give different named assessments; both apply to this exact version.",
  routes:[["Muḥammad ibn Yaḥyā","Aḥmad ibn Muḥammad ibn ʿĪsā","Ibn Faḍḍāl","ʿAlī ibn ʿUqbah","Imam al-Ṣādiq"]],
  grade:"Al-Majlisī · muwaththaq ka-l-ṣaḥīḥ · Mirʾāt 9/11; al-Behbūdī · ṣaḥīḥ · vol. 1 p. 90, as displayed.",
  parallels:[warning,just],test:"Compare the explicitly universal duty in 4:135 and 5:8 with the narrower interpersonal subject of the report; collate the teacher names and print grading before any independent chain evaluation."}],
 [warning,{checked,context:hostility,title:"A family admonition against wronging the vulnerable",focus:"Justice despite unequal power",people:[{id:"baqir",name:"Imam al-Bāqir"},{id:"sajjad",name:"Imam al-Sajjād"},{id:"husayn",name:"Imam al-Ḥusayn"}],sources,
  terms:"ظلم أبو حمزة الثمالي عيسى بن بشير درست بن أبي منصور",
  finding:"Al-Bāqir is attributed a recollection of his father's final advice against wronging someone whose only recourse is God. He reports the advice as transmitted through earlier generations of the family; those earlier events are part of the narrative, not separately mapped collection-side chains.",
  limit:"The unnamed opening group and the weak named grading of the displayed chain matter. Al-Behbūdī's non-selection is not a second negative grade. This is an attributed family recollection rather than an independent witness to any particular later injustice or an explicit quotation of 5:8.",
  routes:[["A number of unnamed collection-side transmitters","Aḥmad ibn Abī ʿAbd Allāh","Ismāʿīl ibn Mihrān","Durust ibn Abī Manṣūr","ʿĪsā ibn Bashīr","Abū Ḥamzah al-Thumālī","Imam al-Bāqir"]],
  grade:"Al-Majlisī · ḍaʿīf · Mirʾāt 10/298; al-Behbūdī did not select it, as displayed.",
  parallels:[mutual,gift,just],test:"Locate a separately transmitted version of the family admonition and collate the printed Arabic and grades. The relevant Quranic ethical principles stand independently of this report."}],
 [just,{checked,context:impartial,title:"The just in judgment, family and entrusted matters",focus:"Responsibilities of justice",people:[muhammad],sources,
  terms:"المقسطين يعدلون عبد الله بن عمرو سفيان بن عيينة",
  finding:"ʿAbd Allāh ibn ʿAmr attributes to the Prophet praise of equitable conduct in judgments, family dealings and entrusted authority. The last clauses define the praised muqsiṭīn by conduct rather than one group membership.",
  limit:"The three upper collection-side paths converge at Sufyān ibn ʿUyaynah and the same Companion. Two use an expression indicating that the report reaches the Prophet; Zuhayr's uses the explicit statement that the Messenger said it. They are not three independent Companion witnesses. The figurative or metaphysical implications of the image of divine nearness are a separate interpretive question.",
  routes:["Abū Bakr ibn Abī Shaybah","Zuhayr ibn Ḥarb","Ibn Numayr"].map(n=>[n,...common]),shared:common,
  grade:"Muslim · included in his Ṣaḥīḥ · 1827, book 33 report 21. Collection attribution; no separate modern grade asserted.",
  parallels:[mutual,warning,gift],test:"Compare the actual predicates with 4:135, 5:8 and the contrasting qāsiṭ / muqsiṭ usage. Do not infer justice of every decision from an office's title."}],
 [gift,{checked,context:hostility,title:"Equitable treatment of children in the gift account",focus:"Justice and kinship",people:[muhammad],sources,
  terms:"النعمان بن بشير عامر حصين اعدلوا أولادكم عطية",
  finding:"Al-Nuʿmān ibn Bashīr describes his father's gift, a request to have the Prophet witness it, and the instruction to treat children fairly. His father then withdrew the gift. ʿĀmir transmits the public recollection.",
  limit:"Ibn Kathīr's reuse of the family-gift incident is an interpretive example of justice, not another independent event witness. The specific circumstances of the gift do not authenticate any unrelated case of family property, succession or inheritance. The report is not presented as quoting 5:8.",
  routes:[["Ḥāmid ibn ʿUmar","Abū ʿAwānah","Ḥuṣayn","ʿĀmir al-Shaʿbī","Al-Nuʿmān ibn Bashīr"]],
  grade:"Al-Bukhārī · included in his Ṣaḥīḥ · 2587, book 51 report 21. Collection attribution; no separate modern grade asserted.",
  parallels:[just,warning],test:"Read related gift versions and later legal interpretations separately before extending the ruling to a different legal question."}]
];
const k=(id:string,pointer:string,study:string)=>({id,url:"https://thaqalayn.com/hadith/"+pointer,work:"Al-Kāfī",locator:pointer,tradition:"Twelver Shia",edition:"Thaqalayn · Arabic and English digital edition; checked "+checked,links:[{study,role:"Supplement · Ethical comparison"}],routes:[],note:"",assessment:""});
const s=(id:string,pointer:string,work:string,locator:string,study:string)=>({id,url:"https://sunnah.com/"+pointer,work,locator,tradition:"Sunni",edition:"Sunnah.com · Arabic and English digital edition; checked "+checked,links:[{study,role:"Supplement · Ethical comparison"}],routes:[],note:"",assessment:""});
export const justiceReportLocations=[
 k(mutual,"2/1/72/3","context-4-135"),
 s(just,"muslim:1827","Ṣaḥīḥ Muslim","Hadith 1827 · book 33, report 21","context-4-135"),
 s(gift,"bukhari:2587","Ṣaḥīḥ al-Bukhārī","Hadith 2587 · book 51, report 21","context-5-8")
];
