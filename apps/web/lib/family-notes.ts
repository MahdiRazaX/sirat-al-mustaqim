import type {Family} from "./word-families";

type Reading={
  name:string;letters:string;question:string;guide:string;study:string;verse:string;
  first:string;examples:Record<string,string>;notes:string[];support:string;challenge:string;test:string;
  sources:[string,string][];
};
export const families:Record<Family,Reading>={
  nafs:{
    name:"Anfusanā",letters:"نفس",verse:"3:61",guide:"mubahilah",study:"mubahilah",
    question:"Who is meant by “ourselves”?",
    first:"Follow the same plural noun and the same “our” ending through three different settings. The action changes who is speaking and what they are doing.",
    examples:{
      "3:61:17":"At Mubāhalah the invitation sets our group opposite yours. Wa joins this object of the call to the preceding groups. Anfusa is accusative and nā marks “our”.",
      "3:61:18":"The next word mirrors the first. The ending kum turns from the speaker’s side to the people addressed. Both nouns are accusative.",
      "6:130:18":"The speakers testify against themselves. After ʿalā the noun is genitive, so we hear anfusi instead of anfusa. The ending still means “our”.",
      "6:130:24":"The same verse now describes them from outside. The possessive ending changes from “our” to “their”.",
      "7:23:4":"Two speakers confess a wrong against themselves. The verb introducing their speech is dual. The plural “our selves” can include two distinct persons.",
      "24:61:15":"The first use in this verse concerns the people permitted to eat. Compare the identical form later in the same verse.",
      "24:61:63":"The second use concerns greetings on entering houses. Ibn Kathīr reads this as greeting one another.",
      "49:11:25":"The prohibition against disparagement treats other members of the community as one’s own selves. Compare the greeting in 24:61.",
      "81:18:3":"A verb describing the dawn breathing. This is a root relative, outside the noun counts.",
      "83:26:5":"A verb inviting competition. The next word names the people competing.",
      "83:26:6":"An active participle referring to the competitors. It shares the root with nafs, but differs in form and meaning."
    },
    notes:[
      "The root letters are nūn, fā and sīn. Anfus is the broken plural of nafs. The initial vowel in anfus belongs to the plural pattern. Neither the conjunction wa nor the possessive ending nā belongs to the root.",
      "The noun’s grammatical gender does not identify the people in the group. In 3:61 the two sides are presented in matching pairs. Only the first side is described in detail in the reports considered here.",
      "Muslim 2404d and Tirmidhī 2999 name ʿAlī, Fāṭima, al-Ḥasan and al-Ḥusayn. Both go through Ḥātim b. Ismāʿīl, Bukayr b. Mismār and ʿĀmir to his father Saʿd. They transmit one Companion’s account of the people called. Neither assigns each person to a grammatical category."
    ],
    support:"Once the sons and women are accounted for, including Imam ʿAlī (peace be upon him) with the Prophet Muḥammad (peace be upon him and his family) under “ourselves” gives the selection a coherent explanation. Nūr al-Qurʾān takes this as a special distinction. The debate attributed to Imam al-Riḍā challenges a reading limited to the Prophet.",
    challenge:"Ibn Kathīr records a mapping attributed to Jābir but prefers a version through al-Shaʿbī which omits the Companion. The contrast with 7:23 and 24:61 shows how a shared expression can bind distinct people. Representing the Prophet’s side is a much narrower claim than literal identity or equal authority in every office.",
    test:"A firmly transmitted explanation assigning a specific governing duty to ʿAlī in this encounter would change the political inference. Repetition of the same list of relatives would add little.",
    sources:[
      ["Muslim 2404d · Saʿd’s third example","https://sunnah.com/muslim:2404d"],
      ["Al-Tirmidhī 2999 · the family called","https://sunnah.com/tirmidhi:2999"],
      ["Ibn Kathīr · Arabic 3:61, Jābir and the mursal alternative","https://quran.ksu.edu.sa/tafseer/katheer/sura3-aya61.html"],
      ["Nūr al-Qurʾān · 3:61, first point about ʿAlī","https://thaqalayn.com/quran/3/61"],
      ["ʿUyūn akhbār al-Riḍā · 11/2/23/1, third verse of the debate","https://thaqalayn.com/hadith/11/2/23/1"],
      ["Ibn Kathīr · 24:61, greeting on entry","https://quran.com/24:61/tafsirs/en-tafisr-ibn-kathir"],
      ["Ibn Kathīr · 49:11, defamation","https://quran.com/49:11/tafsirs/en-tafisr-ibn-kathir"]
    ]
  },
  purity:{
    name:"Taṭhīr",letters:"طهر",verse:"33:33",guide:"purification",study:"purification",
    question:"What does the repetition add?",
    first:"Read the verb and its verbal noun together, then compare the verb with other uses. Emphasis and the identity of the people addressed are separate questions.",
    examples:{
      "33:33:24":"Wa links the verb to the preceding purpose. The Form II verb is subjunctive. Its attached object kum addresses a masculine plural or mixed group.",
      "33:33:25":"Taṭhīran is an indefinite accusative verbal noun from the same root. Following the verb, it reinforces the act of purification.",
      "3:42:8":"Mary is directly addressed. The ending ki marks a feminine singular object. The surrounding speech connects purification with divine choice.",
      "5:6:56":"The ending kum also appears in the instructions about washing before prayer. Here the context supplies a practical setting.",
      "8:11:11":"The same verb and object ending occur in a passage about water sent down in a moment of danger.",
      "74:4:2":"The instruction concerns garments. The object of the verb changes the practical question."
    },
    notes:[
      "The letters ṭā, hā and rā recur across this family. Form II doubles the middle consonant. Its verbal noun taṭhīr follows the pattern tafʿīl. This construction can emphasize an action without specifying a list of people.",
      "In 33:33 the object ending changes from the surrounding feminine plural address to kum. That shift is compatible with a mixed group. It does not name every member of that group.",
      "Muslim 2424 describes the Prophet gathering four relatives and reciting the purification clause. Tirmidhī 3787 gives Umm Salama’s question through ʿUmar b. Abī Salama. The page on transmission separates the two routes and compares al-Kāfī."
    ],
    support:"Nūr al-Qurʾān reads the emphatic construction with the cloak reports and restricts this clause to the five. Al-Kāfī 1/4/64/1 connects the act to the identification of the Household. The wording gives weight to the purification, while the reports identify the people gathered.",
    challenge:"Ibn Kathīr also transmits the cloak account and includes the wives by context. The verb with kum appears elsewhere, including 5:6. Neither that ending nor emphatic repetition by itself establishes exclusivity or the duration of the protection.",
    test:"A report explicitly distinguishing who joined the cloak from everyone addressed by the verse would bear directly on exclusivity. A further example of emphatic wording alone would not settle membership.",
    sources:[
      ["Ibn Kathīr · abridged 33:33–34, cloak and surrounding address","https://quran.com/33:33/tafsirs/en-tafisr-ibn-kathir"],
      ["Nūr al-Qurʾān · vol. 14, §4, 33:33, absolute object and the Household","https://al-islam.org/node/29668"],
      ["Muslim 2424 · ʿĀʾisha’s account","https://sunnah.com/muslim:2424"],
      ["Al-Tirmidhī 3787 · ʿUmar b. Abī Salama","https://sunnah.com/tirmidhi:3787"],
      ["Al-Kāfī 1/4/64/1 · cloak in the response to Abū Baṣīr","https://thaqalayn.com/hadith/1/4/64/1"]
    ]
  }
};
