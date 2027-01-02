import type {Audit} from "./report-transmission-audits";

// Dated reading notes from the thematic focal comparisons, kept outside dossier evidence.
const checked="1 January 2027";
const id=(loc:string)=>"thaqalayn-"+loc.replaceAll("/","-");
const light=id("1/4/13/5"),lamp=id("14/2/15/5"),unseen=id("39/1/5/2"),hidden=id("39/1/5/3"),repeat=id("39/2/31/19"),sign=id("39/1/5/4"),water=id("27/1/27/3"),water2=id("27/1/27/5"),promise=id("39/2/55/16");
const f={id:"fatima",name:"Fāṭimah al-Zahrāʾ"},h={id:"hasan",name:"Imam al-Ḥasan"},hu={id:"husayn",name:"Imam al-Ḥusayn"},ali={id:"ali",name:"Imam ʿAlī"},p={id:"muhammad",name:"The Prophet"},baqir={id:"baqir",name:"Imam al-Bāqir"},sadiq={id:"sadiq",name:"Imam al-Ṣādiq"},kazim={id:"kazim",name:"Imam al-Kāẓim"},mahdi={id:"mahdi",name:"Imam al-Mahdī"};
const commentary=(ref:string)=>[
 {label:"Ibn Kathīr · English abridgement · "+ref,url:"https://quran.com/"+ref+"/tafsirs/en-tafisr-ibn-kathir"},
 {label:"Nūr al-Qurʾān · "+ref,url:"https://thaqalayn.com/quran/"+ref.replace(":","/")}
];
const arabic=(loc:string)=>({label:"Arabic digital report · "+loc,url:"https://thaqalayn.com/ar/hadith/"+loc});
const common=(loc:string,verse:string,explanation:string)=>({checked,context:{verse,explanation},sources:[arabic(loc),...commentary(verse)]});
const lightContext="24:35 is a parable of divine guidance. Ibn Kathīr records the believer’s heart among several referents; Nūr discusses revelation and bearers of knowledge. Personal mappings in the two reports differ and do not appear as names in Quran wording.";
const unseenContext="2:2–5 describes the virtues of the God-conscious, including belief in the unseen, prayer and giving. Ibn Kathīr and Nūr treat the unseen as a wider category; Nūr also cites an application to the hidden proof. The general category does not specify an individual.";
const waterContext="67:30 asks who could restore receded water; Ibn Kathīr describes physical water and dependence on God. Nūr records a later application to the absent Imam. A figurative comparison is not a name or birth record in the verse.";
const unseenRoutes=["Muḥammad ibn Mūsā al-Mutawakkil","Muḥammad ibn Yaḥyā al-ʿAṭṭār","Aḥmad ibn Muḥammad ibn ʿĪsā","ʿUmar ibn ʿAbd al-ʿAzīz","Unnamed intermediaries (more than one)","Dāwūd ibn Kathīr al-Raqqī","Imam al-Ṣādiq"];
const kafiMain=["Sahl ibn Ziyād","Muḥammad ibn al-Ḥasan ibn Shammūn","ʿAbd Allāh ibn ʿAbd al-Raḥmān al-Aṣamm","ʿAbd Allāh ibn al-Qāsim","Ṣāliḥ ibn Sahl al-Hamadānī","Imam al-Ṣādiq"];
const missingGrade="The consulted digital report does not display a named individual grade. Identification of narrators and comparison with a named critic's assessment remain open.";
export const thematicAudits:[string,Audit][]=[
 [light,{...common("1/4/13/5","24:35",lightContext),title:"The family interpretation of the light",focus:"Light and guidance",terms:"مشكاة مصباح زجاجة صالح بن سهل شمعون",arabicLocator:"صالح بن سهل الهمداني",relatedVerses:["57:12","24:40"],people:[f,h,hu,sadiq,kazim],
 finding:"The route through Ṣāliḥ ibn Sahl attributes to al-Ṣādiq one extended application of 24:35, 24:40 and 57:12. Fāṭimah, al-Ḥasan, al-Ḥusayn and successive Imams figure in the first; the final clause applies the believers’ preceding light to Imams at resurrection. A shorter appended report attributed to Mūsā is described as similar.",
 limit:"The English display does not identify Ibn Shammūn as clearly as the Arabic. The appended report does not reproduce the individual clauses, so it cannot prove that each identification, particularly 57:12, occurred in an independent second wording. Its route punctuation/structure requires print collation.",
 routes:[["ʿAlī ibn Muḥammad and Muḥammad ibn al-Ḥasan",...kafiMain],["ʿAlī ibn Muḥammad and Muḥammad ibn al-Ḥasan","Sahl ibn Ziyād","Mūsā ibn al-Qāsim al-Bajalī","ʿAlī ibn Jaʿfar","Imam al-Kāẓim"],["Muḥammad ibn Yaḥyā","Al-ʿAmrakī ibn ʿAlī","ʿAlī ibn Jaʿfar","Imam al-Kāẓim"]],
 shared:["ʿAlī ibn Muḥammad and Muḥammad ibn al-Ḥasan","Sahl ibn Ziyād","ʿAlī ibn Jaʿfar","Imam al-Kāẓim"],
 grade:"Al-Majlisī · first route ḍaʿīf (ضعيف), second ṣaḥīḥ (صحيح) · Mirʾāt 2/358; al-Behbūdī did not select it. Non-selection is not a positive individual grade.",
 parallels:[lamp,water2],test:"Collate the appended route in a named Arabic print edition and check the exact clauses of the attributed parallel. The different mappings in al-Tawḥīd cannot authenticate this chain."}],
 [lamp,{...common("14/2/15/5","24:35",lightContext),title:"The lamp as knowledge held by ʿAlī",focus:"Light and guidance",terms:"صدر نبي الله المصباح العلم جابر بن يزيد",arabicLocator:"المصباح هو العلم",people:[p,ali,baqir],
 finding:"Jābir ibn Yazīd transmits an attributed reading of al-Bāqir relating the niche to the Prophet’s breast, the lamp to knowledge and the glass to ʿAlī. The two named transmitters before Jābir are joined in the displayed Arabic.",
 limit:"The family mapping of the same objects in al-Kāfī is different. Two named routes converge at Jābir and do not count as two witnesses to al-Bāqir's statement. The Arabic page includes the heading of the next chapter after the report. "+missingGrade,
 routes:[["ʿAlī ibn ʿAbd Allāh al-Warrāq","Saʿd ibn ʿAbd Allāh","Muḥammad ibn al-Ḥusayn ibn Abī al-Khaṭṭāb","Muḥammad ibn Aslam al-Jabalī","Al-Khaṭṭāb ibn ʿUmar","Jābir ibn Yazīd","Imam al-Bāqir"],["ʿAlī ibn ʿAbd Allāh al-Warrāq","Saʿd ibn ʿAbd Allāh","Muḥammad ibn al-Ḥusayn ibn Abī al-Khaṭṭāb","Muḥammad ibn Aslam al-Jabalī","Muṣʿab ibn ʿAbd Allāh al-Kūfī","Jābir ibn Yazīd","Imam al-Bāqir"]],
 shared:["ʿAlī ibn ʿAbd Allāh al-Warrāq","Saʿd ibn ʿAbd Allāh","Muḥammad ibn al-Ḥusayn ibn Abī al-Khaṭṭāb","Muḥammad ibn Aslam al-Jabalī","Jābir ibn Yazīd","Imam al-Bāqir"],
 parallels:[light],test:"Resolve the conjunction and transmitter names in a printed edition, then establish the individual chain status. The Sunni heart interpretation remains a distinct reading."}],
 [unseen,{...common("39/1/5/2","2:3",unseenContext),title:"Acknowledging the Qāʾim as a reported application",focus:"Unseen and occultation",terms:"يؤمنون بالغيب داود بن كثير غير واحد",arabicLocator:"غير واحد",people:[sadiq,mahdi],
 finding:"The brief attributed response of al-Ṣādiq through Dāwūd ibn Kathīr applies belief in the unseen to accepting the Qāʾim's advent. The route discloses more than one unnamed intermediary between ʿUmar and Dāwūd.",
 limit:"39/2/31/19 repeats the proposition and substantially the same route. The two locations are not two independent chains. Neither supplies the identification of the unnamed transmitters or a historical birth date. "+missingGrade,
 routes:[unseenRoutes],shared:unseenRoutes,parallels:[repeat,hidden],test:"Check the repeated route together with a named critic's discussion of the intermediaries; seek an individually documented earlier witness for the specific application."}],
 [repeat,{...common("39/2/31/19","2:3",unseenContext),title:"Repeated transmission of the same unseen reading",focus:"Unseen and occultation",terms:"غير واحد من أصحابنا داود بن كثير الرقي",arabicLocator:"غير واحد من أصحابنا",people:[sadiq,mahdi],
 finding:"Chapter 31 contains this return to the Dāwūd report: its wording again relates belief in the unseen to recognizing the Qāʾim's advent. The chapter heading refers to al-Bāqir, but the last speaker on this displayed route is Abū ʿAbd Allāh (al-Ṣādiq).",
 limit:"The second entry adds the description 'of our companions' for the unnamed intermediaries; it supplies no names. It is a repeated witness, not an independent chain or a report of two Imams. "+missingGrade,
 routes:[unseenRoutes],shared:unseenRoutes,parallels:[unseen,hidden],test:"Distinguish collection heading from the report's own attribution, and collate the two editions before drawing any conclusion from the small wording difference."}],
 [hidden,{...common("39/1/5/3","2:3",unseenContext),title:"The hidden proof and the wider unseen",focus:"Unseen and occultation",terms:"الحجة الغائب يحيى بن أبي القاسم آية",arabicLocator:"الحجة الغائب",people:[ali,sadiq,mahdi],
 finding:"Yaḥyā ibn Abī al-Qāsim attributes to al-Ṣādiq an explanation linking the God-conscious to ʿAlī’s followers and the unseen to the hidden proof, then connects Quran 10:20 and 23:50 by the language of sign and proof.",
 limit:"This speaker is attributed through a different route from the short Dāwūd report, but the same final Imam. The link between sign and proof is the attributed argument, not the Quranic wording at 23:50. Neither this chain nor the general verse establishes a dated historical identity. "+missingGrade,
 routes:[["ʿAlī ibn Aḥmad ibn Mūsā","Muḥammad ibn Abī ʿAbd Allāh al-Kūfī","Mūsā ibn ʿImrān al-Nakhaʿī","His uncle al-Ḥusayn ibn Yazīd","ʿAlī ibn Abī Ḥamza","Yaḥyā ibn Abī al-Qāsim","Imam al-Ṣādiq"]],parallels:[unseen,repeat],test:"Trace the distinct report to its earliest accessible occurrence, identify Yaḥyā and the other transmitters and examine the two additional verses separately."}],
 [sign,{...common("39/1/5/4","6:158","6:158 warns against delaying belief until decisive signs. Ibn Kathīr cites the sun rising from the west; Nūr also records the application to the Qāʾim."),title:"The awaited sign and the limit of late belief",focus:"Signs and the expected future",terms:"الآية المنتظرة علي بن رئاب قائم آيات",arabicLocator:"الآية المنتظرة",people:[sadiq,mahdi],
 finding:"ʿAlī ibn Riʾāb transmits an attributed explanation from al-Ṣādiq connecting signs with Imams and the awaited sign with the Qāʾim. The compiler then continues his own argument from Joseph; that is separate from the report.",
 limit:"Bukhārī 4635 attributes a different sign to the Prophet through Abū Hurayra. This is contrary evidence against treating the Qāʾim as the only possible referent. Neither location licenses timing predictions or action today. "+missingGrade,
 routes:[["Al-Ṣadūq's father","Saʿd ibn ʿAbd Allāh","Muḥammad ibn al-Ḥusayn ibn Abī al-Khaṭṭāb","Al-Ḥasan ibn Maḥbūb","ʿAlī ibn Riʾāb","Imam al-Ṣādiq"]],
 sources:[arabic("39/1/5/4"),...commentary("6:158"),{label:"Al-Bukhārī 4635 · book 65, report 157 · different sign",url:"https://sunnah.com/bukhari:4635"}],parallels:[unseen,promise],test:"Find a named critical assessment of this route and test whether the two signs are intended as overlapping, alternative or distinct. Do not use the compiler's subsequent argument as a second hadith."}],
 [water,{...common("27/1/27/3","67:30",waterContext),title:"Receding water as the absence of an Imam",focus:"Unseen and occultation",terms:"ماء معين غائبا تأويلها أبو بصير",arabicLocator:"إن أصبح إمامكم غائبا",people:[baqir,mahdi],
 finding:"Report 115 attributes to al-Bāqir a question concerning who would bring divine teachings when an Imam is absent and adds that the application lies in the future. The collection-side route starts with an unnamed group.",
 limit:"The other water entry 117 asks what the audience would do when its Imam is not visible, without the same elaboration. Shared Saʿd ibn ʿAbd Allāh is not a second early witness. No personal name appears in the attributed answer. "+missingGrade,
 routes:[["Unnamed group","Abū Muḥammad al-Talaʿukbarī","Aḥmad ibn ʿAlī al-Rāzī","Muḥammad ibn Jaʿfar al-Asadī","Saʿd ibn ʿAbd Allāh","Mūsā ibn ʿUmar ibn Yazīd","ʿAlī ibn Asbāṭ","ʿAlī ibn Abī Ḥamza","Abū Baṣīr","Imam al-Bāqir"]],
 shared:["Saʿd ibn ʿAbd Allāh","ʿAlī ibn Abī Ḥamza","Abū Baṣīr"],parallels:[water2,promise],test:"Identify the unnamed group and Abū Baṣīr, and compare a named print edition and independent earlier transmission of the same elaboration."}],
 [water2,{...common("27/1/27/5","67:30",waterContext),title:"A question from ʿAlī ibn Jaʿfar",focus:"Unseen and occultation",terms:"علي بن جعفر فقدتم إمامكم موسى بن جعفر",arabicLocator:"إذا فقدتم إمامكم",people:[kazim,mahdi],
 finding:"Report 117 attributes a brief question-and-answer to ʿAlī ibn Jaʿfar and his brother Mūsā. The two transmitters before ʿAlī ibn Jaʿfar converge on the same questioner. The emphasis is the audience's response to the unseen Imam.",
 limit:"This is not the detailed claim about divine knowledge and laws in report 115. The route has Saʿd in common with 115, and Mūsā ibn al-Qāsim and ʿAlī ibn Jaʿfar in common with an appended light report; comparison does not establish identical wording. "+missingGrade,
 routes:[["Saʿd ibn ʿAbd Allāh","Aḥmad ibn Muḥammad ibn ʿĪsā","Mūsā ibn al-Qāsim al-Bajalī","ʿAlī ibn Jaʿfar","Imam al-Kāẓim"],["Saʿd ibn ʿAbd Allāh","Aḥmad ibn Muḥammad ibn ʿĪsā","Abū Qatāda ʿAlī ibn Muḥammad ibn Ḥafṣ","ʿAlī ibn Jaʿfar","Imam al-Kāẓim"]],
 shared:["Saʿd ibn ʿAbd Allāh","Aḥmad ibn Muḥammad ibn ʿĪsā","Mūsā ibn al-Qāsim al-Bajalī","ʿAlī ibn Jaʿfar","Imam al-Kāẓim"],parallels:[water,light],test:"Compare the two reports in context and identify the differing transmitters. Do not silently import the longer report's claims into the shorter one."}],
 [promise,{...common("39/2/55/16","61:9","61:9 and 9:33 share the same purpose clause and ending; 48:28 has a related clause but a different ending. Ibn Kathīr describes Islam’s prevalence; Nūr also records a future fulfillment. The repeated wording does not uniquely locate the quotation."),title:"The future fulfillment claimed in an attributed report",focus:"The promised future",terms:"تأويلها القائم الإمام أبو بصير",arabicLocator:"مشرك بالإمام",relatedVerses:["9:33"],people:[sadiq,mahdi],
 finding:"The attributed statement of al-Ṣādiq through Abū Baṣīr applies a Quranic promise to the appearance of the Qāʾim. The Arabic explicitly specifies association in relation to the Imam where the digital English is more general. The route through Ibn Abī ʿUmayr is now named.",
 limit:"The report contains severe eschatological imagery; this is transmitted interpretive material, not a contemporary instruction or permission for violence. The Quran quotation's repeated wording cannot distinguish 9:33 from 61:9. Two transmitters overlap with report 115, but their attributed speakers differ. "+missingGrade,
 routes:[["Muḥammad ibn Mūsā al-Mutawakkil","ʿAlī ibn al-Ḥusayn al-Saʿdābādī","Aḥmad ibn Abī ʿAbd Allāh al-Barqī","His father","Muḥammad ibn Abī ʿUmayr","ʿAlī ibn Abī Ḥamza","Abū Baṣīr","Imam al-Ṣādiq"]],
 shared:["ʿAlī ibn Abī Ḥamza","Abū Baṣīr"],parallels:[water,sign],test:"Collate the Arabic and English qualification and investigate the identity of Abū Baṣīr. Compare the three Quran contexts and named chain assessments without converting an attributed end-time interpretation into a rule of conduct."}]
];
const loc=(pointer:string,work:string,study:string,role:string,locator?:string)=>({
 id:id(pointer),url:"https://thaqalayn.com/hadith/"+pointer,work,locator:locator??pointer,tradition:"Twelver Shia",edition:"Thaqalayn · digital Arabic and English; checked "+checked,
 links:[{study,role}],routes:[],note:"",assessment:""
});
export const thematicReportLocations=[
 loc("1/4/13/5","Al-Kāfī","imamate","Supplement · reported light application"),
 loc("14/2/15/5","Al-Ṣadūq · al-Tawḥīd","imamate","Supplement · different light application"),
 loc("39/1/5/2","Al-Ṣadūq · Kamāl al-dīn","occultation","Supplement · reported unseen application"),
 loc("39/1/5/3","Al-Ṣadūq · Kamāl al-dīn","occultation","Supplement · hidden proof application"),
 loc("39/2/31/19","Al-Ṣadūq · Kamāl al-dīn","occultation","Supplement · repeated route"),
 loc("39/1/5/4","Al-Ṣadūq · Kamāl al-dīn","occultation","Supplement · reported awaited sign"),
 loc("27/1/27/3","Kitāb al-Ghayba","occultation","Supplement · reported water application","27/1/27/3 · report 115"),
 loc("27/1/27/5","Kitāb al-Ghayba","occultation","Supplement · reported water application","27/1/27/5 · report 117")
];
