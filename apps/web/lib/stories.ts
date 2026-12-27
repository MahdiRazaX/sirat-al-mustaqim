// Link-only edition register. An identifier refers to a bibliographic location,
// never to a new independent chain or to a licence to reproduce the source.
type Tradition = "Twelver Shia" | "Sunni" | "Historical reference";
interface Source {
  title: string;
  edition: string;
  tradition: Tradition;
  locator: string;
  url: string;
}
const sunniBooks = {
  bukhari:"Ṣaḥīḥ al-Bukhārī", muslim:"Ṣaḥīḥ Muslim", tirmidhi:"Jāmiʿ al-Tirmidhī",
  ibnmajah:"Sunan Ibn Mājah", abudawud:"Sunan Abī Dāwūd", nasai:"Sunan al-Nasāʾī"
};
function sunni(book:keyof typeof sunniBooks, number:string|number):Source{
  return {title:sunniBooks[book],edition:"Sunnah.com",tradition:"Sunni",locator:"Hadith "+number,url:"https://sunnah.com/"+book+":"+number};
}
function twelver(title:string, section:string):Source{
  return {title,edition:"Thaqalayn",tradition:"Twelver Shia",locator:section,url:"https://thaqalayn.com/hadith/"+section};
}
function irshad(page:number):Source{
  return {title:"Al-Mufīd · al-Irshād",tradition:"Twelver Shia",locator:"Vol. 2, p. "+page,
    edition:"Dār al-Mufīd, Beirut · Arabic",url:"https://ablibrary.net/book_content/b/4068/"+page+"?lang=ar"};
}
function tabari(page:number):Source{
  return {title:"Al-Ṭabarī · Tārīkh",tradition:"Sunni",locator:"Vol. 4, p. "+page,
    edition:"Muʾassasat al-Aʿlamī, Beirut · Arabic",url:"https://ablibrary.net/book_content/b/6254/"+page};
}
export const storySources = {
  kathir:{title:"Ibn Kathīr · Abridged Tafsir",locator:"3:61 · The Challenge to the Mubahalah",edition:"Quran.com · English",tradition:"Sunni",
    url:"https://quran.com/3:61/tafsirs/en-tafisr-ibn-kathir"},
  light:{title:"An Enlightening Commentary",locator:"Vol. 3, §6 · 3:61, commentary and explanations",edition:"Al-Islam.org · English",tradition:"Twelver Shia",
    url:"https://al-islam.org/enlightening-commentary-light-holy-quran-vol-3/section-6-surah-aal-imran-verses-55-64-promise-rescue-jesus"},
  envoys:sunni("bukhari",4380), representative:sunni("bukhari",4381), summons:sunni("muslim","2404d"), second:sunni("tirmidhi",2999),
  cloak:sunni("muslim",2424), tabuk:sunni("bukhari",4416), fatima:sunni("bukhari",3714), greeting:sunni("abudawud",5217),
  young:sunni("tirmidhi",3768), two:sunni("tirmidhi",3788), reminder:sunni("muslim","2408a"),
  authority:twelver("Al-Kāfī","1/4/64/1"), imams:twelver("Kāmil al-Ziyārāt","24/2/14/10"),
  street:sunni("ibnmajah",144), bond:sunni("tirmidhi",3775), ziyarat:twelver("Kāmil al-Ziyārāt","24/2/14/11"),
  affection:sunni("bukhari",5997), mercy:twelver("Al-Kāfī","6/1/35/1"), promise:twelver("Al-Kāfī","6/1/35/3"),
  ability:twelver("Al-Kāfī","6/1/35/6"), sons:twelver("Man lā yaḥḍuruhu al-Faqīh","36/3/49/17"),
  prayer:sunni("bukhari",707), prostration:sunni("nasai",1141), loss:sunni("bukhari",1303),
  tears:twelver("Al-Kāfī","3/3/95/45"), remembrance:twelver("Al-Ṣadūq · al-Amālī","29/1/17/4"),
  anas:sunni("bukhari",3748),
  i38:irshad(38),i78:irshad(78),i79:irshad(79),i80:irshad(80),i86:irshad(86),i87:irshad(87),
  i90:irshad(90),i91:irshad(91),i92:irshad(92),i99:irshad(99),i100:irshad(100),
  i109:irshad(109),i110:irshad(110),i111:irshad(111),i112:irshad(112),i113:irshad(113),i114:irshad(114),i115:irshad(115),
  t303:tabari(303),t304:tabari(304),t312:tabari(312),t313:tabari(313),t317:tabari(317),t325:tabari(325),
  madelung:{title:"W. Madelung · Ḥosayn b. ʿAli i",edition:"Encyclopaedia Iranica",tradition:"Historical reference",
    locator:"Life and Significance in Shiʿism · journey from Mecca and battle of Karbala",
    url:"https://www.iranicaonline.org/articles/hosayn-b-ali-i/"}
} satisfies Record<string,Source>;

