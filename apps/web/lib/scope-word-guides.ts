// Original comparative language analysis. Exact Corpus positions are independent
// grammatical annotations, not alterations of the licensed Quran witness.
import type {Guide} from "./word-guides";
import readings from "./tafsir-readings.json";
type Ref=keyof typeof readings;
type Citation=readonly [string,string];
const cite=(v:Ref,i:number):Citation=>{
  const s=readings[v].sources[i];
  if(!s)throw new Error("Missing comparative source "+v+":"+i);
  return [s.name+" · "+s.locator,s.url];
};
const select=(v:Ref,...i:number[])=>i.map(n=>cite(v,n));
const close=(v:Ref):Citation=>["Close reading · "+v,"/quran/"+v.replace(":","/")+"/#tafsir"];
const compare=(id:string,label:string):Citation=>[label,"/dalalah/"+id+"/"];
export const scopeWordGuides:Record<string,Guide>={
 "last-document":{
 heading:"What does the command to write actually refer to?",
 count:"At 2:282:10 the result particle introduces a second-person plural imperative with an attached singular object. The object is the deferred debt just mentioned, not an unspecified future testament.",
 context:[["2:282","The command to write it down is followed by another directive to a scribe. At word 11 the imperative lām governs a jussive verb: separate grammatical instructions allocate responsibility for a transaction.",10],["2:283","Kātiban is an accusative active participle rather than an imperative. A scribe may be unavailable during travel; the next instructions account for security and trust.",7]],
 sunni:{text:"Ibn Kathīr places the command within debt documentation and witness arrangements. Bukhārī 4431 records Ibn ʿAbbās on the final illness; Muslim 2387 attributes a distinct intended document to ʿĀʾisha. Neither report recites 2:282 or supplies the text of a document that was not written.",sources:select("2:282",0,4,5)},
 shia:{text:"Nūr and al-Mīzān discuss recording obligations and avoiding disputes. Al-Kāfī 1/4/126/1 relates a list attributed to al-Khiḍr; al-Majlisī labels the report ṣaḥīḥ (Mirʾāt 6/203). That transmission has different content and is not an eyewitness account of the bedside request.",sources:select("2:282",1,2,6)},
 inference:"The imperative supports the value of recording an obligation accurately. It neither identifies the intended recipient of the later document nor makes a report about a request equivalent to the completed writing.",
 challenge:"The debt context restricts the identified object. Even a broader ethical analogy does not establish the document's unwritten wording.",
 test:"A separately attested, explicit account of the document's intended contents would address the historical question; a rule about recording debts cannot substitute for it.",
 further:[close("2:282")]
 },
 "temporary-marriage":{
 heading:"Does the verb of benefit encode a fixed duration?",
 count:"At 4:24:23 istamtaʿtum is a Form X perfect, second-person plural. The grammatical form by itself does not encode a period of marriage.",
 context:[["4:24","The verb occurs with a consequent obligation of payment (word 27, ujūrahunna). A legal reading must account for the entire construction, not just the root.",23],["4:25","The same payment noun is used in an adjacent marriage provision. Its presence alone does not distinguish temporary from other marriage.",27],["6:128","A Form X verb describes mutual benefit between groups in a judgment scene, not a marital relationship.",15]],
 sunni:{text:"Ibn Kathīr discusses earlier permission and subsequent prohibition; Muslim 1406d attributes a prohibition to Sabra through his son. The report is a chronological argument, not a claim that Form X always means temporary marriage.",sources:select("4:24",0,6)},
 shia:{text:"Nūr interprets the construction as temporary marriage. Al-Ṭūsī's displayed Arabic passage is incomplete at one locator; the alternate volume 3 page 166 and Ibn Idrīs's excerpt preserve his argument about the disputed clause. Al-Kāfī 5/3/94/3 has an unnamed intermediary; the displayed Mirʾāt attribution calls it ḥasan but gives an anomalous 0/227 locator. That discrepancy remains open.",sources:select("4:24",1,2,4,5,7)},
 inference:"The differing legal conclusions depend on syntax, transmission and chronology together. An alternate use of the same verbal form does not rule out a specialized meaning in 4:24.",
 challenge:"The same dower noun in 4:25 prevents treating payment vocabulary as exclusive proof. Conversely, the prohibition report needs to be tested against the specific legal interpretation and chronology.",
 test:"A securely located transmission specifying the duration and chronological status of the precise rule in 4:24 would discriminate between readings.",
 further:[close("4:24")]
 },
 "khums-gains":{
 heading:"Does the verb of acquisition specify how gain is obtained?",
 count:"Ghanimtum at 8:41:3 is a second-person plural perfect verb. The quantified object broadens what is included, while the surrounding passage supplies a setting.",
 context:[["8:41","The acquisition verb introduces the distribution of a fifth. The verse also recalls the encounter between the two groups.",3],["8:1","Al-anfāl is a different noun, genitive after the preposition at word 3 and nominative at word 5. The opening question concerns the disposition of spoils.",3]],
 sunni:{text:"Ibn Kathīr situates 8:41 in the division of spoils. Bukhārī 53 attributes to Ibn ʿAbbās the delegation instruction concerning a fifth; its subject is spoils, not a calculation of annual commercial profit.",sources:select("8:41",0,4)},
 shia:{text:"Nūr argues for the more general meaning of acquisition, and al-Tibyān analyzes the recipients and shares. Al-Kāfī 1/4/130/12 transmits a letter defining gains; its recipient is unnamed and the displayed al-Majlisī assessment is majhūl (Mirʾāt 6/273).",sources:select("8:41",1,2,5)},
 inference:"Breadth of the object and breadth of the rule's setting are separate questions. The broader Twelver interpretation requires a supported step from wartime acquisition to other forms of gain.",
 challenge:"A word can describe acquisition without applying the same distribution rule to every acquisition. Bukhārī 53 does not address ordinary profit; neither does that silence disprove a distinct extension.",
 test:"A precisely located early report applying the rule to non-war income, with its actual route and grade, would test the extension.",
 further:[close("8:41")]
 },
 "food-scripture":{
 heading:"Does the collective noun itself limit the permission?",
 count:"At 5:5:5 wa-ṭaʿāmu is nominative; the reciprocal reference to your food at word 11 uses the same noun. Neither form specifies a method of preparation.",
 context:[["5:5","The reciprocal construction concerns the food of scriptural communities and the believers' food. The identity of a particular food is a separate question from this syntax.",5],["5:3","Dhakkaytum is a Form II perfect referring to slaughter in a list of prohibited foods and the stated exception. Read the permission with this neighboring restriction.",21]],
 sunni:{text:"Ibn Kathīr understands the permission to include the slaughter of scriptural communities. Bukhārī 5507, through ʿĀʾisha, concerns suppliers recently converted to Islam; it cannot independently identify the meaning of the scriptural communities' food.",sources:select("5:5",0,4)},
 shia:{text:"Nūr relates a narrower explanation involving grains and other produce; al-Tibyān preserves the disagreement. Al-Kāfī 6/5/16/2 attributes the grain restriction to al-Ṣādiq; al-Majlisī's displayed grade is weak according to the prevalent view (Mirʾāt 22/60).",sources:select("5:5",1,2,5)},
 inference:"The general noun supports neither an unqualified exception to 5:3 nor an exclusive grain meaning without further interpretive evidence.",
 challenge:"The two reciprocal uses resist an arbitrary asymmetry. The contextual prohibition and the disputed report must be tested separately, not silently incorporated into the dictionary gloss.",
 test:"Compare an independently graded report that explicitly interprets this phrase with the complete neighboring prohibitions; this is not a dietary ruling.",
 further:[close("5:5")]
 },
 "divorce-home":{
 heading:"Who is prohibited from causing departure, and who from leaving?",
 count:"At 65:1:14 tukh'rijūhunna is a Form IV jussive with a feminine plural object; word 18 uses Form I with a feminine plural subject. This distinguishes causing someone to depart from departing.",
 context:[["65:1","Two prohibitions address different agents during the waiting period, followed by an express exception. They are not grammatically identical.",14],["65:6","Askinūhunna is a Form IV imperative to provide housing. The surrounding instruction also prohibits using hardship to constrain the women.",1]],
 sunni:{text:"Ibn Kathīr reads the instructions with the waiting period and divorce timing. Muslim 1480a (Book 18 report 45) recounts Fāṭimah bint Qays's irrevocable divorce; the circumstances matter when comparing housing entitlements.",sources:select("65:1",0,4,5)},
 shia:{text:"Nūr and al-Tibyān treat the timing and accommodation rules in their legal setting. Al-Kāfī 6/2/28/5 attributes a distinction between revocable and irrevocable divorce to al-Kāẓim; the displayed al-Majlisī grade is ṣaḥīḥ (Mirʾāt 21/154).",sources:select("65:1",1,2,6)},
 inference:"Both directions of the prohibition matter. A report about one category of divorce cannot be generalized to the whole waiting period without checking its conditions.",
 challenge:"The stated exception and the category of divorce can affect the application. A grammar comparison does not settle an individual's legal rights.",
 test:"Establish the divorce category and compare directly relevant, separately graded reports before drawing a legal conclusion.",
 further:[close("65:1")]
 },
 "oath-expiation":{
 heading:"When does inability trigger fasting?",
 count:"Yajid at 5:89:28 is a jussive following lam; the negated conditional triggers a different remedy only after the earlier alternatives have been introduced.",
 context:[["5:89","The verse lists initial alternatives, then introduces fasting through the inability condition. Counting the alternatives without the condition obscures the structure.",28],["58:4","The same jussive follows lam in a fallback provision for a different legal matter, ẓihār. Similar grammar does not make the two remedy schedules identical.",3]],
 sunni:{text:"Ibn Kathīr distinguishes deliberately undertaken oaths from incidental speech and explains the sequence. The Muwaṭṭaʾ Book 22 Arabic 1024 (English 12) gives Ibn ʿUmar's Companion-level account emphasizing particular remedies, not a new Quranic wording.",sources:select("5:89",0,4)},
 shia:{text:"Nūr and al-Tibyān distinguish the oath and the available remedies. Al-Kāfī 7/7/16/8 is listed as ṣaḥīḥ by al-Majlisī (Mirʾāt 24/339) and selected by al-Behbūdī; its enumeration omits clothing. It is a report about a specific question, not proof that the Quran's clothing option changed.",sources:select("5:89",1,2,5)},
 inference:"The syntactic fallback is identifiable without deciding all juristic details. A shorter report enumeration should be compared with, not substituted for, the verse.",
 challenge:"A similar fallback in 58:4 does not authorize importing that passage's conditions and duration into 5:89.",
 test:"A reliable report explicitly addressing the omitted alternative and the inability threshold could clarify the legal reading. No individual ruling is offered here.",
 further:[close("5:89")]
 },
 "hour-knowledge":{
 heading:"What knowledge is reserved, and to whom?",
 count:"The feminine possessive suffix on ʿilmuhā at 7:187:8 recurs at word 30 and refers to the Hour. The construction concerns knowledge of a particular event.",
 context:[["7:187","The question asks when the Hour is established; two answers assign its knowledge to God. Knowledge of signs is not the same proposition as knowledge of its time.",8],["31:34","ʿIlmu followed by the genitive al-sāʿati names the Hour explicitly in a list of divine knowledge.",4],["7:188","Aʿlamu is a first-person singular verb in the counterfactual discussion of unseen knowledge and its consequences.",14]],
 sunni:{text:"Ibn Kathīr treats the Hour's timing as reserved divine knowledge. Bukhārī 50 transmits the Gabriel dialogue through Abū Hurayra, distinguishing the time question from its signs.",sources:select("7:187",0,4)},
 shia:{text:"Nūr and al-Mīzān likewise distinguish the human limitation. Kamāl al-Dīn 39/2/33/6 attributes to al-Riḍā through Diʿbil an analogy concerning the appearance, without an independently verified individual grade here. Al-Kāfī 1/4/82/1 invokes 13:39 in a report of changed timing; the displayed al-Majlisī grade is ṣaḥīḥ (Mirʾāt 4/170).",sources:select("7:187",1,2,5,6)},
 inference:"An argument about the Hour may inform an analogy to reappearance, but the analogy is report-based. The pronoun itself does not refer to a named Imam.",
 challenge:"Knowing signs does not establish a date. Equating the two events would erase the difference between the verse's referent and the later application.",
 test:"A separately authenticated report identifying the event and the scope of knowledge would be necessary to extend the timing claim.",
 further:[close("7:187"),compare("reappearance-date","Compare sudden arrival")]
 },
 "reappearance-date":{
 heading:"Does sudden arrival establish a calendar date?",
 count:"Baghtatan at 7:187:23 is an accusative noun describing the manner of arrival. It supplies no numeral, date or interval.",
 context:[["7:187","The manner of arrival follows the question about the Hour and repeated restriction of knowledge. Suddenness and the time question are related but distinct propositions.",23],["7:188","Aʿlamu in the following verse occurs in a counterfactual about the unseen, not an announcement of a specific date.",14]],
 sunni:{text:"Ibn Kathīr's commentary and Bukhārī 50 distinguish expectation and signs from knowing the time of the Hour. Neither identifies a date for the Mahdi.",sources:select("7:187",0,4)},
 shia:{text:"Nūr and al-Mīzān explain the Hour; the report attributed to al-Riḍā in Kamāl al-Dīn 39/2/33/6 applies a comparison to reappearance. Al-Kāfī 1/4/82/1 relates altered timing with 13:39 as its cited verse (ṣaḥīḥ, displayed Mirʾāt 4/170). These are different claims, not two direct readings of baghtatan.",sources:select("7:187",1,2,5,6)},
 inference:"A sudden event can have preceding signs without the signs yielding a computable calendar. The application to reappearance rests on the transmitted analogy.",
 challenge:"The verse concerns the Hour rather than an explicitly named reappearance. A chart based on historical dates would not bridge that distinction.",
 test:"An independently graded report with explicit event identity and dating authority would be needed before a numerical prediction.",
 further:[close("7:187"),compare("hour-knowledge","Compare knowledge of the Hour")]
 },
 "jesus-death":{
 heading:"Whose death does the attached pronoun identify?",
 count:"At 4:159:9 mawtihi is a genitive noun with a masculine singular suffix. At word 7 bihi also has a masculine singular suffix, but matching morphology does not require identical antecedents.",
 context:[["4:159","The verse describes belief before a death and testimony on the Day of Resurrection. The identity of the death's subject must come from the discourse.",9],["4:158","The preceding verse describes God's raising of Jesus; the immediate antecedent makes reference to Jesus plausible. The competing individual-death reading still needs to be considered."]],
 sunni:{text:"Ibn Kathīr prefers reference to Jesus's own death while discussing another reading. In Bukhārī 3448 the optional citation of 4:159 is added by Abū Hurayra, not the Prophet's reported speech. Muslim 155a shares the Abū Hurayra route through al-Zuhrī and Ibn al-Musayyab, so it does not supply a second independent Companion witness.",sources:select("4:159",0,4,5)},
 shia:{text:"Nūr retains the competing explanations; al-Mīzān analyzes the pronoun in the larger passage. Al-Ghayba 27/1/30/6 attributes a prayer account involving Jesus to a household tradition; its individual grade has not been confirmed here. That report addresses the future prayer, not expressly the suffix's antecedent.",sources:select("4:159",1,2,6)},
 inference:"The proximity of Jesus supports one antecedent, but the distributive statement about scriptural communities allows the question to remain grammatical and contextual. Descent reports add a separate line of evidence.",
 challenge:"The grammatical suffix alone cannot choose between every member of the group and Jesus. A shared report route does not multiply independent witnesses.",
 test:"An independent early explanation explicitly identifying the antecedent and its relation to belief would be stronger than another general descent account.",
 further:[close("4:159"),compare("jesus-sign","Compare the Hour passage")]
 },
 "jesus-sign":{
 heading:"Does the relation to the Hour identify a person or a sign?",
 count:"At 43:61:3 lilssāʿati contains a preposition and a genitive noun; word 2 has an emphatic lām and nominative ʿilm. The masculine pronoun at word 1 needs a referent.",
 context:[["43:61","The relation to the Hour is explicit, but the pronoun's referent and whether the statement describes knowledge or a sign require contextual interpretation.",3],["43:57","The passage explicitly names the son of Mary. The immediate discussion gives the Jesus reading a strong antecedent.",3],["7:187","The Hour is itself the object of a timing question. This is not the same statement as the sign or knowledge phrase in 43:61.",3]],
 sunni:{text:"Ibn Kathīr prefers the descent interpretation while reporting a Quran-related alternative. Muslim 156 transmits Jābir's account of an unnamed commander; its paths share Jābir. A title not present in that wording should not be supplied as though it were quoted.",sources:select("43:61",0,4)},
 shia:{text:"Nūr considers the miracles and descent of Jesus as well as citing an application to ʿAlī from Aṭyab al-Bayān. Al-Mīzān discusses the resurrection context. ʿUyūn 12/1/16/1 attributes a dialogue naming the Mahdi to al-Riḍā; no independent individual grade is established here.",sources:select("43:61",1,2,5)},
 inference:"The contextual reading about Jesus and the report naming a later leader are analytically distinct. The Twelver report can support the identification without making that name explicit in Muslim's text or in the Quran.",
 challenge:"The immediate Jesus context challenges any exclusive alternative referent; a different reported application is not equivalent to a textual variant.",
 test:"A reliably transmitted explanation fixing the pronoun and explicitly identifying the leader in the same proposition would strengthen the connection.",
 further:[close("43:61"),compare("jesus-death","Compare the death pronoun")]
 },
 "yazid-pledge":{
 heading:"Who receives the pledge in the verse?",
 count:"At 48:10:3 yubāyiʿūnaka is Form III imperfect, third-person plural with a second-person singular object. At word 5 the same verb is followed by God as the object.",
 context:[["48:10","The specific addressee is the Messenger. The consequences distinguish breaking the pledge from fulfilling it, at words 12 and 18 respectively.",3],["48:18","The same Form III verb at word 7 is set under the tree. The later verse identifies the occasion and God's knowledge of the believers' hearts.",7]],
 sunni:{text:"Ibn Kathīr discusses the pledge to the Prophet, and Bukhārī 4154 attributes to Jābir the account of the pledge under the tree. The specific pledge does not make every later political allegiance equivalent.",sources:select("48:10",0,2)},
 shia:{text:"Nūr relates the pledge to the Messenger's commission; al-Mīzān compares divine agency and includes a report attributed to al-Riḍā. Al-Kāfī 1/3/23/6 cites 48:10 in a discussion of created agents, not as a new historical account of that ceremony; the displayed al-Majlisī grade is ḥasan (Mirʾāt 2/118).",sources:select("48:10",1,3,4)},
 inference:"The two objects establish the special significance of the Messenger's pledge. Applying the same status to a later demand by Yazid requires establishing that ruler's authority separately.",
 challenge:"Neither a shared verb nor an appeal to the pledge overrides the verse's express consequences of breach. The historical conduct and conditions must be evaluated independently.",
 test:"A reliable report or explicit instruction establishing the later claimant's authority and the relevant terms would bear on the analogy.",
 further:[close("48:10")]
 },
 "mahdi-name":{
 heading:"What does correct attribution establish about a father's name?",
 count:"At 33:5:2 li-ābāʾihim contains a preposition and a genitive plural kinship noun with a possessive suffix. Word 10 has the same kinship noun in the clause about unknown fathers.",
 context:[["33:5","The command to attribute people correctly has an explicit accommodation for unknown fathers and recognizes other social relations. At word 14 mawālīkum does not designate biological paternity.",2],["33:4","Words 18 and 19 distinguish adopted sons and sons in an address about truthful naming.",18]],
 sunni:{text:"Ibn Kathīr relates the instruction to the correction of adoption attribution. Bukhārī 4782 attributes to Ibn ʿUmar a change in the way Zayd was called. That is a concrete occasion, not a narration of the Mahdi's patronymic.",sources:select("33:5",0,2)},
 shia:{text:"Nūr addresses Zayd and Sālim; al-Mīzān addresses intention and unknown fathers in the immediate passage. Its adjacent discussion at 33:37 includes a report attributed to al-Riḍā on a different issue. Neither commentary independently proves a Mahdi report's variant wording.",sources:select("33:5",1,3,4)},
 inference:"The naming principle makes correct attribution important but does not supply a particular father's name. Compare manuscript and transmission variants rather than importing a name from an inference.",
 challenge:"The named Zayd case cannot identify a different person's lineage; repeating it in a commentary does not create another witness to the contested Mahdi wording.",
 test:"Collate the actual Arabic reports, editions and routes that include or omit the patronymic; a demonstrably earlier reading would matter more than this general command.",
 further:[close("33:5")]
 },
 "context-28-4":{
 heading:"How does the change of voice identify the oppressed?",
 count:"At 28:4:9 yastaḍʿifu is a Form X active imperfect. At 28:5:6 the same verb appears in a passive perfect form and the following promise concerns its recipients.",
 context:[["28:4","Pharaoh is the agent in the active construction; division of the population provides the immediate historical context.",9],["28:5","The passive construction refers back to those who had been subjected to weakness. The narrative changes focus from oppressor to promised recipients.",6],["4:97","A passive participle from the same root occurs in a claim of constraint. The following verses examine whether it is an adequate excuse.",12]],
 sunni:{text:"Ibn Kathīr situates the passage in the rescue of the Israelites. Bukhārī 2004 attributes to Ibn ʿAbbās an account connecting rescue with fasting; this is a narrative parallel rather than a commentary on the active verb.",sources:select("28:4",0,3)},
 shia:{text:"Nūr discusses forced division and al-Mīzān historical deliverance and consolation of the Meccan audience. Al-Kāfī 1/4/70/1 attributes to al-Bāqir an application of 28:5 to al-Ṣādiq; the displayed al-Majlisī grade is weak (Mirʾāt 3/325). It is a later interpretive application, not an eyewitness to Pharaoh.",sources:select("28:4",1,2,4)},
 inference:"The voice shift clarifies the historical narrative. Its pattern may illuminate later oppression but cannot independently establish the identity of a later recipient or date.",
 challenge:"The named historical setting is not erased by the application. Conversely, a historical referent does not rule out analogy to later communities.",
 test:"A separately attested and explicitly scoped report identifying a later promised recipient would clarify whether the application is typological or exclusive.",
 further:[close("28:4"),compare("route-blocked","Compare the claim of constraint")]
 },
 "route-blocked":{
 heading:"Does the passive participle excuse every claim of constraint?",
 count:"At 4:97:12 mustaḍʿafīna is a passive participle from Form X. The next verse repeats the participle with an article and tests actual capacity.",
 context:[["4:97","The speakers claim constraint, but are asked about available land and migration. The grammatical description is not treated as conclusive proof of inability.",12],["4:98","The exception names persons with no effective means or path. The ability verb at word 8 is part of that condition.",2],["28:4","In contrast, an active Form X verb identifies Pharaoh as the agent imposing weakness.",9]],
 sunni:{text:"Ibn Kathīr discusses migration and the exception; Bukhārī 4596 attributes an occasion to Ibn ʿAbbās rather than to a later blocked march. It supplies historical context, not a complete rule for every episode.",sources:select("4:97",0,2)},
 shia:{text:"Nūr and al-Mīzān examine real inability. Al-Kāfī 2/1/164/1 quotes 4:98–99 and discusses incapacity; the displayed al-Majlisī grade is weak according to the prevalent view (Mirʾāt 11/100). In its digital English display a directional phrase is reversed against the Arabic; the Arabic wording must control that comparison.",sources:select("4:97",1,3,4)},
 inference:"A description of being constrained and proof that no viable alternative existed are different. The later historical episode needs evidence specific to its available routes and circumstances.",
 challenge:"The conditional exception cannot be presumed for everyone claiming weakness; nor can a reader assume departure was possible for every person.",
 test:"Contemporary evidence of available means and routes, tested against competing accounts, is necessary for a historical application.",
 further:[close("4:97"),compare("context-28-4","Compare the active verb")]
 },
 "divine-justice":{
 heading:"Does additional reward imply injustice to another person?",
 count:"At 4:40:4 yaẓlimu is an active imperfect under negation. At 6:160 the final clause uses a passive plural verb: the direction of the claim shifts from the agent to the recipients.",
 context:[["4:40","A very small measure precedes a conditional promise of multiplied good. Denying injustice and promising more reward are distinct predicates.",4],["6:160","The final passive yuẓlamūna at word 16 follows the comparison of good and bad recompense. The symmetry is not a claim that all rewards are numerically identical.",16]],
 sunni:{text:"Ibn Kathīr compares divine justice and multiplication of good; Muslim 2808a attributes the distinction in recompense to Anas. Ibn Kathīr's parallel via al-Ṭayālisī also goes back to Anas, so it is not independent Companion support.",sources:select("4:40",0,2)},
 shia:{text:"Nūr explains the denial of wrongdoing and the excellence of additional recompense; al-Mīzān examines the small measure and the grammatical condition. Both are commentary on the verse rather than separately attested prophetic reports about a named person.",sources:select("4:40",1,3)},
 inference:"A promise of additional good need not be a subtraction from another person's due. The grammatical denial of injustice does not by itself answer every dispute about human conduct or divine judgment.",
 challenge:"The amount of reward and the standard of justice must be distinguished; the verse is not a blanket verdict on a sect or historical group.",
 test:"A specific historical or theological claim requires direct evidence of the obligation, action and criterion used, rather than treating a universal principle as an individual judgment.",
 further:[close("4:40")]
 }
};
