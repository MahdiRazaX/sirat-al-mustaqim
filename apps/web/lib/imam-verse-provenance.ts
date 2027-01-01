// Source relationship, not a grade of authenticity. Each row refers to the main
// reading's named source by its local zero-based index.
export type ImamVerseRelation="Reported citation"|"Attributed exegesis"|"Reported analogy"|"Editorial context"|"Editorial comparison";
export type ImamVerseProvenance={ref:string;relation:ImamVerseRelation;source:number;detail:string};
const row=(ref:string,relation:ImamVerseRelation,source:number,detail:string):ImamVerseProvenance=>({ref,relation,source,detail});
export const imamVerseProvenance:Record<string,ImamVerseProvenance[]>={
 ali:[
  row("58:12","Reported citation",2,"Al-Tirmidhī 3300 attributes the discussion of affordability at the revelation of this command to ʿAlī; the coin-exchange narrative is separately transmitted through Mujāhid."),
  row("58:13","Reported citation",2,"The same report cites the opening of the next verse and attributes the easing of the obligation to ʿAlī's case. The compiler's ḥasan gharīb and displayed Darussalam weak grade differ.")
 ],
 hasan:[
  row("42:23","Attributed exegesis",1,"Al-Irshād 2:8 gives the verse in the bereavement address and attributes the explanation of the good deed as affection for the household to al-Ḥasan."),
  row("33:33","Reported citation",1,"The address incorporates the purification clause into al-Ḥasan's description of his household. It does not quote the whole verse. The speech's precise historical wording remains to be assessed.")
 ],
 husayn:[
  row("33:22","Editorial context",1,"This preceding verse frames the Quranic contrast between the believers' trust and the confederates; Tajārib 2:66 quotes the following verse, not 33:22."),
  row("33:23","Reported citation",1,"Tajārib 2:66 attributes the latter part of the verse to al-Ḥusayn on hearing the news of Qays. A later application is not the occasion of revelation."),
  row("33:24","Editorial context",1,"This next verse continues the Quranic account of truthfulness, judgment and the possibility of repentance. The cited historical passage does not attribute its recitation to al-Ḥusayn.")
 ],
 sajjad:[
  row("3:133","Editorial context",0,"Al-Amālī session 36, report 15 attributes the woman's successive citations to 3:134, not the preceding call to seek forgiveness."),
  row("3:134","Reported citation",0,"The woman quotes three clauses of this verse in the account of the Imam's responses. ʿAbd al-Razzāq's source for the event and the Arabic/English opening discrepancy remain unresolved.")
 ],
 baqir:[
  row("4:58","Attributed exegesis",0,"Kāfī 1/4/59/1 attributes the reading of the trusts as inherited books, knowledge and arms to al-Bāqir. The specified objects are the report's explanation, not the Quran's wording."),
  row("4:59","Attributed exegesis",0,"The same report relates obedience to the Imams and presents an expanded wording of the dispute clause. Preserve the Quran witness; compare the report's wording and Majlisī's weak grade.")
 ],
 sadiq:[
  row("4:59","Attributed exegesis",0,"Kāfī 1/4/64/1 attributes the specific identification of ʿAlī, al-Ḥasan and al-Ḥusayn to al-Ṣādiq in answer to Abū Baṣīr."),
  row("33:33","Reported citation",0,"The same report cites the purification clause and relates the cloak episode. Its two introductory paths converge; this is not independent authentication of the whole episode.")
 ],
 kazim:[
  row("39:17","Reported citation",0,"The opening of Kāfī 1/1/0/12 quotes only the final call to give good news, continuing into 39:18. The earlier rejection of false worship is Quranic context, not quoted in that opening."),
  row("39:18","Attributed exegesis",0,"Hishām's reported lesson links listening and choosing the best to understanding and reason. Majlisī marks the chain interrupted."),
  row("2:163","Reported citation",0,"The Arabic opening quotes the declaration of God's unity in the argument from proofs. The later two-proofs teaching is the distinct report's inference."),
  row("2:164","Reported citation",0,"The subsequent words quote the cosmic signs and use them as signs of their Governor. The report does not identify an Imam in the verse itself.")
 ],
 rida:[
  row("3:59","Editorial context",0,"The creation of Jesus is the preceding Quranic argument. The third example in ʿUyūn 2/23/1 explicitly quotes 3:61, not this verse."),
  row("3:60","Editorial context",0,"The assurance about the truth of revelation precedes the dispute. This is context for the reported Marv debate, not a quotation in its third example."),
  row("3:61","Attributed exegesis",0,"The third example in ʿUyūn 2/23/1 quotes the verse and attributes the allocation of ourselves, sons and women to al-Riḍā. Muslim 2404d gives the participants without assigning each grammatical role.")
 ],
 jawad:[
  row("19:12","Reported citation",0,"Kāfī 1/4/91/7 cites the final clause about judgment in childhood to argue that age alone cannot exclude divine appointment."),
  row("19:13","Editorial context",0,"The next verse describes Yaḥyā's compassion, purity and piety. The cited report quotes 19:12, not this description."),
  row("19:14","Editorial context",0,"Yaḥyā's behavior toward his parents is Quranic context; the height-and-age report does not cite this verse."),
  row("19:15","Editorial context",0,"The Quranic salutation at three moments completes Yaḥyā's description. It is not part of the report's argument about ages."),
  row("46:15","Reported citation",0,"Kāfī 1/4/91/7 quotes the age-forty clause, paired with 19:12. The identical lower route at 1/4/122/3 is not an independent observer; both displayed Majlisī grades are weak.")
 ],
 hadi:[
  row("41:17","Attributed exegesis",1,"Tuḥaf al-ʿuqūl p.486 cites the guidance of Thamūd as disclosure of the way rather than compulsion; the letter's opening has no chain."),
  row("17:15","Reported citation",1,"The same passage quotes the final clause about sending a messenger before punishment to support the argument concerning responsibility."),
  row("20:134","Reported citation",1,"The same passage quotes the hypothetical objection about a messenger not being sent. It does not identify a specific successor.")
 ],
 askari:[
  row("18:19","Editorial comparison",0,"Kamāl al-dīn 2/40/16 asks the recipient to keep news of the infant private. Neither it nor its opening report cites the cave; the comparison is editorial."),
  row("18:20","Editorial comparison",0,"The youths' stated fear of discovery helps compare reasons for discretion. The letter gives no Quran citation and does not establish an identical threat or historical outcome.")
 ],
 mahdi:[
  row("11:42","Reported analogy",0,"Kamāl al-dīn 2/43/4 compares denial by relatives to Nūḥ's son, without quoting these verses. This link selects the father's appeal as context."),
  row("11:43","Reported analogy",0,"The son-of-Nūḥ comparison is reported, but this selection of the refusal and wave is editorial context, not attributed recitation."),
  row("11:44","Reported analogy",0,"The conclusion of the flood is a contextual verse selected for the reported analogy; the reply does not mention the mountain or the end of the flood."),
  row("11:45","Reported analogy",0,"The appeal concerning kinship explains the analogy selected from the letter. The reply does not quote the father's question."),
  row("11:46","Reported analogy",0,"The attributed reply refers to the son of Nūḥ and denial of the writer; it echoes the kinship distinction without quoting 11:46. Al-Ṣadūq and al-Ṭūsī share al-Kulaynī from Isḥāq."),
  row("12:8","Reported analogy",0,"The letter compares Jaʿfar and his children to Yūsuf's brothers without quoting 12:8. The brothers' stated grievance is contextual; it does not establish Jaʿfar's motive."),
  row("12:9","Reported analogy",0,"This specific verse is selected by the editors to contextualize the reported brother analogy. It does not establish that the relatives carried out the actions described in the verse."),
  row("12:10","Reported analogy",0,"The reply supplies no parallel to the specific speaker or proposal in this verse; the association is a narrative comparison."),
  row("12:89","Reported analogy",0,"Recognition and accountability are later Quranic context for the brother analogy, not a prediction that Jaʿfar experienced this episode."),
  row("12:90","Reported analogy",0,"The Quranic recognition scene is editorial context for the reported comparison. No assertion is made that the writer's relatives recognized him."),
  row("12:91","Reported analogy",0,"The brothers' admission belongs to Yūsuf's story. The cited reply does not quote it or attest a corresponding admission by Jaʿfar."),
  row("12:92","Reported analogy",0,"The Quranic story closes this encounter with pardon; the letter does not predict an identical reconciliation. Al-Muḥsinī's muʿtabar excerpt remains the same correspondent's account.")
 ]
};