type Key = keyof typeof storySources;
export interface Passage {
  id:string;
  title:string;
  narrative:string;
  reading:string;
  sources:Key[];
  verse:string;
  study?:string;
}
export interface Story {
  id:string;
  title:string;
  arabic:string;
  description:string;
  place:string;
  scene:"oasis"|"valley";
  study:string;
  verse:string;
  people:string[];
  caution:string;
  chapters:{title:string; entries:Passage[]}[];
}
function passage(id:string,title:string,narrative:string,reading:string,sources:Key[],verse:string,study?:string):Passage{
  return {id,title,narrative,reading,sources,verse,study};
}

const mubahilah:Story = {
  id:"mubahilah",title:"Mubāhalah",arabic:"المباهلة",scene:"oasis",place:"Medina",study:"mubahilah",verse:"3:61",
  description:"The delegation from Najrān and the four members of the Prophet’s household.",
  people:["muhammad","ali","fatima","hasan","husayn","aisha"],
  caution:"The first chapter follows the encounter. The next three bring in separate reports about the people who were called. Their order here is thematic.",
  chapters:[
    {title:"The encounter",entries:[
      passage("delegation","The delegation from Najrān",
        "In the account Ibn Kathīr preserves from Ibn Isḥāq, the afternoon prayer has ended when the Christian visitors from Najrān enter the mosque in Medina. They have come to speak with the Prophet Muḥammad (peace and blessings be upon him and his family). Their conversation turns to Jesus (peace be upon him).",
        "The commentary names Abū Ḥārithah and gives alternatives for another speaker. Al-Bukhārī’s shorter report focuses on al-ʿĀqib and al-Sayyid. These accounts give us participants and a setting. They leave the exact speaking order uncertain.",
        ["kathir","envoys"],"3:59","mubahilah"),
      passage("question","Why they came",
        "What could the extraordinary birth of Jesus tell them about his nature? The commentary describes a dispute over divinity. Quran 3:59 turns the question toward Adam (peace be upon him). The same God who brought Adam into being could bring Jesus into being by His command.",
        "The parallel tests an inference. If creation outside the ordinary course of parenthood establishes divinity, the argument must also account for Adam. Reading this exchange first makes the stakes of the invitation in 3:61 clearer.",
        ["kathir","light"],"3:59"),
      passage("invitation","The invitation · 3:61",
        "The discussion moves from what each side can say to whom each is prepared to bring. The verse calls for sons, women and selves. Together they are to ask God to place His curse on whoever is lying. This solemn appeal is called mubāhalah.",
        "A Twelver commentary places the mission in 10 AH and records two dates for the encounter, 24 or 25 Dhū al-Ḥijjah. Both commentaries describe time for consultation. Neither passage establishes a three-day transcript. That detail needs a dated account with a traceable source.",
        ["light","kathir"],"3:61","mubahilah"),
      passage("reply","The reply from Najrān",
        "Al-Bukhārī relates a private warning between the delegates. If Muḥammad really was a prophet, one reasoned, accepting the challenge could endanger their descendants. The men asked for a trustworthy representative. The Prophet sent Abū ʿUbaydah ibn al-Jarrāḥ.",
        "Report 4380 preserves the hesitation. Report 4381 concentrates on the appointment. The fuller commentary describes an agreement. Distinguish the invitation, the delegates’ consultation and the outcome. The reports do not describe both parties completing the invocation.",
        ["envoys","representative","kathir","light"],"3:61")
    ]},
    {title:"The four",entries:[
      passage("summons","Whom the Prophet called",
        "Saʿd ibn Abī Waqqāṣ remembers three occasions involving Imam ʿAlī (peace be upon him). On the third, when the verse of mubāhalah was revealed, the Prophet called ʿAlī, Lady Fāṭimah, Imam al-Ḥasan and Imam al-Ḥusayn (peace be upon them) and identified them as his family.",
        "Muslim 2404d and al-Tirmidhī 2999 both pass through ʿĀmir from his father Saʿd. Their agreement helps locate the wording across two collections. Counting two independent eyewitnesses here would count Saʿd twice.",
        ["summons","second"],"3:61","mubahilah"),
      passage("ali","ʿAlī and the word “ourselves”",
        "An Enlightening Commentary places ʿAlī under the expression for the speakers’ own selves. The report in Muslim gives his name alongside the other three. An account of Tabuk in al-Bukhārī recalls the Prophet comparing ʿAlī’s position to Aaron’s relationship to Moses (peace be upon them), with prophethood expressly excluded.",
        "The Twelver reading sees representative authority in both episodes. A narrower reading takes the analogy as explaining a particular assignment. To decide between them, ask which powers the comparison carries and how long the assignment lasts.",
        ["light","summons","tabuk"],"3:61","manzilah"),
      passage("fatima","The daughter who stood with him",
        "In the commentary’s account, Fāṭimah is the sole woman who comes with the Prophet. In another setting, ʿĀʾishah remembers how father and daughter would rise, take the other’s hand and offer their own seat. Al-Bukhārī preserves the Prophet’s connection between Fāṭimah’s anger and his own.",
        "The greeting gives texture to their relationship. Her presence at the encounter gives it a public dimension. The plural wording of 3:61 describes a category, and the commentary asks how a single participant can represent it.",
        ["light","greeting","fatima"],"3:61","mubahilah"),
      passage("grandsons","Why bring the two grandsons?",
        "The two boys in the Twelver commentary are al-Ḥasan and al-Ḥusayn. Saʿd names both. In a separate report gathered by al-Tirmidhī, the Prophet speaks of their leadership among the young people of Paradise.",
        "The case begins with a concrete choice. The Prophet brings his daughter’s sons to represent his family in a public appeal to God. Their standing in Paradise supplies another consideration. What kind of leadership follows in this world still requires an argument.",
        ["light","summons","young"],"3:61","imamate")
    ]},
    {title:"The cloak",entries:[
      passage("cloak","A morning with ʿĀʾishah",
        "In the account narrated by ʿĀʾishah, the Prophet is wearing a cloak. Al-Ḥasan comes first, then al-Ḥusayn, then Fāṭimah, then ʿAlī. The Prophet gathers them beneath it and recites the purification passage.",
        "The names coincide with Saʿd’s list. The scene, speaker and verse differ. Keeping the two settings distinct lets the recurring choice of the same four carry its own weight.",
        ["cloak","summons"],"33:33","purification"),
      passage("umm-salamah","In Umm Salamah’s home",
        "Al-Kulaynī transmits a report from Imam Jaʿfar al-Ṣādiq (peace be upon him) in which the four are gathered in Umm Salamah’s home. She asks about her place in the family. The reply affirms her goodness and points back to those gathered.",
        "The linked edition records al-Majlisī’s judgement of ṣaḥīḥ on both chains in Mirʾāt al-ʿUqūl 3/213. That is a named critic’s assessment of this report. It cannot be transferred to every narration of the cloak.",
        ["authority"],"33:33","purification"),
      passage("address","Who is being addressed?",
        "Read the commands in 33:32–34 continuously. The wives are addressed around the purification clause. The cloak accounts then place particular people within the Household named in the verse.",
        "The case for the four being included rests on an explicit act and a recitation. The question of who else may be included needs a separate reading of the address. These two questions can yield different answers.",
        ["cloak","authority"],"33:33","purification"),
      passage("recurrence","Why the overlap matters",
        "At the summons the four are the people called forward. In the cloak reports they are the ones gathered close. Read the three accounts side by side and notice how each specifies the Household through an action.",
        "Someone might understand all three as expressions of family honour. The Twelver case for following the family’s teaching needs a further premise about guidance. That premise is tested in the reports of the two trusts.",
        ["summons","cloak","authority"],"3:61","thaqalayn")
    ]},
    {title:"Guidance",entries:[
      passage("two-trusts","What the Prophet entrusted",
        "Zayd ibn Arqam’s account in Muslim urges attention to the Book and recalls the community’s duties toward the Prophet’s family. The version in al-Tirmidhī pairs the Book and the Household with a promise of guidance for those who hold fast.",
        "The difference matters. Care for people and reliance on their teaching can coexist. The stronger argument for following the family draws on the instruction in al-Tirmidhī. Establishing deliberate alteration would require a history of the wording that these two entries alone cannot supply.",
        ["reminder","two"],"4:59","two-trusts-words"),
      passage("teaching","How a command is explained",
        "In al-Kāfī, Abū Baṣīr asks Imam al-Ṣādiq about those entrusted with authority in 4:59. The answer names ʿAlī, al-Ḥasan and al-Ḥusayn. When asked why the names do not appear in the verse, the Imam offers the example of prayer. The Prophet taught its details.",
        "The analogy explains why prophetic clarification matters. It also locates the disagreement. A reader may accept that the Prophet explains revelation and still ask whether this particular explanation can be securely attributed to him.",
        ["authority"],"4:59","thaqalayn"),
      passage("descendants","From the four to later Imams",
        "Kāmil al-Ziyārāt preserves a report attributed through Imam al-Bāqir (peace be upon him) that connects subsequent Imams of guidance with al-Ḥusayn’s descendants. The adjacent report preserves a saying about love for al-Ḥusayn.",
        "The neighbouring entries have different chains and make different claims. A parallel report of affection in a Sunni collection cannot authenticate the succession wording in the first entry. Its transmitters require separate study.",
        ["imams","ziyarat","bond"],"4:59","imamate"),
      passage("argument","What the combined evidence supports",
        "The Twelver argument proceeds in steps. The summons identifies the four. The cloak connects them to purification. The two trusts give the Household a role in guidance. The account in al-Kāfī explains that role through the teaching of the Imams.",
        "The strongest challenge accepts the family’s special standing but questions whether the mandate is exclusive and how it passes from one Imam to the next. Early independent testimony specifying the office, its bearer and its duration would bear directly on that question.",
        ["summons","cloak","two","authority"],"4:59","prophetic-choice")
    ]}
  ]
};

