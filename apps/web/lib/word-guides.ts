
// AI-authored readings, distinct from the edition feed and from the Quran witness.
type Citation=readonly [string,string];
type View={text:string; sources:Citation[]};
export type Guide={
  heading:string; count:string; context:[string,string,number?][];
  sunni:View; shia:View; inference:string; challenge:string; test:string;
  further?:Citation[];
};
const kat=(v:string):Citation=>["Ibn Kathīr · Arabic · "+v,"https://quran.ksu.edu.sa/tafseer/katheer/sura"+v.replace(":","-aya")+".html"];
const nur=(v:string):Citation=>["Nūr al-Qurʾān · English · "+v,"https://thaqalayn.com/quran/"+v.replace(":","/")];
const kafi=(n:number):Citation=>["Al-Kāfī · 1/4/64/"+n,"https://thaqalayn.com/hadith/1/4/64/"+n];
const report=(name:string,id:string):Citation=>[name,"https://sunnah.com/"+id];
const muslim=report("Muslim · 2424","muslim:2424");
export const guides:Record<string,Guide>={
  mubahilah:{
    heading:"Who is included in “ourselves”?",
    count:"The corpus records 298 instances of the root, including 295 uses of the noun nafs. Only three combine the plural anfus with “our”, allowing for case and an attached conjunction.",
    context:[
      ["3:61","The two parties are to call their sons, their women and their own selves. The dispute concerns Jesus (peace be upon him). Wa-anfusanā is joined to the other objects of the call.",17],
      ["6:130","Anfusinā is genitive after ʿalā. The speakers testify against themselves.",18],
      ["7:23","Anfusanā is accusative, as in 3:61. Two speakers acknowledge that they wronged themselves. The plural allows two distinct people to speak together.",4],
      ["24:61","The suffix changes to “your”. The same form occurs twice, first about eating and later about greeting one another."],
      ["49:11","Defaming other members of the community is expressed through the language of the self."]
    ],
    sunni:{
      text:"Saʿd reports that the Prophet Muhammad (peace be upon him and his family) called ʿAlī, Fāṭimah, al-Ḥasan and al-Ḥusayn (peace be upon them). Muslim and al-Tirmidhī share this witness. In his Arabic commentary Ibn Kathīr transmits an explanation attributed to Jābir pairing the Prophet and ʿAlī under “ourselves”. He prefers a version from al-Shaʿbī that omits the Companion. The attribution therefore remains disputed.",
      sources:[report("Muslim · 2404d","muslim:2404d"),report("Al-Tirmidhī · 2999","tirmidhi:2999"),kat("3:61")]
    },
    shia:{
      text:"Nūr al-Qurʾān counts ʿAlī as the Prophet’s self in this encounter. Al-Ṭabāṭabāʾī counts two selves, two sons and one woman. A debate attributed to Imam al-Riḍā (peace be upon him) expressly challenges the reading that limits the phrase to the Prophet. This is interpretive testimony from a later discussion.",
      sources:[nur("3:61"),["Al-Mīzān · 3:61–63, commentary on the invitation","https://almizan.org/chapter-3-al-imran/verses-61-63"],["ʿUyūn akhbār al-Riḍā · book 2, ch. 23, report 1, third verse","https://thaqalayn.com/hadith/11/2/23/1"]]
    },
    inference:"The two sons and Fāṭimah account for the first two categories. Where does that leave ʿAlī? Including him with the Prophet under “ourselves” best explains the selection. The force of this argument comes from matching the invitation to the people summoned. Representation in this encounter is a specific distinction. Literal identity, equality in every office and succession each go beyond what this wording establishes.",
    challenge:"Ibn Taymiyya also places ʿAlī among the men called. He explains the choice through family proximity and disputes the inference of equal rank. The parallel “your selves” makes a collective reading plausible on both sides.",
    test:"An independent report explaining the governing role, if any, that the Prophet assigned to ʿAlī on this occasion would matter more than another list of names.",
    further:[
      ["Ibn Taymiyya · Minhāj al-sunnah 7, pp. 125–126","https://qurangallery.com/maktabah/book/927/p/3323"],
      ["Al-Rāzī · Mafātīḥ al-ghayb, 3:61, fifth question","https://quran-tafsir.net/alrazy/sura3-aya61.html"],
      ["Ibn Manẓūr · Lisān al-ʿArab, نفس · senses and plurals","https://arabiclexicon.hawramani.com/?p=4593#7e616a"],
      ["Al-Rāghib · Mufradāt, نفس · compare 6:93 and 2:235","https://quranpedia.app/uloom/raghib/w/n0f0s0.html"],
      ["Andisheh · comparative study, 2021, pp. 117–142 · abstract only","https://www.magiran.com/paper/2280158"]
    ]
  },
  wilayah:{
    heading:"Can one example define the whole group?",
    count:"The corpus lists 86 instances of the noun walī among 232 occurrences of the root. Mawlā is a different noun from this family.",
    context:[["5:55","The singular expression for your walī is followed by a plural description of believers."],["5:56","The next verse returns to allegiance and the same parties."],["9:71","Believing men and women have reciprocal obligations to one another."]],
    sunni:{text:"Al-Ṭabarī preserves both a broad reference to believers and reports identifying Imam ʿAlī (peace be upon him). In report 12210 the act of giving a ring appears within the wider reading.",sources:[["Al-Ṭabarī · 5:55, reports 12210–12214","https://quran.ksu.edu.sa/tafseer/tabary/sura5-aya55.html"]]},
    shia:{text:"Nūr al-Qurʾān connects giving during the bow to ʿAlī. Al-Kāfī relates the passage to a duty of allegiance explained by the Prophet (peace be upon him and his family).",sources:[nur("5:55"),kafi(4)]},
    inference:"A verse can honour one person’s act and describe a general obligation at the same time. The force of the obligation is the remaining question.",
    challenge:"A reading of exclusive leadership must explain the plural. A purely reciprocal reading must explain why this particular act is singled out in the reports.",
    test:"Evidence explicitly limiting the exercise of authority to one person would separate the two claims."
  },
  mawla:{
    heading:"What relationship does mawlā establish?",
    count:"The corpus distinguishes 18 uses of the noun mawlā from 86 of walī. The report at Ghadīr must be read on its own terms.",
    context:[["47:11","God’s protection of believers contrasts with the condition of those who disbelieve."],["8:40","Mawlā appears alongside a term for a helper."],["5:67","The word here is balligh, a command to convey. Mawlā is part of the reported declaration."]],
    sunni:{text:"Ibn Kathīr on 47:11 recalls an exchange after Uḥud about who protects the believers. Al-Tirmidhī’s short formula relates Imam ʿAlī (peace be upon him) to everyone who bears that relationship to the Prophet (peace be upon him and his family). It gives no date of transfer.",sources:[kat("47:11"),report("Al-Tirmidhī · 3713","tirmidhi:3713")]},
    shia:{text:"The report in al-Kāfī places the proclamation at Ghadīr within an explanation of divinely required allegiance. This supplies an argument about authority beyond the isolated noun.",sources:[kafi(4)]},
    inference:"The repeated relation in the report supports a claim on the audience. Identifying its political consequences depends on the surrounding speech and occasion.",
    challenge:"A protective relationship can impose an enduring obligation without settling who governs next. Conversely, a translation as casual friendship must account for the formal declaration.",
    test:"An independently supported version specifying when authority passes and what it includes would distinguish these readings."
  },
  "context-2-30":{
    heading:"Who makes a khalīfah?",
    count:"The corpus lists nine instances under the noun khalīfah, including plurals. The much larger root family also includes verbs and expressions of difference.",
    context:[["2:30","God announces the placing of a khalīfah on earth."],["38:26","God addresses David (peace be upon him) directly and commands just judgment."],["6:165","The plural is applied to people on earth in a passage about being tested."]],
    sunni:{text:"Ibn Kathīr reads 2:30 against successive generations. On 38:26 he applies the warning to those who judge and govern.",sources:[kat("2:30"),kat("38:26")]},
    shia:{text:"Nūr al-Qurʾān emphasizes representing God through human qualities at 2:30. Its treatment of David connects his appointment to the obligation to resist desire in judgment.",sources:[nur("2:30"),nur("38:26")]},
    inference:"God’s agency is explicit. The comparison with David establishes a real precedent for a divinely appointed ruler. A rule covering every later succession needs a further argument.",
    challenge:"Successive generations in 6:165 make an exclusively political definition too narrow. Conversely, a general meaning cannot erase David’s particular commission.",
    test:"A text extending the same appointment procedure to leadership after the Prophet would connect the precedent to the disputed office."
  },
  jaail:{
    heading:"What does God’s act of making establish?",
    count:"The corpus lists six instances of the active participle jāʿil within a root family of 346 occurrences. Its complements matter.",
    context:[["2:30","The agent announces a role on earth."],["2:124","The attached kāf addresses Abraham (peace be upon him) directly. Imāman specifies his role."],["38:26","A completed verb names David (peace be upon him) as the recipient."],["2:22","The related verb describes making the earth a resting place."]],
    sunni:{text:"Ibn Kathīr treats Abraham’s leadership as the reward for faithfully completing his trials. In the earlier passage he also considers succession across generations.",sources:[kat("2:124"),kat("2:30")]},
    shia:{text:"Nūr al-Qurʾān reads the grant to Abraham as a distinct dignity conferred after trial. The words about his descendants turn the question toward who qualifies for the covenant.",sources:[nur("2:124")]},
    inference:"The common agent matters. Both passages attribute the act to God, and the direct address in 2:124 shows a personal designation.",
    challenge:"The verb has a broader range than appointment to public office. The object and the setting determine the particular result.",
    test:"A connecting text specifying whether a later community may choose or must recognize a named appointee would settle more than a root count."
  },
  imamate:{
    heading:"What kind of leadership is granted?",
    count:"The corpus groups twelve occurrences under the noun imām. The same root also yields nouns with other meanings.",
    context:[["2:124","A grant follows trials. The answer concerning descendants excludes wrongdoers."],["21:73","Leaders guide by divine command."],["28:41","A group of leaders calls people towards the Fire."],["11:17","The book of Moses is described as a guide."]],
    sunni:{text:"Ibn Kathīr describes Abraham (peace be upon him) as an example for others to follow in worship and obedience after fulfilling his duties.",sources:[kat("2:124")]},
    shia:{text:"Nūr al-Qurʾān treats this as a further rank granted after earlier responsibilities. It reasons from the covenant and the exclusion of wrongdoing to the fitness of later Imams.",sources:[nur("2:124")]},
    inference:"The context supplies the value of the office. Divine choice and a moral restriction are explicit in this particular grant.",
    challenge:"Must the exclusion cover someone who did wrong earlier and repented? The noun for leader cannot decide the temporal scope of that qualification.",
    test:"A direct explanation of whether past wrongdoing permanently bars a candidate would materially change the comparison."
  },
  "obedience-scope":{
    heading:"Who holds authority?",
    count:"The corpus counts 166 uses of the noun amr within 248 occurrences of its root. The narrower expression ulī al-amr occurs here and in 4:83.",
    context:[["4:59","The imperative to obey is repeated before the Messenger. Holders of authority follow by conjunction. Disputes are referred to God and the Messenger."],["4:83","News of safety or danger is referred to the Messenger and holders of authority. The passage mentions those capable of assessing it."]],
    sunni:{text:"Ibn Kathīr includes rulers and scholars, with obedience conditioned by what is right. This reading treats the return to revelation in disputes as a practical safeguard.",sources:[kat("4:59")]},
    shia:{text:"Nūr al-Qurʾān identifies the holders with the Imams. Al-Kāfī presents an explanation attributed to Imam al-Ṣādiq (peace be upon him) that compares prophetic identification of their persons to explanation of the details of prayer.",sources:[nur("4:59"),kafi(1)]},
    inference:"The command is substantial. A claim to know exactly who bears it depends on an interpretation of the command’s scope and the evidence identifying its recipients.",
    challenge:"The conjunction supports a close connection to obedience to the Messenger. The instruction about disputes raises the question of how an error would be handled.",
    test:"Compare reports naming the officeholders and specifying any conditions on obedience. A second use of amr alone would add little."
  },
  purification:{
    heading:"Who belongs to the household?",
    count:"The corpus lists 127 occurrences of ahl. The second noun, bayt, narrows the relationship to a house. A list of relatives cannot be recovered from ahl alone.",
    context:[["33:32","The wives are addressed directly."],["33:33","The opening commands use feminine plural forms. The purification clause uses a masculine plural form."],["33:34","The feminine plural resumes."],["11:73","The household expression occurs in a reply to Abraham’s wife."]],
    sunni:{text:"Ibn Kathīr includes the wives through context and also cites evidence for a wider group. In Muslim, ʿĀʾishah describes the cloak gathering of Imam ʿAlī, Lady Fāṭimah, al-Ḥasan and al-Ḥusayn (peace be upon them) with the Prophet (peace be upon him and his family).",sources:[kat("33:33"),muslim]},
    shia:{text:"Nūr al-Qurʾān reads the changed address with reports identifying the five. Al-Kāfī gives the cloak episode a role in explaining which household members the Prophet designated.",sources:[nur("33:33"),kafi(1)]},
    inference:"The reports make a strong case for inclusion of the five. The grammatical change allows a mixed group. Whether everyone else is excluded is a separate question.",
    challenge:"An exclusive reading must account for the surrounding address. A broad reading must explain the deliberate selection in the cloak reports.",
    test:"A reliable clarification explicitly delimiting the people addressed in this clause would help resolve the boundary."
  },
  rijs:{
    heading:"How far does purification extend?",
    count:"The corpus records ten uses of the noun rijs. The contexts include conduct, beliefs and prohibited food.",
    context:[["33:33","Removal is paired with an emphatic expression of purification."],["5:90","The term qualifies a group of prohibited practices."],["6:145","The term appears in a passage about food."],["22:30","It qualifies what is to be avoided in connection with idols."]],
    sunni:{text:"Ibn Kathīr relates the clause to the directions given to the wives and discusses additional recipients. Muslim records the Prophet (peace be upon him and his family) reciting the clause at the cloak gathering.",sources:[kat("33:33"),muslim]},
    shia:{text:"Nūr al-Qurʾān distinguishes God’s effective will here from a general instruction to remain pure. This is the step that carries the argument toward protection from sin.",sources:[nur("33:33")]},
    inference:"The intensified language gives purification particular force. Its theological scope depends on how the divine will operates here.",
    challenge:"A moral charge and a guarantee of protection have different consequences. The range of the noun elsewhere cannot decide which applies.",
    test:"An explanation addressing duration and whether error as well as sin falls within this removal would directly affect the argument."
  },
  "religion-promise":{
    heading:"Does the verb identify who brings the promise about?",
    count:"In 9:33, 48:28 and 61:9 the eighth word has the same structure. The opening lām expresses purpose. Yuẓhira is a form IV verb in the subjunctive. The final -hu is its masculine singular object, read here as the religion of truth.",
    context:[["9:33","Read the purpose clause after the attempt to extinguish God’s light.",8],["48:28","The same expression follows a promised entry into the Sacred Mosque and ends with God as witness.",8],["61:9","The form recurs after the image of light. Compare the end of the verse with 9:33.",8]],
    sunni:{text:"Ibn Kathīr at 9:33 illustrates the reach of the mission through reports of its spread. At 61:9 he refers back to that treatment.",sources:[["Ibn Kathīr · English abridgement · 9:33","https://quran.com/9:33/tafsirs/en-tafisr-ibn-kathir"],["Ibn Kathīr · English abridgement · 61:9","https://quran.com/61:9/tafsirs/en-tafisr-ibn-kathir"]]},
    shia:{text:"Nūr al-Qurʾān distinguishes the spread of the message from its eventual completion. A report through Abū Baṣīr attributes the final realization to the rising of al-Qāʾim.",sources:[nur("9:33"),nur("61:9"),["Al-Ṣadūq · Kamāl al-Dīn · 39/2/55/16","https://thaqalayn.com/hadith/39/2/55/16"]]},
    inference:"A statement of purpose can accommodate several stages. The object pronoun refers to what is made to prevail. Identifying the agent of a later stage requires evidence beyond the pronoun.",
    challenge:"An authoritative interpretation can identify a particular fulfilment even when the grammatical form is general. Repetition of the form does not establish the authority of the reported interpretation.",
    test:"Check for an independent route giving the same identification and for an early explanation of whether the fulfilment is partial or final.",
    further:[["Quranic Arabic Corpus · 9:33:8","https://corpus.quran.com/wordbyword.jsp?chapter=9&verse=33"],["Quranic Arabic Corpus · 48:28:8","https://corpus.quran.com/wordbyword.jsp?chapter=48&verse=28"],["Quranic Arabic Corpus · 61:9:8","https://corpus.quran.com/wordbyword.jsp?chapter=61&verse=9"]]
  },
  saqifah:{
    heading:"What does consultation require?",
    count:"The corpus records four forms from this root. Shūrā itself occurs once. A connected verb and a second noun illuminate the practice.",
    context:[["42:38","Shared affairs are conducted through counsel among the group."],["3:159","The Messenger is told to consult. A singular address follows when the decision is made."],["2:233","A decision on weaning involves mutual agreement and consultation."]],
    sunni:{text:"Ibn Kathīr gives the example of ʿUmar’s council of six. In al-Bukhārī, ʿUmar recalls the pledge at Saqīfah and warns against pledging without consultation.",sources:[kat("42:38"),report("Al-Bukhārī · 6830","bukhari:6830")]},
    shia:{text:"Nūr al-Qurʾān values consultation in administration. It relates a distinction attributed to Imam ʿAlī (peace be upon him) between matters governed by revelation and issues requiring counsel.",sources:[nur("42:38")]},
    inference:"The shared principle is real. A prior binding designation, if established, would change which questions remain for the community to decide.",
    challenge:"Evidence of actual consultation cannot establish that everyone entitled to participate was heard. The verse itself sets no voting procedure.",
    test:"A contemporaneous account defining the participants and explaining the binding force of the decision would sharpen the historical comparison."
  },
  "context-16-44":{
    heading:"What does the purpose clause require the Messenger to explain?",
    count:"Quranic Arabic Corpus identifies li-tubayyina at word 6 of both 16:44 and 16:64: purpose lām, form II imperfect, second-person masculine singular, subjunctive. The doubled yāʾ belongs to the verbal form; the final vowel marks mood.",
    context:[["16:44","The direct address follows the revelation of the Reminder; what was sent down is the object of making clear.",6],["16:64","The same form follows the restriction mā … illā. The object now specifies that over which the audience differs.",6]],
    sunni:{text:"Ibn Kathīr's Arabic explanation of 16:64 treats the revealed Book as resolving disputes. The explicit subject of the purpose verb is the Messenger, not an unnamed later office.",sources:[kat("16:44"),kat("16:64")]},
    shia:{text:"Nūr at 16:44 connects the Messenger’s explanation to learning from knowledgeable people. Its 16:64 commentary connects clarification with the prophetic mission and divine guidance. The general need for expertise is an application, distinct from the direct addressee.",sources:[nur("16:44"),nur("16:64")]},
    inference:"The identical grammatical construction confirms that revelation and the Messenger's explanatory work belong together. Neither the form II verb nor the purpose particle gives a later interpreter's name.",
    challenge:"One side may infer that continuing authoritative clarification is necessary; another may hold that the preserved Quran and Prophetic teaching suffice. Both need additional evidence about transmission and successor authority.",
    test:"A reliably transmitted instruction naming the post-Prophetic interpreter and defining that authority could decide a further claim. Grammar alone cannot.",
    further:[["Quranic Arabic Corpus · 16:44:6","https://corpus.quran.com/wordmorphology.jsp?location=(16:44:6)"],["Quranic Arabic Corpus · 16:64:6","https://corpus.quran.com/wordmorphology.jsp?location=(16:64:6)"],["Close reading · 16:44","/quran/16/44/#tafsir"]]
  },
  "context-21-73":{
    heading:"What makes a leader’s guidance different from the title itself?",
    count:"The imperfect plural yahdūna occupies word 3 of 21:73 and word 4 of 32:24. The next word combines the preposition bi-, the noun amr and the divine first-person plural possessive suffix. In 28:41, the title aʾimmatan is the same but the following predicate is different.",
    context:[["21:73","The pronoun in the appointing verb refers back to the named righteous figures in 21:72; guidance is qualified by Our command.",3],["32:24","From among the people addressed in the preceding passage, leaders guide by the divine command; patience and certainty accompany the description.",4],["28:41","The noun for leaders is identical to 21:73:2, but these leaders call towards the Fire. The title as such does not guarantee righteousness.",2]],
    sunni:{text:"Al-Ṭabarī at 21:73 identifies Abraham, Isaac and Jacob as exemplars in obedience and reads command as God ordering them to guide. At 28:41 he identifies the contrary example as Pharaoh and his people.",sources:[["Al-Ṭabarī · Arabic · 21:73","https://quran.ksu.edu.sa/tafseer/tabary/sura21-aya73.html"],["Al-Ṭabarī · Arabic · 28:41","https://quran.ksu.edu.sa/tafseer/tabary/sura28-aya41.html"]]},
    shia:{text:"Nūr at 21:73 distinguishes the rank of Imamate from conveying revelation and argues that its guidance includes putting divine programs into effect. Al-Kāfī 1/4/25/2, through Ṭalḥah ibn Zayd to al-Ṣādiq, explicitly contrasts the two verses by whose command has priority. Al-Majlisī (Mirʾāt 2/443) grades that route weak, resembling trustworthy; al-Behbūdī does not select it. The report is a later interpretation, not the Quran's wording.",sources:[nur("21:73"),["Al-Kāfī · 1/4/25/2 · Arabic and named grades","https://thaqalayn.com/hadith/1/4/25/2"]]},
    inference:"The contrast makes the qualification of guidance essential. This strengthens the case that divine command, rather than a title alone, defines faithful leadership. It does not identify every later rightful leader.",
    challenge:"The same appointing verb and title occur in the negative example. A conclusion about a specific infallible office must explain the contrasting predicates and establish the additional historical designation.",
    test:"An independently supported report defining the scope of the command and naming those to whom it applies would bear on the disputed office, not simply repeat the noun.",
    further:[["Quranic Arabic Corpus · 21:73:3","https://corpus.quran.com/wordmorphology.jsp?location=(21:73:3)"],["Quranic Arabic Corpus · 28:41:2","https://corpus.quran.com/wordmorphology.jsp?location=(28:41:2)"],["Close reading · 21:73","/quran/21/73/#tafsir"]]
  },
  "context-32-24":{
    heading:"Does patience describe when or why the leaders were appointed?",
    count:"Ṣabarū at 32:24:7 is a third-person masculine plural perfect verb. The current reader has lammā at word 6; the Arabic Corpus labels it temporal. Early commentators also document the reading limā, expressing cause. This is a recitation distinction, not a digital alteration of the Quran.",
    context:[["32:24","In the displayed reading, lammā introduces the time of perseverance. The other documented reading construes perseverance as a reason for the appointment.",7],["21:73","The shared guidance phrase is present without the temporal or causal clause; it is followed by worship and good deeds.",3]],
    sunni:{text:"Al-Ṭabarī records both readings and considers them close in meaning; he describes the first as temporal and the second as causal. Al-Qurṭubī gives named readers for the causal form, including Ḥamzah and al-Kisāʾī, and distinguishes different interpretations of the leaders (prophets or jurists and scholars). Neither comment establishes a new textual change.",sources:[["Al-Ṭabarī · Arabic · 32:24","https://quran.ksu.edu.sa/tafseer/tabary/sura32-aya24.html"],["Al-Qurṭubī · Arabic · 32:24","https://quran.ksu.edu.sa/tafseer/qortobi/sura32-aya24.html"]]},
    shia:{text:"Nūr at 32:24 relates perseverance to the office and reads the imperfect guidance and conviction verbs as enduring qualities. It prefers the apparent religious sense of divine command while acknowledging the creative-command interpretation.",sources:[nur("32:24")]},
    inference:"Both documented recitations associate patience with leadership; the causal reading makes the connection particularly explicit. Yet neither provides an exhaustive test of appointment or names later Imams.",
    challenge:"A quality that characterizes appointed leaders is not logically equivalent to a sufficient condition of appointment. The context speaks of a specific group. The wider theological application requires further premises.",
    test:"A separately established reading tradition and independent reports defining the necessary and sufficient qualifications for appointment could sharpen the inference. Compare the precise recitations and printed editions without changing the displayed witness.",
    further:[["Quranic Arabic Corpus · 32:24:6","https://corpus.quran.com/wordmorphology.jsp?location=(32:24:6)"],["Quranic Arabic Corpus · 32:24:7","https://corpus.quran.com/wordmorphology.jsp?location=(32:24:7)"],["Close reading · 32:24","/quran/32/24/#tafsir"]]
  },

  fadak:{
    heading:"What did Solomon inherit from David?",
    count:"Wa-waritha at 27:16:1 is a perfect verb, with Solomon as subject and David as object. The thing inherited is not separately named. The root also describes material and non-material transfers; the context, rather than the letters alone, must establish which.",
    context:[["27:16","The inherited relationship immediately precedes Solomon's announcement of taught knowledge and divine gifts; it does not list an estate.",1],["19:6","Zechariah asks for an heir, but the objects of inheritance are expressed as people and a family rather than named assets.",1],["4:7","The explicit shares of men and women are in what parents and relatives leave. This is the legal contrast, not an assertion that every asset is privately inheritable.",2],["35:32","The causative form of the same root explicitly identifies the Book as the thing passed on.",2]],
    sunni:{text:"Ibn Kathīr reads 27:16 as kingship and prophecy, relying on the special mention of Solomon and the prophetic-inheritance report. Bukhārī 3092–3093 records, through ʿĀʾishah and ʿUrwah, Fāṭimah's claim and Abū Bakr's invocation of the rule that what the Prophet leaves is charity. The report preserves her disagreement as well as his justification; the paired numbers are one displayed transmission.",sources:[kat("27:16"),report("Bukhārī · 3092–3093 · book 57, report 2","bukhari/57/2")]},
    shia:{text:"Nūr argues that the verse need not exclude material wealth from the inheritance and cites the argument attributed to Fāṭimah in al-Iḥtijāj. Al-Kāfī 7/2/12/1, through Zurārah from al-Bāqir, distinguishes the knowledge inherited by ʿAlī from the estate inherited by Fāṭimah (tarikatahu). Al-Majlisī grades this route ḥasan (Mirʾāt 3/132); al-Behbūdī did not select it. The later report does not identify every item of that estate.",sources:[nur("27:16"),["Al-Kāfī · 7/2/12/1 · Arabic and named grades","https://thaqalayn.com/hadith/7/2/12/1"]]},
    inference:"The Quran does not itself restrict this inheritance to knowledge, and 4:7 supplies a general rule of inheritance. The particular claim about Fadak depends on both the scope and authority of the reported exception and the ownership status of the land.",
    challenge:"The immediate royal and knowledge context supports the narrower reading; it is not a grammatical impossibility. Conversely, a claim that no prophet can transmit material property requires evidence beyond the bare verb. Neither the ḥasan report nor the quoted speech independently proves title to Fadak.",
    test:"Collate the exception's earliest Arabic witnesses and chains, the specific land's status before the Prophet's death, and independent versions of Fāṭimah's claim. A prior gift and an estate share are distinct legal propositions.",
    further:[["Compare Zechariah's request · 19:6","/dalalah/context-19-6/"],["Quranic Arabic Corpus · 27:16:1","https://corpus.quran.com/wordmorphology.jsp?location=(27:16:1)"],["Read Fāṭimah's Quran-connected evidence","/mizan/fadak/"]]
  },
  "context-19-6":{
    heading:"Could the two clauses of Zechariah's prayer mean different kinds of inheritance?",
    count:"The first verb yarithunī (19:6:1) is imperfect with a first-person object suffix. The second verb (word 2) introduces inheritance from Jacob's family with min. Al-Ṭabarī records indicative and jussive readings of both verbs, preferring the indicative description of the requested heir; neither reading names property or prophecy as the inherited object.",
    context:[["19:6","The two clauses attach inheritance to different sources. The request for a pleasing heir follows.",1],["27:16","The perfect verb and named predecessor describe an accomplished inheritance in the royal narrative.",1],["35:32","The causative verb is followed by an explicit object, the Book, confirming a non-material use without making that the only meaning of the root.",2]],
    sunni:{text:"Al-Ṭabarī explicitly prefers wealth from Zechariah and prophecy from Jacob's family, transmitting the mixed explanation through Abū Ṣāliḥ via Ismāʿīl ibn Abī Khālid. He also preserves non-material alternatives. Ibn Kathīr records these same interpretations, including al-Ṭabarī's preference, but considers the disconnected prophetic reports insufficient against the sound reports. Repetition here is not independent evidence for the mixed reading.",sources:[kat("19:6"),["Al-Ṭabarī · Arabic · 19:6 · readings and interpretation","https://quran.ksu.edu.sa/tafseer/tabary/sura19-aya6.html"]]},
    shia:{text:"Nūr 19:6–8 recognizes property, spiritual rank and inclusive interpretations; it argues for the property reading and invokes Fāṭimah's attributed appeal to this verse in al-Iḥtijāj. The historical argument is commentary-supported, not part of the verse. The cited narrative's chain and print text need separate verification.",sources:[nur("19:6")]},
    inference:"The two verbal clauses permit a differentiated interpretation, and al-Ṭabarī is a direct Sunni witness to that possibility. This prevents describing the material reading as exclusively sectarian. It does not establish which reading is correct or independently resolve the application to Fadak.",
    challenge:"Inheritance of knowledge is attested by the Qur'an itself, and the wider narrative concerns a righteous successor. The mixed explanation must justify supplying a different unexpressed object for each verb. The property reading must also contend with the recorded prophetic exception.",
    test:"Compare the two recitations in a named print or recitation edition and the earliest reports on the prayer's inherited object. A general legal conclusion needs independent evidence about the claimed exception, not another gloss of yarithu.",
    further:[["Quranic Arabic Corpus · 19:6:1","https://corpus.quran.com/wordmorphology.jsp?location=(19:6:1)"],["Compare Solomon and the estate claim","/dalalah/fadak/"],["Quranic Arabic Corpus · 35:32:2","https://corpus.quran.com/wordmorphology.jsp?location=(35:32:2)"]]
  },
  manzilah:{
    heading:"Does a supporting minister also become a successor?",
    count:"The Corpus lists the noun wazīr exactly twice: the indefinite accusative at 20:29:3 and 25:35:9. The same root also carries the idea of burden. The verb at 7:142:16 is from a different root (kh-l-f), and directly instructs Aaron to act in Moses' place.",
    context:[["20:29","Moses asks God for a minister from his family; Aaron is named in the next verse and the request is granted at 20:36.",3],["25:35","The completed appointing act confirms that Aaron was made a minister alongside Moses, not simply that the office was requested.",9],["7:142","The imperative ukhlufnī is addressed to Aaron in the context of the mountain appointment; the duty is to act among Moses' people and maintain their affairs.",16]],
    sunni:{text:"Ibn Kathīr distinguishes Aaron's assistance at 20:29 and 25:35 from his deputation at 7:142. Bukhārī 4416 narrates the Tabūk context via Muṣʿab from Saʿd; Muslim 2404a relates the rank comparison through ʿĀmir from Saʿd, with Saʿīd's confirmation from Saʿd. The routes converge on Saʿd and cannot be counted as independent companions.",sources:[kat("20:29"),kat("25:35"),kat("7:142"),report("Bukhārī · 4416","bukhari:4416"),report("Muslim · 2404a · book 44, report 47","muslim/44/47")]},
    shia:{text:"Nūr, volume 9, on 20:29–32, discusses the weight of the ministry and applies the rank report to ʿAlī. In al-Ṣadūq's Maʿānī al-akhbār 1/1/30/1, Jābir's attributed explanation extends the rank to both life and death. Report 2 attributes to al-Sajjād an argument from the Saʿd report, expressly naming Saʿīd ibn al-Musayyib. It invokes the shared witness, rather than supplying a separate companion statement. Neither digital report provides a named chain grade.",sources:[["Nūr al-Qurʾān · vol. 9 · 20:29–32 · Al-Islam.org","https://al-islam.org/es/node/29534"],nur("7:142"),["Maʿānī al-akhbār · 28/1/30/1","https://thaqalayn.com/hadith/28/1/30/1"],["Maʿānī al-akhbār · 28/1/30/2","https://thaqalayn.com/hadith/28/1/30/2"]]},
    inference:"The two Quranic roles reinforce a substantive rank and responsibility, not merely affection. Transferring that role beyond the Prophet's lifetime is a further claim. The prophetic exception excludes prophethood; the wider analogy still needs its scope established.",
    challenge:"Al-Ṣadūq's own commentary argues that post-death succession follows from the comparison despite Aaron's earlier death. That is a counterfactual extension, not an event reported by the Quran. The explicitly contextual Tabūk account supports delegated authority; it neither proves nor disproves an enduring designation by itself.",
    test:"An independently established version defining authority after death, rather than merely repeating the rank analogy, would bear directly on succession. Verify the Jābir route and the al-Sajjād attribution separately from Saʿd's report.",
    further:[["Corpus · both wazīr tokens","https://corpus.quran.com/search.jsp?q=lem%3Awaziyr+pos%3An"],["Al-Ṣadūq · commentary following the two reports","https://thaqalayn.com/chapter/28/1/30"],["Quranic Arabic Corpus · 7:142:16","https://corpus.quran.com/wordmorphology.jsp?location=(7:142:16)"]]
  },
  "twelve-successors":{
    heading:"What does the Quran's rare title naqīb add to the comparison?",
    count:"The Quranic Arabic Corpus records the root n-q-b three times in three different forms. Naqīb occurs only at 5:12:11: a singular indefinite accusative noun after the number twelve. The other forms refer to penetrating a barrier or exploring lands; those uses do not define a theological office.",
    context:[["5:12","The appointing verb takes Israel as its already stated context; the number counts representative individuals. The covenant then specifies duties.",11],["7:160","The same number counts tribes or communities, not named successors. The comparison helps explain representatives of a people.",4],["18:97","The noun naqb concerns penetration of the barrier. This is another derived form of the root, not the title naqīb.",8],["50:36","The form II verb refers to exploring lands by earlier generations.",10]],
    sunni:{text:"Ibn Kathīr identifies tribal representatives and compares them with the twelve representatives at the pledge of ʿAqabah. He also records the Ibn Masʿūd numerical analogy (calling that transmission gharīb) and interprets the Muslim report as righteous caliphs who need not be consecutive. Muslim 1821a, from Jābir ibn Samurah, uses khalīfah, not naqīb, and the Quraysh qualification is supplied by his father.",sources:[kat("5:12"),report("Muslim · 1821a","muslim:1821a")]},
    shia:{text:"Nūr at 5:12 identifies the Israelite chiefs as custodians of tribes and applies the twelve-leader tradition to the Imams. Al-Kāfī 1/4/126/18 uses the same title naqīb and identifies the final Qāʾim. Al-Majlisī (Mirʾāt 6/233) labels this route marfūʿ; al-Behbūdī does not select it. The Arabic counts twelve from the Prophet's descendants, so the report's relation to the conventional count including ʿAlī requires explanation.",sources:[nur("5:12"),["Al-Kāfī · 1/4/126/18 · Arabic and named grades","https://thaqalayn.com/hadith/1/4/126/18"]]},
    inference:"The rare Quranic title and the explicit reuse in a Twelver report form a meaningful lexical parallel. They do not establish that the Quran names a post-Prophetic group. The Sunni numerical tradition and the Twelver title report make separate propositions.",
    challenge:"The ʿAqabah comparison demonstrates that the number and title are not unique to a hereditary series. The Twelver identification requires reliable evidence of the names, order and authority; the non-consecutive caliph reading must in turn explain the twelve as a coherent set.",
    test:"A reliably transmitted text naming the twelve with an unambiguous count and identifying the scope of their office would strengthen an identification. Compare the report variants and the existing transmission audit without promoting a shared phrase to independent evidence.",
    further:[["Corpus root · ن ق ب","https://corpus.quran.com/qurandictionary.jsp?q=nqb"],["Quranic Arabic Corpus · 5:12:11","https://corpus.quran.com/wordmorphology.jsp?location=(5:12:11)"],["Read the twelve-successor evidence","/mizan/twelve-successors/"]]
  },
  "kufa-letters":{
    heading:"What must be verified before a consequential report is accepted?",
    count:"Fatabayyanū at 49:6:8 is a form V imperative addressed to a plural audience. The same verb appears twice in 4:94 (words 9 and 33). Al-Ṭabarī documents the parallel recitation fatathabbatū, from a different root, and accepts both readings as close in sense. This is a recitation distinction, not evidence of a digital alteration.",
    context:[["49:6","The condition concerns news brought by a person described as fāsiq. The next clause states the purpose of verification: preventing harm caused by ignorance.",8],["4:94","The command follows a different condition and is repeated at word 33. In this setting one must not deny the apparent believer’s profession on inadequate grounds.",9]],
    sunni:{text:"Al-Ṭabarī at 49:6 distinguishes the two documented recitations and explains both as withholding judgment until the news is established. Ibn Kathīr also distinguishes a narrator whose unreliability is established from one whose standing is unknown; he records disagreement about the latter.",sources:[kat("49:6"),["Al-Ṭabarī · Arabic · 49:6 · recitation and consequence","https://quran.ksu.edu.sa/tafseer/tabary/sura49-aya6.html"]]},
    shia:{text:"Nūr, volume 17, relates the commonly reported occasion involving al-Walīd and Banū al-Muṣṭaliq. Al-Mīzān at 49:6 distinguishes adequately grounded trust from unsupported solitary testimony. Al-Kāfī 2/1/72/3 (ʿAlī ibn ʿUqbah from al-Ṣādiq) addresses trustworthy conduct, not the occasion of the verse. Al-Majlisī grades it muwaththaq ka-l-ṣaḥīḥ (Mirʾāt 9/11); al-Behbūdī grades it ṣaḥīḥ (1/90). Al-Mīzān cites this report under 49:10: it is a shared witness.",sources:[["Nūr · vol. 17 · 49:6","https://al-islam.org/enlightening-commentary-light-holy-quran-vol-17/surah-al-hujurat-chapter-49"],["Al-Mīzān · Arabic · 49:1–10","https://holyquran.net/tafseer/view.php?book=almizan&ch=49&vr=6"],["Al-Kāfī · 2/1/72/3 · Arabic and named grades","https://thaqalayn.com/hadith/2/1/72/3"]]},
    inference:"The repeated imperative and the harm clause establish a duty of verification. The 4:94 parallel shows that the duty can apply without first declaring a messenger morally unreliable. Neither imperative verifies a later document or establishes a count of supporters.",
    challenge:"The verse does not command that every report be rejected until many independent witnesses exist. Clear corroboration may establish trust, while several versions can still descend from one witness. A missing chain is a limitation rather than evidence that a report is false.",
    test:"For the Kufa correspondence, identify the individual documents, dates, addressees and earliest traceable witnesses; distinguish a count of letters from signatories and independent supporters. Compare competing accounts under the same evidentiary rule.",
    further:[["Corpus · 49:6:8","https://corpus.quran.com/wordmorphology.jsp?location=(49:6:8)"],["Corpus · 4:94:9","https://corpus.quran.com/wordmorphology.jsp?location=(4:94:9)"],["Corpus · 4:94:33","https://corpus.quran.com/wordmorphology.jsp?location=(4:94:33)"],["Close reading · 49:6","/quran/49/6/#tafsir"]]
  },
  "siffin-responsibility":{
    heading:"Does the word for transgression assign responsibility to every individual?",
    count:"Baghat at 49:9:9 is feminine singular perfect, agreeing with the one group described. Tabghī at word 15 is its feminine singular imperfect counterpart. The active participle bāghiyah in Muslim 2916a uses the same root but is not the exact Quranic token.",
    context:[["49:9","The two groups are called believers. The feminine singular verb then distinguishes one group's wrongful conduct. Reconciliation after return to God's command must be just.",9],["42:42","The plural imperfect describes human wrongdoing and transgression without right. The qualification concerns conduct.",7],["6:164","Individual accountability is a separate principle. A collective predicate does not specify a list of individual intentions." ]],
    sunni:{text:"Ibn Kathīr uses 49:9 to distinguish wrongdoing from automatically ceasing to be a believer. Muslim 2916a (book 54, report 88) gives the ʿAmmār report from Umm Salamah, through Saʿīd ibn Abī al-Ḥasan and his mother. Muslim 2915a gives another route through Abū Saʿīd, who refers to an unnamed informant. Both displayed routes here converge on Shuʿbah through Muḥammad ibn Jaʿfar, so they are not wholly independent; the named Companion witness in 2916a is more explicit.",sources:[["Ibn Kathīr · English abridgement · 49:9–10","https://quran.com/49:9/tafsirs/en-tafisr-ibn-kathir"],report("Muslim · 2916a · Arabic","muslim:2916a"),report("Muslim · 2915a · Arabic","muslim:2915a")]},
    shia:{text:"Nūr, volume 17, connects 49:9 to just reconciliation; al-Mīzān explicitly treats baghy as wrongful transgression. Al-Ṣadūq's ʿUyūn akhbār al-Riḍā, volume 2, chapter 1, report 270 attributes the parallel description of ʿAmmār's killers to the Prophet through ʿAlī. The Arabic has an abbreviated reference to the preceding chain; adjacent reports 268–269 repeat that abbreviation. Its full route and individual grade remain unverified, so we do not count it as an independently established witness.",sources:[["Nūr · vol. 17 · 49:9–10","https://al-islam.org/enlightening-commentary-light-holy-quran-vol-17/surah-al-hujurat-chapter-49"],["Al-Mīzān · Arabic · 49:1–10","https://holyquran.net/tafseer/view.php?book=almizan&ch=49&vr=9"],["ʿUyūn akhbār al-Riḍā · 12/1/1/270","https://thaqalayn.com/hadith/12/1/1/270"]]},
    inference:"The shared root links the prophetic report to the Quranic category of wrongful group conduct, strengthening an argument that reconciliation does not imply equal responsibility. The verse itself names no historical faction. Connecting the two texts requires the report's provenance and a separately established historical identification.",
    challenge:"The collective description of believers does not erase wrongful conduct, but neither the verb nor the report establishes every participant's intention, knowledge or ultimate judgment. A report of a group’s wrongdoing and a claim about each individual's religious standing are different propositions.",
    test:"Verify the early transmission and historical identification separately; resolve the abbreviated ʿUyūn chain in a named print edition before assigning independence or a grade. Compare the evidence for responsibility with the distinct evidence for reconciliation.",
    further:[["Corpus · 49:9:9","https://corpus.quran.com/wordmorphology.jsp?location=(49:9:9)"],["Corpus · 49:9:15","https://corpus.quran.com/wordmorphology.jsp?location=(49:9:15)"],["Corpus · 42:42:7","https://corpus.quran.com/wordmorphology.jsp?location=(42:42:7)"],["Close reading · 49:9","/quran/49/9/#tafsir"],["Faith during civil conflict","/mizan/civil-conflict/"]]
  },
  "selective-return":{
    heading:"Does a gathered group imply a separate return before Resurrection?",
    count:"Fawjan at 27:83:6 is an indefinite accusative collective noun, qualified by the phrases specifying a group from every community and from those denying the signs. Fawjun at 67:8:8 is the same lemma in the nominative. The case changes the syntax, not the basic idea of a group.",
    context:[["27:83","A selected group is gathered from every community; the verse specifies the deniers and does not name when they died or give their names.",6],["18:47","The universal scene explicitly excludes leaving anyone behind. Aḥadan, at word 11, is under negation.",11],["67:8","The nominative collective describes groups questioned after entering the Fire. The scene illustrates how groups can be distinguished within a larger eschatological event.",8]],
    sunni:{text:"Ibn Kathīr at 27:83 directly identifies this scene with the Day of Resurrection and explains fawj as a group from each people or generation. He compares the grouping with the descriptions at 37:22 and 81:7; this provides a thematic reading of selection within judgment.",sources:[kat("27:83")]},
    shia:{text:"Nūr, volume 13, section 7, reads the restricted gathering alongside 18:47 as evidence for rajʿah. Al-Mīzān reasons from the surrounding sequence and challenges the alternative of a subsequent selective gathering. The Tafsīr attributed to al-Qummī at 27:83–84 preserves the dialogue contrasting the verses and a separate report through Ibn Abī ʿUmayr from al-Mufaḍḍal. The dialogue retold in al-Mīzān is not necessarily another independent witness; the exact chains and grades need printed-edition collation.",sources:[["Nūr · vol. 13, section 7 · 27:83–84","https://al-islam.org/enlightening-commentary-light-holy-quran-vol-13/section-7-coming-day-judgment"],["Al-Mīzān · Arabic · 27:82–93","https://holyquran.net/tafseer/view.php?book=almizan&ch=27&vr=83"],["Tafsīr attributed to al-Qummī · 27:83–84","https://najafdesertlibrary.com/tafsir/qummi/27/83"]]},
    inference:"The grammar establishes a restricted group, not a universal quantifier. This is necessary for the selective-return reading but not sufficient to establish its chronology. The surrounding sequence and transmitted interpretation carry the additional argumentative weight.",
    challenge:"67:8 is a lexical counterexample to the claim that a group must constitute a distinct eschatological event. A selected group can belong to a universal judgment. Conversely, the universal scene at 18:47 does not by itself exclude a separate earlier return. Neither form of fawj identifies the people involved.",
    test:"Read 27:82–87 in sequence against the universal passages and verify the early reported interpretation, including the al-Mufaḍḍal route. A reliably transmitted chronological specification would bear directly on rajʿah; a repeat of the collective noun would not.",
    further:[["Corpus · 27:83:6","https://corpus.quran.com/wordmorphology.jsp?location=(27:83:6)"],["Corpus · 18:47:11","https://corpus.quran.com/wordmorphology.jsp?location=(18:47:11)"],["Corpus · 67:8:8","https://corpus.quran.com/wordmorphology.jsp?location=(67:8:8)"],["Close reading · 27:83","/quran/27/83/#tafsir"]]
  },
  "companions-choice":{
    heading:"Is covenant fidelity an identity, an action, or an unconditional guarantee?",
    count:"Ṣadaqū at 33:23:4 is a masculine plural perfect verb describing what certain believers actually did. Its object is the relative expression describing their covenant, not a title. The dependent clause is introduced by mā at word 5; ʿāhadū at word 6 describes their pledge.",
    context:[["33:23","The partitive opening and two categories distinguish those commended for their conduct from an unqualified claim about everyone. Both the fulfilled and waiting groups are described as remaining faithful.",4],["33:15","The preceding passage recalls a promise not to abandon the community. This explains what covenant conduct is being measured."],["48:10","Nakatha introduces the possibility of breaking a pledge. The same verse contrasts it with keeping the promise; the pledge itself is not immunity from later wrongdoing.",12]],
    sunni:{text:"Ibn Kathīr reads 33:23 in contrast to the earlier broken covenant and distinguishes possible meanings of naḥb. Bukhārī 2805–2806 (book 56, report 22) names Anas ibn al-Naḍr through Anas ibn Mālik and Ḥumayd. The attribution is expressed as the narrator's understanding, and includes others like him. Both numbers display routes converging on Ḥumayd and Anas, not two independent Companion witnesses.",sources:[kat("33:23"),report("Bukhārī · 2805–2806 · Arabic and English","bukhari/56/22")]},
    shia:{text:"Nūr, volume 14, section 3, distinguishes named applications and preserves the Anas account too; its retelling does not multiply witnesses. The Tafsīr attributed to al-Qummī at 33:23 transmits an application to Ḥamzah, Jaʿfar and ʿAlī through Abū al-Jārūd from al-Bāqir. The full independent route to Abū al-Jārūd and an individual grade remain unverified. Nūr's description of a later application of the verse to al-Ḥusayn is distinct from what the verse names.",sources:[["Nūr · vol. 14, section 3 · 33:23","https://al-islam.org/fr/node/29667"],["Tafsīr attributed to al-Qummī · 33:23","https://najafdesertlibrary.com/tafsir/qummi/33/23"]]},
    inference:"The description makes conduct the object of praise. 48:10 provides a clear counterweight to interpreting participation in a pledge as unconditional approval of all later behavior. The lexical parallel can support a moral comparison with the companions of al-Ḥusayn, not establish an undocumented historical event.",
    challenge:"A nonexclusive application to righteous individuals is consistent with the plural construction. A claim that the praise exclusively identifies three people must address Anas's reported example and the absence of names in the verse. A claim about all Companions must account for the partitive wording and the conduct condition.",
    test:"Authenticate the specific historical accounts of words, choices and fulfilled promises through their distinct early witnesses; compare reported applications with the verse's original context. No individual is guaranteed a verdict merely by the grammatical form.",
    further:[["Corpus · 33:23:4","https://corpus.quran.com/wordmorphology.jsp?location=(33:23:4)"],["Corpus · 33:23:6","https://corpus.quran.com/wordmorphology.jsp?location=(33:23:6)"],["Corpus · 48:10:12","https://corpus.quran.com/wordmorphology.jsp?location=(48:10:12)"],["Close reading · 33:23","/quran/33/23/#tafsir"],["Al-Ḥusayn · chronological biography","/timeline/household/husayn/"]]
  }
};
