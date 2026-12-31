import type {Audit} from "./report-transmission-audits";

const checked="31 December 2026";
const b="bukhari-4416",ma="muslim-2404a",mb="muslim-2404b",md="muslim-2404d",
 j="thaqalayn-28-1-30-1",z="thaqalayn-28-1-30-2",a="thaqalayn-29-1-32-8",rep="bukhari-4339";
const sad="Saʿd ibn Abī Waqqāṣ",amir="ʿĀmir ibn Saʿd",said="Saʿīd ibn al-Musayyab",
 musab="Muṣʿab ibn Saʿd",hakam="al-Ḥakam",shuba="Shuʿba";
const tabuk={verse:"7:142",explanation:"Moses appoints Aaron to look after the community while away. The verse establishes delegated responsibility; whether the Prophetic comparison extends to an appointment after death is a separate proposition."};
const prayer={verse:"20:32",explanation:"The prayer for shared responsibility concerns Moses and Aaron. The Manzilah analogy excludes prophethood. Neither the statement of rank nor the verse automatically supplies the duration and exact legal powers of another office."};
const tafsir=[
 {label:"Ibn Kathīr · 7:142",url:"https://quran.com/7:142/tafsirs/en-tafisr-ibn-kathir"},
 {label:"Nūr al-Qurʾān · 7:142, Tradition of Rank",url:"https://al-islam.org/enlightening-commentary-light-holy-quran-vol-6/section-17-physical-eyes-can-never-see-allah"},
 {label:"Al-Mīzān · Arabic 20:9–48, report discussion",url:"https://holyquran.net/tafseer/view.php?book=almizan&ch=20&vr=32"}
];
const ali={id:"ali",name:"Imam ʿAlī"}, baqir={id:"baqir",name:"Imam al-Bāqir"}, sajjad={id:"sajjad",name:"Imam ʿAlī ibn al-Ḥusayn"};
const common={checked,focus:"Manzilah",context:tabuk,people:[ali],sources:tafsir};
const noGrade="No named individual hadith grade is displayed in the linked digital edition; print and full chain collation pending.";
export const manzilahAudits:[string,Audit][]=[
 [b,{...common,title:"Tabuk: a delegated office and an explicit exception",terms:"استخلف عليا تبوك منزلة هارون موسى مصعب الحكم شعبة",
  finding:"Bukhārī 4416 explicitly places the comparison in the Tabuk deputation. The Arabic uses istakhlafa for the Prophet’s appointment of ʿAlī, and excludes any prophet after Muhammad. The compiler then gives a second chain fragment confirming al-Ḥakam heard Muṣʿab directly.",
  limit:"The added chain fragment is not another complete narration and shares Shuʿba, al-Ḥakam and Muṣʿab with the first route and Muslim 2404b. The explicit occasion is strong evidence of deputyship. It is not an explicit statement of post-Prophetic rule.",
  routes:[["Musaddad","Yaḥyā",shuba,hakam,musab,sad],["Abū Dāwūd",shuba,hakam,musab,"Hearing confirmation; rest not repeated"]],
  shared:[shuba,hakam,musab,sad],grade:"Al-Bukhārī · included in his Ṣaḥīḥ; book 64, report 438 (4416).",parallels:[mb,ma,j,z,a],
  test:"An independently supported utterance outside Tabuk could challenge an exclusively occasion-based interpretation; post-death succession would still need a distinct argument."}],
 [ma,{...common,title:"Saʿd confirms the saying directly to Saʿīd",terms:"منزلة هارون موسى عامر سعيد المسيب يوسف الماجشون",
  finding:"Muslim 2404a gives the rank formula without identifying the occasion. Saʿīd says he sought Saʿd out to verify what his son ʿĀmir transmitted, and Saʿd confirmed hearing it. The four collection-side teachers converge at Yūsuf al-Mājishūn.",
  limit:"The direct confirmation is described inside this report; it is not four separate eyewitnesses. The exact Tabuk setting comes from 2404b and Bukhārī 4416, not this version. Report 2 of Maʿānī invokes the same Saʿīd–Saʿd connection.",
  routes:["Yaḥyā ibn Yaḥyā al-Tamīmī","Muḥammad ibn al-Ṣabbāḥ","ʿUbayd Allāh al-Qawārīrī","Surayj ibn Yūnus"].map(n=>[n,"Yūsuf al-Mājishūn","Muḥammad ibn al-Munkadir",said,amir,sad]),
  shared:[said,amir,sad],grade:"Muslim · included in his Ṣaḥīḥ; book 44, report 47 (2404a).",parallels:[b,mb,md,z,j],
  test:"The report proves the remembered comparison, not the number of occasions on which it was spoken. Verify a separately identified occasion and the intended scope of the exception."}],
 [mb,{...common,title:"The shared Shuʿba route across two Ṣaḥīḥ collections",terms:"تبوك خلفتني منزلة هارون شعبة غندر مصعب سعد",
  finding:"The two chain clauses name three collection-side teachers, all passing through Ghundar, also named Muḥammad ibn Jaʿfar, and then Shuʿba. The Arabic gives the occasion at Tabuk and records ʿAlī’s concern about being left behind, followed by the comparison excluding prophecy.",
  limit:"These three teacher routes and Bukhārī 4416 converge through Shuʿba, al-Ḥakam, Muṣʿab and Saʿd. Count transmission routes and witnesses separately. Muslim 2404d’s English parenthesis specifies Tabuk, whereas its Arabic merely says one of the expeditions; the more precise setting is explicit here.",
  routes:[["Abū Bakr ibn Abī Shayba","Ghundar (Muḥammad ibn Jaʿfar)",shuba,hakam,musab,sad],["Muḥammad ibn al-Muthannā","Ghundar (Muḥammad ibn Jaʿfar)",shuba,hakam,musab,sad],["Ibn Bashshār","Ghundar (Muḥammad ibn Jaʿfar)",shuba,hakam,musab,sad]],
  shared:[shuba,hakam,musab,sad],grade:"Muslim · included in his Ṣaḥīḥ; book 44, report 48 (2404b).",parallels:[b,ma,md,j],
  sources:[...tafsir,{label:"Muslim 2404d · Arabic: one of the expeditions, not the explicit name Tabuk",url:"https://sunnah.com/muslim:2404d"}],
  test:"A parallel report should be evaluated for whether it adds wording or a genuinely distinct eyewitness, rather than counting each collection or teacher as independent."}],
 [j,{...common,context:prayer,title:"Jābir’s attributed interpretation specifies succession after death",terms:"جابر أبو هارون العبدي استخلفه بعد وفاته فرض طاعته",
  finding:"Al-Ṣadūq’s Maʿānī 1/30/1 presents Abū Hārūn asking Jābir ibn ʿAbd Allāh al-Anṣārī what the Prophetic analogy meant. Jābir’s attributed answer explicitly extends the appointment to the Prophet’s life and after his death, as well as obligatory obedience. This is directly relevant to the Twelver argument and does not originate with Saʿd in the displayed route.",
  limit:"The extension is Jābir’s reported interpretation, not part of the quoted Prophetic wording. Ibn Ḥajar’s Taqrīb entry 4840 assesses Abū Hārūn al-ʿAbdī (ʿUmāra ibn Juwayn) as matrūk; some critics accused him of lying. Al-Khūʾī’s Muʿjam 23/82–83, entry 14921, identifies the transmitter by kunyah and lists several narrations without giving an explicit reliability judgment in that entry. These are not two rival full-chain grades. Identity, connection and the remaining links must be checked before relying on the report.",
  routes:[["Al-Ḥasan ibn Muḥammad ibn Saʿīd al-Hāshimī","Furāt ibn Ibrāhīm ibn Furāt al-Kūfī","Muḥammad ibn ʿAlī ibn Muʿammar","Aḥmad ibn ʿAlī al-Ramlī","Muḥammad ibn Mūsā","Yaʿqūb ibn Isḥāq al-Marwazī","ʿAmr ibn Manṣūr","Ismāʿīl ibn Abān","Yaḥyā ibn Kathīr","His father","Abū Hārūn al-ʿAbdī","Jābir ibn ʿAbd Allāh al-Anṣārī"]],
  grade:"Ibn Ḥajar · Taqrīb al-Tahdhīb, no. 4840, p. 407 · matrūk is a narrator assessment only. "+noGrade,parallels:[b,ma,z,a],
  sources:[...tafsir,{label:"Ibn Ḥajar · Taqrīb al-Tahdhīb, no. 4840, p. 407 · Arabic digital edition",url:"https://almawsuah.site/library/b/taqrib-tahdhib/read?v=44"},{label:"Al-Khūʾī · Muʿjam rijāl al-ḥadīth, vol. 23, entry 14921, pp. 82–83 · institute PDF",url:"https://alkhoei.net/ar/book/pdf/%D9%85%D8%B9%D8%AC%D9%85-%D8%B1%D8%AC%D8%A7%D9%84-%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AB-%D8%AC%D9%A2%D9%A3#page=82"}],
  test:"An independently transmitted and assessed early witness to Jābir’s interpretation would strengthen this specific succession claim; the established wording of the analogy in the Ṣaḥīḥ collections cannot by itself repair an uncertain transmission of its interpretation."}],
 [z,{...common,people:[ali,sajjad],title:"The attributed argument of Imam al-Sajjād quotes the Saʿd witness",terms:"علي بن الحسين أبو خالد الكابلي سعيد بن المسيب سعد منزلة",
  finding:"Maʿānī 1/30/2 attributes to ʿAlī ibn al-Ḥusayn a response to a proposed ordering of the four caliphs by merit. It invokes Saʿīd ibn al-Musayyab’s report from Saʿd and challenges that ordering by reference to Aaron’s position.",
  limit:"The route to the attributed response is different from the quoted route to the Prophet. The nested citation still invokes Saʿd, not a newly independent Prophetic eyewitness. The reply argues relative rank and should not silently acquire report 1’s explicit post-death succession language. "+noGrade,
  routes:[["Aḥmad ibn al-Ḥasan al-Qaṭṭān","Al-Ḥasan ibn ʿAlī ibn al-Ḥusayn al-Sukkarī","Muḥammad ibn Zakariyyā","Jaʿfar ibn Muḥammad ibn ʿUmārah","His father","Abū Khālid al-Kābulī","Imam ʿAlī ibn al-Ḥusayn"],["Embedded citation (not the outer chain)",said,sad,"Attributed to the Prophet"]],
  shared:[said,sad],parallels:[j,ma,b],
  test:"Assess the chain of the Imam’s response separately from the cited prophetic report; test rank and post-death authority as different conclusions."}],
 [a,{...common,people:[ali,baqir],title:"A further attributed occasion: restitution and Manzilah",terms:"بنو جذيمة خالد علي الدية المنزلة محمد بن مسلم الباقر الأمالي",
  finding:"Al-Ṣadūq’s Amālī 32/8 associates the rank formula with ʿAlī’s work to make restitution for harmed members of Banū Jadhīmah. The narration attributed to al-Bāqir depicts delegated administration as justice and responsibility. It is a different claimed occasion from Tabuk.",
  limit:"The Arabic route names al-Bāqir, who recounts the earlier event; the intermediate historical witness is not stated. Bukhārī 4339 corroborates the Prophet’s repudiation of the wrong, but not the additional restitution or Manzilah speech. The displayed Arabic name ends in zāy (Mahziyāz); the English renders Mahzayar. Collate a printed edition; do not infer intent from the difference. "+noGrade,
  routes:[["Muḥammad ibn al-Ḥasan ibn Aḥmad ibn al-Walīd","Muḥammad ibn al-Ḥasan al-Ṣaffār","Al-ʿAbbās ibn Maʿrūf","ʿAlī ibn Mahziyāz (Arabic display; English Mahzayar)","Faḍāla ibn Ayyūb","Abān ibn ʿUthmān","Muḥammad ibn Muslim","Imam al-Bāqir","Earlier event; witness not named"]],
  parallels:[rep,b,j],test:"Find an independently transmitted early account that explicitly gives the restitution and analogy together, verify the name and whole route, and consider the difference between multiple occasions and a rule of succession."}],
 [rep,{...common,title:"An independent witness to the repudiation, not the full restitution report",terms:"بني جذيمة خالد ابن عمر سالم الزهري بريء",
  finding:"Ibn ʿUmar’s account in Bukhārī records the Prophet’s repudiation of Khalid’s conduct toward Banū Jadhīmah. The two collection-side routes converge at Maʿmar and proceed through al-Zuhrī and Sālim to Ibn ʿUmar.",
  limit:"This witness is distinct from the report attributed to al-Bāqir in Amālī 32/8. Its wording does not mention ʿAlī’s restitution or the rank pronouncement. The overlap corroborates the broader event but omission alone neither disproves nor authenticates additional clauses.",
  routes:[["Maḥmūd","ʿAbd al-Razzāq","Maʿmar","al-Zuhrī","Sālim","Ibn ʿUmar"],["Nuʿaym","ʿAbd Allāh","Maʿmar","al-Zuhrī","Sālim","Ibn ʿUmar"]],
  shared:["Maʿmar","al-Zuhrī","Sālim","Ibn ʿUmar"],grade:"Al-Bukhārī · included in his Ṣaḥīḥ; book 64, report 368 (4339).",parallels:[a,b],
  test:"Establish the restitution and rank pronouncement via a source that actually contains those claims. Do not count the shared historical setting as a shared attestation of every detail."}],
];

export const manzilahReportLocations=[
 {id:a,url:"https://thaqalayn.com/hadith/29/1/32/8",work:"Al-Ṣadūq · al-Amālī",locator:"Assembly 32 · report 8 (252/8)",tradition:"Twelver Shia",edition:"Thaqalayn · Arabic digital edition; checked "+checked,links:[{study:"manzilah",role:"Thematic supplement · distinct claimed occasion"},{study:"context-7-142",role:"Thematic link · delegated responsibility"}],routes:[],note:"",assessment:""},
 {id:rep,url:"https://sunnah.com/bukhari:4339",work:"Ṣaḥīḥ al-Bukhārī",locator:"Hadith 4339 · book 64, report 368",tradition:"Sunni",edition:"Sunnah.com · Arabic digital edition; checked "+checked,links:[{study:"manzilah",role:"Thematic comparison · broader historical setting"},{study:"context-7-142",role:"Thematic link · distinct wording"}],routes:[],note:"",assessment:"Al-Bukhārī · included in his Ṣaḥīḥ"}
];
