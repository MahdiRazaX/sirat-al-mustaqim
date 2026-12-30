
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
  }
};
