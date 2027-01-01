import type {Audit} from "./report-transmission-audits";

const checked="31 December 2026";
const k=(n:number)=>"thaqalayn-1-2-18-"+n;
const [k1,k2,k3]=[1,2,3].map(k);
const adi="tirmidhi-3095",letter="bukhari-7",muslim="muslim-2404d",tir="tirmidhi-2999";
const uyun="thaqalayn-11-2-23-1",amali="thaqalayn-29-1-79-1",limit="thaqalayn-12-1-16-1";
const sadiq={id:"sadiq",name:"Imam al-Ṣādiq"},rida={id:"rida",name:"Imam al-Riḍā"},muhammad={id:"muhammad",name:"Prophet Muḥammad"};
const family=[muhammad,{id:"ali",name:"Imam ʿAlī"},{id:"fatima",name:"Fāṭimah"},{id:"hasan",name:"Imam al-Ḥasan"},{id:"husayn",name:"Imam al-Ḥusayn"}];
const pair=(s:number,a:number)=>[
 {label:"Ibn Kathīr · Arabic commentary · "+s+":"+a,url:"https://quran.ksu.edu.sa/tafseer/katheer/sura"+s+"-aya"+a+".html"},
 {label:"Nūr al-Qurʾān · English digital commentary · "+s+":"+a,url:"https://thaqalayn.com/quran/"+s+"/"+a}
];
const law={verse:"9:31",explanation:"The Quran reserves worship for God. Ibn Kathīr cites ʿAdī and other attributions about reversing legal categories; Nūr cites al-Ṣādiq on obedience in disobedience to God. Distinguish unauthorized lawmaking from following instruction authorized by God. The verse itself does not name the Imams."};
const dialogue={verse:"3:64",explanation:"The invitation concerns worship and the rejection of taking people as lords. Ibn Kathīr addresses several possible chronologies for the letter and Najrān; Nūr describes shared aims without requiring agreement on everything. Neither the literary sequence nor a citation in a letter fixes the exact date of the delegation."};
const summons={verse:"3:61",explanation:"The Quran specifies three categories without names. Ibn Kathīr's fuller Arabic commentary quotes a Jābir gloss including the Prophet and ʿAlī under the selves clause, then prefers a mursal form through al-Shaʿbī. Nūr identifies ʿAlī. The independently evaluated Saʿd route supplies participants, not all the grammatical assignments or a succession decree."};
const lawSources=[...pair(9,31),{label:"Al-Ṭabrisī · Majmaʿ al-Bayān · 3:64, meaning and 9:31 comparison",url:"https://holyquran.net/tafseer/view.php?book=majma&ch=3&vr=64"}];
const summonsSources=[...pair(3,61),{label:"Al-Ṭabrisī · Arabic · 3:59–61, selves clause",url:"https://holyquran.net/tafseer/view.php?book=majma&ch=3&vr=61"}];
const tail=["Abū Baṣīr","Imam al-Ṣādiq"];
const sad=["Ḥātim ibn Ismāʿīl","Bukayr ibn Mismār","ʿĀmir ibn Saʿd","Saʿd ibn Abī Waqqāṣ"];
const qutayba="Qutaybah";
const ridaTail=["Muḥammad ibn ʿAbd Allāh ibn Jaʿfar al-Ḥimyarī","His father","Al-Rayyān ibn al-Ṣalt","Imam al-Riḍā"];
const twoRida=["ʿAlī ibn al-Ḥusayn ibn Shādhawayh","Jaʿfar ibn Muḥammad ibn Masrūr"];
const ridaRoutes=twoRida.map(n=>[n,...ridaTail]);
const ridaShared=[...twoRida,...ridaTail];
export const mubahalahAudits:[string,Audit][]=[
 [k1,{checked,context:law,focus:"Religious authority and taqlīd",people:[sadiq],sources:lawSources,title:"Following someone who reverses divine law",terms:"أبو بصير ابن مسكان أحبار رهبان حرام حلال",
  finding:"Abū Baṣīr asks al-Ṣādiq about 9:31. The attributed explanation distinguishes an explicit invitation to worship from obedience that effectively grants religious leaders the right to reverse lawful and unlawful categories. The Arabic begins with an unnamed group of collection-side transmitters.",
  limit:"Report 3 has different collection-side links but shares Abū Baṣīr and the attributed Imam. Agreement is not evidence of two independent immediate witnesses. The report concerns alteration of divine law, not every act of consulting a teacher. It does not identify the proper authority in a Muslim community.",
  routes:[["A number of unnamed transmitters","Aḥmad ibn Muḥammad ibn Khālid","ʿAbd Allāh ibn Yaḥyā","Ibn Muskān",...tail]],shared:tail,
  grade:"Al-Majlisī · ḥasan · Mirʾāt 1/183; al-Behbūdī · ṣaḥīḥ · vol. 1 p. 7, as displayed.",parallels:[k3,k2,adi],
  test:"Collate the upper paths, identify the Abū Baṣīr involved, and compare separately established statements on the proper source of law. Similarity with ʿAdī's account need not imply direct dependence or independence."}],
 [k2,{checked,context:law,focus:"Religious authority and taqlīd",sources:lawSources,title:"Acknowledging a duty to obey is a different claim",terms:"أبو الحسن محمد بن عبيدة تقليدا المرجئة",
  finding:"Muḥammad ibn ʿUbayda relates a comparison attributed to Abū al-Ḥasan between the Murjiʾa and a group that regards obedience to its chosen person as obligatory but does not follow him. The criticism concerns inconsistency between acknowledged duty and practice.",
  limit:"The passage does not quote 9:31 or name the individual to whom obedience is due. Abū al-Ḥasan is the honorific in this record; identifying which Imam spoke requires biographical evidence. It cannot be used to establish a particular appointment simply because it is in the same chapter as reports 1 and 3.",
  routes:[["ʿAlī ibn Muḥammad","Sahl ibn Ziyād","Ibrāhīm ibn Muḥammad al-Hamadhānī","Muḥammad ibn ʿUbayda","Abū al-Ḥasan (as identified in the report)"]],
  grade:"Al-Majlisī · weak according to the prevalent opinion · Mirʾāt 1/184. Al-Behbūdī did not select it; non-selection is not an individual grade.",parallels:[k1,k3,adi],
  test:"Establish the identity of the speaker and the claimed authority independently. Compare the wording with explicit appointment reports, rather than giving a weak report a new grade from adjacent chapter entries."}],
 [k3,{checked,context:law,focus:"Religious authority and taqlīd",people:[sadiq],sources:lawSources,title:"Praying and fasting are not the conduct described",terms:"أبو بصير ربعي بن عبد الله صاموا صلوا أحلوا حرموا",
  finding:"In the second explanation of 9:31 through Abū Baṣīr, al-Ṣādiq is reported to contrast ritual acts such as prayer and fasting with obedience to the reversal of God's rules. It supplies a different illustration from 18/1.",
  limit:"This is a different upstream route to the same Abū Baṣīr and al-Ṣādiq, not a new immediate witness. The similar account mentioned by the hosting page in al-Maḥāsin is a source lead, not another checked route. The two named grading systems differ; neither grade resolves the scope of later religious authority.",
  routes:[["Muḥammad ibn Ismāʿīl","Al-Faḍl ibn Shādhān","Ḥammād ibn ʿĪsā","Ribʿī ibn ʿAbd Allāh",...tail]],shared:tail,
  grade:"Al-Majlisī · majhūl ka-l-ṣaḥīḥ · Mirʾāt 1/185; al-Behbūdī · ṣaḥīḥ · vol. 1 p. 8, as displayed.",parallels:[k1,k2,adi],
  test:"Locate and compare the exact al-Maḥāsin parallel and the named transmitters before claiming that this formulation was independently transmitted."}],
 [adi,{checked,context:law,focus:"Religious authority and taqlīd",people:[muhammad],sources:lawSources,title:"ʿAdī’s account and a disputed transmitter",terms:"عدي بن حاتم غطيف بن أعين مصعب بن سعد غريب أحبار رهبان",
  finding:"ʿAdī is reported to hear the Prophet recite the clause of 9:31 and explain the conduct of following religious leaders’ legal permissions and prohibitions. This is a different attributed witness from the al-Kāfī accounts and explicitly names the verse.",
  limit:"The compiler calls it gharīb, identifies the transmission through ʿAbd al-Salām ibn Ḥarb and says Ghuṭayf ibn Aʿyan is not well known. The Darussalam assessment is weak. Ibn Kathīr retells the ʿAdī incident and mentions other routes; that retelling is not automatically independent. His Arabic discussion describes a silver cross, whereas this Arabic report says gold. Distinguish the two narrated details rather than claim a textual alteration.",
  routes:[["Al-Ḥusayn ibn Yazīd al-Kūfī","ʿAbd al-Salām ibn Ḥarb","Ghuṭayf ibn Aʿyan","Muṣʿab ibn Saʿd","ʿAdī ibn Ḥātim"]],
  grade:"Al-Tirmidhī · gharīb and narrator caveat; Darussalam · ḍaʿīf · book 47, report 147 (3095).",parallels:[k1,k3,k2],
  test:"Compare the other routes cited in Ibn Kathīr individually. Agreement in an explanation cannot by itself upgrade the named transmitter or authenticate the gold/silver detail."}],
 [letter,{checked,context:dialogue,focus:"Common ground after disagreement",people:[muhammad],sources:[...pair(3,64),lawSources[2]],title:"The letter to Heraclius and the chronology of 3:64",terms:"هرقل أبو سفيان دحية كلمة سواء الزهري",
  finding:"Abū Sufyān narrates the conversation with Heraclius during the truce. The letter brought to Heraclius via Diḥya and the governor of Buṣrā incorporates the invitation of 3:64. This witnesses reported use of the verse in a diplomatic setting.",
  limit:"The Arabic describes the period of truce, not the date of Najrān. Ibn Kathīr discusses a possible earlier revelation, repeated revelation, earlier delegation or earlier wording matching a later revelation. None is established merely by this report. The appended Ibn al-Nāẓūr story begins separately; it is not part of the cited Abū Sufyān transmission of the letter.",
  routes:[["Abū al-Yamān al-Ḥakam ibn Nāfiʿ","Shuʿayb","Al-Zuhrī","ʿUbayd Allāh ibn ʿAbd Allāh ibn ʿUtba","Ibn ʿAbbās","Abū Sufyān"]],
  grade:"Al-Bukhārī · included in his Ṣaḥīḥ · book 1, report 7. Collection attribution, not a separate modern grade.",parallels:[adi,limit],
  test:"Locate an independent dated record of the letter or Najrān delegation before treating their literary order as a historical chronology."}],
 [muslim,{checked,context:summons,focus:"Mubāhalah",people:family,sources:summonsSources,title:"Saʿd’s three merits in two converging upper paths",terms:"سعد عامر بكير حاتم مباهلة أهل",
  finding:"Muslim's record ascribes three merits of ʿAlī to Saʿd. For 3:61 it identifies the four relatives summoned as family. The Arabic gives two upper collection-side transmitters and notes their near agreement in wording.",
  limit:"The two routes converge at Ḥātim and share Bukayr, ʿĀmir and Saʿd with Tirmidhī 2999, not independent Companion witnesses. The report does not distribute the names among the three categories. Its first merit expressly excludes later prophethood; this is a limit on the transfer of every office by analogy.",
  routes:[[qutayba,...sad],["Muḥammad ibn ʿAbbād",...sad]],shared:[qutayba,...sad],grade:"Muslim · included in his Ṣaḥīḥ · book 44, report 50 (2404d).",parallels:[tir,uyun,amali],
  test:"Check the Jābir gloss cited in Ibn Kathīr separately. Its differing critical assessment cannot be transferred to the Saʿd account or used to prove all offices shared."}],
 [tir,{checked,context:summons,focus:"Mubāhalah",people:family,sources:summonsSources,title:"A shorter wording through the same Saʿd route",terms:"قتيبة حاتم بكير بن مسمار ثقة حسن غريب صحيح",
  finding:"Tirmidhī records the summons in a focused tafsir report. Its line from Qutaybah through Ḥātim to Saʿd matches one complete path in Muslim 2404d. The separate Arabic description of Bukayr as a trustworthy Medinan transmitter is an appraisal of a narrator.",
  limit:"The Arabic identifies the sons clause; the English adds the women clause to the cited fragment. That is an expansion of the displayed translation of the Quran citation, not evidence of Arabic textual change. Both lists name the same four people; the short record is not an independent witness to a grammatical assignment.",
  routes:[[qutayba,...sad]],shared:[qutayba,...sad],grade:"Al-Tirmidhī · ḥasan gharīb ṣaḥīḥ; Darussalam · ṣaḥīḥ · book 47, report 51 (2999).",parallels:[muslim,uyun,amali],
  test:"Distinguish the Quran citation, the transmitted participant list and later interpretations. Compare a separate early route that explicitly assigns the categories."}],
 [uyun,{checked,context:summons,focus:"Mubāhalah",people:[rida,...family],sources:summonsSources,title:"An attributed interpretation preserved in ʿUyūn",terms:"الريان بن الصلت الرضا أنفسنا شاذويه الحميري",
  finding:"The third proof in al-Rayyān’s account of al-Riḍā’s discussion at al-Maʾmūn’s court identifies ʿAlī under the selves clause in response to interlocutors who understand it differently. The argument is a later interpretation of the summons.",
  limit:"Both named upstream transmitters and all the remaining displayed transmitters match al-Ṣadūq’s al-Amālī 79/1. Two works by the same compiler containing this account do not provide two independent witnesses. A debate at the court is not itself a Prophetic eyewitness report about Najrān. No named individual grade was found in the opened digital record.",
  routes:ridaRoutes,shared:ridaShared,parallels:[amali,muslim,tir],
  test:"Collate the physical editions of both works and their route evidence, and identify independent early testimony to the grammatical assignment. The interpretation concerns rank; succession needs evidence beyond this proof."}],
 [amali,{checked,context:summons,focus:"Mubāhalah",people:[rida,...family],sources:summonsSources,title:"The third proof in al-Ṣadūq’s seventy-ninth assembly",terms:"الريان بن الصلت الرضا المباهلة أنفسنا جعفر بن محمد بن مسرور",
  finding:"In the assembly dated to late Jumādā al-Thāniya 368 AH by the edition, al-Ṣadūq transmits the court argument through al-Rayyān ibn al-Ṣalt. The reply attributed to al-Riḍā explicitly assigns ʿAlī a place under the selves clause and appeals to another attributed statement of likeness.",
  limit:"The assembly date describes al-Ṣadūq’s recital, not the date of the court or Najrān. Its two upper branches and common remainder match ʿUyūn 11/2/23/1. It is not another independent witness. The additional attributed statement is embedded in the court argument; its own route has not been established. No named individual grade is displayed.",
  routes:ridaRoutes,shared:ridaShared,parallels:[uyun,muslim,tir],
  test:"Compare independent transmissions of the cited likeness statement and the interpretation of 3:61, preserving the distinction between representation and an explicit succession appointment."}],
 [limit,{checked,context:{verse:"3:59",explanation:"The analogy compares Jesus and Adam in the specified respect. ʿUyūn 12/1/16/1 instead quotes 3:79–80 and 5:116 to oppose elevating God's servants beyond their status. The link to 3:59 is editorial, not a direct quotation."},focus:"Limits of the Imams' authority",people:[rida,muhammad,{id:"ali",name:"Imam ʿAlī"}],sources:[...pair(3,59),...pair(9,31)],title:"Claimed appointment and rejection of exaggeration",terms:"الحسن بن الجهم النص الدلائل الغلو لا ترفعوني",
  finding:"Al-Ḥasan ibn al-Jahm attributes to al-Riḍā definitions of the proof of office involving designation and signs. In the same exchange al-Riḍā rejects exaggerating his family's rank through a transmitted warning from the Prophet and an attributed statement of ʿAlī. He invokes Jesus to distinguish servants of God from objects of worship.",
  limit:"The embedded family transmission of the warning is distinct from the outer court narrative and not an independently checked Prophetic route. The Quran quotations in that portion are 3:79–80 and 5:116, not 3:59 or 3:64. The report states a criterion for office but does not itself establish that every claimant satisfies it. No named individual grade is displayed.",
  routes:[["Tamīm ibn ʿAbd Allāh ibn Tamīm al-Qurashī","His father","Aḥmad ibn ʿAlī al-Anṣārī","Al-Ḥasan ibn al-Jahm","Imam al-Riḍā"],["Embedded family quotation attributed to al-Riḍā","Imam al-Kāẓim","Imam al-Ṣādiq","Imam al-Bāqir","Imam Zayn al-ʿĀbidīn","Imam al-Ḥusayn","Imam ʿAlī","Attributed to the Prophet"]],
  parallels:[letter,k1,k2,uyun],test:"Test whether independent, qualified evidence establishes each asserted designation; separately evaluate the embedded warning rather than assuming that one court report authenticates each of its statements."}]
];
const loc=(id:string,n:number)=>({id,url:"https://thaqalayn.com/hadith/1/2/18/"+n,work:"Al-Kulaynī · al-Kāfī",
 locator:"Volume 1 · Book 2 · Chapter 18 · Report "+n,tradition:"Twelver Shia",edition:"Thaqalayn · Arabic and Muhammad Sarwar English digital edition; checked "+checked,
 links:[{study:"context-3-64",role:n===2?"Supplement · Different proposition":"Supplement · 9:31 comparison"}],routes:[],note:"",assessment:""});
export const mubahalahReportLocations=[
 loc(k1,1),loc(k2,2),loc(k3,3),
 {id:adi,url:"https://sunnah.com/tirmidhi:3095",work:"Jāmiʿ al-Tirmidhī",locator:"Hadith 3095 · book 47, report 147",tradition:"Sunni",edition:"Sunnah.com · Arabic and English digital edition; checked "+checked,links:[{study:"context-3-64",role:"Supplement · 9:31 comparison"}],routes:[],note:"",assessment:""},
 {id:amali,url:"https://thaqalayn.com/hadith/29/1/79/1",work:"Al-Ṣadūq · al-Amālī",locator:"Volume 1 · Book 1 · Assembly 79 · Report 1 · Third proof",tradition:"Twelver Shia",edition:"Thaqalayn · Arabic and English digital edition; checked "+checked,links:[{study:"mubahilah",role:"Supplement · Shared court account"}],routes:[],note:"",assessment:""}
];
