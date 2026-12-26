import crossReadings from "./cross-readings.json";
import type { VerseStudy } from "./verse-study";

interface Debate {
  digest: string;
  question: string;
  winner: string;
  loser: string;
  kind: "Understanding" | "Proof";
  why: string;
  objection: string;
  test: string;
  references: string[];
}

// Original AI analysis, OpenAI Codex, 2026-12-25. Each judgment is tied to the
// exact edition examined, including its answer, objections and evidence tests.
export const debates: Record<string, Debate> = {
  ...Object.fromEntries(crossReadings.map(d=>[d.id,{
    digest:d.digest,question:d.question,winner:d.winner,loser:d.loser,why:d.why,
    objection:d.objection,test:d.test,kind:"Understanding" as const,references:d.refs
  }])),
  "straight-path": {
    digest: "1f2bb06febac95ced6cd86ce8e9530907ac673f3c3aeeaf7818e4e3870361956",
    question: "Why do believers still ask for guidance?",
    winner: "Continued guidance throughout life",
    loser: "Guidance limited to first finding faith",
    kind: "Understanding",
    why: "The speaker in 1:6 already worships and asks for help in 1:5. Ibn Kathīr explains why a believer repeats the prayer. A person who knows the path still has to choose how to act today.",
    objection: "Maʿānī al-akhbār identifies the path through knowledge of Imam ʿAlī (peace be upon him). Identifying a guide answers whom to follow, while the petition can still ask for help following him.",
    test: "An early explanation restricting the petition to conversion would weaken the continuing reading.",
    references: ["kathir-1-6","maani-22-3","muslim-395a"],
  },
  "ayat-al-kursi": {
    digest: "9840416326c8412dbf8e8d15ee59e4d6e2f3a8f0938d5b5ca01555c0c8219368",
    question: "What does the kursī tell us about God?",
    winner: "The image conveys God’s sustaining authority",
    loser: "A description of a footstool alone explains the verse",
    kind: "Understanding",
    why: "In 2:255 the image spans heaven and earth and leads straight into their effortless preservation. Light of the Quran, sections 8–9, connects those ideas through divine power. This explains the sequence even if the kursī also has a distinct reality.",
    objection: "Ibn Kathīr transmits a footstool reading from Ibn ʿAbbās. Al-Kāfī also distinguishes the kursī from the throne. Both caution against reducing the term to a metaphor.",
    test: "A report explaining why preservation follows this image while expressly excluding the authority reading would change the comparison.",
    references: ["reflective-2-255","kathir-2-255","kafi-8-1-143-1"],
  },
  "wilayah": {
    digest: "f24034c31f5053930210ecacab3d9601755b8df320e111ee8eda325a8028c02a",
    question: "Does the bowing in 5:55 identify only ʿAlī?",
    winner: "An individual example can illustrate a wider rule",
    loser: "Only Imam ʿAlī fits the verse",
    kind: "Proof",
    why: "The verse describes believers in the plural. Al-Ṭabarī records both the connection to Imam ʿAlī (peace be upon him) and a broader reading. Even a verified occasion of revelation would show who prompted the verse. Exclusivity takes a further step.",
    objection: "Light of the Quran relates the distinctive gift of a ring while bowing. That detail gives the personal reading real force. Ibn Kathīr disputes making bowing a condition for giving alms.",
    test: "A reliable early explanation limiting the plural to a single officeholder could establish exclusivity.",
    references: ["tabari-5-55","light-5-55","kathir-5-55"],
  },
  "purification": {
    digest: "251d878f044062b94206b2dd97f020f475405b5e1e851bafb347f1b4ed2d953d",
    question: "Does the cloak settle the limits of the Household?",
    winner: "The five are included. The full boundary remains open.",
    loser: "The cloak restricts purification to the five alone",
    kind: "Proof",
    why: "Muslim 2424 places the Prophet and the four members of his family under the cloak. This establishes inclusion. In 33:33 the surrounding address to the wives also matters, as Ibn Kathīr argues. A demonstration of membership need not be a complete list.",
    objection: "The change in pronouns and the explicit identification in al-Kāfī strengthen the case for a special group. Two routes through Abū Baṣīr still share a witness. The exact reply about other members matters.",
    test: "An independently supported reply explicitly excluding everyone else from this clause could settle the boundary.",
    references: ["muslim-2424","kafi-1-4-64-1","kathir-33-33","tirmidhi-3787"],
  },
  "thaqalayn": {
    digest: "c7fa54205524f2d835abf27aed1f0424f7c9497cc76d0605ebae457ea3da99a6",
    question: "Does every version command adherence to both the Book and the Household?",
    winner: "The duty depends on the wording of each report",
    loser: "Both versions expressly give the same command",
    kind: "Proof",
    why: "Al-Tirmidhī 3788 links holding fast to the two together. In Muslim 2408a the direct instruction to hold fast concerns the Book, followed by a reminder about the Household. Reading each verb with its own object preserves that difference.",
    objection: "Al-Kāfī connects guidance with the named Household. Read together, the reports can support a duty to follow its teaching. That synthesis goes beyond the explicit wording of Muslim’s version. Quran 4:59 cannot supply its missing verb.",
    test: "A manuscript or route of this version with a single command clearly governing both objects would change the textual finding.",
    references: ["tirmidhi-3788","muslim-2408a","kafi-1-4-64-1"],
  },
  "mubahilah": {
    digest: "a2a28ae57bd1591aeb8a419ec3e05a649f52c9dd482f7cad3d0ee7a44eb41b97",
    question: "Who is included in “ourselves” in 3:61?",
    winner: "The invitation includes Imam ʿAlī under “ourselves”",
    loser: "“Ourselves” refers to the Prophet alone",
    kind: "Understanding",
    why: "Muslim 2404d and al-Tirmidhī 2999 name the four people summoned. After the sons and Fāṭimah are accounted for, Imam ʿAlī (peace be upon him) is the remaining man called. The reading attributed to Imam al-Riḍā in ʿUyūn explains his presence directly.",
    objection: "The reports go back to Saʿd and give no individual labels. The plural could refer to the inviting party collectively. Inclusion here establishes neither identical rank nor succession.",
    test: "An independent account assigning ʿAlī a different role, or evidence that other adult men were summoned, would weaken this inference.",
    references: ["muslim-2404d","tirmidhi-2999","uyun-23-1","light-3-61"],
  },
  "ghadir-khumm": {
    digest: "348888fc9241b1f6b615420c351e9ab340a886a98c66b4dad9f9aa906ab6445c",
    question: "Is there textual support for connecting 5:67 to Ghadir?",
    winner: "A specific application at Ghadir is documented",
    loser: "The sources support only a general duty to proclaim",
    kind: "Understanding",
    why: "Al-Kāfī 1:4:64:4 expressly joins the command to the announcement of Imam ʿAlī’s authority at Ghadir. A general duty to deliver revelation, as explained by Ibn Kathīr, can include that particular act. Direct testimony wins on the existence of the interpretation.",
    objection: "Al-Tirmidhī 3713 reports the mawlā saying without linking it to the verse. Joining separate reports cannot establish a single occasion of revelation. The historical timing and meaning of authority need further evidence.",
    test: "Check independent early routes for the verse, place and proclamation together. A demonstrably later insertion would weaken the case for the connection.",
    references: ["kafi-1-4-64-4","kathir-5-67","tirmidhi-3713"],
  },
  "manzilah": {
    digest: "96434765c8740fe2102cb666635ef63148322c7014e433535febc2f15a40d0c5",
    question: "Does the comparison with Aaron establish succession after the Prophet?",
    winner: "Delegation at Tabuk is clear. Duration beyond it needs evidence.",
    loser: "The analogy alone establishes a continuing office",
    kind: "Proof",
    why: "Bukhārī 4416 gives the occasion of the appointment. In Muslim 2404a the qualification about what comes after the Prophet concerns prophecy. Extending the duration of the office requires a separate inference. Moses’ request for a helper in 20:29 gives no term of office.",
    objection: "Excluding prophecy alone can suggest broad continuity. Maʿānī al-akhbār 1:30:1 attributes an explicit posthumous reading to Jābir. His explanation carries interpretive weight but remains distinct from the quoted prophetic words.",
    test: "An independent version in which the Prophet expressly gives the deputy authority after his death would reverse the verdict.",
    references: ["bukhari-4416","muslim-2404a","maani-30-1"],
  },
  "saqifah": {
    digest: "36a709f147487308a5cda50b32f3efcdb6338f8e41caf5f41005f7bcda611b34",
    question: "Does 42:38 validate the first pledge at Saqifah?",
    winner: "The first pledge needs its own procedural justification",
    loser: "Consultation alone validates the first pledge",
    kind: "Proof",
    why: "The verse commends consultation. Ibn Kathīr explains its use in shared decisions. Bukhārī 7219 distinguishes the early pledge from the later public one. Later participation cannot show who had a voice at the first meeting.",
    objection: "Later agreement could ratify an earlier decision. The Twelver commentary also asks whether a divinely appointed office is open to election at all. These are separate questions about ratification and jurisdiction.",
    test: "Show an accepted rule for who could decide, evidence they were consulted, and how that rule applied to this office.",
    references: ["kathir-saqifah","nur-saqifah","bukhari-7219","bukhari-6830"],
  },
  "fadak": {
    digest: "8551626dcc19b83272e789268436f5bb46f21ec87e4105d881f5ae5241b2abac",
    question: "Can the inheritance in 27:16 settle the claim to Fadak?",
    winner: "The verse leaves ownership of Fadak open",
    loser: "Solomon’s inheritance establishes the right to Fadak",
    kind: "Proof",
    why: "The Twelver commentary includes wealth in Solomon’s inheritance. Ibn Kathīr emphasizes kingship and prophecy. Even granting material inheritance, 27:16 identifies neither Fadak’s owner nor the rules governing this particular estate. Bukhārī 4240 records the disputed inheritance claim and response.",
    objection: "A material reading challenges a general ban on prophetic inheritance. That matters to the claim of Fāṭimah (peace be upon her). A prior gift would also change the legal question because property already transferred falls outside an estate.",
    test: "Establish title at the time of death and test the reach of the reported exception. Evidence of a completed gift requires a separate decision.",
    references: ["nur-fadak","kathir-fadak","bukhari-4240"],
  },
  "imamate": {
    digest: "a2c773ce37cfa47c8ee172885282380c4dd5f15eef16becc5f20ef6c77d07d38",
    question: "Does any past injustice permanently bar a leader?",
    winner: "The covenant excludes wrongdoers. Repentance remains a separate question.",
    loser: "Any past wrong permanently disqualifies a person under 2:124 alone",
    kind: "Proof",
    why: "Ibn Kathīr and the Twelver commentary agree that unjust descendants cannot claim Abraham’s covenant. They differ over how far back the condition reaches. The description of a wrongdoer by itself supplies no explicit rule for someone who repented before appointment.",
    objection: "The Twelver argument treats the dignity of divine leadership as requiring an unbroken record, even against brief idolatry. This is a substantive principle about the office. Its force depends on accepting that principle.",
    test: "An early interpretation expressly addressing a repentant candidate could establish the time span of the exclusion.",
    references: ["nur-imamate","kathir-imamate"],
  },
  "succession": {
    digest: "38c11a0ebaad81401e7ea0e8524d0a744cd38dc1f19d4d8f7925c60454385920",
    question: "What does the summons to the Prophet’s relatives establish?",
    winner: "A warning is directly established. Appointment needs separate proof.",
    loser: "The summons itself establishes ʿAlī’s succession",
    kind: "Proof",
    why: "Quran 26:214 commands a warning to close relatives. Bukhārī 4770 describes a public warning at Ṣafā. The Twelver commentary relates a meal with explicit succession language. The verse confirms the duty common to these accounts, while appointment turns on the meal report.",
    objection: "Two gatherings can both have happened. Silence about an appointment at Ṣafā does nothing to disprove a designation at the meal. The explicit words there are the strongest argument for succession.",
    test: "Early independent versions preserving the designation at the same meal, with credible transmission, could carry the stronger claim.",
    references: ["nur-succession","bukhari-4770","kathir-succession"],
  },
  "twelve-successors": {
    digest: "c79ab9529feaf96180459f6ba7bf7d3cf3526d7f6c647ec4d284e981cf4a1a35",
    question: "Do the twelve rulers in Jābir’s report identify the Twelve Imams?",
    winner: "The count and lineage narrow the field without naming the twelve",
    loser: "The number and Quraysh ancestry uniquely identify the Twelve Imams",
    kind: "Proof",
    why: "Bukhārī 7222 and Muslim 1821a report a number and a tribal affiliation through Jābir. Those features can fit more than one list. The twelve Israelite leaders of 5:12 supply a parallel, without identifying any later ruler.",
    objection: "The Twelver commentary gives naming traditions extending from Imam ʿAlī to the Mahdi. These can identify a list if independently established. Their additional detail is precisely what the shorter reports lack.",
    test: "Test an early named sequence against the same definition of leadership and the order of the rulers in the reports.",
    references: ["bukhari-7222","muslim-1821a","nur-twelve-successors"],
  },
  "divine-justice": {
    digest: "b83b9282521e1d5a3b43c49b148ae87a0b3a746466526331ce3494b5002e1a71",
    question: "Can God multiply rewards and still be perfectly just?",
    winner: "Generosity can coexist with perfect justice",
    loser: "Justice requires every reward to equal exactly what was earned",
    kind: "Understanding",
    why: "Quran 4:40 pairs the denial of even the smallest injustice with an increase for good. Both commentaries preserve that pairing. If one person receives their full due and another receives a gift, the first person has lost nothing owed to them.",
    objection: "Unequal gifts can look unfair when people have done equal work. That objection would succeed if each person had an equal entitlement to the extra amount. Muslim 2577a sharpens the question of what counts as wrongdoing.",
    test: "Show that the increase violates an entitlement or a promise of equal treatment in the cases compared.",
    references: ["nur-divine-justice","kathir-divine-justice","muslim-2577a"],
  },
  "infallibility": {
    digest: "0bb54ccad07d83fbb764dff4e0165ccb47e957292f4cdd216bd8bbf752e93ec2",
    question: "Does the protection of prophetic speech extend beyond recitation?",
    winner: "The case extends to prophetic instruction",
    loser: "Protection is confined to reciting the Quran",
    kind: "Understanding",
    why: "In 53:3–4 speech is connected with revelation. Ibn Kathīr emphasizes delivering what the Prophet was charged to convey. The Twelver commentary reads the protection broadly. Abū Dāwūd 3646 adds a concrete case of permission to record what the Prophet said, even after a question about anger.",
    objection: "The passage concerns revelation, and permission to write does not make every conversation revelation. The report supports trust in transmitted teaching more directly than a universal claim about every private remark.",
    test: "Evidence limiting the writing permission to Quranic recitation would weaken the extension. Everyday speech needs its own evidence.",
    references: ["kathir-infallibility","nur-infallibility","abudawud-3646"],
  },
  "occultation": {
    digest: "420867ec0476ced608fc03e5d36917cc27b8af26efdfb7cc8058550b90b0365e",
    question: "Can 28:5 also apply to the Mahdi?",
    winner: "A later application can preserve the original historical meaning",
    loser: "The historical setting rules out a later application",
    kind: "Understanding",
    why: "Ibn Kathīr reads 28:5 against Pharaoh’s oppression of the Israelites. The Twelver commentary explicitly applies the same pattern of vindication to the Mahdi. A later example of a pattern can preserve the original referent. This supports the application as an interpretation.",
    objection: "Abū Dāwūd 4284 addresses descent from Fāṭimah. Lineage alone cannot connect the report to this verse. The verse supplies no dates or duration of occultation and cannot identify a particular person by itself.",
    test: "An early restriction of the promise to a single event would challenge the broader application. A dated account linking a named person and this verse would strengthen the historical case.",
    references: ["kathir-occultation","nur-occultation","abudawud-4284"],
  },
};

export function debateFor(study: VerseStudy) {
  const debate = debates[study.id];
  if (!debate || !study.edition || study.edition.digest !== debate.digest) return null;
  const records = study.references.filter(ref => debate.references.includes(ref.id) && ref.url && ref.locator);
  if (!debate.references.every(id => records.some(r => r.id === id))
      || !["Sunni", "Twelver Shia"].every(tradition => records.some(r => r.tradition === tradition))) return null;
  return { ...debate, records };
}
