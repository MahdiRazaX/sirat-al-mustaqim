import type {Audit} from "./report-transmission-audits";

// Supplementary original analysis of the existing 5:6 dossier, not changes to its pinned sources.
const checked="1 January 2027", focus="Ablution, feet and order";
const context={verse:"5:6",explanation:"Quran 5:6 distinguishes washing and wiping in the purification instructions. The grammatical attachment of the feet and the described acts are separate evidentiary questions. Ibn Kathīr argues for washing bare feet; Nūr and al-Ṭūsī argue for wiping. Compare recitation and syntax, transmitted demonstrations and later legal interpretations."};
const direct=[
 {label:"Ibn Kathīr · English abridgment · 5:6",url:"https://quran.com/5:6/tafsirs/en-tafisr-ibn-kathir"},
 {label:"Nūr al-Qurʾān · 5:6",url:"https://al-islam.org/enlightening-commentary-light-holy-quran-vol-4/section-2-surah-al-maidah-verses-6-11-special-cleanliness-prayer-equity-enjoined"},
 {label:"Corpus · 5:6, word 15",url:"https://corpus.quran.com/wordmorphology.jsp?location=(5:6:15)"}
];
const id=(p:string)=>"thaqalayn-"+p.replaceAll("/","-");
const b="bukhari-159",m="muslim-226a",h="bukhari-163",grammar=id("3/1/19/4"),order=id("3/1/22/5"),intent=id("3/1/19/8"),front=id("3/1/19/2"),warning=id("3/1/19/9"),faqih=id("34/1/11/2"),t26=id("41/1/4/26"),t27=id("41/1/4/27"),t28=id("41/1/4/28"),t29=id("41/1/4/29"),t30=id("41/1/4/30"),t100=id("41/1/4/100"),ist="istibsar-1-64",was="wasail-1-418";
const baqir={id:"baqir",name:"Imam al-Bāqir"},sadiq={id:"sadiq",name:"Imam al-Ṣādiq"},prophet={id:"muhammad",name:"Prophet Muḥammad"};
const base={checked,context,focus};
const arabic=(p:string)=>({label:"Arabic digital passage · "+p,url:"https://thaqalayn.com/ar/hadith/"+p});
const same=(p:string,arabicLocator:string)=>({...base,arabicLocator,sources:[arabic(p),...direct]});
const sunnah=(url:string,locator:string)=>({...base,arabicLocator:locator,sources:[{label:"Arabic and English report",url},...direct]});
const zurarah=["Ḥammād ibn ʿĪsā","Ḥarīz","Zurārah","Imam al-Bāqir"];
const kafiBranches=[["ʿAlī ibn Ibrāhīm","His father"],["Muḥammad ibn Ismāʿīl","al-Faḍl ibn Shādhān"]];
const humran=["Ibn Shihāb","ʿAṭāʾ ibn Yazīd","Ḥumrān (freedman of ʿUthmān)","ʿUthmān ibn ʿAffān"];
const tahUpper=[["The Shaykh (al-Mufīd)","Aḥmad ibn Muḥammad ibn al-Ḥasan","His father","al-Ḥusayn ibn al-Ḥasan ibn Abān"],["The Shaykh (al-Mufīd)","Aḥmad ibn Muḥammad ibn al-Ḥasan","His father","Muḥammad ibn Yaḥyā","Aḥmad ibn Muḥammad"]];
const tah=(lower:string[])=>tahUpper.map(r=>[...r,"al-Ḥusayn ibn Saʿīd",...lower]);
// The 189 chain abbreviates Aḥmad rather than supplying the patronymic printed by Tahdhīb.
const istUpper=[["The Shaykh","Aḥmad ibn Muḥammad","His father","al-Ḥusayn ibn al-Ḥasan ibn Abān"],["The Shaykh","Aḥmad ibn Muḥammad","His father","Muḥammad ibn Yaḥyā","Aḥmad ibn Muḥammad"]];
const istRoute=(lower:string[])=>istUpper.map(r=>[...r,"al-Ḥusayn ibn Saʿīd",...lower]);
const frontRoute=["ʿAlī ibn Ibrāhīm","His father","Ibn Abī ʿUmayr","Abū Ayyūb","Muḥammad ibn Muslim","Imam al-Ṣādiq"];
export const ablutionAudits:[string,Audit][]=[
 [b,{...sunnah("https://sunnah.com/bukhari:159","ثم غسل رجليه"),title:"Ḥumrān’s description of ʿUthmān’s ablution",terms:"حمران عثمان غسل الرجلين ابن شهاب عطاء بن يزيد",people:[prophet],
  finding:"Ḥumrān describes ʿUthmān washing his feet and wiping his head. ʿUthmān then attributes a statement about the spiritual reward of ablution and attentive prayer to the Prophet. This is a reported demonstration, not a direct quotation of 5:6.",
  limit:"Muslim 226a follows the same lower Ḥumrān–ʿUthmān witness through Ibn Shihāb and ʿAṭāʾ; two collections do not give two eyewitnesses. Bukhārī 163 is a separate Companion account concerning the heels. The legal conclusion in the chapter heading is editorial.",
  routes:[["ʿAbd al-ʿAzīz ibn ʿAbd Allāh al-Uwaysī","Ibrāhīm ibn Saʿd",...humran]],shared:humran,
  grade:"Al-Bukhārī · included in his Ṣaḥīḥ · 159, book 4 report 25. Collection attribution.",parallels:[m,h,grammar],test:"Separate ʿUthmān’s observed practice, the attributed Prophetic teaching, and the grammatical argument of Zurārah’s report."}],
 [m,{...sunnah("https://sunnah.com/muslim:226a","ثم غسل رجله اليمنى"),title:"A parallel collection with the same Ḥumrān witness",terms:"حمران عثمان يونس ابن وهب غسل رجله",people:[prophet],
  finding:"Muslim describes the same sequence through Ḥumrān. Two collection-side transmitters converge on Ibn Wahb and Yūnus. Here ʿUthmān explicitly says he saw the Prophet perform ablution in this way, and Ibn Shihāb adds a statement attributed to his scholars.",
  limit:"Compare Bukhārī 159: both share Ibn Shihāb, ʿAṭāʾ, Ḥumrān and ʿUthmān. Ibn Shihāb’s closing assessment is not the Prophet's speech. Neither collection alone settles the competing grammatical explanations.",
  routes:["Abū al-Ṭāhir Aḥmad ibn ʿAmr","Ḥarmala ibn Yaḥyā"].map(n=>[n,"Ibn Wahb","Yūnus",...humran]),shared:humran,
  grade:"Muslim · included in his Ṣaḥīḥ · 226a, book 2 report 5. Collection attribution.",parallels:[b,h,grammar],test:"Compare the explicit eyewitness claim in Muslim with the speech in Bukhārī, retaining the common narrator segment and independent ʿAbd Allāh ibn ʿAmr account."}],
 [h,{...sunnah("https://sunnah.com/bukhari:163","نمسح على أرجلنا"),title:"A separate journey report about the heels",terms:"عبد الله بن عمرو ويل للأعقاب نمسح أرجلنا",people:[prophet],
  finding:"ʿAbd Allāh ibn ʿAmr reports a journey on which the group was wiping its feet when the Prophet warned about the heels. Unlike the Ḥumrān account, this is a distinct Companion witness. Al-Bukhārī places it under a chapter requiring washing.",
  limit:"The English parenthetical explanation of insufficient washing is not in the Arabic clause describing wiping. The Arabic says the warning occurred twice or three times. Distinguish the observed problem, the warning and al-Bukhārī’s inference; do not equate an interpretive gloss with the report.",
  routes:[["Mūsā","Abū ʿAwāna","Abū Bishr","Yūsuf ibn Māhak","ʿAbd Allāh ibn ʿAmr"]],grade:"Al-Bukhārī · included in his Ṣaḥīḥ · 163, book 4 report 29. Collection attribution.",
  parallels:[b,m,grammar],test:"Compare the Arabic warning with accounts of incomplete washing and the arguments about the grammatical link to the head; do not use the translation parenthesis as a separate witness."}],
 [grammar,{...same("3/1/19/4","وصل الرجلين بالرأس"),relatedVerses:["4:43"],title:"Zurārah’s question about the grammatical attachment",terms:"زرارة حريز حماد بن عيسى مسح الرجلين الباء",people:[baqir,prophet],
  finding:"Al-Bāqir is asked why only parts of the head and feet are wiped. His attributed reasoning joins the feet to the head, treats the bāʾ as significant, and compares the substitute dry purification clause. This is an explicit interpretive argument, with a further attribution of Prophetic explanation.",
  limit:"Two collection-side paths meet at Ḥammād, Ḥarīz and Zurārah. The report does not separately identify a connected chain to the Prophet. Ibn Kathīr’s contrary grammatical and practice argument remains distinct; the attributed historical loss of an explanation is not independent proof of altered Quran wording.",
  routes:kafiBranches.map(r=>[...r,...zurarah.slice()]),shared:zurarah.slice(),grade:"Al-Majlisī · ka-l-ṣaḥīḥ · Mirʾāt 13/96; al-Behbūdī · ṣaḥīḥ · vol. 1 pp. 186–187, as displayed.",
  parallels:[b,m,h,order,intent],test:"Collate the grammatical argument, recitation endings and alternative demonstrated practice; evaluate the named grades against their editions."}],
 [order,{...same("3/1/22/5","تابع بين الوضوء"),title:"The order report and its same-chain repetition",terms:"تابع بين الوضوء زرارة حريز حماد",people:[baqir],
  finding:"The report attributes an instruction to al-Bāqir to preserve the order of washing and wiping, with corrections for reversing the sequence. This is a procedural proposition; it is not the same question as the bāʾ argument in 3/1/19/4.",
  limit:"The two upper routes of this entry share the same lower path as report 19/4. Tahdhīb 41/1/4/100 explicitly passes through al-Kulaynī and repeats this wording; Faqīh 34/1/11/2 omits the route. Neither gives a further independent early witness.",
  routes:kafiBranches.map(r=>[...r,...zurarah.slice()]),shared:zurarah.slice(),grade:"Al-Majlisī · ḥasan ka-l-ṣaḥīḥ · Mirʾāt 13/112; al-Behbūdī · ṣaḥīḥ · vol. 1 pp. 189–190, as displayed.",
  parallels:[grammar,t100,faqih,intent,b],test:"Compare the specific shared route and later collection attribution. Reconcile the slightly different named evaluations for the distinct report entries."}],
 [intent,{...same("3/1/19/8","مسح الرجلين غسلا"),title:"Washing as substitution versus cleaning",terms:"زرارة حماد حريز مسح الرجلين غسلا المفترض",
  finding:"Zurārah transmits a distinction between substituting washing for the prescribed act and washing while retaining wiping as the final prescribed act. The report uses an unnamed speaker formula rather than naming the Imam in the displayed Arabic.",
  limit:"Its route shares Ḥammād, Ḥarīz and Zurārah with 19/4 and 22/5, but those explicitly attribute statements to al-Bāqir. Do not silently complete this report’s speaker from a parallel. Tahdhīb 29–30 give a related permissive/cleanliness distinction. Neither permits judgment of individuals’ worship.",
  routes:[["ʿAlī ibn Ibrāhīm","His father","Ḥammād","Ḥarīz","Zurārah","Speaker not named in the displayed report"]],shared:["Ḥammād","Ḥarīz","Zurārah"],
  grade:"Al-Majlisī · ḥasan · Mirʾāt 3/104 as displayed (volume reference requires print collation); al-Behbūdī · ṣaḥīḥ · vol. 1 p. 187.",
  parallels:[grammar,order,t29,t30],test:"Establish the unidentified speaker from edition apparatus without assuming, and compare whether the washing is addition or substitution."}],
 [front,{...same("3/1/19/2","امسح على القدمين"),title:"A distinct Muḥammad ibn Muslim route",terms:"محمد بن مسلم أبو أيوب ابن أبي عمير القدمين",people:[sadiq],
  finding:"In a passage that first discusses the ears, Muḥammad ibn Muslim attributes to al-Ṣādiq a direction about wiping the front of the head and both feet, starting on the right. This is separate from Zurārah’s grammatical question.",
  limit:"Wasāʾil 1/418 no. 1088 is an excerpt explicitly attributed to al-Kulaynī, not another report about the same teaching. Tahdhīb 27 also names Muḥammad ibn Muslim but names the speaker only as one of two Imams and has a shorter proposition.",
  routes:[frontRoute],grade:"Al-Majlisī · ḥasan · Mirʾāt 3/96 as displayed (volume reference requires print collation); al-Behbūdī · ṣaḥīḥ · vol. 1 p. 186.",
  parallels:[was,t27,grammar],test:"Compare the full passage and the Wasāʾil excerpt rather than counting them separately; distinguish the precise attributed speaker."}],
 [warning,{...same("3/1/19/9","يغسل ما أمر الله بمسحه"),title:"A disputed narrator in a warning report",terms:"محمد بن مروان محمد بن سهل الحكم بن مسكين",people:[sadiq],
  finding:"The Kāfī Arabic credits Muḥammad ibn Marwān with a warning attributed to al-Ṣādiq about washing where wiping was commanded. The parallel in Wasāʾil 1089 also shows Marwān. Istibṣār 1/64 no. 191 instead displays Muḥammad ibn Sahl.",
  limit:"These are near-related wording and route witnesses, not separate proven accounts; the difference in that name requires edition comparison. Majlisī’s displayed grade is not positive. This is not an assessment of any living reader's practice or prayer.",
  routes:[["Muḥammad ibn Yaḥyā","Muḥammad ibn al-Ḥusayn","al-Ḥakam ibn Miskīn","Muḥammad ibn Marwān","Imam al-Ṣādiq"]],grade:"Al-Majlisī · majhūl · Mirʾāt 3/105 as displayed (volume reference requires print collation); al-Behbūdī did not select it.",
  parallels:[ist,was,intent],test:"Collate Arabic editions to resolve Marwān versus Sahl; do not apply another report's stronger grade to this one."}],
 [faqih,{...same("34/1/11/2","ابدأ بالوجه"),title:"An abbreviated Faqīh statement about order",terms:"تابع بين الوضوء أبو جعفر ترتيب",people:[baqir],
  finding:"The Arabic Faqīh entry contains the attributed al-Bāqir order statement without a displayed earlier chain. It closely matches Kāfī 22/5. The English page continues with an analogy about the call to prayer that is not in this displayed Arabic unit.",
  limit:"Do not attribute the additional English text to this Arabic report, or treat the repetition as an independent route. A printed edition and the collection's chain appendix are needed. Al-Behbūdī did not select this entry.",
  grade:"Al-Behbūdī · not selected for Ṣaḥīḥ al-Faqīh; no individual positive grade established.",parallels:[order,t100],test:"Reconcile the English continuation with the Arabic report boundary and edition apparatus before counting any additional proposition."}],
 [t26,{...same("41/1/4/26","هو الذي نزل به جبرئيل"),title:"The revelation attribution through Sālim and Ghālib",terms:"سالم غالب بن هذيل فضالة حماد بن عثمان جبريل",people:[baqir],
  finding:"The reported answer of al-Bāqir attributes wiping the feet to the revelation brought by Gabriel. The displayed chain includes Sālim and Ghālib ibn Hudhayl together. Istibṣār 189 preserves a substantially matching lower route.",
  limit:"The conjunctive lower attribution and singular question wording require care; do not count two separately documented witnesses. Al-Ghaffārī’s grade is majhūl. An assertion about revelation in a report is not a new Quranic phrase.",
  routes:tah(["Faḍāla","Ḥammād ibn ʿUthmān","Sālim and Ghālib ibn Hudhayl","Imam al-Bāqir"]),shared:["al-Ḥusayn ibn Saʿīd","Faḍāla","Ḥammād ibn ʿUthmān","Sālim and Ghālib ibn Hudhayl"],
  grade:"Al-Ghaffārī · majhūl · Tahdhīb 1/66; al-Behbūdī did not select it, as displayed.",parallels:[ist,t27,t28,grammar],test:"Check the joined names and upper route parsing in print, and distinguish the lower-route overlap with Istibṣār 189."}],
 [t27,{...same("41/1/4/27","عن أحدهما"),title:"Wiping permitted by one of two Imams",terms:"محمد بن مسلم صفوان العلاء أحدهما", 
  finding:"The short report attributed through Muḥammad ibn Muslim says wiping the feet is not objectionable. The Arabic identifies the speaker only as one of two. The chain begins with a cross-reference to the preceding route.",
  limit:"Report 26 supplies the preceding upper chain through al-Ḥusayn ibn Saʿīd. Do not assign a particular Imam where the report does not. Istibṣār 190 repeats the lower line and reading, while the Kāfī 19/2 report is a longer proposition.",
  routes:tah(["Ṣafwān","al-ʿAlāʾ","Muḥammad ibn Muslim","One of the two Imams (unspecified)"]),shared:["al-Ḥusayn ibn Saʿīd","Ṣafwān","al-ʿAlāʾ","Muḥammad ibn Muslim"],
  grade:"Al-Ghaffārī · ṣaḥīḥ · Tahdhīb 1/67; al-Behbūdī did not select it, as displayed.",parallels:[ist,front,t26,t28],test:"Collate the inherited chain and the wording of Istibṣār 190, which uses an abbreviated name with a textual note."}],
 [t28,{...same("41/1/4/28","بكفه كلها"),title:"An attributed demonstration using the palm",terms:"الحسين بن سعيد أحمد بن محمد أبو الحسن الكف القدمين",
  finding:"Aḥmad ibn Muḥammad describes asking Abū al-Ḥasan how wiping is performed. The attributed reply demonstrates use of the palm and rejects use of just two fingers in the question. The upper path is referred back to the same chain as adjacent entries.",
  limit:"The displayed honorific does not identify which Abū al-Ḥasan. The proposition concerns extent and method, not the parts-of-the-feet grammar in Kāfī 19/4. Compare other reports on extent and the adjacent allowance for washing before generalizing.",
  routes:tah(["Aḥmad ibn Muḥammad","Abū al-Ḥasan (not further named)"]),grade:"Al-Ghaffārī · ṣaḥīḥ · Tahdhīb 1/67; al-Behbūdī · ṣaḥīḥ · p. 52.",parallels:[t26,t27,t29,grammar],test:"Check the antecedent of the inherited chain against 26 and 27; compare reports concerning minimum and fuller practice."}],
 [t29,{...same("41/1/4/29","ومن غسل فلا بأس"),title:"A qualified allowance in a written reply",terms:"أيوب بن نوح كتب أبو الحسن غسل فلا بأس",
  finding:"Ayyūb ibn Nūḥ reports writing to Abū al-Ḥasan about the feet. The attributed reply describes wiping as the requirement and adds that washing is not objectionable. The Arabic does not name a particular Imam beyond the title.",
  limit:"This is relevant contrary evidence against treating every washing mentioned in the collection as forbidden. Whether washing is additional or substitutes for wiping must be read with Kāfī 19/8 and the adjacent cleaning report; the two named positive grades do not resolve the interpretive question.",
  routes:[["The Shaykh (al-Mufīd)","Aḥmad ibn Muḥammad","His father","Saʿd ibn ʿAbd Allāh","Aḥmad ibn Muḥammad","Ayyūb ibn Nūḥ","Abū al-Ḥasan (not further named)"]],
  grade:"Al-Ghaffārī · ṣaḥīḥ · Tahdhīb 1/67; al-Behbūdī · ṣaḥīḥ · p. 52.",parallels:[t28,t30,intent,b],test:"Compare the exact permissive clause with the substitution distinction and the compiler’s subsequent discussion; do not eliminate contrary evidence."}],
 [t30,{...same("41/1/4/30","والغسل في الوضوء للتنظيف"),title:"Wiping as prescription, washing as cleaning",people:[{id:"rida",name:"Imam al-Riḍā"}],terms:"أبو همام الرضا المسح التنظيف أحمد بن علي",
  finding:"Abū Hammām attributes to al-Riḍā a distinction between the prescribed wiping and washing for cleanliness. The same short proposition has an Istibṣār parallel at 192.",
  limit:"The two displayed routes differ above Abū Hammām and even in the preceding Aḥmad’s patronymic. They converge on the question and attribution rather than proving distinct early speakers. The wording does not by itself establish the entire procedural scope of 5:6.",
  routes:[["The Shaykh (al-Mufīd)","Aḥmad ibn Muḥammad","His father","Muḥammad ibn Yaḥyā","Muḥammad ibn ʿAlī ibn Maḥbūb","Aḥmad ibn ʿAlī","Abū Hammām","Imam al-Riḍā"]],
  shared:["Muḥammad ibn ʿAlī ibn Maḥbūb","Abū Hammām"],grade:"Al-Ghaffārī · ṣaḥīḥ · Tahdhīb 1/67; al-Behbūdī · ṣaḥīḥ · p. 53.",parallels:[ist,t29,intent,b],test:"Reconcile Aḥmad ibn ʿAlī versus Aḥmad ibn Muḥammad in the parallel chain and distinguish legal cleaning from substitution."}],
 [t100,{...same("41/1/4/100","محمد بن يعقوب عن علي بن إبراهيم"),title:"The later Tahdhīb citation of Kāfī’s order report",terms:"الشيخ جعفر بن محمد محمد بن يعقوب زرارة",people:[baqir],
  finding:"The later compiler explicitly traces the report via al-Mufīd, Jaʿfar ibn Muḥammad and Muḥammad ibn Yaʿqūb (al-Kulaynī). The lower paths, proposition about order and correction of reversal match Kāfī 22/5.",
  limit:"This is documented collection dependence rather than an independent witness. Al-Behbūdī selects the Kāfī occurrence but not this Tahdhīb occurrence; non-selection alone is not a contradictory grade.",
  routes:kafiBranches.map(r=>["The Shaykh (al-Mufīd)","Abū al-Qāsim Jaʿfar ibn Muḥammad","Muḥammad ibn Yaʿqūb (al-Kulaynī)",...r,...zurarah.slice()]),shared:zurarah.slice(),
  grade:"Al-Ghaffārī · ḥasan ka-l-ṣaḥīḥ · Tahdhīb 1/101; al-Behbūdī did not select it.",parallels:[order,faqih,grammar],test:"Inspect the exact collection citation and the reasons for the different selection records without transferring a grade from one occurrence to another."}],
 [ist,{...base,arabicLocator:"باب وجوب المسح على الرجلين · 189–192",sources:[{label:"Al-Istibṣār · vol. 1 p. 64 · chapter 37 · reports 189–192",url:"https://library.misbah-inc.com/istibsar/1/64/"},...direct],title:"Four reports in the Istibṣār chapter",terms:"الاستبصار غالب بن هذيل محمد بن سهل أبو همام",
  finding:"The page contains four numbered accounts: 189 revelation attribution, 190 permission, 191 warning, and 192 obligation versus cleaning. The first two closely parallel Tahdhīb 26–27; 191 resembles Kāfī 19/9, and 192 resembles Tahdhīb 30. The edition notes variants in 190 and 192.",
  limit:"This locator is a chapter-page, not a single hadith. Report 191 displays Ibn Sahl rather than Ibn Marwān; 192 displays Aḥmad ibn Muḥammad rather than Tahdhīb’s Aḥmad ibn ʿAlī. Individual grades were not present in the consulted page; named parallel grades belong to their own entries. The subsequent page was unavailable.",
  routes:[...istRoute(["Faḍāla","Ḥammād ibn ʿUthmān","Sālim and Ghālib ibn Hudhayl","Imam al-Bāqir"]),...istRoute(["Ṣafwān","al-ʿAlāʾ","Muḥammad (abbreviated)","One of the two Imams"]),["The Shaykh","Abū al-Qāsim Jaʿfar ibn Muḥammad","Muḥammad ibn Yaʿqūb","Muḥammad ibn Yaḥyā","Muḥammad ibn al-Ḥusayn","al-Ḥakam ibn Miskīn","Muḥammad ibn Sahl","Imam al-Ṣādiq"],["al-Ḥusayn ibn ʿUbayd Allāh","Aḥmad ibn Muḥammad ibn Yaḥyā","His father","Muḥammad ibn ʿAlī ibn Maḥbūb","Aḥmad ibn Muḥammad","Abū Hammām","Abū al-Ḥasan"]],
  parallels:[t26,t27,warning,t30],test:"Compare each numbered entry against the exact parallel and print footnotes, not the whole chapter as a single chain; retain unexplained names."}],
 [was,{...base,arabicLocator:"الوسائل · 1088",sources:[{label:"Wasāʾil al-Shīʿah · vol. 1 p. 418 · chapter 25 no. 1088",url:"https://books.rafed.net/view/280/page/418"},...direct],title:"A later excerpt from the Kāfī wiping report",terms:"وسائل الشيعة محمد بن مسلم ابن أبي عمير ١٠٨٨",people:[sadiq],
  finding:"No. 1088 reproduces the wiping instruction attributed via Muḥammad ibn Muslim to al-Ṣādiq. The editor identifies Kāfī 3/29 no. 2 as its source. The earlier sentence about ears is absent in this explicitly excerpted passage. No. 1089 begins the separate warning report.",
  limit:"This is a later topical selection, not an independent eyewitness or evidence that the earlier text was changed. The printed page also begins with the ending of the preceding chapter. No separate named grade was displayed for the Wasāʾil excerpt.",
  routes:[["Muḥammad ibn Yaʿqūb (al-Kulaynī)",...frontRoute]],shared:frontRoute,parallels:[front,warning,ist],test:"Follow the explicit Kāfī locator to the full report and collate the source heading, excerpt boundaries and print credits."}]
];
const location=(p:string,work:string,vol:number)=>({id:id(p),url:"https://thaqalayn.com/hadith/"+p,work,locator:"Vol. "+vol+" · Book "+p.split("/")[1]+" · Chapter "+p.split("/")[2]+" · Report "+p.split("/")[3],tradition:"Twelver Shia",edition:"Thaqalayn · Arabic and English digital edition; checked "+checked,links:[{study:"wudu-feet",role:"Supplement · Ablution comparison"}],routes:[],note:"",assessment:""});
const sunLoc=(id:string,url:string,work:string,locator:string)=>({id,url,work,locator,tradition:"Sunni",edition:"Sunnah.com · Arabic and English; checked "+checked,links:[{study:"wudu-feet",role:"Supplement · Ablution comparison"}],routes:[],note:"",assessment:""});
export const ablutionReportLocations=[
 sunLoc(m,"https://sunnah.com/muslim:226a","Ṣaḥīḥ Muslim","Hadith 226a · book 2, report 5"),
 sunLoc(h,"https://sunnah.com/bukhari:163","Ṣaḥīḥ al-Bukhārī","Hadith 163 · book 4, report 29"),
 ...["3/1/19/4","3/1/22/5","3/1/19/2","3/1/19/9"].map(p=>location(p,"Al-Kāfī",3)),
 ...["41/1/4/26","41/1/4/27","41/1/4/29","41/1/4/30","41/1/4/100"].map(p=>location(p,"Tahdhīb al-aḥkām",1))
];
