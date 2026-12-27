// Original AI analysis of the numbered passages. Edition and review pins are checked
// before the reader joins these notes to a current assessment.
type Test = {report:string; title:string; reading:string; challenge:string; passages:[string,string][]};
export const testsByStudy:Record<string,Test>={
  "straight-path":{
    report:"muslim-2725a",title:"Can a guide still need guidance?",
    reading:"If ʿAlī exemplifies the path, asking him to pray for guidance need create no contradiction. A person can show others where the path lies and still need help following it.",
    challenge:"The prayer taught to ʿAlī has different wording from al-Fātiḥah. Its value is in testing the claim that recognition completes the journey. A unique identification of the path would require its own evidence.",
    passages:[["6:153","One path is contrasted with ways that divide. Unity of direction need not imply a single human example."]]
  },
  "ayat-al-kursi":{
    report:"thaqalayn-8-1-143-1",title:"Does the image explain the verse?",
    reading:"The ring comparison gives the strongest case for reading a hierarchy of created things. The report itself then moves from the Kursī to the Throne, so collapsing those images loses part of its argument.",
    challenge:"Set the analogy aside and read the final clauses again. Knowledge and preservation still explain the reach of divine power. The verse offers no ratio with which to verify the reported hierarchy.",
    passages:[["20:5","The term here is ʿarsh. Compare the last two steps in the report before using the same English noun for both."]]
  },
  wilayah:{
    report:"thaqalayn-1-4-64-4",title:"A named example or an exclusive office?",
    reading:"The strongest Twelver argument joins a reported identification of ʿAlī to the restriction at the beginning of 5:55. The account in al-Kāfī supplies an explanation of authority that the plural description alone leaves unstated.",
    challenge:"A restriction may distinguish the whole group from outsiders. Even a secure occasion involving one donor would leave open whether every other believer is excluded from the final category.",
    passages:[["9:71","Reciprocal protection among believers gives the wider reading a real parallel. Its plural construction differs from 5:55."]]
  },
  purification:{
    report:"muslim-2424",title:"Who was gathered and who was excluded?",
    reading:"The cloak is an act of interpretation. Gathering the four and reciting the passage gives positive evidence for their inclusion, even when the preceding address concerns the wives.",
    challenge:"An account naming everyone under a cloak is complete as a description of that act. It need not be a complete list of every person addressed by the verse. The change in pronouns alone cannot decide exclusivity.",
    passages:[["11:73","The household address in the exchange with Abraham’s wife tests whether that expression must always exclude a spouse. The two households remain distinct."]]
  },
  thaqalayn:{
    report:"tirmidhi-3788",title:"What force does holding fast have?",
    reading:"The promise of avoiding error gives the family a role in guidance beyond an appeal to affection. The wording about remaining together strengthens that reading.",
    challenge:"The two branches appear under one transmitted wording. Test the stronger claim against Muslim 2408a, where the duties toward the Book and the Household are expressed differently. The versions also leave the mechanism of succession unresolved.",
    passages:[["4:80","The verse connects obedience to the Messenger with obedience to God. Extending that relation to later teachers requires a further premise."]]
  },
  mubahilah:{
    report:"muslim-2404d",title:"What does the plural establish?",
    reading:"Anfus is the plural of nafs and nā marks the speaker’s group. Saʿd supplies the participants. If the two sons and Fāṭimah occupy the first two categories, ʿAlī fits with the Prophet in the third. A gloss attributed to Jābir in Arabic Ibn Kathīr makes that assignment explicit.",
    challenge:"Ibn Kathīr prefers a disconnected transmission through al-Shaʿbī. Saʿd never labels each person individually. Inclusion under a shared expression supports exceptional closeness. Equal rank in every respect and succession each need another argument.",
    passages:[["7:23","Two speakers use the plural for their own selves. Sharing the pronoun preserves their distinct identities."],["2:85","The same plural stem with a second-person suffix describes members of a community killing one another. The surrounding expulsion of a group clarifies the relationship."],["24:61","The greeting on entering houses uses anfusakum for an exchange within a group. This supports a collective use without deciding who came to Mubāhalah."]]
  },
  "ghadir-khumm":{
    report:"ibnmajah-116",title:"What changes when the preface is present?",
    reading:"The question about priority over the believers makes authority a natural reading of the following declaration. The Arabic moves from awlā to walī and mawlā. Rendering those terms with different English words can obscure the sequence.",
    challenge:"The route that preserves this sequence has a weak grade in this edition. The shorter formula still calls for loyalty, but importing the preface into every transmission would assume the point being tested.",
    passages:[["5:99","The duty to deliver the message is explicit. The occasion and content of a particular announcement require a report."]]
  },
  manzilah:{
    report:"thaqalayn-28-1-30-2",title:"How far does the analogy travel?",
    reading:"Excluding prophethood gives the broader analogy real force. The appeal attributed to ʿAlī ibn al-Ḥusayn uses Aaron’s standing to challenge a ranking of people, extending the discussion beyond logistics at Tabuk.",
    challenge:"This appeal cites Saʿd again. Its use for rank does not provide a second eyewitness or an express duration. Ask which features of Aaron’s appointment the speaker actually transfers.",
    passages:[["7:142","Moses delegates responsibility for his people during his absence. Permanent succession would exceed that stated occasion."]]
  },
  saqifah:{
    report:"thaqalayn-8-1-341-1",title:"Can later assent establish earlier consent?",
    reading:"Bukhārī 4240 preserves an objection about consultation alongside a later reconciliation. Al-Kāfī describes refusal and pressure. Together they challenge the assumption that the earliest decision included every interested party.",
    challenge:"The accounts do not date the same act in the same way. Treating a compelled pledge and a later public pledge as one scene would erase a real historical question. A list of participants and dated testimony would matter more than the final size of the gathering.",
    passages:[["3:159","Consultation is commanded even where the Prophet retains the decision. The passage does not prescribe a quorum."]]
  },
  fadak:{
    report:"thaqalayn-1-4-130-5",title:"Was the property still in the estate?",
    reading:"An effective lifetime grant would remove Fadak from the inheritance calculation. The Twelver account places that claim in a later dispute over restitution. The question of ownership therefore comes first.",
    challenge:"A later report of possession with an uncertain intermediary cannot by itself establish delivery. The charitable-administration argument applies only to property that actually remained in the estate.",
    passages:[["17:26","The instruction to give relatives their due supplies a rationale for a grant. The property, recipient and completion of a transfer need separate evidence."]]
  },
  imamate:{
    report:"muslim-1825",title:"Who appoints, and who qualifies?",
    reading:"God is the appointing speaker in 2:124. Ibn Kathīr cites the exclusion of unjust leaders. Nūr al-Qurʾān gives the office governing and spiritual scope. The Twelver argument gains force from the repeated pattern of divine choice and from treating leadership as a covenant.",
    challenge:"The hard question is whether a past wrong permanently bars a repentant person. A rule about present capacity in Muslim 1825 cannot settle that question. Nor does a rule for Abraham’s descendants identify a particular successor to Muḥammad.",
    passages:[["2:30","The divine speaker announces a khalīfah on earth. The scope of the office must be argued from the surrounding account."],["2:247","God chooses Ṭālūt despite objections about wealth and entitlement. The office here is kingship."],["38:26","David’s appointment as khalīfah carries a command to judge justly. Compare that continuing duty with the conditions for entering office."]]
  },
  succession:{
    report:"bukhari-3455",title:"What makes the first pledge binding?",
    reading:"The instruction to honour an earlier pledge gives the selection argument a rule for competing allegiances. The strongest Twelver reply asks whether a prior prophetic designation already fixed who was eligible to receive that pledge.",
    challenge:"Priority and validity answer different questions. A rule against rival pledges cannot validate the first one by itself. A pattern of divine selection also needs evidence connecting the named individual to this precise office after the Prophet’s death.",
    passages:[["2:247","An explicit choice can override a community’s preference."],["38:26","The office given to David entails public judgment."],["42:38","Consultation governs communal affairs. Whether this office remained for the community to decide is the disputed premise."]]
  },
  "twelve-successors":{
    report:"thaqalayn-1-4-126-1",title:"Does the number identify the people?",
    reading:"The family sequence supplies a concrete identification where the Quraysh report gives a number and a wider lineage. It is strongest if public leadership can continue through a guide who lacks political control.",
    challenge:"An alternative account of twelve rulers must also explain its selection criteria. A list chosen after counting convenient reigns would be circular. Establish what kind of authority the report describes before fitting names to it.",
    passages:[["5:12","The twelve leaders belong to Israel’s covenant. The comparison needs additional evidence before it can identify later individuals."]]
  },
  "divine-justice":{
    report:"bukhari-6491",title:"Does generosity undermine justice?",
    reading:"The report treats a completed wrong and a completed good deed asymmetrically. The protected interest is that no one loses a due reward or bears an inflated charge. A gift beyond what is due can coexist with that protection.",
    challenge:"This resolves the objection from exact equivalence. A further question remains about differences in reward among apparently similar deeds. A multiplier alone cannot show that intention and circumstances were equal.",
    passages:[["6:160","The contrast between tenfold reward and equivalent liability gives the claim a direct Quranic test."],["40:40","In the believer’s appeal to his people, equivalent liability for evil stands beside provision without limit."]]
  },
  infallibility:{
    report:"thaqalayn-1-4-52-1",title:"Which kind of speech is at issue?",
    reading:"Al-Kāfī links trust in religious instruction to obedience. Read beside the report on writing down the Prophet’s words, it supports authority beyond recitation. The pollination episode tests whether the same claim covers ordinary technical advice.",
    challenge:"An obligation to obey a religious instruction does not turn every observation into revelation. An apparent counterexample must be shown to concern binding teaching. The linked translation’s verse number should be checked against the Arabic.",
    passages:[["68:4","This is the character passage cited in the Arabic report."],["64:4","This is the displayed English reference. Its topic is divine knowledge."],["4:80","Here the act of obedience to the Messenger is the focus."]]
  },
  occultation:{
    report:"thaqalayn-1-4-80-5",title:"A historical promise and a later application",
    reading:"Israel’s deliverance can supply a pattern for hope under oppression. The report about uncertainty before a rising adds a distinct claim about the awaited figure. Each proposition needs its own support.",
    challenge:"A recurrent pattern cannot establish a birth date or length of absence. A Sunni report about descent through Fāṭimah would support lineage while leaving that chronology untouched.",
    passages:[["28:6","The naming of Pharaoh and Hāmān fixes the immediate historical scene and constrains any later application."]]
  }
};
