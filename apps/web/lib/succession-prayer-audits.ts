import type {Audit} from "./report-transmission-audits";

const checked="1 January 2027";
type Ref="4:59"|"26:214"|"53:3";
const nur:Record<Ref,string>={
 "4:59":"https://thaqalayn.com/quran/4/59",
 "26:214":"https://al-islam.org/enlightening-commentary-light-holy-quran-vol-12/section-11-spirit-faithful-descended-quran",
 "53:3":"https://al-islam.org/enlightening-commentary-light-holy-quran-vol-17/surah-al-najm-chapter-53-verses-1-32"
};
const contexts:Record<Ref,string>={
 "4:59":"The Quran commands obedience and referral of disputes to God and the Messenger. Ibn Kathīr understands legitimate delegated command as bounded by obedience to God. Nūr distinguishes delegated positions from the infallible Imams whom it identifies as those vested with authority. Neither the verse nor an instance of leading worship by itself identifies a political successor.",
 "26:214":"The direct Quranic command is to warn the nearest kin. Ibn Kathīr reads it with exclusive worship and the warning of relatives. Nūr likewise starts with the universal obligation and cites the family invitation and a succession declaration. That latter identification depends on the historical reports, not a named successor in the verse.",
 "53:3":"Quran 53:3–4 denies a source in the Prophet's desire and speaks of revelation. Ibn Kathīr emphasizes faithful conveyance of what God commanded. Nūr also cites reported applications to ʿAlī's designation. The verses do not give the wording of an unwritten document or identify its intended beneficiary."
};
const wrap=(url:string,verse:Ref,focus:string,arabicLocator:string)=>({
 checked,focus,context:{verse,explanation:contexts[verse]},arabicLocator,
 sources:[{label:"Digital Arabic and English report",url},{label:"Ibn Kathīr · abridged English · "+verse,url:"https://quran.com/"+verse+"/tafsirs/en-tafisr-ibn-kathir"},{label:"Nūr al-Qurʾān · direct commentary · "+verse,url:nur[verse]}]
});
const b=(n:string)=>"bukhari-"+n,m=(n:string)=>"muslim-"+n,a=(n:string)=>"ahmad-"+n;
const k="thaqalayn-3-4-56-7",names="thaqalayn-1-4-126-1",b678=b("678"),b687=b("687"),m418=m("418a"),m2387=m("2387"),b4431=b("4431"),a883=a("883"),a1371=a("1371");
const prayer="Prayer leadership during illness",document="The proposed writing and succession",family="The family warning and ʿAlī's response";
const sun=(n:string)=>"https://sunnah.com/"+n;
const prophet={id:"muhammad",name:"Prophet Muḥammad"},ali={id:"ali",name:"Imam ʿAlī"},sadiq={id:"sadiq",name:"Imam al-Ṣādiq"};
const shared=["Aḥmad ibn ʿAbd Allāh ibn Yūnus","Zāʾidah","Mūsā ibn Abī ʿĀʾishah","ʿUbayd Allāh ibn ʿAbd Allāh ibn ʿUtbah","ʿĀʾishah"];
const grade=(collection:string,n:string)=>collection+" · included in the Ṣaḥīḥ, "+n+"; collection attribution, not a newly assigned individual grade.";
export const successionPrayerAudits:[string,Audit][]=[
 [b678,{...wrap(sun("bukhari:678"),"4:59",prayer,"مروا أبا بكر فليصل بالناس"),title:"Abū Mūsā’s report of a particular appointment",terms:"أبو موسى أبو بردة أبو بكر عائشة إمامة الصلاة",people:[prophet],
  finding:"Abū Mūsā describes the Prophet repeatedly instructing that Abū Bakr lead the people in prayer during his illness despite a reported objection from ʿĀʾishah. Unlike the longer ʿĀʾishah account, the immediate named Companion witness is Abū Mūsā. Zāʾidah appears in both transmission families, above distinct lower paths.",
  limit:"This is important evidence for the Sunni argument about a particular act of appointment. The action is expressly prayer leadership during the Prophet's lifetime. The text does not state appointment to every political or spiritual office after his death. Its reporting of ʿĀʾishah's words does not make it a fully independent transcript of her testimony.",
  routes:[["Isḥāq ibn Naṣr","Ḥusayn","Zāʾidah","ʿAbd al-Malik ibn ʿUmayr","Abū Burdah","Abū Mūsā"]],grade:grade("Al-Bukhārī","678 · book 10"),parallels:[b687,m418,k,m2387],
  test:"Compare the distinct Companion witness with the longer ʿĀʾishah route; identify evidence for extending the authority of a prayer leader to succession rather than assuming equivalence."}],
 [b687,{...wrap(sun("bukhari:687"),"4:59",prayer,"يأتم بصلاة النبي"),title:"The congregation and its immediate leader follow different models",terms:"أبو بكر يأتم بصلاة النبي علي ابن عباس عبيد الله",people:[prophet,ali],
  finding:"ʿĀʾishah's account distinguishes the days when Abū Bakr led prayer from the subsequent prayer in which Abū Bakr followed the seated Prophet and the people followed Abū Bakr. In the later conversation, Ibn ʿAbbās identifies ʿAlī as the unnamed companion of al-ʿAbbās who assisted the Prophet.",
  limit:"The identification of ʿAlī comes from Ibn ʿAbbās in the later dialogue, not from ʿĀʾishah's initial report. Do not infer a motive for her omission. The earlier appointment and the later prayer have different immediate relationships; neither clause should erase the other. Muslim 418a gives substantially the same route, not independent corroboration.",
  routes:[shared],shared,grade:grade("Al-Bukhārī","687 · book 10"),parallels:[m418,b678,k,m2387],
  test:"Compare the two Arabic formulations for who follows whom, and preserve the narrator's later exchange with Ibn ʿAbbās separately from the recollected conduct."}],
 [m418,{...wrap(sun("muslim:418a"),"4:59",prayer,"والناس يصلون بصلاة أبي بكر"),title:"One ʿĀʾishah transmission across two Ṣaḥīḥ collections",terms:"موسى بن أبي عائشة زائدة عبيد الله أبو بكر علي",people:[prophet,ali],
  finding:"Muslim's in-book locator is 4/98. The Arabic describes Abū Bakr praying while standing according to the Prophet's prayer, with the people following Abū Bakr and the Prophet seated. The report also preserves Ibn ʿAbbās's later identification of ʿAlī.",
  limit:"The chain through Aḥmad ibn ʿAbd Allāh ibn Yūnus, Zāʾidah, Mūsā, ʿUbayd Allāh and ʿĀʾishah is substantially the very chain displayed in Bukhārī 687. The two collections preserve the account but do not create two independent primary witnesses. Muslim's chapter placement does not add political designation to the wording.",
  routes:[shared],shared,grade:grade("Muslim","418a · book 4, report 98"),parallels:[b687,b678,k,m2387],
  test:"Check the displayed wording against Bukhārī 687 and locate genuinely different lower transmission paths or independent statements concerning succession."}],
 [k,{...wrap("https://thaqalayn.com/hadith/3/4/56/7","4:59",prayer,"فيعتل الإمام"),title:"Substituting a prayer leader is a separate jurisprudential proposition",terms:"فيعتل الإمام معاوية بن عمار صلاة القوم التشهد",people:[sadiq],
  finding:"Muʿāwiyah ibn ʿAmmār asks al-Ṣādiq about a person who has arrived late for prayer and is moved forward when the leader becomes indisposed. The response distinguishes completing the congregation's prayer from completing the replacement leader's own missed portion.",
  limit:"This Twelver report is a legal analogy, not an account of Abū Bakr or of the Prophet's last illness. It shows that the term imam can have a limited ritual application. It cannot disprove a specific political designation if independently evidenced. The two named judgments are not identical.",
  routes:[["Muḥammad ibn Ismāʿīl","al-Faḍl ibn Shādhān","Ibn Abī ʿUmayr","Muʿāwiyah ibn ʿAmmār","Imam al-Ṣādiq"]],
  grade:"Al-Majlisī · majhūl ka-l-ṣaḥīḥ (Mirʾāt 15/277); al-Behbūdī · ṣaḥīḥ (Ṣaḥīḥ al-Kāfī vol. 1 p. 307), digital named grades.",
  parallels:[b678,b687,m418],test:"Compare other reports in the chapter on replacement during prayer, and establish a separate link before applying the ordinary legal rule to a historical succession argument."}],
 [m2387,{...wrap(sun("muslim:2387"),"53:3",document,"ويأبى الله والمؤمنون إلا أبا بكر"),title:"The specific Abū Bakr wording in ʿĀʾishah's report",terms:"أبا بكر أخاك أكتب كتابا أنا أولى عائشة عروة",people:[prophet],
  finding:"The report through ʿĀʾishah states a proposed writing during the Prophet's illness. It gives a reason concerning competing claims and a phrase naming Abū Bakr. It is explicit evidence relevant to the Sunni position, distinct from the reports about prayer.",
  limit:"The Arabic records an intention to write, not the completed text of a document. The English parenthetical explanation concerning succession is interpretive. Bukhārī 4431 does not name Abū Bakr or ʿAlī in its requested document; the two reported requests cannot be equated without evidence that they concern the same occasion. The Twelver account in Kāfī 1/4/126/1 attributes a distinct list of successors to al-Khiḍr (al-Majlisī ṣaḥīḥ, 6/203; al-Behbūdī did not select it). It is contrary evidence in the succession question, not the same proposed document.",
  routes:[["ʿUbayd Allāh ibn Saʿīd","Yazīd ibn Hārūn","Ibrāhīm ibn Saʿd","Ṣāliḥ ibn Kaysān","al-Zuhrī","ʿUrwah","ʿĀʾishah"]],
  grade:grade("Muslim","2387 · book 44, report 12"),parallels:[b4431,names,b678,b687],
  sources:[...wrap(sun("muslim:2387"),"53:3",document,"").sources,{label:"Al-Kāfī 1/4/126/1 · explicit separate succession account",url:"https://thaqalayn.com/hadith/1/4/126/1"}],
  test:"Collate other ʿĀʾishah transmissions and the separate Ibn ʿAbbās request; distinguish proposed wording, fulfilled writing, and a particular claimed successor."}],
 [b4431,{...wrap(sun("bukhari:4431"),"53:3",document,"لن تضلوا بعده أبدا"),title:"What survives in Ibn ʿAbbās’s account of the requested document",terms:"يوم الخميس ائتوني أكتب لكم كتابا سعيد بن جبير ابن عباس",people:[prophet],
  finding:"Ibn ʿAbbās recalls a requested document and disagreement among those present. The report attributes to the Prophet a purpose of preventing subsequent misguidance. It records two further instructions and reports silence or forgetfulness about the third.",
  limit:"The phrase concerning misguidance makes the request consequential but does not supply the content or name its beneficiary. The Arabic does not reliably identify the speaker of every disputed utterance. Bukhārī 114 attributes a distinct statement about the sufficiency of the Book to ʿUmar via al-Zuhrī and ʿUbayd Allāh from Ibn ʿAbbās; its English footnote disputes firsthand presence. It does not identify the speaker of the different question in 4431. The third instruction is not recoverable from this route and should not be filled in from the different ʿĀʾishah report or a later theological deduction.",
  routes:[["Qutaybah","Sufyān","Sulaymān al-Aḥwal","Saʿīd ibn Jubayr","Ibn ʿAbbās"]],
  grade:grade("Al-Bukhārī","4431 · book 64"),parallels:[m2387,names,"muslim-2408a"],
  sources:[...wrap(sun("bukhari:4431"),"53:3",document,"").sources,{label:"Ṣaḥīḥ al-Bukhārī 114 · Book 3 report 56 and translation note",url:sun("bukhari:114")}],
  test:"Compare parallel Ibn ʿAbbās transmissions, especially Bukhārī 114, and distinguish corroboration of the request from recovery of its absent content."}],
 [a1371,{...wrap(sun("ahmad:1371"),"26:214",family,"أخي وصاحبي"),title:"Brother and companion in one weak family-invitation route",terms:"ربيعة بن ناجذ أبو صادق علي أخي وصاحبي بني عبد المطلب",people:[prophet,ali],
  finding:"ʿAlī's account as transmitted by Rabīʿah ibn Nājidh names the sons of ʿAbd al-Muṭṭalib and describes a particular call to pledge with a brother-and-companion formulation. The Arabic uses those two nouns, not the term khalīfah in the alternative report.",
  limit:"Darussalam expressly identifies the unknown standing of Rabīʿah as a reason for weakness. Aḥmad 883 supplies different wording through a different lower chain but both end with ʿAlī. Bukhārī 4770 reports a warning at al-Ṣafā through Ibn ʿAbbās, without the family pledge wording. Its distinct setting does not disprove the separate invitation, nor corroborate its pledge. Neither similar setting nor a later tafsir account licenses inserting the alternative formulation into this transmission or treating it as a second Companion witness.",
  routes:[["ʿAffān","Abū ʿAwānah","ʿUthmān ibn al-Mughīrah","Abū Ṣādiq","Rabīʿah ibn Nājidh","ʿAlī"]],
  shared:["ʿAlī"],grade:"Darussalam · ḍaʿīf; the edition cites the unknown standing of Rabīʿah ibn Nājidh (Aḥmad 1371, book 5 report 770).",
  parallels:[a883,"bukhari-4770",names],
  sources:[...wrap(sun("ahmad:1371"),"26:214",family,"").sources,{label:"Ṣaḥīḥ al-Bukhārī 4770 · warning at al-Ṣafā",url:sun("bukhari:4770")}],test:"Check named rijāl evaluations for Rabīʿah and Abu Ṣādiq, and compare the two full propositions with independently transmitted family-warning accounts."}],
 [a883,{...wrap(sun("ahmad:883"),"26:214",family,"خليفتي في أهلي"),title:"The scope of khalīfah in the alternative weak route",terms:"خليفتي في أهلي شريك المنهال عباد بن عبد الله علي",people:[prophet,ali],
  finding:"The report explicitly cites 26:214. Through ʿAbbād ibn ʿAbd Allāh, ʿAlī is reported to accept responsibility for the Prophet's debts and promises and the position of successor within his family. This wording is directly pertinent to a Twelver succession argument.",
  limit:"The Arabic qualifier fī ahlī must remain visible. One speaker is not named by Sharīk. Darussalam grades the route weak without providing an individual explanation on this page. Aḥmad 1371 names brother and companion instead; these variants are not evidence of intentional textual change. Both report ʿAlī's testimony, not two independent Companion witnesses.",
  routes:[["Aswad ibn ʿĀmir","Sharīk","al-Aʿmash","al-Minhāl","ʿAbbād ibn ʿAbd Allāh al-Asadī","ʿAlī"]],
  shared:["ʿAlī"],grade:"Darussalam · ḍaʿīf (Aḥmad 883, book 5 report 312); the linked page does not state a specific reason.",
  parallels:[a1371,"bukhari-4770",names],test:"Locate the full reports in early historical editions and their named evaluations; assess whether the family qualifier can support a wider office before treating that conclusion as explicit wording."}],
];
