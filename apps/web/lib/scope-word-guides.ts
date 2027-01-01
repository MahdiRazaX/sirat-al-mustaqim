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
 },
  "straight-path":{
    heading:"What makes the path straight?",
    count:"The word at 1:6:3 is a definite Form X active participle functioning adjectivally. Its accusative ending agrees with the preceding path noun. It describes the path; it is not a proper name.",
    context:[["1:6", "The request for guidance has a singular object path described as straight.", 3], ["6:153", "The indefinite participle at word 4 describes God's path; the following command to follow it contrasts with the plural paths from which one must abstain.", 4]],
    sunni:{text:"Ibn Kathīr treats the request as continual guidance, encompassing obedience, Islam and revelation. Tirmidhī 2859 transmits the path parable through al-Nawwās ibn Samʿān (Darussalam: ṣaḥīḥ); Ibn Kathīr's use of that Companion is not a second independent witness.",sources:select("1:6",0,3,4)},
    shia:{text:"Nūr relates multiple compatible descriptions of the path. Al-Mīzān explicitly treats identifying it with an Imam as jary, an application. Maʿānī al-akhbār 28/1/22/1, through al-Mufaḍḍal to al-Ṣādiq, distinguishes the Imam in this world from the bridge in the next; no named grade is displayed.",sources:select("1:6",1,2,5)},
    inference:"The singular path and its moral quality are explicit. A specific exemplary guide is compatible with that category, but is not named by the adjective.",
    challenge:"The comparison at 6:153 establishes the contrast with divergent ways, not the identity of a later leader. Conversely, a universal description does not exclude exemplary persons.",
    test:"Establish the specific Imam's designation and the chain of the application report independently before treating the epithet as a succession proof.",
    further:[close("1:6")]
  },
  "context-1-5":{
    heading:"Does seeking help identify the source or exclude all means?",
    count:"At 1:5:4 the Form X imperfect is first-person plural. The same object pronoun precedes both verbs; the ordering supports restriction of ultimate worship and reliance.",
    context:[["1:5", "The first object is repeated at word 3 before seeking help; communal verbs address one divine addressee.", 4], ["2:45", "Word 1 is a plural Form X imperative instructing the audience to seek aid through patience and prayer.", 1], ["5:2", "Word 38 is Form VI, reciprocal cooperation, and is bounded by the following moral object.", 38]],
    sunni:{text:"Ibn Kathīr distinguishes ultimate reliance and worship. Muslim 395a (Book 4 report 41) via Abū Hurayrah presents the recitation of 1:5 as shared between Lord and servant; it does not list forbidden created means.",sources:select("1:5",0,3)},
    shia:{text:"Nūr and al-Mīzān distinguish dependent means from rival divine power. Al-Ṣadūq's Amālī 33/1 presents a distinct divine response to the prayer through a family attribution; no individual grade is displayed.",sources:select("1:5",1,2,4)},
    inference:"The restriction concerns the addressee of this prayer; the lexical root alone does not make asking a human for lawful aid equivalent to worship.",
    challenge:"Reciprocal cooperation in 5:2 is not a proof that every invocation is permissible. Conversely, a restriction on ultimate reliance does not settle all means of assistance.",
    test:"Compare the intended addressee, requested action and the Quranic conditions on intercession before deriving a rule about a particular invocation.",
    further:[close("1:5")]
  },
  "context-1-7":{
    heading:"Does the verb of favour name its recipients?",
    count:"Anʿamta at 1:7:3 is Form IV perfect in the second-person singular. The group receiving favour is identified by the relative construction and following preposition.",
    context:[["1:7", "The speaker addresses God directly while the plural suffix refers to the favoured group.", 3], ["4:69", "At word 8 the same verb is third-person singular with God named at word 9. Four classes follow, supplying a Quranic explanation without giving a personal roster.", 8]],
    sunni:{text:"Ibn Kathīr connects the favoured with 4:69; Tirmidhī 2954 interprets the two contrasting descriptions through ʿAdī (Darussalam: ḥasan). His report concerns the negative descriptions rather than listing the favoured.",sources:select("1:7",0,3,4)},
    shia:{text:"Nūr and al-Mīzān read the class through guidance and obedience, with 4:69 as a cross-reference. Maʿānī 28/1/22/8 identifies followers of ʿAlī with the favoured; the route includes unnamed relational links and displays no individual grade.",sources:select("1:7",1,2,5)},
    inference:"The parallel explicitly identifies categories enjoying divine favour. It permits testing a specific person's conduct against those classes without treating the relative pronoun as a list of names.",
    challenge:"The two reports address different clauses; one cannot be counted as confirming or refuting the other. A community label does not establish the moral condition of every member.",
    test:"A fully identified, independently assessed route specifying the positive group would strengthen the particular application, independently of the general categories.",
    further:[close("1:7")]
  },
  "context-2-177":{
    heading:"How does the abstract noun become an ethical description?",
    count:"The abstract noun is accusative at 2:177:2 and occurs again at word 10 after the adversative particle. The intervening negation and following relative expression contrast external direction with a composite description.",
    context:[["2:177", "The repeated noun frames an account of belief, giving, prayer, fidelity and endurance; it is not restricted to one external act.", 2], ["5:2", "Word 40 is the same noun in the genitive following a preposition, coordinated with taqwā as the object of reciprocal cooperation.", 40]],
    sunni:{text:"Ibn Kathīr contrasts direction alone with obedience and combines this with generosity and belief. Bukhārī 1426, through Abū Hurayrah, concerns the priority of dependents in charity, not the revelation occasion of 2:177.",sources:select("2:177",0,4)},
    shia:{text:"Nūr groups conviction, action and character; al-Mīzān distinguishes giving wealth from the later explicit zakat clause. Al-Kāfī 4/1/7/2 relates al-Bāqir's conditional approval of giving when family provision suffices; al-Majlisī (Mirʾāt 6/136) and al-Behbūdī (2/44) grade it ṣaḥīḥ.",sources:select("2:177",1,2,5)},
    inference:"Righteousness is broader than a ritual token, and generosity has conditions. These reports supply different ethical illustrations, not a shared account of the verse's occasion.",
    challenge:"Quranic moral criteria are not a label guaranteeing the uprightness of every adherent. The family-provision example does not impose a universal fractional donation rule.",
    test:"Test any claimed exclusive interpretation against the full catalogue of virtues and a report that expressly connects that criterion to the proposed subject.",
    further:[close("2:177")]
  },
  "context-2-186":{
    heading:"What sort of nearness does the answer describe?",
    count:"Qarīb at 2:186:6 is nominative and indefinite in the direct first-person answer. A present-tense verb of response follows. The verse shifts from the question addressed to the Messenger to God's own speech.",
    context:[["2:186", "The description of nearness is followed by response to invocation and the reciprocal obligations of belief and response.", 6], ["50:16", "Aqrabu at word 10 is comparative; the context refers to God's knowledge of the inner self, using the image of the jugular vein.", 10]],
    sunni:{text:"Ibn Kathīr reads nearness in the context of hearing and answering invocation. Muslim 2735c through Abū Hurayrah excludes sinful or kinship-breaking requests and cautions against impatience.",sources:select("2:186",0,3,4)},
    shia:{text:"Nūr and al-Mīzān notice the direct answer and continuing divine response. Al-Kāfī 2/2/59/2 contains a Quran-related prayer in two incomplete routes; al-Majlisī describes them as marfūʿ and mursal (Mirʾāt 12/448). It asks for ability to live by scripture.",sources:select("2:186",1,2,5)},
    inference:"Nearness and responsiveness are asserted, but the adjective does not specify spatial distance or an exact time and form of every answer.",
    challenge:"The comparative image in 50:16 belongs to a passage about knowledge. Neither image authorizes inferring that the divine occupies physical space or guarantees every desired event.",
    test:"Compare an explicitly theological explanation of the two descriptions with the actual conditions of invocation; retain unanswered requests as a question rather than a disproof.",
    further:[close("2:186")]
  },
  "context-3-159":{
    heading:"Who consults, who decides, and what is the subject?",
    count:"Word 19 is a Form III imperative addressed to one person with a plural object. At word 23 the perfect verb addresses the same singular decision-maker; the plural group participates without that grammatical transition becoming a succession rule.",
    context:[["3:159", "The Prophet is addressed in the context of mercy and consultation; the singular decision clause follows.", 19], ["42:38", "Shūrā is a nominative noun at word 7 describing the community's affairs, with a different grammatical structure.", 7]],
    sunni:{text:"Ibn Kathīr gives examples of prophetic public consultation. Tirmidhī 2822 has the adviser report via Abū Hurayrah: the compiler calls it ḥasan, while Darussalam displays ḍaʿīf. Citation by Ibn Kathīr is not an independent Companion witness.",sources:select("3:159",0,3)},
    shia:{text:"Nūr and al-Mīzān associate the command with participation and public governance rather than annulment of divine law. Al-Kāfī 1/1/0/36 relates counsel through Ḥumrān and Ṣafwān who share the upper route; an intermediary is unnamed and al-Behbūdī did not select it.",sources:select("3:159",1,2,4)},
    inference:"The distinction of agent and consultees supports consultation as compatible with a commissioned leader. Neither word specifies the mechanism of selecting that leader.",
    challenge:"A general obligation to consult does not establish that every office is elected; a divinely appointed office does not eliminate consultation in public affairs.",
    test:"Identify independent evidence that either includes or excludes succession within the governed matters, rather than treating a Form III command as a constitutional procedure.",
    further:[close("3:159")]
  },
  "context-4-58":{
    heading:"Does the command to judge identify a specific officeholder?",
    count:"At 4:58:14 the second-person plural imperfect is subjunctive after an; the earlier perfect at word 10 introduces the circumstance of judgment. Justice is the stated manner, not the name of an officeholder.",
    context:[["4:58", "The instruction combines restoration of trusts and fair judgment between people; the two construction objects should not be conflated.", 14], ["4:59", "The next verse's Form IV plural imperative at word 4 introduces obedience; it is a separate duty from the judgment manner.", 4]],
    sunni:{text:"Ibn Kathīr applies the command broadly, including the key-restoration account. Bukhārī 4400 via Ibn ʿUmar concerns entry and the key, not a statement that 4:58 was revealed on that occasion.",sources:select("4:58",0,4)},
    shia:{text:"Nūr and al-Mīzān include spiritual trusts. Al-Kāfī 1/4/59/1–2 directly apply the verse to transfer of authority but share upper transmitters and are weak according to the common view in Mirʾāt 3/179,181; 1/4/59/5 is graded ṣaḥīḥ by al-Majlisī and al-Behbūdī but does not quote the verse.",sources:select("4:58",1,3,5,6,8)},
    inference:"The verse specifies fair conduct and return of trusts. The Twelver application to transmitted knowledge/authority is consistent with the breadth of trusts, but the identity of its authorized recipient is additional evidence.",
    challenge:"A general rule includes material and spiritual trusts without requiring every such trust to be an Imamate. A strong grade for a separate succession report is not a grade for the weaker direct interpretations.",
    test:"Find an independently assessed explicit application naming the recipient and distinguish it from a stronger report about practice that does not cite this verse.",
    further:[close("4:58")]
  },
  "context-4-83":{
    heading:"What is being inferred and who can infer it?",
    count:"Word 20 is Form X imperfect, with a plural subject and singular object suffix; the matter of security or fear introduced earlier is the contextual object.",
    context:[["4:83", "The object is referred to the Messenger and holders of authority before those who can determine it obtain knowledge. The grammatical subject does not itself name individuals.", 20], ["4:59", "At word 12 a mutual-disagreement verb introduces referral to God and the Messenger; this is related but not identical to assessing a report.", 12]],
    sunni:{text:"Ibn Kathīr warns against circulating unverified reports. Muslim 1479a connects 4:83 to ʿUmar's verification of a rumour with the Prophet; it does not enumerate successors.",sources:select("4:83",0,4)},
    shia:{text:"Nūr and al-Mīzān distinguish the verification of news from referral of disputes. Al-Kāfī 2/1/160/1 applies the verse to disclosure; al-Majlisī grades it majhūl (Mirʾāt 11/60), al-Behbūdī ṣaḥīḥ (1/117–118). The second report cited by al-Mīzān through Ibn Abī al-Daylam still lacks an independently checked primary locator.",sources:select("4:83",1,3,5)},
    inference:"The duty of qualified inference is explicit. Identification of who possesses authoritative understanding is a further interpretive and historical question.",
    challenge:"The same title in neighboring verses permits linking their readings, but their actual instructions differ. Agreement on the verification principle is not agreement on an infallible interpreter.",
    test:"Find and grade the explicit primary identification account and test its applicability to both contexts, without counting its citation as another witness.",
    further:[close("4:83")]
  },
  "context-24-55":{
    heading:"What does the emphasized promise establish about its beneficiaries?",
    count:"The Form X imperfect at word 8 has emphatic lām and nūn with a plural object suffix. The comparable perfect at word 12 relates the promise to a prior realization; emphasis does not name a date or individual.",
    context:[["24:55", "The antecedent names believers who act rightly. The following promises concern established religion, security and worship.", 8], ["10:14", "The plural noun khalāʾif at word 3 follows a collective divine appointment and is associated with a test of conduct.", 3]],
    sunni:{text:"Ibn Kathīr sees a realization in early Islam and under the early caliphs. The passage's plural beneficiary and the account of early fears do not by themselves settle whether all the promised conditions are exhausted.",sources:select("24:55",0)},
    shia:{text:"Nūr includes the early community and sees fullest realization under al-Mahdī. Al-Mīzān separates beneficiaries from an agent of fulfillment. Al-Ṭūsī Ghayba 27/1/28/4 (133) explicitly applies the verse to al-Mahdī; the al-Kāfī 1/4/12/3 identification of the Imams collectively is weak in Mirʾāt 2/351 and not selected by al-Behbūdī.",sources:select("24:55",1,4,2,3)},
    inference:"The certainty and divine agent of the promise are expressed. Collective beneficiaries can coexist with a particular agent, but that agent is not identified by the suffix.",
    challenge:"Early political success is evidence of one reading, not by itself evidence of worldwide security or of exclusive final fulfilment. A future application must distinguish the separate report's speaker from the wording of the promise.",
    test:"Test the three promised conditions historically and the reports of future fulfillment separately, including their actual named speakers and independent transmission.",
    further:[close("24:55")]
  },
  "succession":{
    heading:"Does a command to warn kin also confer an office?",
    count:"At word 1 the singular Form IV imperative directs the Messenger to warn. The possessive suffix in the object at word 2 specifies his kin; it supplies a group, not an office.",
    context:[["26:214", "The immediate target is his closest relatives.", 1], ["26:215", "A second singular imperative instructs gentleness to believing followers, a different target from the circle of kin.", 1]],
    sunni:{text:"Ibn Kathīr describes warnings to relatives and a wider public appeal. Bukhārī 4770 through Ibn ʿAbbās depicts the Ṣafā warning; its silence on an appointment does not prove that no separate gathering occurred.",sources:select("26:214",0,3)},
    shia:{text:"Nūr records the family invitation and ʿAlī's response alongside the warning. Al-Mīzān distinguishes the accounts and discusses chronology and cited versions in al-Ṭabrisī and al-Thaʿlabī. A fully traced primary family-meal route and grade have not been verified in this guide.",sources:select("26:214",1,2)},
    inference:"The command establishes priority of warning relatives, not a designation in its wording. The Twelver historical case requires the wording and transmission of the separate family-meal report.",
    challenge:"The public appeal and meal need not be the same occasion. Neither absence of designation in one nor chronological plausibility of the other proves a connected chain.",
    test:"Collate the earliest exact Arabic family-meal report variants and test whether their independently traced wording confers a continuing office.",
    further:[close("26:214")]
  },
  "context-26-215":{
    heading:"What does lowering the wing say about leadership?",
    count:"A singular imperative at word 1 governs the wing image at word 2, with a relative complement at word 3 and a Form VIII verb of following at word 4.",
    context:[["26:215", "The instruction concerns compassionate treatment of believing followers, not a bloodline roster.", 1], ["17:24", "The same singular imperative and wing image appear at word 1 concerning care for parents: a parallel ethical use with different recipients.", 1]],
    sunni:{text:"Ibn Kathīr balances the family warning with gentleness to believing followers. Bukhārī 4770 concerns the neighboring warning; it is not an account of the origin of this image.",sources:select("26:215",0,4)},
    shia:{text:"Nūr and al-Mīzān explain the metaphor of protective tenderness. Al-Amālī 29/1/73/10 attributes a later warning to al-Ṣādiq about prayer and intercession, via Umm Ḥamīda; the opening refers to a prior chain, with individual grading still open. It is an ethical comparison, not an explanation of the verse's occasion.",sources:select("26:215",1,2,3)},
    inference:"The metaphor expresses care in conduct. Both contexts identify who should receive it; neither establishes political authority from the image alone.",
    challenge:"Kinship and following can overlap but are not identical categories. Compassion does not imply exemption from accountability, and the later report cannot be used as an original revelation witness.",
    test:"Recover the missing preceding route and named assessment if using the later report; test the proposed leadership inference against the recipient clause.",
    further:[close("26:215")]
  },
  "context-53-4":{
    heading:"What does the passive verb qualify?",
    count:"Word 5 is a Form IV passive imperfect. The preceding indefinite revelation noun and restrictive construction carry the claim; the passive form does not identify the boundaries of every utterance.",
    context:[["53:4", "The noun at word 4 and passive verb at word 5 characterize the referenced communication as revelation.", 5], ["53:3", "Word 2 is an active imperfect verb of speaking, under negation and qualified by the expression concerning desire.", 2]],
    sunni:{text:"Ibn Kathīr affirms truthful communication; Abū Dāwūd 3646 attributes to ʿAbd Allāh ibn ʿAmr permission to write the Prophet's words. Muslim 2363 concerns practical advice and is relevant to the scope question, not a denial of revelation.",sources:select("53:4",0,4,5)},
    shia:{text:"Nūr applies the passage to prophetic designation in later reports. Al-Mīzān treats the revelation context and pronoun antecedents as central. Al-Kāfī 1/4/52/1 relates delegated authority using other verses; its English display contains an erroneous verse pointer and an expansion relative to Arabic, not evidence of deliberate change.",sources:select("53:4",1,2,3)},
    inference:"The passive verb affirms revealed communication; the referent and domain of that communication require contextual argument. It does not name ʿAlī in the Quranic clause.",
    challenge:"An interpretation of all mundane advice as recited revelation needs to account for Muslim 2363. A narrow recitation reading does not alone disprove other separately established prophetic authority.",
    test:"Compare the actual cited Arabic report clauses and graded designation evidence; separate delegated religious authority from the antecedent of the pronoun in 53:4.",
    further:[close("53:4")]
  },
  "thaqalayn":{
    heading:"What does repeating the command to obey distinguish?",
    count:"At 4:59:4 and :6 the two Form IV imperatives address the believers in the plural. Word 8 introduces the holders of authority by conjunction, without a third imperative. The relationship between objects is real, but the syntax alone does not state the conditions of their authority.",
    context:[["4:59", "The dispute clause at words 15–18 directs referral to God and the Messenger, rather than naming the holders of authority as a third destination.", 4], ["4:80", "Word 2 is a singular Form IV jussive in a conditional construction; the corresponding perfect at word 5 assigns obedience to the Messenger to obedience to God.", 2]],
    sunni:{text:"Ibn Kathīr relates the command to delegated leadership, including the military appointment attributed to Ibn ʿAbbās. Bukhārī 7145, via ʿAlī, describes a commander whose demand was refused and limits obedience to right conduct. The account is not a denial that lawful office has authority.",sources:select("4:59",0,4)},
    shia:{text:"Nūr and al-Mīzān infer protected authority from the coordination with the Messenger. Al-Kāfī 1/4/64/1 attributes the specific identification to al-Ṣādiq through Abū Baṣīr; al-Majlisī gives ṣaḥīḥ for both routes (Mirʾāt 3/213), al-Behbūdī ṣaḥīḥ (1/33–35). Both routes converge on Abū Baṣīr; the two grades are not independent transmissions.",sources:select("4:59",1,3,5)},
    inference:"The strongest Twelver reading distinguishes the authority named by 4:59 from an ordinary subordinate commander. That distinction needs the identification report; the repeated verb supplies a grammatical premise, not a named roster.",
    challenge:"The referral instruction and ʿAlī's report are genuine counterpressure against unconditional obedience to every officeholder. Conversely conditional delegated command need not exhaust the verse's referent.",
    test:"Test the classification of the holders of authority and the precise scope of the identification report against the full verse, not just the omitted repetition.",
    further:[close("4:59"),compare("obedience-scope","Compare holders of authority")]
  },
  "ghadir-khumm":{
    heading:"Does the command to convey specify the message's particular occasion?",
    count:"The singular Form II imperative at 5:67:3 is followed by a relative construction about what was revealed. At word 13 the corresponding perfect occurs in the negative conditional; seriousness of the duty is not an explicit name.",
    context:[["5:67", "The verse addresses the Messenger; words 14–18 connect conveying the message with divine protection.", 3], ["5:99", "The noun at word 5 is nominative in a restrictive statement of the Messenger's task. This general formulation is compatible with a specific proclamation.", 5]],
    sunni:{text:"Ibn Kathīr reads a comprehensive obligation. Bukhārī 4612 relates ʿĀʾishah rejecting concealment. Tirmidhī 3713 has the shorter mawlā statement, Darussalam ṣaḥīḥ; Shuʿbah is unsure whether the Companion was Abū Sarīḥah or Zayd ibn Arqam. It does not cite 5:67 or supply the longer precedence question.",sources:select("5:67",0,4,5)},
    shia:{text:"Nūr links the command to Ghadīr. Majmaʿ al-Bayān preserves alternative explanations. Al-Kāfī 1/4/64/4 attributes the linkage to al-Bāqir (Majlisī ḥasan, Mirʾāt 3/250; Behbūdī did not select it). The specific event and the completion claim are reported interpretation, not words inserted in the verse.",sources:select("5:67",1,3,6)},
    inference:"General and specific applicability can coexist. A Twelver reading can argue from the urgency plus a specific reported occasion, but the imperative alone cannot establish a succession announcement.",
    challenge:"The absence of a name does not disprove an occasion report. The short mawlā report does not independently establish the occasion of revelation.",
    test:"Locate an independently transmitted occasion account that actually connects 5:67 with the designation, distinguishing it from the report of the proclamation itself.",
    further:[close("5:67"),compare("mawla","Compare mawlā"),compare("context-5-99","Compare the noun of proclamation")]
  },
  "infallibility":{
    heading:"Which speech is denied to arise from desire?",
    count:"The active imperfect at 53:3:2 has a singular subject already described as the audience's companion. The negation concerns speaking from desire; word 2 of the next verse is a separate pronoun whose referent must be established.",
    context:[["53:3", "The complement is introduced by a preposition. The issue is the source of speech, not a predicate about every human act.", 2], ["53:4", "The passive Form IV imperfect at word 5 describes revelation, paired with the restrictive expression in that verse.", 5]],
    sunni:{text:"Ibn Kathīr reads the passage as truthful transmission. Abū Dāwūd 3646 has ʿAbd Allāh ibn ʿAmr's writing report. Muslim 2363 preserves a date-palm pollination account in its worldly-affairs chapter; the Arabic cites ʿĀʾishah and Anas through different lower routes converging at Ḥammād ibn Salamah.",sources:select("53:3",0,3,4)},
    shia:{text:"Nūr argues against attributing personal motive to prophetic pronouncements and relates the matter to designation. Al-Mīzān narrows the seemingly general language by the setting of revelation and religious invitation. These are separate exegeses, not three new chains for one report.",sources:select("53:3",1,2)},
    inference:"The negative and restrictive constructions support reliable conveyance of revelation. An extension to all binding religious direction needs an argument about the referent and nature of the speech.",
    challenge:"The worldly-advice account is contrary evidence to unrestricted interpretation of all speech. It is not a report that the Quranic proclamation comes from desire.",
    test:"Compare independent evidence on religious instructions with the relevant worldly-advice accounts, including the exact scope of the pronoun in 53:4.",
    further:[close("53:3"),compare("context-53-4","Compare the passive description of revelation")]
  },
  "occultation":{
    heading:"Who are the oppressed in the promise of reversal?",
    count:"At 28:5:6 the Form X perfect is passive and plural; at 28:4:9 the same stem is active, singular and imperfect. The first names those subjected to oppression; the other describes the oppressor's conduct.",
    context:[["28:5", "The relative clause identifies the recipients of the promised reversal through their condition; it does not supply their proper names.", 6], ["28:4", "The immediately prior clause describes Pharaoh weakening one group of the people. The historical context anchors the passive form.", 9]],
    sunni:{text:"Ibn Kathīr identifies the recipients with Israel in the story of Mūsā and understands the reversal in that history. The Arabic commentary cites analogous passages about their inheritance.",sources:select("28:5",0,5)},
    shia:{text:"Nūr extends the pattern to later restoration under al-Mahdī. Al-Mīzān differentiates narrative reference and later application (jary). Al-Ṭūsī, Ghayba 27/1/28/14 (no. 143), attributes an Ahlul Bayt application to ʿAlī through a named family route with intermediate narrators; no individual named grade is displayed.",sources:select("28:5",1,2,4)},
    inference:"The historical referent and later application are distinct. A promised reversal may offer a pattern for interpreting the Qāʾim reports; the name and chronology of the Qāʾim must come from additional evidence.",
    challenge:"The grammatical contrast with 28:4 supports a concrete historical audience. A report about later fulfilment need not deny it; the passive plural itself establishes no modern date.",
    test:"Collate the report's complete route, names and critics and compare its specific application with the immediately surrounding Moses narrative.",
    further:[close("28:5"),compare("context-28-4","Compare the active oppression verb")]
  },
  "context-20-30":{
    heading:"Does the identification of Aaron transfer kinship or responsibility?",
    count:"The accusative noun at 20:30:2 has a first-person possessive suffix. Aaron is named by the preceding word; the petition identifies a specific person, not simply an office.",
    context:[["20:30", "The two-word specification names Aaron and his relationship to Moses.", 2], ["20:29", "Word 3 is an indefinite accusative noun naming a requested minister. The following named person answers who should assist.", 3]],
    sunni:{text:"Ibn Kathīr recounts the benefit Moses sought for his brother, including prophethood. Bukhārī 4416 and Muslim 2404a give the comparison to ʿAlī, with the exclusion of subsequent prophethood; both report through Saʿd, not two independent Companion witnesses.",sources:select("20:30",0,3,4)},
    shia:{text:"Nūr and al-Mīzān explain the requested named assistant and wider mission. Al-Ṣadūq, Maʿānī al-akhbār 28/1/30/1, records Jābir's explicit succession interpretation through Abū Hārūn; no named individual grade is displayed. That is an attributed interpretation of the rank report.",sources:[...select("20:30",1,2),["Al-Ṣadūq · Maʿānī al-akhbār · 28/1/30/1", "https://thaqalayn.com/hadith/28/1/30/1"]]},
    inference:"The Prophet's reported analogy transfers a relationship of rank while expressly excluding prophethood. Literal brotherhood is not conveyed by the comparison. The extent of delegated rank still requires evidence.",
    challenge:"Aaron's named kinship in the original prayer and the temporary setting of the rank report are serious limits to an automatic transfer of every property of the analogy.",
    test:"Verify the Jābir attribution and examine whether the reported wording and independent context establish rank beyond the Prophet's absence.",
    further:[close("20:30"),compare("manzilah","Compare the minister and rank report"),compare("context-20-32","Compare sharing the task")]
  },
  "context-20-32":{
    heading:"What is the difference between sharing a task and replacing someone?",
    count:"The Form IV imperative at 20:32:1 is a petition addressed to God with Aaron as singular object. The task belongs to the speaker; participation is not expressed as removal of the principal.",
    context:[["20:32", "The imperative asks for participation in Moses' affair, following the request to strengthen him.", 1], ["7:142", "Word 16 is a distinct singular imperative with a first-person object (act in my place). The surrounding passage explicitly concerns Moses' absence.", 16]],
    sunni:{text:"Ibn Kathīr interprets participation as counsel and recognizes the commission of both prophets. Muslim 2404a and Bukhārī 4416 preserve Saʿd's report with the prophethood exception; Bukhārī locates the comparison in the Tabūk setting.",sources:select("20:32",0,3,4)},
    shia:{text:"Nūr situates the participation within mission and responsibility. Al-Mīzān distinguishes the receiving of revelation from its authoritative conveyance, and disputes al-Ālūsī's reduction to ordinary guidance while setting the succession question aside. The Maʿānī 28/1/30/1 Jābir interpretation makes the extension explicit but remains individually ungraded here.",sources:[...select("20:32",1,2),["Al-Ṣadūq · Maʿānī al-akhbār · 28/1/30/1", "https://thaqalayn.com/hadith/28/1/30/1"]]},
    inference:"Sharing while the principal is present and representation during absence describe different functions. The Twelver argument needs a further premise to extend both to a permanent succession after death.",
    challenge:"Neither imperative says what happens when Moses dies. A report comparing ranks cannot be used to restore the prophethood that it expressly excludes.",
    test:"Identify a reliable report that states whether the analogy extends beyond deputation and what kind of binding authority is intended.",
    further:[close("20:32"),compare("manzilah","Compare the minister"),compare("context-20-30","Compare Aaron's identity")]
  },
  "context-3-59":{
    heading:"What can an analogy establish without equating every attribute?",
    count:"At 3:59:6 the comparison particle attaches to a genitive noun. Context names Adam as the comparison case for Jesus; the relation is similarity in the relevant respect rather than identity.",
    context:[["3:59", "The following account of Adam's creation supplies a counterexample to an inference from unusual birth.", 6], ["3:61", "Word 17 instead coordinates a possessed plural noun referring to ourselves in a reciprocal summons. This is not the comparison particle in 3:59.", 17]],
    sunni:{text:"Ibn Kathīr argues that Adam's creation undermines an inference to divinity from a fatherless birth. Muslim 2404d concerns those called in response to the adjacent Mubahilah verse; it is not an independent account of Adam's creation.",sources:[...select("3:59",0,2),["Ṣaḥīḥ Muslim · 2404d · Book 44 report 50", "https://sunnah.com/muslim/44/50"]]},
    shia:{text:"Nūr and Majmaʿ al-Bayān explain the reasoning from Adam to Jesus. ʿUyūn 12/1/16/1 attributes rejection of exaggerated claims to al-Riḍā in a theological discussion; no named individual grade is displayed. The reported discussion is not a report that ʿAlī is identified with Jesus or Adam.",sources:select("3:59",1,4,5)},
    inference:"The relevant feature of an analogy must be specified. The Mubahilah argument about high status may draw on the participants named by a report without equating persons in every respect.",
    challenge:"Comparison in one respect does not establish universal equivalence. The two verses have different grammatical constructions and rhetorical purposes.",
    test:"Test a proposed shared predicate against the actual context and the wording of independent participant reports, without assuming that everything about one analogous person transfers.",
    further:[close("3:59"),compare("mubahilah","Compare anfusanā"),compare("context-3-64","Compare the common terms")]
  },
  "context-3-64":{
    heading:"What is common in the invitation, and what remains disputed?",
    count:"The adjective at 3:64:7 is indefinite and genitive, describing the preceding term to which the scriptural communities are invited. The subsequent clauses specify its content; equivalence of all doctrines does not follow.",
    context:[["3:64", "The content concerns exclusive worship and rejection of taking one another as lords. The adjective describes a common proposition.", 7], ["3:61", "The possessed plural at word 17 belongs to a separate reciprocal summons. It is not a description of the shared term.", 17]],
    sunni:{text:"Ibn Kathīr includes explanations concerning impermissible obedience and submission to others. Bukhārī 7 attributes a letter containing 3:64 to the Prophet through the Heraclius account; the statement of the common term has a different setting from the Mubahilah invitation.",sources:select("3:64",0,5)},
    shia:{text:"Nūr and Majmaʿ al-Bayān treat the appeal as a shared monotheistic basis; Majmaʿ relates it to 9:31. Kāfī 1/2/18/1 and 3 interpret 9:31 through al-Ṣādiq via Abū Baṣīr. Majlisī ḥasan (1/183) and unknown resembling ṣaḥīḥ (1/185) respectively; Behbūdī ṣaḥīḥ for both (1/7–8). They share the lower witness, and neither is a direct gloss of the adjective.",sources:select("3:64",1,4,7,8)},
    inference:"Common terms invite agreement on a specific criterion. That gives a test for claims of office: authority cannot legitimately reverse divine instruction.",
    challenge:"The verse does not classify every difference of interpretation as taking a human as a lord. Shared premises do not decide the succession dispute.",
    test:"Identify exactly which religious direction contradicts revelation, and distinguish the report about 9:31 from a separate historical interpretation of 3:64.",
    further:[close("3:64"),compare("context-3-59","Compare the analogy"),compare("mubahilah","Compare the reciprocal invitation")]
  },
  "context-33-32":{
    heading:"Who is addressed before the purification clause?",
    count:"At 33:32:1 the prefixed vocative introduces an accusative feminine plural; the following noun specifies the Prophet. In the next verse the purification verb has a masculine plural object at word 24. Gender and audience should be distinguished from an exclusive membership list.",
    context:[["33:32", "The explicit address imposes conduct requirements on the wives, with distinction qualified by piety.", 1], ["33:33", "Word 24 is a Form II subjunctive with a second-person masculine plural object. The change is meaningful but grammatically permits a mixed group.", 24]],
    sunni:{text:"Ibn Kathīr includes wives from the surrounding address and also the relatives of the cloak. Muslim 2424 from ʿĀʾishah reports the four under the cloak; Tirmidhī 3787 relates ʿUmar ibn Abī Salamah's account in Umm Salamah's home (compiler gharīb from this route; Darussalam ṣaḥīḥ). Neither explicitly excludes all other household usages.",sources:select("33:32",0,3,4)},
    shia:{text:"Nūr and Majmaʿ distinguish conditional merit from purification, with a more restricted application of the latter. Kāfī 1/4/64/1 includes the Umm Salamah exchange in an account via Abū Baṣīr from al-Ṣādiq; Majlisī ṣaḥīḥ in both routes (3/213), Behbūdī ṣaḥīḥ (1/33–35). This is not another independent eyewitness account from Umm Salamah.",sources:[...select("33:32",1,2),["Al-Kulaynī · al-Kāfī · 1/4/64/1 · Mirʾāt 3/213", "https://thaqalayn.com/hadith/1/4/64/1"]]},
    inference:"Distinct addressees can occur within one sequence. The change strengthens a reading in which the cloak gathering has special scope, when combined with the specific reports.",
    challenge:"Masculine plural alone cannot prove exclusion of all wives. The explicit preceding address must not be erased, nor the special cloak identification lost.",
    test:"Compare the actual replies to Umm Salamah and the precise grammatical boundaries of the purification clause, without carrying ordinary household usage into every technical claim.",
    further:[close("33:32"),compare("purification","Compare the household expression"),compare("context-33-34","Compare the return to the feminine plural")]
  },
  "context-33-34":{
    heading:"What does the resumed feminine command establish?",
    count:"The first word of 33:34 is a feminine plural imperative with a prefixed conjunction. It returns to the audience explicitly addressed in 33:32. This establishes the framing address, not an automatic identification of every intervening pronoun.",
    context:[["33:34", "The command concerns what is recited in the wives' homes; remembrance and transmission are the stated responsibilities.", 1], ["33:32", "The first word names the addressees through a feminine plural noun following a vocative.", 1], ["33:33", "The purification verb at word 24 has a masculine plural object before the feminine command resumes.", 24]],
    sunni:{text:"Ibn Kathīr reads the remembrance instruction with Quran and Sunna and argues from the surrounding wives' context for inclusion. Tirmidhī 3787 and Muslim 2424 contain distinct named witnesses for the cloak, not independent direct commentaries on 33:34.",sources:select("33:34",0,3,4)},
    shia:{text:"Nūr discusses remembrance of recited revelation and the meaning of wisdom; Majmaʿ recognizes the resumed address. Kāfī 1/4/64/1 applies the preceding purification clause to the specific family in its transmitted identification. Its grades concern that report, not a direct report of the meaning of 33:34.",sources:[...select("33:34",1,2),["Al-Kulaynī · al-Kāfī · 1/4/64/1 · Mirʾāt 3/213", "https://thaqalayn.com/hadith/1/4/64/1"]]},
    inference:"Read the two questions separately: the wives are told to remember revelation; the scope of the purification clause is argued from the shift and reported gathering. One does not cancel the other.",
    challenge:"A returned audience is evidence of context, but does not establish that there was no intervening change. The special gathering does not remove the wives' independent instruction.",
    test:"Collate direct reports on the purification passage separately from evidence about remembering revelation at home.",
    further:[close("33:34"),compare("purification","Compare the purification expression"),compare("context-33-32","Compare the initial feminine address")]
  },
  "context-33-6":{
    heading:"Does a maternal title carry every consequence of literal descent?",
    count:"At 33:6:7 the nominative feminine plural noun bears a third-person plural possessive suffix. The preceding subject is the Prophet's wives and the possessors are the believers; the title is expressed relationally.",
    context:[["33:6", "The statement joins prophetic precedence, maternal status and the priority of relatives in the divine decree. Each clause has its own function.", 7], ["4:23", "Word 3 is the same feminine plural noun with a second-person plural suffix, in a list of prohibited family relationships. Similar morphology does not make the relationships identical.", 3]],
    sunni:{text:"Ibn Kathīr limits the maternal designation to honor and marriage prohibition, not ordinary genealogical consequences. Bukhārī 4781 from Abū Hurayrah expressly cites the precedence clause with responsibility for debt and dependants, rather than maternal status.",sources:select("33:6",0,4)},
    shia:{text:"Nūr and Majmaʿ interpret the Prophet's precedence and its authority implications. Kāfī 1/4/64/1 later cites this verse's kinship clause about the transfer of the Imamate. Neither that citation nor the Ghadīr argument in Majmaʿ makes the maternal title an office of succession.",sources:[...select("33:6",1,3),["Al-Kulaynī · al-Kāfī · 1/4/64/1 · kinship clause and succession", "https://thaqalayn.com/hadith/1/4/64/1"]]},
    inference:"The same noun can denote a legally defined relationship rather than biological descent. Honor, prohibition and authority are separable claims.",
    challenge:"The maternal designation should not be ignored, but its use does not extend every consequence of 4:23 to every relative of a wife. The report on precedence does not itself establish the extent of maternal rights.",
    test:"Determine the precise consequence claimed and find a text expressly applying it to this designated relationship.",
    further:[close("33:6"),compare("context-33-32","Compare the wives' address")]
  },
  "context-4-7":{
    heading:"Does entitlement to a share determine what belongs to the estate?",
    count:"The indefinite nominative noun occurs at 4:7:2 and :8 for men and women respectively; at word 18 its accusative recurrence emphasizes an assigned portion. The symmetry establishes entitlement without enumerating every asset or fraction.",
    context:[["4:7", "The two named classes receive a share of property left by relatives, whether little or much; the final phrase describes the portion as prescribed.", 2], ["4:11", "Word 7 is a genitive noun of portion (ḥaẓẓ, a different root). Its numerical comparison specifies allocations among the children, not proof that a disputed asset entered the estate.", 7]],
    sunni:{text:"Ibn Kathīr explains the entitlement in contrast to exclusions of women and minors. Bukhārī 4240–4241, via ʿĀʾishah through ʿUrwah, reports Fāṭimah's request and Abū Bakr's claimed prophetic charity exception. This one narrative contains both the dispute and refusal.",sources:select("4:7",0,3)},
    shia:{text:"Nūr stresses prohibition of excluding women. Majmaʿ expressly argues that the general wording includes prophets. Kāfī 7/2/12/1 via Zurārah from al-Bāqir distinguishes ʿAlī's inheritance of knowledge from Fāṭimah's inheritance of belongings; Majlisī ḥasan (Mirʾāt 3/132), Behbūdī did not select it.",sources:select("4:7",1,2,4)},
    inference:"The Quranic entitlement is a substantive premise for the Twelver case, but general eligibility and the specific charity exception must be compared. Evidence of a prior gift is a separate title claim.",
    challenge:"The reported exception is the strongest counterclaim; its presence in one collection does not establish consensus. The noun alone cannot prove prior ownership, gift or the exact asset in dispute.",
    test:"Test the exception's wording, transmission and compatibility with the Quranic rule, and independently document whether the claimed land was a prior gift or an estate asset.",
    further:[close("4:7"),compare("fadak","Compare Solomon and Fadak"),compare("context-19-6","Compare Zechariah's inheritance")]
  },
 "context-5-13":{
  heading:"Does covenant breach identify every member of a later community?",
  count:"At 5:13:2 naqḍihim is a genitive verbal noun with a third-person plural possessive suffix; the covenant is its accusative complement at word 3.",
  context:[["5:13", "The causal preposition introduces the breach, followed by consequences and an explicit exception. The act of breach is not the same as the community's name.", 2], ["5:12", "The preceding passage states the covenant's conditions and the appointment of twelve representatives. The number alone does not identify anyone in a later community."]],
  sunni:{text:"Ibn Kathīr reads breach as the cause of deprivation from guidance, and discusses distortion of meaning. Bukhārī 3456, from Abū Saʿīd, warns of imitation of earlier communities without identifying a later party or citing 5:13.",sources:select("5:13",0,3)},
  shia:{text:"Nūr develops the warning against broken obligations; al-Mīzān distinguishes changes of interpretation from changes to wording. Al-Khiṣāl 10/4/91/1 attributes an obligation to fulfil commitments to al-Ṣādiq via al-Ḥusayn ibn Muṣʿab, not a narrative of the same breach. No individual named grade is established.",sources:select("5:13",1,2,4)},
  inference:"The genitive verbal noun assigns responsibility for an act; the exception prevents turning that act into an inherent property of every member of a group.",
  challenge:"An analogy about keeping covenants cannot, by itself, identify a successor or prove particular textual changes.",
  test:"Identify a particular commitment, the persons bound by it, and a dated, sourced account of its alleged violation; assess any edition difference separately.",
  further:[close("5:13")]
 },
 "context-5-3":{
  heading:"What is completed, and how is its day identified?",
  count:"At 5:3:41 akmaltu is a first-person singular Form IV perfect, with religion as its object at word 43. The next first-person perfect at word 44 concerns the favor, not a second date.",
  context:[["5:3", "The time adverb at word 40 accompanies the completion statement. It establishes a day without naming it.", 41], ["5:3", "At word 44 atmamtu introduces a parallel but distinct object: the divine favor.", 44], ["5:67", "The command to convey at word 3 is imperative, not a past-tense statement of completion.", 3]],
  sunni:{text:"Ibn Kathīr explains sufficiency of religion and relates the ʿArafah account. Bukhārī 45 reports ʿUmar via Ṭāriq ibn Shihāb; it identifies the day and place. That locator must remain visible as contrary evidence to a sole Ghadīr occasion.",sources:select("5:3",0,4)},
  shia:{text:"Nūr and Majmaʿ discuss completion in relation to leadership. Kāfī 1/4/64/4 reports the Ghadīr connection via al-Bāqir, with Abū al-Jārūd expressly excepted from agreement about this clause. Majlisī ḥasan (Mirʾāt 3/250), Behbūdī not selected.",sources:select("5:3",1,3,5)},
  inference:"The perfected object is religion, while the historical date and nature of the culminating act must come from contextual evidence, not the verbal stem.",
  challenge:"Tirmidhī 3713 gives the mawlā formula but not the completion clause; the wording cannot be treated as confirmation of that date.",
  test:"Find independent early evidence specifying whether the clause was first revealed, repeated or recited at each claimed occasion.",
  further:[close("5:3")]
 },
 "context-5-56":{
  heading:"What follows from the conditional verb of allegiance?",
  count:"At 5:56:2 yatawalla is a singular third-person Form V imperfect in the jussive, governed by conditional man. Its objects follow in words 3–5.",
  context:[["5:56", "The consequence names God's party as prevailing. This is a conditional assurance, not a list of people authorized to govern.", 2], ["5:55", "The previous verse gives a related but different noun, walī, and a description of believers. Verb and noun should not be assigned identical legal functions merely because they share a root."]],
  sunni:{text:"Ibn Kathīr connects the promise with the faithful and 58:22. Tirmidhī 3713 (compiler ḥasan gharīb, Darussalam ṣaḥīḥ) relates the Ghadīr formula without reciting this conditional or identifying a ring-giving occasion.",sources:select("5:56",0,2)},
  shia:{text:"Nūr reads the collective expression institutionally; Majmaʿ explains the conditional in terms of obedience and mutual assistance. Kāfī 1/4/64/4 connects 5:55 to Ghadīr, not an explicit citation of 5:56; Majlisī ḥasan (3/250).",sources:select("5:56",1,4,3)},
  inference:"The verb establishes a relationship and the clause specifies its consequence. The identification and scope of leadership are additional premises.",
  challenge:"The collective reading is compatible with a particular instance but the verb alone cannot make that example exclusive.",
  test:"Evaluate evidence specifying which person the preceding verse designates, and the actual obligations stated for those who take that person as walī.",
  further:[close("5:56")]
 },
 "context-69-44":{
  heading:"Is the perfect verb evidence that fabrication occurred?",
  count:"At 69:44:2 taqawwala is a third-person singular Form V perfect after hypothetical law. The emphatic prefix in the following response identifies the consequence.",
  context:[["69:44", "The object is some sayings falsely attributed to God. The syntax makes the act conditional, not an assertion.", 2], ["69:45", "The first word introduces the consequence emphatically; it does not convert the condition into a past event.", 1]],
  sunni:{text:"Ibn Kathīr explains the hypothetical as adding to divine speech. Bukhārī 107 relates al-Zubayr's caution against attributing a false saying to the Prophet; the Arabic does not expressly contain the adverb supplied parenthetically in the English rendering.",sources:select("69:44",0,3)},
  shia:{text:"Nūr and al-Mīzān discuss the conditional concerning the commissioned messenger. Al-Nuʿmānī 22/2/4/10 ascribes categories of transmitters to ʿAlī, including wilful fabrication, but the displayed entry has an abbreviated route and no established separate grade.",sources:select("69:44",1,2,4)},
  inference:"The perfect inside this hypothetical does not report a historical act. False ascription to God and false ascription to the Prophet are related ethical concerns but different claims.",
  challenge:"A later report differing in wording is not automatically a fabrication, and death is not established here as a universal test of every claimant.",
  test:"Compare identified original editions and transmission routes before asserting any specific alteration or intentional fabrication.",
  further:[close("69:44")]
 },
 "context-7-142":{
  heading:"What does a command to take another's place establish?",
  count:"At 7:142:16 ukhlufnī is a singular second-person imperative with a first-person singular object. The following prepositional phrase delimits its immediate community.",
  context:[["7:142", "Moses names Aaron as recipient and pairs the command with reform at word 19. The preceding forty-night term supplies the immediate setting.", 16], ["7:142", "The separate Form IV imperative aṣliḥ at word 19 shows that representation entails a concrete task, rather than only an honorific.", 19], ["20:32", "The prayer for sharing in Moses' affair belongs to the earlier commission."]],
  sunni:{text:"Ibn Kathīr explains Moses' appointment of Aaron for the absence. Bukhārī 4416 and Muslim 2404a transmit the Manzilah comparison through Saʿd (different lower routes but shared Companion); the first states the Tabuk setting and the report excludes later prophethood.",sources:select("7:142",0,4,5)},
  shia:{text:"Nūr extends the comparison to other occasions and argues for the wider position of ʿAlī; al-Mīzān's focal verse explanation concerns reform during Moses' absence. Ṣadūq Amālī 32/8 attributes a rank report to al-Bāqir through Muḥammad ibn Muslim without an individual named grade established here.",sources:select("7:142",1,2,6)},
  inference:"The imperative proves genuine deputation, not merely brotherhood. Its duration and transfer to a new historical setting are distinct questions.",
  challenge:"The explicit temporary period does not by itself establish succession after death; the report-based analogy needs a supported account of scope.",
  test:"Compare independently transmitted settings and any wording expressly extending deputation beyond the original absence.",
  further:[close("7:142")]
 },
 "prophetic-choice":{
  heading:"Does a noun of authority define which affairs are open to consultation?",
  count:"At 4:59:9 al-amri is genitive following the possessors of authority. The same lexical family occurs at 42:38:6 as a nominative noun with a plural possessive suffix.",
  context:[["4:59", "The genitive noun specifies the domain of authority. The following dispute clause directs referral to God and the Messenger.", 9], ["42:38", "The nominative subject amruhum has a different grammatical relation: consultation is predicated of the believers' affair.", 6]],
  sunni:{text:"Ibn Kathīr discusses those holding delegated command and limits obedience by the revelation. Bukhārī 7145 from ʿAlī reports a limit on obedience in a commander episode: delegated power is not absolute permission.",sources:select("4:59",0,4)},
  shia:{text:"Nūr treats the absence of a new verb before those in authority as significant and identifies them with the household. Kāfī 1/4/64/1 through Abū Baṣīr from al-Ṣādiq supplies a specific identification, with Majlisī ṣaḥīḥ (3/213) and Behbūdī ṣaḥīḥ; the two routes converge on that witness.",sources:select("4:59",2,3,5)},
  inference:"The noun describes authority without naming its possessors. The Twelver restriction on consultation about divine appointments requires the premise of an actual appointment.",
  challenge:"The referral clause and the commander report challenge obedience that would contradict revelation; those premises do not themselves settle which persons have protected authority.",
  test:"Establish a reliable explicit designation and its scope separately from the command to consult about shared decisions.",
  further:[close("4:59")]
 },
 "prayer-leadership":{
  heading:"Does leadership of this prayer convey another office?",
  count:"At 4:102:6 al-ṣalāta is an accusative noun, object of the preceding Form IV verb; the result clause prescribes how a group is to participate.",
  context:[["4:102", "The prayer is the identified object of the arrangement. The following result clause allocates conduct to the group.", 6], ["4:101", "The adjacent passage uses the subjunctive verb taqṣurū at word 9 in a concession about shortening prayer while traveling.", 9], ["42:38", "The same prayer noun follows the plural verb establishing prayer, before the separate consultation clause.", 5]],
  sunni:{text:"Ibn Kathīr treats the verse as ritual guidance in danger, citing differing procedures. Bukhārī 942 from Ibn ʿUmar is a particular account of such prayer, not a succession designation.",sources:select("4:102",0,3)},
  shia:{text:"Nūr and al-Mīzān likewise discuss the practical prayer arrangement. Tahdhīb 43/2/7/10 (vol. 3 p. 333) treats a distinct ritual case; it is not the same eyewitness report and the individual grade has not been established.",sources:select("4:102",1,2,4)},
  inference:"The specified responsibility is leadership of prayer. Its historical use can evidence trust, but no transfer of governmental or spiritual authority is stated by the noun.",
  challenge:"A later prayer-leadership episode during an illness requires separate evaluation. The general ritual rule does not supply the intended meaning of that event.",
  test:"Locate a contemporaneous report explicitly linking the prayer assignment to a further office and assess contrary accounts.",
  further:[close("4:102")]
 },
 "mawla-meaning":{
  heading:"What does the command to convey tell us about the reported title?",
  count:"At 5:67:3 balligh is a second-person singular Form II imperative, followed by a relative pronoun. Mawlā is from a different root and is not a word in this verse.",
  context:[["5:67", "The command concerns what was sent down to the Messenger; the next clause specifies the gravity of non-delivery without naming the message's disputed occasion.", 3], ["5:56", "The conditional Form V verb at word 2 belongs to the root of walī, not the root of conveying.", 2], ["33:6", "The Prophet's precedence and kinship clause are different relations; one cannot transfer all their legal effects to a noun in a report."]],
  sunni:{text:"Ibn Kathīr takes the command as the duty to convey all revelation; Bukhārī 4612 attributes rejection of concealment to ʿĀʾishah. Tirmidhī 3713 transmits the mawlā declaration, with compiler ḥasan gharīb and Darussalam ṣaḥīḥ, but does not quote 5:67.",sources:select("5:67",0,4,5)},
  shia:{text:"Nūr and Majmaʿ consider the Ghadīr interpretation. Kāfī 1/4/64/4 through al-Bāqir reports a connection between the command and Ghadīr (Majlisī ḥasan, 3/250); that is the reported bridge, not a grammatical meaning of balligh.",sources:select("5:67",1,3,6)},
  inference:"A serious instruction to convey supports the importance of whatever was conveyed. Establishing the exact content and its political consequences requires the report and its own contexts.",
  challenge:"General conveyance and a particular proclamation can coexist. A report not quoting the verse is not independent evidence of the verse's revelation setting.",
  test:"Seek a securely transmitted connection with the exact clause and a fuller Ghadīr wording identifying the authority meant by mawlā.",
  further:[close("5:67")]
 },
 "two-trusts-words":{
  heading:"Does holding fast name the objects in every version of the two trusts?",
  count:"At 3:103:1 wa-iʿtaṣimū is a plural second-person Form VIII imperative. At 3:101:11 yaʿtaṣim is the same form in a singular jussive condition.",
  context:[["3:103", "The prepositional complement names God's rope and the plural is followed by a prohibition of division. No named family is explicit in the command itself.", 1], ["3:101", "The same stem refers to holding to God and being guided. This establishes broader usage without requiring all applications of rope to be interchangeable.", 11]],
  sunni:{text:"Ibn Kathīr relates the rope to covenant and Quran. Tirmidhī 3788 contains the Book-as-rope description and household; Muslim 2408a through Yazīd ibn Ḥayyān from Zayd urges adherence to the Book and reminds about the household in distinct wording.",sources:select("3:103",0,5,6)},
  shia:{text:"Nūr and al-Mīzān connect communal unity to Book and household readings. Al-Nuʿmānī 22/2/2/1 attributes an explicit application of 3:103 and 3:112 to a successor through Jābir, without an individual named grade established. Kāmil 24/2/14/10 has a bracketed rope phrase absent in the conclusion of al-Qayyūmī p. 116.",sources:select("3:103",1,4,7,8)},
  inference:"The imperative defines the act of adherence; the report must supply the precise objects and relation. Distinct instructions should not be silently merged.",
  challenge:"A shared Book-and-household theme is not identical wording and does not establish the identity or office of every later person.",
  test:"Collate the exact verbs, objects, shared lower transmitters and edition variants, preserving the difference between a direct verse gloss and a later application.",
  further:[close("3:103")]
 },
 "household-heirs":{
  heading:"What does priority of kin establish about inheritance and office?",
  count:"At 33:6:9 al-arḥāmi is a genitive plural governed by the possessors of relationship. The matching phrase has the same grammatical case at 8:75:11.",
  context:[["33:6", "The kinship clause follows the precedence and maternal-title statements. The repeated comparative does not make those relations identical.", 9], ["8:75", "The same noun with the same genitive case is used in a statement about relatives' precedence in the divine decree, after discussing the community.", 11]],
  sunni:{text:"Ibn Kathīr explains replacement of inheritance by brotherhood with inheritance through relatives. Bukhārī 4781 via Abū Hurayra cites the earlier prophetic precedence in a debt and dependant setting, not the transfer of spiritual authority at the end of the verse.",sources:select("33:6",0,4)},
  shia:{text:"Nūr and Majmaʿ distinguish prophetic precedence from other relationships. Kāfī 1/4/64/1 later invokes the kinship clause in its account of Imamate (Majlisī ṣaḥīḥ, 3/213), a transmitted application. The words of 33:6 alone do not identify a later Imam.",sources:[...select("33:6",1,3),["Al-Kulaynī · al-Kāfī · 1/4/64/1 · kinship clause", "https://thaqalayn.com/hadith/1/4/64/1"]]},
  inference:"The Quran gives kinship real legal significance. Applying this priority to a divinely appointed office requires the report-based bridge and its own transmission evidence.",
  challenge:"Distinguish succession to property, obligations toward the family, and an office requiring appointment; they cannot be inferred from a shared noun.",
  test:"Check the report's explicit transition from kinship to Imamate and compare independent evidence identifying the office and recipient.",
  further:[close("33:6")]
 },
 "delegation-rank":{
  heading:"Does the reciprocal summons establish identical offices?",
  count:"At 3:61:17 wa-anfusanā is an accusative plural with first-person plural possessive suffix. At word 18 the corresponding object changes to the second-person plural possessive suffix.",
  context:[["3:61", "The parallel objects belong to the plural summons. The coordinated categories identify distinct forms of representation, not a statement that each person holds the same office.", 17], ["3:61", "Wa-anfusakum mirrors the construction for the opposing side. Its grammar permits more than one participant.", 18]],
  sunni:{text:"The fuller Arabic Ibn Kathīr transmits the Jābir gloss including both the Prophet and ʿAlī but prefers the mursal route via al-Shaʿbī. Muslim 2404d and Tirmidhī 2999 supply Saʿd's participant list through the same lower chain; they do not give a grammatical categorization.",sources:select("3:61",4,2,7)},
  shia:{text:"Nūr and Majmaʿ assign ʿAlī to the selves category and argue for unique rank. Ṣadūq's Amālī 79/1 and ʿUyūn 11/2/23/1 preserve an argument attributed to al-Riḍā via al-Rayyān ibn al-Ṣalt, not independent eyewitness narratives of the encounter.",sources:select("3:61",1,6,3,8)},
  inference:"The selection is weighty evidence of representation because the sons and women categories are separately occupied. This is not linguistic proof of equality in every office.",
  challenge:"The counterpart on the opposite side demonstrates the flexibility of collective grammar; the specific participant list matters more than a bare plural.",
  test:"Establish the Jābir gloss's transmission and a separately reliable statement explicitly defining the governing implication of the Prophet's selection.",
  further:[close("3:61")]
 },
 "pledge-kinship":{
  heading:"Whose affairs are described as consultation?",
  count:"At 42:38:6 wa-amruhum is nominative with a plural possessive suffix. The predicate at word 7 is another nominative noun; the following location adverb at word 8 concerns those taking part.",
  context:[["42:38", "The clause describes consultation amid a list of communal virtues. Its grammar specifies a relationship to a group but does not enumerate participants in a particular pledge.", 6], ["4:59", "The same lexical family is genitive at word 9 in a phrase about holders of authority, not a statement about how they are selected.", 9], ["33:6", "The kinship clause is a distinct priority, not a voting procedure."]],
  sunni:{text:"Ibn Kathīr illustrates consultation with the historical council choosing ʿUthmān. Bukhārī 7207 records al-Miswar's account of that selection via Ḥumayd and al-Zuhrī; it describes historical practice and does not itself cite the verse as an electoral rule.",sources:select("42:38",0,3)},
  shia:{text:"Nūr separates consultation in shared administration from divinely determined matters. Nahj letter 6 invokes communal agreement in an argument to Muʿāwiyah; the contextual limitation in the modern editorial note is not stated in the letter. Kāfī 1/4/60/2 relates divine covenant and converges at ʿAmr ibn al-Ashʿath, not selected by Behbūdī.",sources:select("42:38",1,4,5)},
  inference:"The plural suffix gives a communal scope; it does not resolve who could take part in a given historical process, or whether that process confers spiritual authority.",
  challenge:"The letter is evidence against excluding every role for public recognition, but it is not a complete constitution. Its early transmission still needs collation.",
  test:"Evaluate arguments about eligibility, selection and prior appointment separately, with dated evidence for each claimed event.",
  further:[close("42:38")]
 },
 "aaron-exception":{
  heading:"What is left of the analogy when prophethood is expressly excluded?",
  count:"Ukhlufnī at 7:142:16 is a singular imperative with the speaker as its object; wa-aṣliḥ at word 19 is a separate Form IV imperative.",
  context:[["7:142","The addressed man is Aaron. The prepositional phrase identifies the people among whom he is to act; the other commands describe his task.",16],["7:142","The reform command supplies substance to the temporary representation, not another office.",19],["20:30","The brother is named in Moses' earlier request for assistance. The relationship and the commission are distinguishable."]],
  sunni:{text:"Ibn Kathīr reads the commission during Moses' forty-night absence. Bukhārī 4416 specifies Tabuk for the Manzilah comparison while Muslim 2404a lacks that event detail. Both routes terminate at Saʿd ibn Abī Waqqāṣ, not two independent Companion witnesses.",sources:select("7:142",0,4,5)},
  shia:{text:"Nūr argues from the explicitly excluded prophethood to the other ranks of Aaron. Amālī 32/8 attributes a further rank pronouncement to al-Bāqir through Muḥammad ibn Muslim in a different narrative; the individual grade remains unverified. Al-Mīzān describes the real duty of reform during absence.",sources:select("7:142",1,2,6)},
  inference:"The exception is in the later hadith, not the Quran command. A non-prophetic deputyship is substantial, but its duration must be argued from the evidence rather than read into the imperative.",
  challenge:"The Tabuk setting gives one clear application; it does not eliminate other settings if independently established. Conversely, the analogy cannot silently override the chronology of Moses and Aaron.",
  test:"A separately transmitted statement of continuing authority after the Prophet would address the disputed extension.",
  further:[close("7:142"),compare("context-7-142","Compare the two imperatives")]
 },
 "uhud-pardon":{
  heading:"What does the perfect verb of pardon establish?",
  count:"At 3:155:15 ʿafā is a third-person singular perfect; the prior retreat at word 3 is a third-person plural Form V perfect. The passage asserts both acts.",
  context:[["3:155","The grammatical subject after the pardon verb is God, not the people pardoned. They do not retrospectively become the grammatical subject of forgiveness.",15],["3:155","The earlier relative clause describes the people who turned back. A real lapse and subsequent pardon can both be true.",3],["3:152","The surrounding verse distinguishes obedience, disagreement and a test. The earlier sequence supplies context."]],
  sunni:{text:"Ibn Kathīr gives the reported discussion in which ʿUthmān appeals to pardon. Bukhārī 3698 transmits Ibn ʿUmar's acknowledgement of his retreat and appeal to the pardon via ʿUthmān ibn Mawhab. Neither is a list supplied by the Quran.",sources:select("3:155",0,3)},
  shia:{text:"Nūr distinguishes the steadfast and those who fled but were pardoned, acknowledging disagreements over the names of the steadfast. Al-Mīzān reads earlier wrongdoing as enabling the lapse, yet distinguishes this pardon from the relief in earlier verses. The identity of individuals rests on transmissions.",sources:select("3:155",1,2)},
  inference:"Recognition of the pardon is necessary for a fair reading of the event. It does not make the description of retreat false or extend vindication to unrelated later actions.",
  challenge:"Neither condemnation that ignores divine pardon nor a claim of permanent individual immunity follows from the perfect verb.",
  test:"For later conduct, use an independently dated account rather than importing an assessment from this occurrence.",
  further:[close("3:155")]
 },
 "hidden-hypocrisy":{
  heading:"Whose knowledge is contrasted by the two imperfect verbs?",
  count:"Taʿlamuhum at 9:101:13 is second-person singular, whereas naʿlamuhum at word 15 is first-person plural. Both attach the same third-person plural object.",
  context:[["9:101","The negative particle precedes the address to the Messenger. The object is the group just described, not every possible object of prophetic knowledge.",13],["9:101","The contrasting divine subject repeats the same object; the distinction concerns who knows the people in question.",15],["9:100","The neighboring praise refers to a differently described group. Neither verse supplies a complete roster."]],
  sunni:{text:"Ibn Kathīr distinguishes particular disclosure to Ḥudhayfa from knowledge of all concealed hypocrites. Muslim 2779a relates ʿAmmār's reply and his account from Ḥudhayfa; the report contains no individual names and no explicit citation of this verse.",sources:select("9:101",0,4)},
  shia:{text:"Nūr connects the limitation to concealed conduct and disclosure through revelation. The registered Al-Mīzān locator failed previously; the Arabic alternative vol. 9 p. 376 explains ingrained conduct. It does not identify any person by name.",sources:select("9:101",1,3)},
  inference:"The negative is real, but its attached object limits its immediate scope. General divine knowledge does not turn an editorial suspicion into an identified hypocrite.",
  challenge:"Neither an equal blanket approval nor a blanket accusation is established by putting together the praise and warning.",
  test:"Naming an individual requires a specific separately supported report, with its route and uncertainty exposed.",
  further:[close("9:101")]
 },
 "civil-conflict":{
  heading:"Does the word for believers settle responsibility in a conflict?",
  count:"Al-muʾminīna at 49:9:4 is a genitive masculine plural Form IV active participle; baghat at word 9 is a feminine singular perfect referring to one of the two parties.",
  context:[["49:9","The preposition introduces believers as the larger class to which both groups belong. The plural action then describes their conflict.",4],["49:9","The conditional clause changes to the singular feminine subject of transgression. Restoring justice is explicitly required later in the verse.",9],["49:10","The brotherhood instruction follows the justice condition rather than abolishing it."]],
  sunni:{text:"Ibn Kathīr treats continuing belief despite wrongdoing as compatible with the demand for justice. Bukhārī 2704 is the Abū Bakrah account of reconciliation through al-Ḥasan; its displayed English Abu Bakr is not the Arabic name Abū Bakrah. The commentary cites this same witness.",sources:select("49:9",0,3)},
  shia:{text:"Nūr connects reconciliation with stopping wrongdoing. Al-Mīzān distinguishes transgression, return and restoration of rights. Kāfī 2/1/72/3 from al-Ṣādiq is an ethical report, graded muwaththaq ka-l-ṣaḥīḥ by Majlisī (Mirʾāt 9/11) and ṣaḥīḥ by Behbūdī (1/90), not eyewitness testimony to al-Ḥasan's settlement.",sources:select("49:9",1,2,6)},
  inference:"The common description of belief is compatible with unequal responsibility. A historical settlement is a distinct action from the evaluation of every earlier act.",
  challenge:"Neither the noun nor the report about al-Ḥasan identifies the aggressor in every later conflict; that demands event-specific evidence.",
  test:"Compare contemporaneous accounts and reported settlement terms rather than assigning collective blame.",
  further:[close("49:9"),select("49:9",4,5)[0],select("49:9",4,5)[1]]
 },
 "later-believers":{
  heading:"What precedence is asserted in the prayer for earlier believers?",
  count:"At 59:10:11 sabaqūnā is a third-person plural perfect with a first-person plural object. The following faith phrase qualifies the precedence; ghillan at word 17 is an indefinite accusative noun.",
  context:[["59:10","The relative clause identifies the brothers as those who preceded the speakers in faith, not in every deed or judgment.",11],["59:10","The prayer also asks for the removal of resentment toward believers. It is directed to God, not an assertion of infallibility.",17],["4:135","Impartial witness remains a separate moral duty even in the case of one's own relatives."]],
  sunni:{text:"Ibn Kathīr explains the third group in the context of communal property and records Mālik's fiscal inference. Muslim 3022a reports ʿĀʾisha's statement through ʿUrwa and Hishām about the people for whom forgiveness should be sought. It is not direct prophetic speech.",sources:select("59:10",0,3)},
  shia:{text:"Nūr identifies mutual goodwill and freedom from self-conceit. Al-Mīzān weighs the grammatical attachment to the preceding property recipients. Ṣaḥīfah supplication 4 prays for worthy Companions and followers in a devotion attributed to al-Sajjād, not another eyewitness to ʿĀʾisha's statement.",sources:select("59:10",1,2,4)},
  inference:"The prayer gives a meaningful ethic of goodwill, without erasing the need for truthful, particular testimony.",
  challenge:"A historical disagreement need not imply animosity towards a whole class. Nor does chronological precedence decide the validity of every act.",
  test:"Separate the act of praying for forgiveness from a claim about particular conduct, and identify the evidence for the latter.",
  further:[close("59:10")]
 },
 "hatib-letter":{
  heading:"Is the expression of affection identical to the writer's inward motive?",
  count:"Bi-l-mawaddah occurs twice, at 60:1:11 and 35. Both are prepositional phrases; the earlier verb concerns offering, the latter concerning concealment.",
  context:[["60:1","The phrase qualifies an act toward the opponents described as expelling the Messenger and believers.",11],["60:1","The repeated phrase follows a verb of confiding; the Quran distinguishes hidden and public conduct.",35],["60:8","The later passage explicitly allows kindness and justice toward people who are not hostile in the described ways."]],
  sunni:{text:"Ibn Kathīr transmits the letter episode through ʿAlī and records uncertainty over attribution of the verse citation. Bukhārī 4890 gives the explanation of concern for relatives and its acceptance, then the Badr statement. ʿAmr ibn Dīnār's uncertainty concerns whether the verse citation is embedded in the transmitted account.",sources:select("60:1",0,3)},
  shia:{text:"Nūr draws on al-Ṭabrisī, with a differently named courier from the Qummī recension cited by Al-Mīzān. The latter challenges unrestricted immunity from the Badr statement; its citation of Qummī here does not independently establish a connected route.",sources:select("60:1",1,2)},
  inference:"The act in the verse is identifiable; the specific writer's motive and accepted explanation come from the report. It is a mistake to equate all affection with this hostile context.",
  challenge:"A favorable account of motive does not make the act described in the verse permissible in every context, and the differing courier names do not demonstrate deliberate textual change.",
  test:"An independent early account with its own route would help distinguish the surrounding narrative particulars.",
  further:[close("60:1")]
 },
 "slander-burden":{
  heading:"How is responsibility distributed between a group and each participant?",
  count:"Ik'tasaba at 24:11:19 is a third-person masculine singular Form VIII perfect, following the distributive construction with imriʾin at word 16.",
  context:[["24:11","The text assigns each participant an acquired share of wrongdoing, while it separately identifies the greater burden of a leader without naming that person.",19],["24:11","The singular noun in the distributive phrase is indefinite; membership of the group does not make the share of every person equal.",16],["24:15","The later rebuke describes circulation of unverified speech. It is not another description of the chief burden."]],
  sunni:{text:"Ibn Kathīr places the passage in the account of ʿĀʾisha; Bukhārī 4750 joins four informants in al-Zuhrī's composite transmission from her. Four intermediate tellers do not constitute four independent eyewitnesses.",sources:select("24:11",0,3,4)},
  shia:{text:"Nūr emphasizes individual participation without the verse naming its subjects. Al-Mīzān discusses the competing Māriya and ʿĀʾisha occasions and chronology problems. Kāfī 2/1/148/2 on 24:19 has an unnamed associate and Majlisī's ḥasan ka-l-ṣaḥīḥ attribution; its displayed 0/429 locator needs print reconciliation. It does not identify the victim.",sources:select("24:11",1,2,5)},
  inference:"The ethical rule about personal responsibility is explicit. Occasion reports are a different layer of evidence and must explain their historical disagreements.",
  challenge:"One cannot move from collective involvement to identical individual responsibility, or from the absence of names to a different named occasion without support.",
  test:"Seek early independent evidence addressing which person was accused and the chronological objections; no defamatory claim follows from this syntax.",
  further:[close("24:11")]
 },
 "basra-authority":{
  heading:"Does the maternal title establish command over believers?",
  count:"Ummahātuhum at 33:6:7 is nominative feminine plural with the possessive suffix referring to believers. Awlā at word 2 separately describes the Prophet's precedence.",
  context:[["33:6","The two clauses assign different relationships. The wife's title is not the adjective describing the Prophet's own precedence.",7],["33:6","The earlier comparative is predicated of the Prophet; the inheritance clause repeats it with a new subject.",2],["33:53","The later verse gives the prohibition on marrying his wives after him. This is a concrete consequence, not an appointment to govern."]],
  sunni:{text:"Ibn Kathīr distinguishes honor and marriage restrictions from actual kinship. Bukhārī 7100 (92/51, Abū Maryam from ʿAmmār) acknowledges ʿĀʾisha's enduring marital status while refusing to make that settle the choice posed during the Basra conflict. Bukhārī 7101 has a different hearer, Abū Wāʾil, but the same speaker.",sources:[...select("33:6",0),["Bukhārī 7100 · Book 92 report 51","https://sunnah.com/bukhari/92/51"],["Bukhārī 7101 · Book 92 report 52","https://sunnah.com/bukhari/92/52"]]},
  shia:{text:"Nūr explicitly distinguishes symbolic parentage from legal inheritance. Nahj al-Balāghah Letter 1 attributes to ʿAlī a defense of his own pledge and criticism of the other parties, including ʿĀʾisha. The compilation's note supplies differing messenger attributions; a connected early chain or individual grade is not verified.",sources:[...select("33:6",1),["Nahj al-Balāghah · Letter 1, Arabic and English, note 1","https://al-islam.org/nahjul-balagha-part-2-letters-and-sayings/letter-1-addressed-people-kufa-proceeding-battle-jamal"]]},
  inference:"Respect for the Quranic title is compatible with asking whether a particular political decision was justified. The two sources describe distinct claims, not a shared verse citation.",
  challenge:"The title does not itself authorize or forbid a specific political decision. Neither the shared ʿAmmār witness nor the later compilation resolves each event's details.",
  test:"Compare the dated historical accounts and legal claims separately from the title.",
  further:[close("33:6")]
 },
 "delayed-pledge":{
  heading:"Does consultation among believers prove when a particular pledge was given?",
  count:"Baynahum at 42:38:8 is an accusative location adverb with a third-person plural possessive suffix. It locates deliberation, not a historical interval.",
  context:[["42:38","The surrounding list gives shared traits. The suffix identifies mutuality without supplying a date, election procedure or record of attendance.",8],["48:10","The pledge clause addresses the Prophet directly with a defined object. The same word family in later reports concerns different recipients."]],
  sunni:{text:"Ibn Kathīr gives the council as an example of deliberation. Bukhārī 4240–4241 (64/278) gives ʿĀʾisha's account through ʿUrwa and Ibn Shihāb. It distinguishes delayed allegiance during Fāṭimah's lifetime from later reconciliation and ʿAlī's expressed complaint of exclusion; both chronological details matter.",sources:[...select("42:38",0),["Bukhārī 4240–4241 · Book 64 report 278","https://sunnah.com/bukhari/64/278"]]},
  shia:{text:"Nūr distinguishes communal affairs from divine appointment. Nahj Letter 6 invokes recognition by the earlier electors in a later argument to Muʿāwiyah. The distinct Sermon 74 (about the ʿUthmān council) attributes to ʿAlī a claim of greater entitlement and willingness to preserve communal order. The compilation does not provide a verified connected route at these locators.",sources:[...select("42:38",1,4),["Nahj al-Balāghah · Sermon 74, Arabic and English","https://al-islam.org/nahjul-balagha-part-1-sermons/sermon-74-you-have-certainly-known"]]},
  inference:"The grammar of mutual consultation cannot itself establish a historical pledge. The Sunni narrative provides contrary evidence to both immediate unanimity and a perpetual absence of allegiance.",
  challenge:"Reconciliation does not automatically prove prior approval, just as an expressed objection does not by itself negate any later cooperation.",
  test:"Compare the earliest dated accounts of each pledge and their chains before extending a claim about one to another.",
  further:[close("42:38"),compare("pledge-kinship","Compare recognition and eligibility")]
 },
 "successor-precedents":{
  heading:"Does shūrā prescribe the selection procedure or name its participants?",
  count:"Shūrā at 42:38:7 is a nominative noun, paired with the preceding possessed nominative amruhum. Neither is an imperative naming electors.",
  context:[["42:38","The nominal construction characterizes the group's shared affairs. It does not say whether advice is binding on a particular decision-maker.",7],["42:38","Amruhum at word 6 identifies their affair, the scope over which consultation occurs.",6],["3:159","The Prophet is individually addressed to consult and then to resolve; comparing an address to a description prevents conflation."]],
  sunni:{text:"Ibn Kathīr links the devotional characteristic to 3:159 and illustrates it with the council formed by ʿUmar. Bukhārī 7207 (al-Miswar via Ḥumayd and al-Zuhrī) reports the delegated process; it is not a direct prophetic rule specifying that process.",sources:select("42:38",0,3)},
  shia:{text:"Nūr reserves divine appointment by interpreting 2:124; Al-Mīzān explains the merits of counsel without this specific claim at the lexical passage. Nahj Sermon 74 attributes to ʿAlī a claim of preferential right in the ʿUthmān selection; its separate source list is a lead, not a verified chain. Letter 6's invocation of collective recognition remains contrary evidence against excluding every role for it.",sources:[...select("42:38",1,2,4),["Nahj al-Balāghah · Sermon 74, alternative source leads","https://al-islam.org/nahjul-balagha-part-1-sermons/sermon-74-you-have-certainly-known"]]},
  inference:"The practice described is real, but the choice of procedure requires historical or normative evidence outside this noun. The specific Twelver appointment claim remains an argued theological extension.",
  challenge:"One historical council cannot make its particular membership a universal requirement without further evidence; neither does a theological objection prove the council never occurred.",
  test:"Seek independently attested normative instructions on the disputed office and distinguish the nomination and decision processes.",
  further:[close("42:38"),compare("delayed-pledge","Compare a distinct historical pledge")]
 },
 "dry-ablution":{
  heading:"What triggers the substitute imperative?",
  count:"Fatayammamū at 4:43:38 combines a result particle with a second-person plural Form V imperative; the preceding negated verb tajidū at word 36 is jussive.",
  context:[["4:43","The command to resort to clean earth follows the inability condition. The following commands describe the substituted act, not a literal repetition of every washing motion.",38],["4:43","The inability construction identifies the unavailability of water in the stated circumstances.",36],["5:6","The parallel purification passage gives the same substitute command within its own preparation instructions."]],
  sunni:{text:"Ibn Kathīr explains the exception and recounts ʿAmmār's practical case. Bukhārī 338 transmits his recollection through ʿAbd al-Raḥmān ibn Abzā; it is an explanation of the act, not a new verse.",sources:select("4:43",0,3)},
  shia:{text:"Nūr distinguishes washing and dry purification; al-Ṭūsī gives competing readings of the passage-through and contact clauses. Kāfī 3/1/40/4 has two routes converging at Abū Ayyūb al-Khazzāz; Majlisī grades them ṣaḥīḥ and ḥasan (Mirʾāt 13/174), and Behbūdī selects the record (1/205). It recounts ʿAmmār and al-Ṣādiq's demonstration; 3/1/40/1 describes al-Bāqir's demonstration.",sources:select("4:43",1,2,4,5)},
  inference:"The result particle connects the exception to its condition. Differences in demonstrated action require comparing the transmissions, not treating a substitute as grammatically identical to washing.",
  challenge:"The shared historical subject ʿAmmār does not make al-Ṣādiq's reported demonstration a separate connected eyewitness route to him.",
  test:"Compare the actual demonstrated motions, the separate report routes and their legal conditions; this is not an individual legal ruling.",
  further:[close("4:43")]
 },
 "combined-prayers":{
  heading:"Does a time boundary establish the number or grouping of prayers?",
  count:"Li-dulūki at 17:78:3 is a preposition with a genitive verbal noun; ghasaqi at word 6 is a genitive noun following ilā. Neither is a numerical specification.",
  context:[["17:78","The first boundary gives the relation of the prayer instruction to the sun's decline; the dawning recitation is separately named.",3],["17:78","The second boundary is linked to the night, so translating the first noun alone does not determine the interval.",6],["11:114","The distinct instruction about the two ends of daytime and near portions of night uses different time expressions."]],
  sunni:{text:"Ibn Kathīr includes al-Bāqir among proponents of the noon meaning, deriving four prayers within the broader interval and dawn as a fifth. Muslim 705d reports Ibn ʿAbbās's combination account in Medina; its two paths meet at al-Aʿmash and the same Companion.",sources:select("17:78",0,3)},
  shia:{text:"Nūr favors noon and midnight while distinguishing the time outline from details in reports. Al-Ṭūsī records both noon and sunset meanings of dulūk. Kāfī 3/4/9/1 through Zurārah from al-Ṣādiq is muwaththaq (Majlisī, Mirʾāt 15/51), not selected by Behbūdī; the Imam's attribution gives no separate link back to Ibn ʿAbbās.",sources:select("17:78",1,2,4,5)},
  inference:"The combined-prayer argument uses historical conduct and the scope of the time expression together; the verse's syntax does not independently enumerate combinations.",
  challenge:"The common four-plus-one reading does not resolve every practical condition, nor does the difference in time interpretation invalidate the underlying obligation.",
  test:"Compare separately transmitted accounts of actual combinations and their explicit qualifications, without turning a lexical study into a personal ruling.",
  further:[close("17:78")]
 },
 "fasting-dawn":{
  heading:"Is the thread image literal or explained within the verse?",
  count:"Al-khayṭu at 2:187:36 is a nominative masculine noun; the phrase specifying dawn at word 42 supplies the figurative comparison's referent.",
  context:[["2:187","The paired light and dark threads belong to a visibility comparison; the later completion clause is distinct.",36],["2:187","The noun dawn is genitive after min. The phrase limits the image rather than naming an independent object test.",42],["97:5","Dawn also occurs as an endpoint in a different setting, the Night of Decree."]],
  sunni:{text:"Ibn Kathīr reads the dawn phrase as clarification of the figure and relates distinct earlier circumstances associated with the fasting provision. Bukhārī 1915 transmits al-Barāʾ's occasion account naming Qays ibn Ṣirma; this is not the same claim as the explanation of the thread image.",sources:select("2:187",0,3)},
  shia:{text:"Nūr describes the figurative boundary and gives an occasion naming Matʿam ibn Jubayr. Al-Ṭūsī distinguishes the generic night and dawn. Kāfī 4/2/18/4 names Khawwāt ibn Jubayr, graded ṣaḥīḥ by Majlisī (Mirʾāt 6/266) and Behbūdī (2/70–71); Tahdhīb 44/2/4/1 retransmits the same record, graded ṣaḥīḥ by al-Ghaffārī (4/247). Neither resolves the differing names in Nūr.",sources:select("2:187",1,2,4,5)},
  inference:"The grammatical explanation identifies the image, while the occasion reports concern how the provision was received. The named variants do not change the Quran wording.",
  challenge:"The two Twelver collection records share their route and do not multiply corroboration; a separate print comparison is needed for the differing names.",
  test:"Compare the exact transmitted accounts and their chronological claims, without treating this religious-historical study as health or dietary guidance.",
  further:[close("2:187")]
 },
};
