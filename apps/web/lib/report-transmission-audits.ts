import {finalRegisterReportAudits} from "./final-register-report-audits.ts";
import {successionVerseReportAudits} from "./succession-verse-report-audits";
import {earlyHistoryReportAudits} from "./early-history-report-audits";
import {successionPrayerAudits} from "./succession-prayer-audits";
import {contextReportAudits} from "./context-report-audits";
import {trustsInheritanceAudits} from "./trusts-inheritance-report-audits";
import {ablutionAudits} from "./ablution-report-audits";
import {thematicAudits} from "./thematic-report-audits";
import {devotionAudits} from "./devotion-report-audits";
import {scopeAudits} from "./scope-report-audits";
import {allegianceAudits} from "./allegiance-report-audits";
import {revelationAudits} from "./revelation-report-audits";
import {accountabilityAudits} from "./accountability-report-audits";
import {practiceAudits} from "./practice-report-audits";
import {justiceAudits} from "./justice-report-audits";
import {intercessionAudits} from "./intercession-report-audits";
import {mawaddahAudits} from "./mawaddah-report-audits";
import {trustAudits} from "./trust-report-audits";
import {manzilahAudits} from "./manzilah-report-audits";
import {mubahalahAudits} from "./mubahalah-report-audits";
import {mahdiAudits} from "./mahdi-report-audits";
import type {Reading} from "./report-notes";