const karbala:Story = {
  id:"karbala",title:"Karbala",arabic:"كربلاء",scene:"oasis",place:"Iraq · 61 AH",study:"water-order",verse:"5:8",
  description:"A maqtal tracing the road from the letters of Kufa to the testimony of the survivors.",
  people:["husayn","muhammad","fatima","ali","hasan"],
  caution:"This maqtal recounts the killing of Imam al-Ḥusayn and the captivity of his family without graphic detail. Quran links invite reflection. They do not establish the historical sequence.",
  chapters:[
    {title:"The road",entries:[
      passage("letters","The letters from Kufa",
        "The messengers came in waves. In al-Mufīd’s account one group carried sheets signed by individuals and by small groups. Other writers spoke of ripe fruit and an army waiting. Imam al-Ḥusayn (peace be upon him) read the letters and questioned the messengers about the people behind them.",
        "A letter is evidence of what its sender offered. Could those writers deliver on a promise made in the name of a city? The difference between an invitation and a dependable force will matter on the road.",
        ["i38","madelung"],"49:6","kufa-letters"),
      passage("mecca","News travelling in opposite directions",
        "Muslim ibn ʿAqīl had gone to Kufa to assess support. In Wilferd Madelung’s reconstruction, initial encouragement reached the Imam before news of the reversal. By the time the travellers could act on what they had heard, the situation in Kufa had changed.",
        "Madelung preserves two reported departure dates from Mecca, 8 and 10 Dhū al-Ḥijjah 60 AH. Read the decision against what the travellers could have known at departure. The surviving accounts cannot name every report that reached them.",
        ["madelung"],"49:6","kufa-letters"),
      passage("water-given","A rider and a waterskin",
        "Al-Ḥurr’s riders arrived in the heat. Al-Mufīd describes the Imam telling his party to give water to the men and their horses. One late arrival, ʿAlī ibn al-Ṭaʿʿān, remembers spilling the water as he tried to drink. Al-Ḥusayn bent the mouth of the skin for him. The rider drank and watered his horse.",
        "The rider locates the act within reach of his own hands. The Twelver ethical reading asks what kind of leadership is visible before an opponent has changed sides. Compare what will happen at the river when control of the water changes hands.",
        ["i78"],"5:8","water-order"),
      passage("prayer","One prayer, two commands",
        "At noon the Imam asked whether al-Ḥurr would lead his own men. Al-Ḥurr chose to pray behind al-Ḥusayn. Later, as the travellers tried to turn away, the same force blocked their departure. Al-Ḥurr understood his orders to require bringing the Imam to Ibn Ziyād.",
        "Al-Ṭabarī and al-Mufīd preserve the tension. Leading a shared prayer did not settle who commanded the detachment. Their closely parallel narratives also caution against assuming two entirely independent accounts.",
        ["i79","i80","t303","t304"],"4:102","hurr-prayer")
    ]},
    {title:"The camp",entries:[
      passage("halt","An order to halt",
        "Near Nīnawā a messenger reached al-Ḥurr with instructions to force a halt in open ground, away from water and fortifications. Madelung dates the encampment at Karbala to 2 Muḥarram 61 AH. The question had changed from where to go to where the family would be allowed to stop.",
        "This is a modern reconstruction of the route. Al-Ḥurr’s earlier refusal to let the Imam go back is a distinct episode. Distinguishing the two orders helps identify decisions made at different stages.",
        ["madelung","i80","t304"],"4:97","route-blocked"),
      passage("pledge","The demand for allegiance",
        "Al-Mufīd records a written instruction from the governor ʿUbayd Allāh ibn Ziyād to ʿUmar ibn Saʿd. Al-Ḥusayn and his companions were to pledge allegiance to Yazīd. The commander feared that the governor would refuse a peaceful resolution.",
        "The demand is attributed to the governor. Its stated beneficiary is Yazīd. Identifying the person who ordered this demand is one question. Reconstructing the source of every later military instruction requires further evidence.",
        ["i86","madelung"],"48:10","yazid-pledge"),
      passage("river","The guard at the river",
        "Another instruction followed. Ibn Ziyād ordered the commander to cut off access to the water. Al-Ṭabarī describes a mounted guard at the river. Madelung recounts how al-ʿAbbās and a group from the camp nevertheless managed to fill waterskins during the night.",
        "A successful effort to bring water through the guard explains why an account can describe both a blockade and water reaching the camp. Set the order beside the earlier choice to give water to al-Ḥurr’s men.",
        ["i86","t312","madelung","i78"],"5:8","water-order"),
      passage("negotiation","What was said between the camps?",
        "The Imam and ʿUmar ibn Saʿd spoke at night. Al-Mufīd preserves a letter reporting three possible terms, including a meeting with Yazīd. Al-Ṭabarī also records a denial by ʿUqbah ibn Simʿān, who says that the Imam never offered personal submission to Yazīd or service at a frontier.",
        "A commander’s letter, a companion’s recollection and rumours about a private conversation are different kinds of testimony. The sources support negotiations. The exact offer remains disputed. An earlier account from someone present at the exchange could change that judgement.",
        ["i87","t313"],"49:6","negotiation-terms")
    ]},
    {title:"ʿĀshūrāʾ",entries:[
      passage("night","One night for prayer",
        "As the forces drew close, al-ʿAbbās went out to ask what they wanted. The answer was submission or battle. He carried the message back. Al-Ḥusayn sent him out again to ask for time until morning, explaining his wish to spend the night in prayer, recitation and seeking forgiveness.",
        "Al-Mufīd preserves the reason in a speech attributed to the Imam. The request for time and its spiritual meaning deserve separate attention. The latter depends on the wording transmitted to us.",
        ["i90","i91","madelung"],"73:20","ashura-eve"),
      passage("choice","Free to leave",
        "As evening approached, al-Ḥusayn released those around him from their obligation to stay. Darkness offered a way out. In al-Mufīd’s account al-ʿAbbās spoke first for the family. Muslim ibn ʿAwsajah then explained what remaining beside the Prophet’s grandson meant to him.",
        "Al-Ṭabarī also transmits the invitation to leave. The moral weight of the companions’ decision rests partly on their being offered a choice. The surviving speeches should be read as transmitted recollections.",
        ["i91","i92","t317"],"33:23","companions-choice"),
      passage("return","Al-Ḥurr turns his horse",
        "A fellow soldier saw al-Ḥurr trembling as he edged nearer the Imam. Al-Ḥurr rode over, acknowledged his part in blocking the journey and asked whether repentance remained possible. The answer attributed to al-Ḥusayn gave him hope. He chose to remain mounted and defend the camp.",
        "In both accounts his change of allegiance costs him something. He names his earlier conduct, approaches the person harmed and offers his own protection. The Twelver reading sees guidance enacted in the Imam’s reception of a former opponent.",
        ["i99","i100","t325"],"39:53","hurr-return"),
      passage("martyrdom","The death of Imam al-Ḥusayn",
        "On 10 Muḥarram 61 AH, in 680 CE, al-Ḥusayn was killed at Karbala. Al-Mufīd describes the loss of his remaining defenders and his sister Lady Zaynab (peace be upon her) calling on ʿUmar ibn Saʿd to intervene. Her appeal received no answer in this account.",
        "The final act is attributed differently. Al-Mufīd names Shimr after describing Sinān’s attack. Madelung’s reconstruction names Sinān and Khawlī in the last action. Both distinguish men at the scene from those issuing orders. This account leaves that precise attribution open.",
        ["i109","i110","i111","i112","madelung"],"3:169")
    ]},
    {title:"The survivors",entries:[
      passage("tents","The family in the tents",
        "The account turns to the family. Al-Mufīd transmits a report from Ḥumayd ibn Muslim describing possessions taken from the women and an encounter with the gravely ill Imam ʿAlī ibn al-Ḥusayn (peace be upon him). The women appealed for the return of what had been taken.",
        "Ḥumayd presents himself as intervening to protect the sick young man. A participant’s recollection can preserve details of the camp while also shaping how his own conduct will be remembered.",
        ["i112","i113"],"4:135"),
      passage("kufa","A memory in the governor’s court",
        "In al-Bukhārī, Anas recalls al-Ḥusayn’s resemblance to the Prophet Muḥammad (peace and blessings be upon him and his family) when the Imam’s head was brought before Ibn Ziyād. Al-Mufīd names Zayd ibn Arqam, who objects to the governor’s use of a rod and remembers the Prophet kissing his grandson.",
        "The setting overlaps. The men who speak and the memories they voice differ. Combining the two responses into one speech would erase the difference the sources preserve.",
        ["anas","i114","i115"],"33:33","kufa-court"),
      passage("zaynab","Zaynab answers Ibn Ziyād",
        "Al-Mufīd describes Zaynab entering the palace among the captives and sitting apart. Ibn Ziyād asked who she was. When he spoke of the family’s humiliation, she answered by invoking their relationship to the Prophet and the language of purification.",
        "Her reply challenges the claim that military victory discloses God’s judgement. The allusion to 33:33 is central to this reading. The specific wording rests on the transmitted court account and warrants comparison with other recensions.",
        ["i115","cloak"],"33:33","purification"),
      passage("memory","Why the story is retold",
        "A report attributed to Imam al-Riḍā (peace be upon him) in al-Ṣadūq’s al-Amālī speaks of gathering to remember the family’s suffering. Read it beside the saying transmitted through Yaʿlā ibn Murrah that connects love of al-Ḥusayn with divine love.",
        "The Twelver connection is an ethical one. Loyalty to the Prophet gives the treatment of his grandson enduring significance. A devotional account of remembrance cannot by itself settle a disputed battlefield detail.",
        ["remembrance","ziyarat","bond"],"33:21")
    ]}
  ]
};

