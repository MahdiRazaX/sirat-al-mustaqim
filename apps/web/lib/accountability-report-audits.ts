import type {Audit} from "./report-transmission-audits";
import notes from "./tafsir-readings.json";
const checked="1 January 2027";
const ref=(verse:keyof typeof notes)=>({verse,explanation:notes[verse].context});
const sources=(verse:keyof typeof notes)=>notes[verse].sources.map(s=>({label:s.name+" · "+s.locator,url:s.url}));
const prophet={id:"muhammad",name:"Prophet Muḥammad"},ali={id:"ali",name:"Imam ʿAlī"},sadiq={id:"sadiq",name:"Imam al-Ṣādiq"},sajjad={id:"sajjad",name:"Imam al-Sajjād"};
const u="bukhari-3698",h="muslim-2779a",l="muslim-3022a",hatib="bukhari-4890",ifk="bukhari-4750",k="thaqalayn-2-1-148-2",imitate="bukhari-3456",promise="thaqalayn-10-4-91-1";
const common=["Yaḥyā ibn Bukayr","al-Layth","Yūnus","Ibn Shihāb al-Zuhrī"];
export const accountabilityAudits:[string,Audit][]=[
 [u,{checked,context:ref("3:155"),people:[prophet],sources:sources("3:155"),title:"Ibn ʿUmar on retreat, absence and pardon",focus:"Pardon at Uḥud",terms:"عثمان ابن موهب موسى بن إسماعيل أبو عوانة يوم أحد عفا",
 finding:"The report presents an Egyptian pilgrim’s questions to Ibn ʿUmar. He acknowledges ʿUthmān’s retreat at Uḥud, then invokes forgiveness; his explanations of Badr and the pledge are distinct propositions.",
 limit:"The collection's report of a later conversation is not a list of all participants. Ibn Kathīr’s report via Shaqīq is a different later exchange. Neither establishes the names of the steadfast listed by another commentator. Pardon of a specific act is not a declaration that the act never occurred.",
 routes:[["Mūsā ibn Ismāʿīl","Abū ʿAwāna","ʿUthmān ibn Mawhab","Conversation with Ibn ʿUmar"]],
 grade:"Al-Bukhārī · inclusion in his Ṣaḥīḥ · 3698, Book 62 chapter 7. Collection attribution, not a separate modern grade.",
 parallels:[hatib],test:"Compare the other later exchange in Ibn Kathīr, and seek separately traceable witnesses identifying the participants rather than treating 3:155 as a roster."}],
 [h,{checked,context:ref("9:101"),people:[ali,prophet],sources:sources("9:101"),title:"Ḥudhayfa’s report through ʿAmmār",focus:"Concealed hypocrisy",terms:"حذيفة عمار قيس أبو نضرة قتادة شعبة اثنا عشر منافقا",
 finding:"Qays asks ʿAmmār whether his conduct concerning ʿAlī followed a private instruction. ʿAmmār denies such an exclusive instruction and reports what Ḥudhayfa told him about twelve hypocrites. The transmitted wording leaves four incompletely recalled.",
 limit:"The report supplies no individual names and does not cite 9:101. ʿAmmār is a relay of Ḥudhayfa’s account, not a second witness to the statement. It cannot supply a private succession instruction that its own opening denies.",
 routes:[["Abū Bakr ibn Abī Shayba","Aswad ibn ʿĀmir","Shuʿba ibn al-Ḥajjāj","Qatāda","Abū Naḍra","Qays","ʿAmmār","Ḥudhayfa"]],
 grade:"Muslim · inclusion in his Ṣaḥīḥ · 2779a, Book 51. Collection attribution.",
 parallels:[hatib],test:"Compare the separate discussions of 9:74 and 9:101 and demand reliable names and a connected occasion citation for any identification."}],
 [l,{checked,context:ref("59:10"),people:[prophet,sajjad],sources:sources("59:10"),title:"ʿĀʾisha’s reproach and the later believers’ prayer",focus:"Supplication for predecessors",terms:"عائشة عروة هشام أبو معاوية يستغفروا أصحاب النبي",
 finding:"ʿĀʾisha tells ʿUrwa that people were instructed to seek forgiveness for the Prophet’s Companions but instead insulted them. Al-Ṣaḥīfa supplication 4 separately prays for faithful companions and followers.",
 limit:"This statement ends at ʿĀʾisha and does not identify a verse. The attributed prayer of al-Sajjād is an independent devotional comparison, not a second testimony to their conversation or a general rule forbidding truthful testimony.",
 routes:[["Yaḥyā ibn Yaḥyā","Abū Muʿāwiya","Hishām ibn ʿUrwa","ʿUrwa","ʿĀʾisha"]],
 grade:"Muslim · inclusion in his Ṣaḥīḥ · 3022a, Book 56. The report is a Companion statement, not a direct Prophetic saying.",
 parallels:[ifk,k],test:"Separate the prayer and the prohibition of abuse from specific evidence concerning an individual's actual conduct; see also 4:135."}],
 [hatib,{checked,context:ref("60:1"),people:[ali,prophet],sources:sources("60:1"),title:"ʿAlī’s testimony and the uncertain verse attribution",focus:"Ḥāṭib’s letter",terms:"حاطب الحميدي سفيان عمرو بن دينار عبيد الله بن أبي رافع علي",
 finding:"The Arabic report preserves the Prophet’s acceptance of Ḥāṭib’s explanation and the mention of Badr. At its end the narrator questions whether the revelation attribution belongs to the hadith or to ʿAmr’s explanation; a supplementary transmission records Sufyān’s recollection.",
 limit:"The second opening to Sufyān is an additional exchange about the attribution, not a second Companion witness. Al-Mīzān compares Qummī’s report and questions unlimited pardon. The different messenger names and participant lists are report variants, not established alterations.",
 routes:[["al-Ḥumaydī","Sufyān","ʿAmr ibn Dīnār","al-Ḥasan ibn Muḥammad ibn ʿAlī","ʿUbayd Allāh ibn Abī Rāfiʿ","ʿAlī"],["ʿAlī (collection-side transmitter)","Sufyān","ʿAmr ibn Dīnār (discussed attribution)"]],
 grade:"Al-Bukhārī · inclusion in his Ṣaḥīḥ · 4890, Book 65 chapter 1 of Sūrat al-Mumtaḥana commentary. Collection attribution.",
 parallels:[u,h,ifk],test:"Collate the exact words of the occasion attribution and compare the Qummī and al-Ṭabrisī accounts before claiming independent confirmation or an unrestricted exception from law."}],
 [ifk,{checked,context:ref("24:11"),people:[prophet],sources:sources("24:11"),title:"Four informants in one assembled account",focus:"Slander and verification",terms:"الإفك عائشة يحيى بن بكير الليث يونس ابن شهاب عروة سعيد علقمة",
 finding:"Al-Zuhrī introduces a composite account through ʿUrwa, Saʿīd, ʿAlqama and ʿUbayd Allāh, each supplying part of ʿĀʾisha’s narrative. The opening is verified in the named alternate Arabic display of 4750.",
 limit:"Four informants are not four eyewitnesses: the displayed route joins at al-Zuhrī and returns to the one named source. The report identifies ʿĀʾisha as the vindicated person; al-Mīzān also discusses the contrasting Qummī attribution to Māriya and raises chronological questions about both. Neither competing occasion should be used to invent accusations.",
 routes:["ʿUrwa ibn al-Zubayr","Saʿīd ibn al-Musayyib","ʿAlqama ibn Waqqāṣ","ʿUbayd Allāh ibn ʿAbd Allāh ibn ʿUtba"].map(n=>[...common,n,"ʿĀʾisha"]),
 shared:[...common,"ʿĀʾisha"],
 grade:"Al-Bukhārī · inclusion in his Ṣaḥīḥ · 4750, Book 65 chapter on 24:12–13. Collection attribution.",
 parallels:[k,l],test:"Compare the allocation of statements within the composite narration and check the alternative Māriya report’s chain and chronology; the no-slander rule is independent of settling its occasion."}],
 [k,{checked,context:ref("24:11"),people:[sadiq],sources:sources("24:11"),title:"A warning about broadcasting damaging matters",focus:"Slander and verification",terms:"الغيبة والبهت ابن أبي عمير بعض أصحابه أبو عبد الله تشيع الفاحشة",
 finding:"The saying attributed to al-Ṣādiq refers explicitly to 24:19 and the spreading of damaging matters, including those actually witnessed or heard. Al-Mīzān quotes it in the commentary group 24:11–26.",
 limit:"Its unnamed associate prevents a fully named continuous route. The displayed Mirʾāt volume 0/429 is a bibliographic issue pending print collation. It is not evidence for who was vindicated in 24:11, nor a contradiction of 4:135’s requirement of truthful testimony.",
 routes:[["ʿAlī ibn Ibrāhīm","His father","Ibn Abī ʿUmayr","Unnamed associate","Imam al-Ṣādiq"]],
 grade:"Al-Majlisī · ḥasan ka-l-ṣaḥīḥ; Mirʾāt 0/429 as displayed (invalid volume, print locator unresolved); al-Behbūdī did not select it.",
 parallels:[ifk,l],test:"Verify the print grade locator and distinguish prohibited dissemination from warranted evidence, without replacing the missing intermediary with a conjecture."}],
 [imitate,{checked,context:ref("5:13"),people:[prophet],sources:sources("5:13"),title:"Warning about repeating predecessors’ conduct",focus:"Covenant and accountability",terms:"لتتبعن سنن من قبلكم أبو سعيد عطاء زيد بن أسلم",
 finding:"Abū Saʿīd transmits a warning that later people will imitate predecessors. The Arabic uses the comparison of close emulation; the report does not name a particular Muslim sect.",
 limit:"The warning does not cite 5:13 and does not prove a concrete change of wording or a covenant breach by any particular individual. The related al-Khiṣāl report concerns keeping commitments, not a shared event or chain.",
 routes:[["Saʿīd ibn Abī Maryam","Abū Ghassān","Zayd ibn Aslam","ʿAṭāʾ ibn Yasār","Abū Saʿīd"]],
 grade:"Al-Bukhārī · inclusion in his Ṣaḥīḥ · 3456, Book 60. Collection attribution.",
 parallels:[promise],test:"A proposed application needs explicit names, evidence for a specific act and an edition comparison if textual distortion is alleged."}],
 [promise,{checked,context:ref("5:13"),people:[sadiq],sources:sources("5:13"),title:"Three duties regardless of the recipient",focus:"Covenant and accountability",terms:"الوفاء بالعهد أداء الأمانة الحسين بن مصعب الهمداني ابن أبي عمير",
 finding:"The statement attributed to al-Ṣādiq treats keeping promises, restoring trusts and honoring parents as duties regardless of the other party’s virtue. The digital Arabic explicitly names al-Ḥusayn ibn Muṣʿab al-Hamdānī.",
 limit:"It does not quote 5:13, identify a historical covenant breaker or transmit the same proposition as the warning in Bukhārī 3456. The named chain is not itself a grade; the record’s individual grading and print details remain open.",
 routes:[["Al-Ṣadūq’s father","ʿAlī ibn Mūsā ibn Jaʿfar ibn Abī Jaʿfar al-Kumaydānī","Aḥmad ibn Muḥammad ibn ʿĪsā","Muḥammad ibn Abī ʿUmayr","al-Ḥusayn ibn Muṣʿab al-Hamdānī","Imam al-Ṣādiq"]],
 grade:"Al-Ṣadūq · al-Khiṣāl 10/4/91/1 · internal number 3-118 (digital); no individual named grade established.",
 parallels:[imitate],test:"Collate the full printed chain and obtain a named individual assessment; compare the ethical duty with the express exception in 5:13 rather than alleging a specific historical breach."}]
];
const loc=(id:string,url:string,work:string,locator:string,tradition:string,study:string)=>({id,url,work,locator,tradition,edition:(tradition==="Sunni"?"Sunnah.com":"Thaqalayn")+" · Arabic and English digital edition; checked "+checked,links:[{study,role:"Supplement · Context comparison"}],routes:[],note:"",assessment:""});
export const accountabilityReportLocations=[
 loc(u,"https://sunnah.com/bukhari:3698","Ṣaḥīḥ al-Bukhārī","Hadith 3698","Sunni","uhud-pardon"),
 loc(imitate,"https://sunnah.com/bukhari:3456","Ṣaḥīḥ al-Bukhārī","Hadith 3456","Sunni","context-5-13"),
 loc(promise,"https://thaqalayn.com/hadith/10/4/91/1","Al-Khiṣāl","10/4/91/1 · 3-118","Twelver Shia","context-5-13")
];