// Dated supplemental report readings. These are not evidence pins or Mizan revisions.
type Source={label:string;url:string};
export type Audit=Reading & {checked:string;arabicLocator?:string;relatedVerses?:string[];sources:Source[];test:string;context:{verse:string;explanation:string};people?:{id:string;name:string}[]};
const checked="31 December 2026";
const covenant={verse:"5:12",explanation:"Quran 5:12 concerns the Israelite covenant. The numerical analogy is a later interpretation, not a list of the Imams in the verse."};
const jabir="Jābir ibn Samura";
const husayn="Ḥuṣayn";
const muslimA="muslim-1821a",muslimD="muslim-1821d",bukhari="bukhari-7222",kafi="thaqalayn-1-4-126-18",names="thaqalayn-1-4-126-1";
const context:Source[]=[
 {label:"Ibn Kathīr · Arabic tafsir · 5:12 (KSU)",url:"https://quran.ksu.edu.sa/tafseer/katheer/sura5-aya12.html"},
 {label:"Nūr al-Qurʾān · 5:12 · references 1–2",url:"https://thaqalayn.com/quran/5/12"}
];
export const transmissionAudits=new Map<string,Audit>([
 [muslimA,{
  checked,context:covenant,title:"Twelve caliphs: two routes, one Companion",focus:"Twelve leaders",terms:"اثنا عشر خليفة جابر بن سمرة قريش twelve caliphs",
  finding:"Muslim records two collection-side routes converging at Ḥuṣayn and Jābir ibn Samura. The wording assigned to Rifāʿa describes the continuation of the affair until twelve caliphs have passed. Jābir asks his father to clarify the final qualification, identifying Quraysh.",
  limit:"Neither route names the twelve or states that each is a descendant of Fāṭimah. The Quraysh qualification is mediated through Jābir’s father, not reported as something Jābir heard clearly. The second path is corroboration of a transmission, not another Companion witness.",
  routes:[["Qutayba ibn Saʿīd","Jarīr",husayn,jabir],["Rifāʿa ibn al-Haytham al-Wāsiṭī","Khālid ibn ʿAbd Allāh al-Ṭaḥḥān",husayn,jabir]],
  grade:"Muslim · included in his Ṣaḥīḥ; digital Book 33, report 5 (1821a). No separate modern chain grade is asserted.",
  shared:[husayn,jabir],parallels:[muslimD,bukhari,kafi,names],sources:context,
  test:"A separately transmitted early account explicitly naming the successors or explaining the office would help distinguish the Twelver reading from Ibn Kathīr’s nonconsecutive righteous-ruler reading. A shared number alone cannot decide the question."
 }],
 [muslimD,{
  checked,context:covenant,title:"Twelve caliphs and the endurance of Islam",focus:"Twelve leaders",terms:"الإسلام عزيزا خليفة سماك جابر بن سمرة قريش",
  finding:"Simāk ibn Ḥarb reports hearing Jābir ibn Samura. This version emphasizes the strength of Islam through twelve caliphs rather than the continuation of the affair. The clarification concerning Quraysh again comes through Jābir’s father.",
  limit:"Simāk is a different transmitter from Ḥuṣayn in 1821a, not another eyewitness. Honor or strength is not itself a list, a description of occultation or a statement about the political chronology of each figure.",
  routes:[["Haddāb ibn Khālid al-Azdī","Ḥammād ibn Salama","Simāk ibn Ḥarb",jabir]],
  grade:"Muslim · included in his Ṣaḥīḥ; digital Book 33, report 8 (1821d).",shared:[jabir],parallels:[muslimA,bukhari,kafi],sources:context,
  test:"Compare the different Arabic predicates and seek a witness explaining whether the enduring strength refers to public rule, religious guidance or both."
 }],
 [bukhari,{
  checked,context:covenant,title:"Twelve amīrs: a third route to Jābir",focus:"Twelve leaders",terms:"اثنا عشر أميرا عبد الملك جابر بن سمرة قريش twelve rulers",
  finding:"Al-Bukhārī’s route through Shuʿba and ʿAbd al-Malik uses amīr rather than khalīfa. Jābir again reports that his father clarified the words about Quraysh. The hosting page groups two hadith numbers with one displayed chain.",
  limit:"The English parenthesis about governing the entire Islamic world is explanatory; that phrase is not in the Arabic report. The numbering of 7222–7223 does not create two witnesses. Different transmitter lines still converge at Jābir.",
  routes:[["Muḥammad ibn al-Muthannā","Ghundar","Shuʿba","ʿAbd al-Malik",jabir]],
  grade:"Al-Bukhārī · included in his Ṣaḥīḥ; digital Book 93, report 82 (7222–7223).",shared:[jabir],parallels:[muslimA,muslimD,kafi],sources:context,
  test:"Establish the intended scope of amīr from the transmitted setting and independently attested qualifications. Translation expansions should not be premises."
 }],
 [kafi,{
  checked,context:covenant,title:"Twelve descendants and the final Qāʾim",focus:"Twelve leaders",terms:"اثنا عشر نقيبا من ولدي القائم مرفوع",
  finding:"Al-Kāfī 1/4/126/18 links a group of twelve noble descendants of the Prophet to the final Qāʾim and a restoration of justice. Its use of naqīb recalls the Israelite chiefs in 5:12. Nūr al-Qurʾān applies the number to the Imams; Ibn Kathīr treats the Israelite chiefs and later righteous caliphs as an analogy, not a named Twelver list.",
  limit:"The Arabic begins by referring back to the chain of 17, then explicitly marks a raised transmission from Abū Saʿīd to al-Bāqir. Do not silently insert the intermediaries of 17 into that gap. Report 17 is graded weak and includes ʿAlī alongside twelve descendants; neither its count nor the phrase 'from my descendants' in 18 automatically yields the standard list beginning with ʿAlī. This is a counting and wording problem, not proof of alteration.",
  routes:[["Muḥammad ibn Yaḥyā (preceding chain)","Muḥammad ibn Aḥmad","Muḥammad ibn al-Ḥusayn","Abū Saʿīd (al-ʿUṣfurī in report 17)","Unspecified link(s): marfūʿ","Abū Jaʿfar al-Bāqir","Attributed to the Prophet"]],
  grade:"Al-Majlisī · marfūʿ · Mirʾāt al-ʿuqūl 6/233, as displayed by Thaqalayn. Al-Behbūdī did not select it. Neither is an independent chain authentication.",
  parallels:[names,muslimA,muslimD,bukhari],
  sources:[{label:"Al-Kāfī 1/4/126/17 · immediately preceding chain · al-Majlisī ḍaʿīf, 6/232",url:"https://thaqalayn.com/hadith/1/4/126/17"},{label:"Al-Kāfī 1/4/126/2 · parallel to report 1 · al-Majlisī ṣaḥīḥ, 6/207",url:"https://thaqalayn.com/hadith/1/4/126/2"},...context],
  test:"Report 1 gives the standard succession through an attributed testimony of al-Khiḍr; report 2 refers to the same Abū Hāshim/al-Barqī line and reports a claim of earlier transmission. Compare dated witnesses, resolve the counting issue and establish a connected route for 18 before treating the numerical parallel as identification of every Imam."
 }],
 ...trustAudits,
 ...mawaddahAudits,
 ...manzilahAudits,
 ...mahdiAudits,
 ...mubahalahAudits,
 ...intercessionAudits,
 ...justiceAudits,
 ...practiceAudits,
 ...accountabilityAudits,
 ...revelationAudits,
 ...allegianceAudits,
 ...scopeAudits,
 ...devotionAudits,
 ...thematicAudits,
 ...ablutionAudits,...trustsInheritanceAudits,...contextReportAudits,...successionPrayerAudits,...earlyHistoryReportAudits,...successionVerseReportAudits,...finalRegisterReportAudits
]);
