import type {Audit} from "./report-transmission-audits";

const checked="1 January 2027";
type Ref="49:9"|"33:6"|"33:33";
const contexts:Record<Ref,string>={
 "49:9":"The Quran describes both parties as believers while distinguishing aggression from justice and requiring equitable reconciliation. Ibn Kathīr explicitly cites the Abū Bakrah reconciliation report about al-Ḥasan, not a second witness to that prediction. Nūr emphasizes removing the causes of conflict and impartial arbitration. The verse names neither side of the later civil conflicts.",
 "33:6":"The verse gives the Prophet precedence and his wives a maternal relationship to believers. Ibn Kathīr explains that relationship in terms of respect and marriage restrictions, not ordinary kinship rights. Nūr also discusses the distinct inheritance provisions and the breadth of the Prophet's precedence. Neither explanation establishes the political infallibility of a wife from her maternal status.",
 "33:33":"The Quran addresses the wives and contains a distinct purification clause. Ibn Kathīr includes the wives and also cites the cloak account from ʿĀʾishah; Nūr argues for the five specified persons and interprets the divine will as effective purification. A later historical statement about al-Ḥusayn's resemblance is not a report reciting this verse; compare the separate cloak witness."
};
const b=(n:string)=>"bukhari-"+n;
const sun=(n:string)=>"https://sunnah.com/"+n;
const nah=(n:string)=>"https://thaqalayn.com/hadith/32/"+n;
const grade=(n:string)=>"Al-Bukhārī · included in his Ṣaḥīḥ; "+n+". Collection attribution, not a newly assigned individual grade.";
const source=(label:string,url:string)=>({label,url});
const base=(url:string,verse:Ref,focus:string,arabicLocator:string)=>({
 checked,focus,arabicLocator,context:{verse,explanation:contexts[verse]},
 sources:[source("Digital Arabic and English report",url),source("Ibn Kathīr · abridged English · "+verse,"https://quran.com/"+verse+"/tafsirs/en-tafisr-ibn-kathir"),source("Nūr al-Qurʾān · "+verse,"https://thaqalayn.com/quran/"+verse.replace(":","/"))]
});
const ali={id:"ali",name:"Imam ʿAlī"},hasan={id:"hasan",name:"Imam al-Ḥasan"},husayn={id:"husayn",name:"Imam al-Ḥusayn"};
const letter="thaqalayn-32-2-58-362",sermon="thaqalayn-32-1-156-3";
export const earlyHistoryReportAudits:[string,Audit][]=[
 [b("2704"),{...base(sun("bukhari:2704"),"49:9","Al-Ḥasan and reconciliation","أبي بكرة"),title:"The Arabic witness to al-Ḥasan’s reconciliation",terms:"الحسن بن علي أبو بكرة أبو موسى صلح معاوية",people:[hasan],
 finding:"Al-Ḥasan al-Baṣrī recounts a negotiation, including guarantees offered to al-Ḥasan ibn ʿAlī, and then explicitly reports an earlier prophetic statement heard from Abū Bakrah. The Arabic names Abū Bakrah, despite the linked English wording saying Abu Bakr. The collection closes with ʿAlī ibn ʿAbd Allāh's observation that this report established al-Baṣrī's hearing from Abū Bakrah.",
 limit:"The route of the prophetic statement is explicit; the preceding historical narrative is related by al-Baṣrī and should not be assigned wholesale to Abū Bakrah. Al-Mufīd’s Al-Irshād 2:13–15 gives a Twelver historical presentation of constraints and negotiations. Neither this Bukhārī passage nor the tafsir’s use of it is a complete treaty document. The two Muslim parties' shared faith does not prove that their political claims were equally justified.",
 routes:[["ʿAbd Allāh ibn Muḥammad","Sufyān","Abū Mūsā","al-Ḥasan al-Baṣrī","Abū Bakrah (prophetic statement)"]],grade:grade("2704 · Book 53 report 14"),parallels:[b("3181"),letter],
 sources:[...base(sun("bukhari:2704"),"49:9","","").sources,source("Al-Mufīd · Al-Irshād 2:13–15 · historical account","https://babelmadina.com/livre/irshad/124")],
 test:"Check other Arabic editions for Abū Bakrah, separate al-Baṣrī’s account from the quoted prophecy, and trace the proposed treaty clauses individually."}],
 [b("3181"),{...base(sun("bukhari:3181"),"49:9","Siffīn and historical judgment","اتهموا رأيكم"),title:"Sahl’s caution about judging a conflict",terms:"سهل بن حنيف أبو وائل الأعمش صفين أبو جندل",people:[ali],
 finding:"Through Abū Wāʾil, al-Aʿmash reports Sahl ibn Ḥunayf drawing on his earlier experience at the time of Abū Jandal to warn against overconfidence in human judgment. His recollection distinguishes what seemed clear in the earlier episode from the difficulty of the later dispute.",
 limit:"The recollection is not a judgment that both political positions were equally correct. The attributed Nahj letter 58 states a distinct claim about shared religion and responsibility for ʿUthmān’s death; it is not the same witness or the same proposition. The Quranic connection is an editorial comparison of ethical judgment, not a citation of 49:9 in Sahl’s speech.",
 routes:[["ʿAbdān","Abū Ḥamzah","al-Aʿmash","Abū Wāʾil","Sahl ibn Ḥunayf"]],grade:grade("3181 · Book 58 report 23"),parallels:[letter,b("447"),b("2704")],
 test:"Compare Sahl's specific caution with reports assigning responsibility, keeping the question of judgment distinct from the attribution of a particular act."}],
 [b("3748"),{...base(sun("bukhari:3748"),"33:33","Al-Ḥusayn's remembrance","أشبههم برسول الله"),title:"Anas’s testimony about al-Ḥusayn",terms:"أنس بن مالك الحسين أشبههم رسول الله جرير",people:[husayn],
 finding:"Anas ibn Mālik, in a report attributed through Muḥammad, remembers al-Ḥusayn's resemblance to the Prophet in the aftermath at Ibn Ziyād’s court. The display gives Muḥammad without further patronymic at the penultimate stage.",
 limit:"Al-Mufīd's Al-Irshād 2:114–115 associates a different recollection with Zayd ibn Arqam. The witnesses and speech must remain distinct rather than combining details into a single transcript. Bukhārī 3748 does not cite the purification verse or identify every member of the household. Muslim 2424 is the separate cloak narration; textual inclusion and later historical conduct are different claims.",
 routes:[["Muḥammad ibn al-Ḥusayn ibn Ibrāhīm","Ḥusayn ibn Muḥammad","Jarīr","Muḥammad (as displayed)","Anas ibn Mālik"]],grade:grade("3748 · Book 62 report 93"),parallels:["muslim-2424"],
 sources:[...base(sun("bukhari:3748"),"33:33","","").sources,source("Al-Mufīd · Al-Irshād 2:114–115 · Arabic","https://ablibrary.net/book_content/b/4068/114?lang=ar"),source("Ṣaḥīḥ Muslim 2424 · distinct cloak report",sun("muslim:2424"))],
 test:"Collate the report and the distinct historical account in named editions; compare the actual wording of the cloak tradition rather than deriving membership from resemblance."}],
 [b("447"),{...base(sun("bukhari:447"),"49:9","ʿAmmār and responsibility","الفئة الباغية"),title:"Abū Saʿīd’s account names a transgressing party",terms:"عمار الفئة الباغية أبو سعيد عكرمة خالد الحذاء",people:[ali],
 finding:"Through ʿIkrimah, Abū Saʿīd recalls a prophetic utterance concerning ʿAmmār, including the explicit Arabic description of a transgressing party. Ibn ʿAbbās and his son ʿAlī occur in the frame as the person directing the interview and the person accompanying ʿIkrimah; neither is an additional lower transmission link.",
 limit:"The English display renders part of the Arabic as a parenthetical explanation; the pertinent phrase is present in the visible Arabic, so a difference in presentation is not evidence of deliberate alteration. Muslim 2916a reaches Umm Salamah instead of Abū Saʿīd; ʿUyūn 12/1/1/270 attributes a related statement via a compressed reference to an earlier chain. The historical application to later factions needs separately sourced evidence.",
 routes:[["Musaddad","ʿAbd al-ʿAzīz ibn Mukhtār","Khālid al-Ḥadhdhāʾ","ʿIkrimah","Abū Saʿīd"]],grade:grade("447 · Book 8 report 96"),parallels:["muslim-2916a","thaqalayn-12-1-1-270",letter],
 test:"Compare the named lower witnesses, the displayed Arabic and the provenance of the abbreviated Twelver chain before claiming either independence or a textual omission."}],
 [b("7100"),{...base(sun("bukhari:7100"),"33:6","Respect and political disagreement","لزوجة نبيكم"),title:"ʿAmmār’s speech distinguishes standing from political obedience",terms:"عمار عائشة زوجة نبيكم أبو مريم عبد الله بن زياد",people:[ali,hasan],
 finding:"Abū Maryam reports hearing ʿAmmār affirm ʿĀʾishah’s position as the Prophet’s wife in this life and the next, even while distinguishing obedience to God from following her political decision. The named witness attributes the statement to ʿAmmār rather than the Prophet.",
 limit:"The passage is consequential Sunni evidence for both respect and disagreement. It does not invoke 33:6 by number or resolve all issues in the separate purification passage. Nahj sermon 156 attributes a statement retaining the woman's prior respect to ʿAlī; the two are distinct attributed speeches, with different transmission limits.",
 routes:[["ʿAbd Allāh ibn Muḥammad","Yaḥyā ibn Ādam","Abū Bakr ibn ʿAyyāsh","Abū Ḥaṣīn","Abū Maryam ʿAbd Allāh ibn Ziyād al-Asadī","ʿAmmār"]],grade:grade("7100 · Book 92 report 51"),parallels:[sermon],
 test:"Read this speech alongside the attributed sermon and relevant Quranic context, without converting respect or a political dispute into a claim about a person's ultimate faith."}],
 [sermon,{...base(nah("1/156/3"),"33:6","Respect and political disagreement","فلانة"),title:"Nahj sermon 156: attribution, editorial name and continuing respect",terms:"فلانة حرمتها الأولى الحساب على الله عائشة نهج البلاغة",people:[ali],
 finding:"The linked Sayed Ali Raza edition identifies ʿĀʾishah in its heading and commentary, but the Arabic sermon segment uses an unnamed woman. The closing clause preserves her previous respect and leaves reckoning to God. The text records the attributed speaker's condemnation without providing independent evidence of the motives described.",
 limit:"The title and translator's footnote are editorial, not the Arabic sermon itself. No connected chain or individual grade is displayed on this passage. Bukhārī 7100 is a separate attributed public speech of ʿAmmār, not authentication of this sermon. A respectful distinction between Quranic status and political criticism need not entail a verdict on salvation.",
 parallels:[b("7100")],
 test:"Seek an earlier independently sourced witness for the sermon wording, keeping its name identification and commentator's claims separate from the transmitted sentence."}],
 [letter,{...base(nah("2/58/362"),"49:9","Siffīn and historical judgment","دم عثمان"),title:"Nahj letter 58: shared creed and a contested claim",terms:"نهج البلاغة صفين ربنا واحد دم عثمان",people:[ali],
 finding:"The Sayed Ali Raza edition of the letter's first segment attributes to ʿAlī a description of a common God, Prophet and Islamic message alongside a specific dispute concerning ʿUthmān. The attribution denies involvement in the disputed act. These are propositions of the letter rather than an independently established verdict.",
 limit:"No connected chain or individual grade is displayed in the linked edition. Bukhārī 3181 reflects Sahl’s caution and 447 records a separate prophecy concerning ʿAmmār; neither repeats the letter or independently confirms the author’s denial. Quran 49:9 provides a standard of equitable reconciliation, not a historical list of guilty parties.",
 parallels:[b("3181"),b("447"),b("2704")],
 test:"Collate the full letter and earlier Asnād or historical witnesses; distinguish the existence of a shared creed, the reported dispute and the historical responsibility question."}]
];
