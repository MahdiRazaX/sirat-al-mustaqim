import {guidedEvidence} from "./guided-evidence";

export const paths=[
  {id:"household",title:"Who belongs to the Household?",label:"The Household",intro:"Begin with a pronoun. Follow the people named in the reports, then ask what membership implies.",
    steps:[["mubahilah","Who did the Prophet bring?","Read the three groups named in the verse. Which identities come from the reports?"],
      ["purification","Who is addressed?","Compare the surrounding address with the account of the cloak. Does inclusion settle the boundary?"],
      ["thaqalayn","What duty follows?","Look for a change from identifying the family to describing what believers owe them."]]},
  {id:"appointment",title:"Who chooses a leader?",label:"Divine appointment",intro:"Follow the language of appointment from Adam to Abraham and the community.",
    steps:[["context-2-30","Who does the appointing?","Identify the speaker and the office. What would carry this example into a later period?"],
      ["imamate","Who is excluded?","Separate the making of a leader from the conditions attached to the covenant."],
      ["context-21-73","How do leaders guide?","Compare the verb of appointment with the work expected of a leader."],
      ["ghadir-khumm","What was announced?","Distinguish the wording of the verse from the reports connecting it with Ghadīr."]]},
  {id:"consultation",title:"What makes a pledge binding?",label:"Consultation",intro:"Compare a command to consult, the first gathering and the later public pledge.",
    steps:[["context-3-159","Who takes the decision?","Read what comes immediately after the instruction to consult."],
      ["saqifah","Who was present?","Place the first gathering beside the wider pledge. What does each tell us about consent?"],
      ["delayed-pledge","When did assent come?","Compare what a delay might establish with what the witnesses actually explain."],
      ["prophetic-choice","Was the choice open?","Test whether accounts of earlier decisions settle the question of succession."]]},
  {id:"karbala",title:"From Kufa to Karbala",label:"Karbala",intro:"Trace invitations, constrained choices and testimony. The verses in this journey are thematic parallels.",
    steps:[["kufa-letters","Who wrote from Kufa?","Distinguish the number of letters from the number of independent witnesses."],
      ["route-blocked","Could the party turn back?","Look for the point at which an invitation becomes a constraint."],
      ["water-order","Who controlled the water?","Separate an instruction from its transmission and execution."],
      ["ashura-eve","Why one more night?","What does a witness tell us about the request, and what does the verse illuminate?"],
      ["kufa-court","How many witnesses?","Follow the names behind the accounts. Which sources repeat a single route?"]]},
  {id:"worship",title:"How do revealed commands become worship practices?",label:"Worship and law",intro:"Compare an act of purification, the timing of prayers and the language of dawn. Separate the verse, reported practice and legal inference.",
    steps:[["wudu-feet","Wiping or washing?","Inspect the grammatical attachment of the feet and the two differently attributed descriptions of ablution."],
      ["combined-prayers","What does combining establish?","Compare the purpose attributed to the Prophet with the limits of a legal permission."],
      ["fasting-dawn","What does a metaphor specify?","Compare the two traditions' reading of dawn and identify the common transmitter in the explanatory story."]]},
  {id:"mahdi",title:"What identifies the promised Mahdi?",label:"Al-Qāʾim",intro:"Test three distinct propositions: descent, the naming variants, and the evidence for a particular hidden Imam. The Quran passages provide related contexts, not a list of names.",
    steps:[["mahdi-lineage","What does descent establish?","Distinguish a prediction concerning Fāṭimah's descendants from a specifically identified line."],
      ["mahdi-name","Which wording names a father?","Compare the compiler's labelled versions before treating the additional wording as unanimous."],
      ["absence-birth","Does a prediction prove a birth?","Distinguish the prediction of an absence, the reports about a disputed birth, and evidence that a particular birth occurred."]]},
  {id:"kinship-property",title:"What does kinship establish about rights and property?",label:"Kinship and inheritance",intro:"Distinguish family membership, succession in knowledge, inheritance of property and a claimed gift before death. Compare the fifth of gains as a different legal question, not an automatic extension of the Fadak dispute.",
    steps:[["household-heirs","Who counts for which purpose?","Compare the wives and kinship clauses with the definition supplied in a report about charity and a reported interpretation of succession."],
      ["context-19-6","What kind of inheritance?","Read Zakariyyā’s request and compare two reports about knowledge. Test whether their context establishes a universal estate rule."],
      ["fadak","Estate or prior gift?","Distinguish Abū Bakr’s attributed rule and the later report of a gift. Ask which issue each would settle if its provenance were established."],
      ["khums-gains","What counts as a gain?","Read the Badr setting, then compare the delegation instruction and the letter about ordinary gains. Separate the category of property from the rule applied to it."]]},
{
  "id": "law-in-context",
  "title": "How do legal reports explain revealed conditions?",
  "label": "Law in context",
  "intro": "Follow purity, prayer, food, family responsibilities and oaths. Compare each report's scope and grading with the revealed wording; these are reading exercises, not personal legal rulings.",
  "steps": [
    [
      "dry-ablution",
      "How far does wiping extend?",
      "Distinguish the revealed permission from the extent described in two attributed demonstrations."
    ],
    [
      "travel-prayer",
      "Does safety end the concession?",
      "Compare the condition in the verse and the distinct answers about shortening during travel."
    ],
    [
      "food-scripture",
      "What does permissible food include?",
      "Distinguish an exegetical definition from an attributed response about grain."
    ],
    [
      "divorce-home",
      "Which waiting period is meant?",
      "Compare the express restriction in the verse with reports about revocable and irrevocable divorce."
    ],
    [
      "oath-expiation",
      "Which alternatives are explicit?",
      "Compare the Quran's alternatives, the partial list in a report and the conditions for the fallback."
    ]
  ]
},
{
  "id": "ethical-testimony",
  "title": "How should testimony shape ethical judgement?",
  "label": "Ethics and testimony",
  "intro": "Start with forgiveness, then examine hidden knowledge, prayer for earlier believers, a reported explanation of conduct and the burden of evidence. Neither blanket condemnation nor blanket exemption follows automatically.",
  "steps": [
    [
      "uhud-pardon",
      "What does the pardon establish?",
      "Distinguish acknowledgement of a lapse, the scope of forgiveness and later judgments."
    ],
    [
      "hidden-hypocrisy",
      "Who can identify concealed hypocrisy?",
      "Compare ordinary knowledge, revelation and what the verse actually names."
    ],
    [
      "later-believers",
      "For whom is forgiveness sought?",
      "Read the qualifications attached to the earlier believers and to those who follow."
    ],
    [
      "hatib-letter",
      "Does a wrong act settle belief?",
      "Distinguish the reported explanation, the response and the link to revelation."
    ],
    [
      "slander-burden",
      "What counts as responsible testimony?",
      "Separate the account of a false accusation from a later warning against circulating harmful information."
    ]
  ]
},
{
  "id": "promise-return",
  "title": "What follows from the promise of a righteous future?",
  "label": "Promise and return",
  "intro": "Separate a promise of inheritance and religious vindication, an interpretation of a selective gathering, and reports of Jesus's return. Test which propositions identify the Mahdi and which remain interpretive.",
  "steps": [
    [
      "earth-inheritance",
      "Who are the righteous inheritors?",
      "Compare the broader promise with a particular application in later commentary."
    ],
    [
      "religion-promise",
      "When is the promise fulfilled?",
      "Distinguish the report of descent from the attributed interpretation of the Quranic promise."
    ],
    [
      "selective-return",
      "Is a group a separate gathering?",
      "Compare the immediate context with the universal gathering and the two explanatory readings."
    ],
    [
      "jesus-death",
      "Whose death does the verse mean?",
      "Separate the pronoun question from a Companion's verse citation and a different report of Jesus's prayer."
    ],
    [
      "jesus-sign",
      "What identifies the sign and leader?",
      "Compare reports of Jesus's return while distinguishing the unnamed commander from an expressly identified descendant."
    ]
  ]
},
{
  "id": "prophetic-teaching",
  "title": "What is entrusted to the Prophet as teaching?",
  "label": "Prophetic teaching",
  "intro": "Read the limits of speech, revelation, false attribution, explanation and conveyance. Distinguish recited revelation, attributed explanations and claims about later authority.",
  "steps": [
    [
      "infallibility",
      "What kind of speech is protected?",
      "Compare the assertion about desire with a report about recording speech."
    ],
    [
      "context-53-4",
      "What does the pronoun encompass?",
      "Separate revealed communication from delegated religious decisions."
    ],
    [
      "context-69-44",
      "Is a conditional warning an event?",
      "Distinguish what would follow from false ascription from an assertion that it happened."
    ],
    [
      "context-16-44",
      "What is the task of explanation?",
      "Compare the text's explanatory commission with interpretations of its scope."
    ],
    [
      "context-5-99",
      "Does proclamation settle acceptance?",
      "Read the general mission with the distinct report about a specific command."
    ]
  ]
},
{
  "id": "rank-deputyship",
  "title": "How far does the analogy of Aaron extend?",
  "label": "Rank and deputyship",
  "intro": "Compare the prayer for a helper, the named brother, participation, temporary deputyship and the explicit exception to the rank analogy. Separate the Quran narrative from reports and later interpretation.",
  "steps": [
    [
      "manzilah",
      "What does a helper's office mean?",
      "Distinguish Moses's request from the later analogy about ʿAlī."
    ],
    [
      "context-20-30",
      "What follows from kinship?",
      "Compare an explicitly named brother with the person compared to him."
    ],
    [
      "context-20-32",
      "Is sharing an affair inheriting it?",
      "Compare distinct readings of sharing the mission."
    ],
    [
      "context-7-142",
      "What authority exists during absence?",
      "Examine the timed appointment and its assigned duties."
    ],
    [
      "aaron-exception",
      "Which positions does the exception transfer?",
      "Compare the report's words with an explicitly attributed explanation."
    ]
  ]
},
{
  "id": "justice-trust",
  "title": "What does justice require from those who hold a trust?",
  "label": "Justice and trust",
  "intro": "Follow divine justice, impartial testimony, fairness despite hostility, return of trusts and responsible verification. Distinguish moral principles, historical applications and claims about particular officeholders.",
  "steps": [
    [
      "divine-justice",
      "Is generosity a departure from justice?",
      "Compare God's promise of fair reckoning with a separately attributed teaching."
    ],
    [
      "context-4-135",
      "Can loyalty override testimony?",
      "Compare the sources about impartial judgment and truthful testimony."
    ],
    [
      "context-5-8",
      "Can an opponent still be treated fairly?",
      "Distinguish the verse's anti-bias rule from an example involving a family gift."
    ],
    [
      "context-4-58",
      "Which trust is being returned?",
      "Compare a property-related history with an attributed rule of succession."
    ],
    [
      "context-4-83",
      "Does referral mean unqualified obedience?",
      "Compare a reported verification of rumor and an explicit application of the verse."
    ]
  ]
},
{
  "id": "prayer-guidance",
  "title": "How does a believer continue to seek guidance?",
  "label": "Prayer and guidance",
  "intro": "Follow dependence, repeated guidance, righteous examples, divine nearness and intercession. Distinguish what prayer says directly from conditions and persons identified in commentary and reports.",
  "steps": [
    [
      "context-1-5",
      "What do worship and assistance share?",
      "Identify the two distinct requests and their common object."
    ],
    [
      "straight-path",
      "Why ask for guidance again?",
      "Compare explanations of persistence after belief."
    ],
    [
      "context-1-7",
      "Who exemplifies the path?",
      "Trace the categories to 4:69 without turning them into labels for contemporary people."
    ],
    [
      "context-2-186",
      "What does response to prayer mean?",
      "Distinguish the promise of nearness from later accounts of response."
    ],
    [
      "context-20-109",
      "Who may intercede?",
      "Compare the permission condition with the reported circumstances."
    ]
  ]
},
{
  "id": "divine-uniqueness",
  "title": "How does divine uniqueness shape faithful practice?",
  "label": "Divine uniqueness",
  "intro": "Compare sustaining power, the denial of likeness, the creation of Jesus, an invitation to common worship and the practical content of righteousness.",
  "steps": [
    [
      "ayat-al-kursi",
      "What does the kursī explain?",
      "Compare the distinct interpretations and attributed scale comparisons."
    ],
    [
      "context-42-11",
      "Does hearing imply bodily likeness?",
      "Read both affirmations in the same verse."
    ],
    [
      "context-3-59",
      "What follows from fatherless creation?",
      "Test the analogy with Adam."
    ],
    [
      "context-3-64",
      "What makes common ground possible?",
      "Distinguish invitation, condition and reported occasion."
    ],
    [
      "context-2-177",
      "What does belief require in practice?",
      "Compare convictions and independently named obligations."
    ]
  ]
},
{
  "id": "household-address",
  "title": "Where does the household address change?",
  "label": "Household and audience",
  "intro": "Trace the wives' address, the return to their homes, different familial relationships and the Prophet's warning to kin. Keep the Quranic terms separate from claims supplied by reports.",
  "steps": [
    [
      "context-33-32",
      "Who receives the initial instruction?",
      "Compare explicit address and the inference of continuity."
    ],
    [
      "context-33-34",
      "What does the return to the homes establish?",
      "Test two possible structures of the intervening clause."
    ],
    [
      "context-33-6",
      "What does the maternal title confer?",
      "Separate honor and different legal consequences."
    ],
    [
      "succession",
      "Does warning relatives designate a successor?",
      "Compare the Ṣafā and meal traditions without conflating them."
    ],
    [
      "context-26-215",
      "Who receives the instruction of gentleness?",
      "Distinguish believing followers from the audience of the warning."
    ]
  ]
},
{
  "id": "promise-time",
  "title": "What can promises of deliverance tell us about timing?",
  "label": "Deliverance and timing",
  "intro": "Move from the historical oppression in Egypt to later applications of the promise, the conditions of security and the distinction between an event, its duration and its date.",
  "steps": [
    [
      "context-28-4",
      "Who is oppressed in the first scene?",
      "Identify the immediate referent before reading the promise."
    ],
    [
      "occultation",
      "How does the promise reach a later setting?",
      "Separate historical reversal from an attributed later application."
    ],
    [
      "context-24-55",
      "What are the conditions of promised security?",
      "Compare partial realizations, political interpretations and the future application."
    ],
    [
      "hour-knowledge",
      "What knowledge about the Hour is withheld?",
      "Compare the two direct commentaries and the later analogy."
    ],
    [
      "reappearance-date",
      "Does a duration disclose a date?",
      "Compare the distinct numerical claims and named grades without calculating a deadline."
    ]
  ]
},
{
  "id": "covenant-obedience",
  "title": "What distinguishes appointed leadership from fidelity?",
  "label": "Covenant and obedience",
  "intro": "Follow divine appointment, twelve representatives, covenant breach, the duty of obedience and the scope of collective allegiance. Test the claims of a particular office and its conditions.",
  "steps": [
    [
      "context-32-24",
      "Does a qualification confer an office?",
      "Separate the act of appointment from patience and certainty."
    ],
    [
      "twelve-successors",
      "Which group of twelve is meant?",
      "Compare Israelite representatives, the pledge delegates and the later succession reports."
    ],
    [
      "context-5-13",
      "Can a covenant be broken despite representation?",
      "Identify the consequences and exceptions in the next verse."
    ],
    [
      "obedience-scope",
      "What is the scope of obedience?",
      "Compare conditional authority and the infallibility argument."
    ],
    [
      "context-5-56",
      "Does a collective promise name one leader?",
      "Distinguish the group outcome from a single officeholder."
    ]
  ]
},
{
  "id": "authority-representation",
  "title": "What do the reported words of authority establish?",
  "label": "Authority and representation",
  "intro": "Compare the walī description, the completion declaration, the mawlā formula, the representation at Mubāhalah and the different two-trust wordings. Keep the evidence for each claim separate.",
  "steps": [
    [
      "wilayah",
      "What does the walī description establish?",
      "Read the competing exegesis and actual evaluation of transmitted accounts."
    ],
    [
      "context-5-3",
      "Which date is attached to completion?",
      "Compare the contrary ʿArafah and Ghadīr accounts and the attribution boundary."
    ],
    [
      "mawla-meaning",
      "What does the short mawlā formula specify?",
      "Compare the reported formula, its route and the later Imam's explanation."
    ],
    [
      "delegation-rank",
      "Does distinction establish every office?",
      "Compare the Companion's account and the later mapping of the Quranic terms."
    ],
    [
      "two-trusts-words",
      "Which instructions occur in which reports?",
      "Distinguish formulations and shared lower transmission."
    ]
  ]
},
  {
    "id": "succession-procedure",
    "title": "What establishes a succession procedure?",
    "label": "Succession procedure",
    "intro": "Compare delegated worship, an unfinished document, family or tribal claims and reported precedents. Each supports a distinct proposition.",
    "steps": [
      [
        "prayer-leadership",
        "What does leading prayer establish?",
        "Separate an assigned worship duty from a binding political appointment."
      ],
      [
        "last-document",
        "What can an unfinished document establish?",
        "Keep the requested writing separate from other succession reports."
      ],
      [
        "pledge-kinship",
        "Whose kinship is relevant?",
        "Compare the argument from Quraysh with the narrower family claim."
      ],
      [
        "successor-precedents",
        "Which precedents establish a rule?",
        "Distinguish a reported choice of procedure from a command of the Prophet."
      ]
    ]
  },
  {
    "id": "legal-disagreements",
    "title": "How are legal disagreements tested?",
    "label": "Legal disagreements",
    "intro": "Separate the Quranic rule from disputed reports, the property or practice at issue, and the interpretive rules used to resolve a disagreement.",
    "steps": [
      [
        "context-4-7",
        "What property is subject to inheritance?",
        "Identify the estate or gift before applying the general rule."
      ],
      [
        "temporary-marriage",
        "What establishes a legal repeal?",
        "Compare canonical wording, transmitted explanation and the alleged later prohibition."
      ]
    ]
  },
  {
    "id": "civil-reconciliation",
    "title": "What does justice require amid communal conflict?",
    "label": "Civil reconciliation",
    "intro": "Distinguish the community's religious status, respect for the Prophet's family, responsibility for aggression and the conditions of a just settlement.",
    "steps": [
      [
        "civil-conflict",
        "Does communal status erase wrongdoing?",
        "Read the reconciliation rule alongside the report of al-Ḥasan."
      ],
      [
        "basra-authority",
        "Does a respected title confer political authority?",
        "Distinguish the Quranic title from competing historical claims."
      ],
      [
        "siffin-responsibility",
        "What does a reported prediction establish?",
        "Compare the prophetic reports and the attributed letter without assigning individual motives."
      ]
    ]
  },
  {
    "id": "karbala-choices",
    "title": "What can the sources establish about conscience and commitment?",
    "label": "Karbala choices",
    "intro": "Study attributed worship, allegiance, disputed representations, voluntary loyalty and repentance. These Quranic connections are thematic, and shared historical material is not independent confirmation.",
    "steps": [
      [
        "hurr-prayer",
        "Does religious deference establish allegiance?",
        "Distinguish worship from explicitly stated authority."
      ],
      [
        "yazid-pledge",
        "What does the demand for allegiance promise?",
        "Separate the reported condition from a guaranteed outcome."
      ],
      [
        "negotiation-terms",
        "Who actually reports the proposed terms?",
        "Examine the claim and the accompanying witness's contrary testimony."
      ],
      [
        "companions-choice",
        "What did the companions agree to?",
        "Separate permission from practical freedom and the reported replies."
      ],
      [
        "hurr-return",
        "What does acknowledgement of wrongdoing establish?",
        "Compare the reported repentance with the earlier act of religious deference."
      ]
    ]
  }
];

export function readAt(path:string,step:number){
 return "/research/?"+new URLSearchParams({path,step:String(step)}).toString();
}
export const guidedStudyCount=new Set(paths.flatMap(p=>p.steps.map(([id])=>id))).size;
// These are editorial reading routes keyed by their actual focal verse, not claims of revelation.
export function guidedRoutesForVerse(ref:string){
 return paths.flatMap(path=>path.steps.flatMap(([id,title],i)=>guidedEvidence[id]?.verse===ref?
  [{id,title,path:path.id,label:path.label,href:readAt(path.id,i+1)}]:[]));
}