const prophet:Story = {
  id:"prophet",title:"The Prophet",arabic:"النبي",scene:"valley",place:"The Household",study:"purification",verse:"33:21",
  description:"A seat offered, a prayer shortened and the sound of a child. The Prophet’s example in everyday life.",
  people:["muhammad","fatima","hasan","husayn","aisha"],
  caution:"These episodes are arranged by theme. Their sequence does not assign them dates. Individual reports carry different assessments of transmission.",
  chapters:[
    {title:"At home",entries:[
      passage("welcome","A seat offered twice",
        "ʿĀʾishah remembers the welcome the Prophet Muḥammad (peace and blessings be upon him and his family) gave Lady Fāṭimah (peace be upon her). He rose, took her hand, kissed her and offered her his place. At her home the same sequence unfolded in reverse. Fāṭimah gave him her seat.",
        "The detail that makes this account memorable is the reversal. The daughter is also the person whose conduct illustrates the courtesy. For a Twelver reader, the household becomes a place to observe how prophetic teaching is lived.",
        ["greeting"],"33:21"),
      passage("resemblance","What sounded familiar",
        "The same report begins with ʿĀʾishah describing the resemblance between Fāṭimah and her father. One version brings out composure and bearing. Another brings out the manner in which she spoke.",
        "Abū Dāwūd preserves the variation inside the entry. A reader who sees only one rendering may miss it. There is no need to suppose an editor concealed a version to explain the difference.",
        ["greeting"],"33:21"),
      passage("anger","When harm reaches the family",
        "Al-Bukhārī preserves a short saying in which the Prophet describes Fāṭimah as part of himself. Her anger matters to him. The report gives a personal dimension to the mutual honour visible in the greeting.",
        "This has implications for how a community treats her. Applying the saying to a later dispute also requires establishing what happened in that dispute. The distinction matters when reading about Fadak.",
        ["fatima","greeting"],"33:21","fadak")
    ]},
    {title:"The children",entries:[
      passage("hasan","The guest who had ten children",
        "The Prophet kissed Imam al-Ḥasan (peace be upon him) while al-Aqraʿ ibn Ḥābis was present. The visitor remarked that he had ten children and had never kissed any of them. In al-Bukhārī’s account the Prophet made mercy the issue.",
        "Al-Kāfī also transmits a saying praising affection toward a child. Al-Majlisī’s grade shown for that particular route is weak. The overlap in the teaching cannot remove a weakness in its transmission.",
        ["affection","mercy"],"21:107"),
      passage("husayn","A game in the street",
        "On the way to a meal, the Prophet came upon Imam al-Ḥusayn (peace be upon him) at play. He held out his hands. The boy darted away. The Prophet made him laugh, caught him and kissed him. Ibn Mājah places the saying about their mutual bond at the end of this scene.",
        "Al-Tirmidhī and Kāmil al-Ziyārāt carry the saying in shorter form. All three name Yaʿlā ibn Murrah. The shorter entries establish circulation across collections. The game in the street is a detail to check in the longer version.",
        ["street","bond","ziyarat"],"33:21"),
      passage("sons","The child who was passed over",
        "In a report attributed to al-Sakūnī, a man has two sons before him and kisses one. The Prophet’s question directs attention to the son who received no greeting. Why had the father treated them differently?",
        "Beside the story of al-Aqraʿ this opens a second question. Affection can be present and still be distributed unfairly. Al-Ṣadūq’s account gives the overlooked child a place in the reader’s attention.",
        ["sons","affection"],"16:90")
    ]},
    {title:"Prayer",entries:[
      passage("cry","The prayer he shortened",
        "Al-Bukhārī transmits the Prophet’s description of beginning prayer with the intention of making it long. Then he heard a child crying. Thinking of the mother’s distress, he shortened the prayer.",
        "The mother does not have to speak before her situation counts. The report gives a reason for this adjustment. How to apply it in another setting depends on the circumstances of the people present.",
        ["prayer"],"21:107"),
      passage("wait","The prostration he prolonged",
        "In al-Nasāʾī the congregation notices an unusually long prostration. A child has climbed onto the Prophet’s back. When asked about the delay, he explains that he wanted to let the child finish. The narrator leaves open whether it was al-Ḥasan or al-Ḥusayn.",
        "One child’s distress meant a shorter prayer. Another child’s play meant a longer pause. The timing changes in opposite directions while consideration for other people remains visible in both.",
        ["prostration","prayer"],"33:21"),
      passage("ability","What a child can manage",
        "In al-Kāfī a questioner asks how a parent can help a child act well. Imam al-Ṣādiq (peace be upon him) explains a teaching attributed to the Prophet in terms of accepting what a child can manage and making allowances for what is difficult.",
        "Al-Majlisī’s assessment, as displayed by Thaqalayn, is ṣaḥīḥ for this report in Mirʾāt al-ʿUqūl 21/87. The comparison with the prayer stories concerns attention to a child’s capacity. Their chains remain distinct.",
        ["ability","prostration"],"2:286")
    ]},
    {title:"Trust and loss",entries:[
      passage("promise","A promise made to a child",
        "An instruction transmitted in al-Kāfī brings love and reliability together. A child who depends on an adult for provision takes that adult’s promises seriously. The saying attributed to the Prophet asks the adult to do the same.",
        "The linked edition gives al-Majlisī’s grade as majhūl, indicating uncertainty about transmission. Keep that qualification attached even when the ethical proposal is compelling.",
        ["promise"],"17:34"),
      passage("ibrahim","Tears for Ibrāhīm",
        "Anas remembers the Prophet holding his son Ibrāhīm and, later, weeping as the child lay dying. A companion expressed surprise that the Prophet himself should cry. The answer recorded by al-Bukhārī identifies his tears with mercy.",
        "Al-Kāfī also preserves a distinction between grief and speech displeasing to God. Its linked grading records a weak assessment according to al-Majlisī. The accounts can be compared without transferring one compiler’s judgement to the other route.",
        ["loss","tears"],"12:84"),
      passage("mourning","Remembering those who died",
        "A later teaching attributed to Imam al-Riḍā (peace be upon him) speaks of tears and gatherings in memory of the Ahlul Bayt. The Prophet’s grief over Ibrāhīm offers an earlier point of comparison for the place of tears in religious life.",
        "The Twelver reading connects a parent’s grief with communal remembrance. The first episode illustrates the possibility of grief alongside faith. The later teaching addresses a gathering devoted to the Household. Specific forms of commemoration need their own evidence.",
        ["loss","tears","remembrance"],"12:84")
    ]}
  ]
};

export const stories:Story[] = [mubahilah,karbala,prophet];
export const storyEdition = "2026-12-27";
