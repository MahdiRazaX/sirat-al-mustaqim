// Original reading guides. The reader owns the source text, its edition and attribution.
// A passage links only the verses listed here. Related material is a separate layer.
import {westernDigits} from "./quran-reference";
import {chapters} from "./chapters";

export const storyGroups = [
  ["prophets","Prophets"], ["women","Women"], ["nations","Nations"],
  ["parables","Parables & signs"], ["household","Ahlul Bayt"], ["lessons","Lessons for today"],
] as const;
export type StoryGroup = typeof storyGroups[number][0];
export type Passage = {ref:string; end:number; label:string; heading:string; text:string};
type Companion = [title:string,href:string];
export interface QuranStory {
  id:string; title:string; arabic:string; subtitle:string; aliases:string;
  categories:StoryGroup[]; question:string; focus:string; passages:Passage[];
  related:string[]; links:Companion[];
}
const p=(label:string,heading:string,text:string):Passage=>{
  const [ref,last]=label.split("–");
  return {ref,end:Number(last??ref.split(":")[1]),label,heading,text};
};
function entry(id:string,title:string,arabic:string,subtitle:string,aliases:string,categories:StoryGroup[],
  question:string,focus:string,passages:Passage[],related:string[],links:Companion[]=[]):QuranStory {
  return {id,title,arabic,subtitle,aliases,categories,question,focus,passages,related,links};
}

export const quranStories:QuranStory[]=[
  entry("adam","Ādam","آدم","The names and the promise of guidance","Adam angels Garden",["prophets","lessons"],
    "What do the angels learn about the limits of their own knowledge?","2:31",[
      p("2:30–33","A question about the earth","The angels ask about bloodshed and corruption. God teaches Prophet Ādam (peace be upon him) the names. The angels acknowledge how much they owe to what God has taught them."),
      p("2:34–36","A refusal and a departure","Iblīs refuses to bow. Ādam and his spouse receive a warning about a tree, then leave the Garden after Satan causes them to slip."),
      p("2:37–39","Words received","Ādam receives words from his Lord, who turns to him in mercy. The account looks ahead to how people will respond when guidance reaches them.")
    ],["ibrahim","isa"],[["Mizan · A successor on earth","/mizan/context-2-30/"]]),
  entry("idris","Idrīs","إدريس","A portrait in two verses","Idris Enoch patience",["prophets"],
    "What does each passage add to the other’s description of Idrīs?","19:56",[
      p("19:56–57","Truthfulness","Two verses place the truthfulness of Prophet Idrīs (peace be upon him) beside his prophetic calling. The passage mentions his elevation without describing how it happened."),
      p("21:85–86","In company","Here Idrīs appears among three figures praised together for patience. The passage closes with God’s mercy towards them.")
    ],["dhul-kifl","ismail"]),
  entry("nuh","Nūḥ","نوح","The ark and the son on the shore","Nuh Noah flood mountain",["prophets","nations"],
    "How does the question of family change between boarding the ark and the conversation after the flood?","11:42",[
      p("11:25–28","Who will listen?","The leaders dismiss the people who have followed Prophet Nūḥ (peace be upon him). He asks how he could force his listeners to accept what they cannot see."),
      p("11:37–41","The ark takes shape","As Nūḥ builds, passers-by mock him. When the order comes to board, there is a qualification in the instruction about his family."),
      p("11:42–44","Two places of safety","Nūḥ calls his son to join him. The son trusts a mountain to protect him. A wave cuts their conversation short."),
      p("11:45–48","The limits of a promise","Nūḥ asks his Lord about his son and the promise to his family. The reply prompts him to seek protection from asking for what lies beyond his knowledge.")
    ],["hud","yaqub"]),
  entry("hud","Hūd","هود","ʿĀd and the authority of ancestors","Hud Aad Ad ancestors",["prophets","nations"],
    "When does an inherited practice become an argument for keeping it?","7:69",[
      p("7:65–69","A voice from within ʿĀd","Some leaders accuse Prophet Hūd (peace be upon him) of foolishness. He asks why they find it surprising that someone from among them should bring a warning."),
      p("7:70–72","What the ancestors worshipped","His listeners appeal to the worship of their ancestors. Hūd asks what authority stands behind the names they have inherited. He and those with him are saved.")
    ],["nuh","salih","ilyas"]),
  entry("salih","Ṣāliḥ","صالح","Thamūd and the she-camel","Salih Saleh Thamud Thamood she camel",["prophets","nations"],
    "How does a command about one animal test a whole community?","7:73",[
      p("7:73–74","Room to graze","Prophet Ṣāliḥ (peace be upon him) asks Thamūd to leave a she-camel free to graze. He reminds them of the land where they build houses and carve homes into mountains."),
      p("7:75–79","A public challenge","Powerful opponents question the believers, harm the animal and demand that the warning come true. An earthquake strikes. Ṣāliḥ recalls the advice they had refused.")
    ],["hud","shuayb"]),
  entry("ibrahim","Ibrāhīm","إبراهيم","Raising the foundations with Ismāʿīl","Ibrahim Abraham Kaaba Kaabah Kabah House imamate leadership Ismail Mecca",["prophets","lessons"],
    "When Ibrāhīm asks about his descendants, what limit does the answer place on the covenant?","2:124",[
      p("2:124","A question about descendants","Prophet Ibrāhīm (peace be upon him) fulfils a series of tests. When God appoints him to lead people, Ibrāhīm asks about his descendants. The reply excludes wrongdoers from the covenant."),
      p("2:125–126","A sanctuary for people","Ibrāhīm and Prophet Ismāʿīl (peace be upon him) receive a charge to prepare the House for worshippers. Ibrāhīm prays for security and provision."),
      p("2:127–129","A prayer while building","As they raise the foundations, the two ask God to accept their work. Their prayer reaches forward to a community and a messenger who will teach it."),
      p("37:100–107","A father tells his son a dream","In a separate account Ibrāhīm asks his son what he thinks of the sacrifice he has seen in a dream. The son answers with a promise of patience. The passage does not name the son.")
    ],["ismail","ishaq","adam"],[["Mizan · Ibrāhīm and Imamate","/mizan/imamate/"],["Who inherits leadership?","/mizan/prophetic-choice/"]]),
  entry("lut","Lūṭ","لوط","A warning answered with exile","Lut Lot expulsion",["prophets","nations"],
    "What does the threat of expulsion tell us about how the town receives the warning?","7:82",[
      p("7:80–82","The town’s answer","Prophet Lūṭ (peace be upon him) challenges his people about their conduct. Their answer is a demand to drive his group out of town."),
      p("7:83–84","A family divided","The account singles out his wife as remaining behind when Lūṭ and his family are rescued. It closes by asking the reader to consider the outcome.")
    ],["nuh","shuayb"]),
  entry("ismail","Ismāʿīl","إسماعيل","Keeping a promise and building the House","Ismail Ishmael prayer charity Kaaba",["prophets","lessons"],
    "How does the shared prayer at the House illuminate the portrait in Surah Maryam?","19:54",[
      p("19:54–55","A promise kept","Prophet Ismāʿīl (peace be upon him) is remembered for being true to his word and encouraging prayer and charity among his people."),
      p("2:127–129","Praying for those to come","Alongside Prophet Ibrāhīm (peace be upon him), Ismāʿīl raises the foundations of the House. Together they ask for guidance in worship and a messenger for their descendants.")
    ],["ibrahim","idris"]),
  entry("ishaq","Isḥāq","إسحاق","Good news for an ageing family","Ishaq Isaac Jacob guests",["prophets"],
    "What changes when a family hears a promise about two generations at once?","11:71",[
      p("11:69–73","Unexpected guests","When visitors leave the food untouched, Prophet Ibrāhīm (peace be upon him) grows afraid. His wife hears news of Prophet Isḥāq (peace be upon him) and, after him, Yaʿqūb. She wonders how she will give birth at her age."),
      p("6:83–84","A wider family","A second passage places the gift of Isḥāq and Yaʿqūb in a much longer account of divine guidance.")
    ],["ibrahim","yaqub","zakariya"]),
  entry("yaqub","Yaʿqūb","يعقوب","A father who keeps asking","Yaqub Jacob Yusuf Joseph grief patience family",["prophets","lessons"],
    "What does Yaʿqūb ask his sons to do while he is still grieving?","12:86",[
      p("12:83–87","Grief and action","Prophet Yaʿqūb (peace be upon him) grieves so deeply that his sight suffers. He takes his sorrow to God, then sends his sons to seek Yūsuf and his brother."),
      p("12:93–98","A shirt arrives","A messenger brings the shirt of Prophet Yūsuf (peace be upon him). Yaʿqūb regains his sight and his sons ask him to seek forgiveness for them."),
      p("12:99–100","In Egypt","Yūsuf welcomes his parents. He speaks to his father about a vision he had shared with him long before.")
    ],["yusuf","ishaq","ayyub"]),
  entry("yusuf","Yūsuf","يوسف","A dream, a shirt and a reunion","Yusuf Yousuf Youssef Joseph Egypt brothers patience well forgiveness",["prophets","lessons"],
    "What happens each time a shirt appears in this story? Who reads the evidence correctly?","12:4",[
      p("12:4–6","A dream shared in confidence","Prophet Yūsuf (peace be upon him) tells his father of a vision of heavenly bodies bowing before him. His father fears what his brothers might do if they hear it."),
      p("12:15–18","The shirt with false blood","His brothers leave him in a well. They return in tears with his shirt and a story about a wolf. Their father questions the account."),
      p("12:23–29","A tear in the fabric","Yūsuf races to the door. Accused of wrongdoing, he disputes the accusation. A witness proposes examining which side of his shirt was torn."),
      p("12:36–39","Two prisoners ask for help","Two companions in prison ask him to interpret their dreams. Yūsuf turns the conversation towards the source of what he knows."),
      p("12:43–49","A dream becomes a plan","The king’s vision of cattle and grain reaches Yūsuf. His answer includes practical advice on storing the harvest ahead of lean years."),
      p("12:89–93","The shirt sent home","His brothers finally recognise him and admit their fault. Yūsuf offers forgiveness and sends a shirt to his father."),
      p("12:94–100","The family returns","His father regains his sight. When his parents reach Egypt, Yūsuf recognises the fulfilment of the dream from his childhood.")
    ],["yaqub","evidence","justice"]),
  entry("ayyub","Ayyūb","أيوب","Naming hardship in prayer","Ayyub Ayub Job patience illness",["prophets","lessons"],
    "How much of the prayer is devoted to describing the hardship, and how much to mercy?","21:83",[
      p("21:83–84","A short appeal","Prophet Ayyūb (peace be upon him) names his suffering and turns to God’s mercy. The response brings relief and the restoration of his family. The passage leaves the nature of the affliction unspecified."),
      p("6:84","Among those guided","In a list of people who receive guidance, Ayyūb appears alongside Dāwūd, Sulaymān and Yūsuf.")
    ],["yunus","yaqub"]),
  entry("shuayb","Shuʿayb","شعيب","The marketplace of Madyan","Shuayb Shuaib Midian Madyan weights measures justice",["prophets","nations","lessons"],
    "Why do a warning about worship and a warning about short measures belong in one address?","7:85",[
      p("7:85–87","What a buyer is owed","Prophet Shuʿayb (peace be upon him) asks his people to give buyers their full measure, respect others’ rights and stop intimidating travellers."),
      p("7:88–93","Pressure to conform","The leaders threaten exile unless Shuʿayb and his followers return to their religious practice. After the earthquake the account revisits their warning about who would lose.")
    ],["salih","justice","lut"]),
  entry("musa","Mūsā","موسى","A fire in the distance and a mission to Pharaoh","Musa Moses Pharaoh Harun Aaron staff sea Tuwa",["prophets","nations"],
    "What does the request for a helper reveal about the task Mūsā has been given?","20:29",[
      p("20:9–14","A light in the distance","Prophet Mūsā (peace be upon him) sees a fire and hopes to bring back a flame or find directions. On arrival he hears a call in the valley of Ṭuwā."),
      p("20:24–36","A brother to share the work","Sent to Pharaoh, Mūsā asks for ease and clarity in speech. He asks that his brother, Prophet Hārūn (peace be upon him), strengthen him and share the mission. His request is granted."),
      p("20:42–47","The way to speak","The brothers are told to speak gently to Pharaoh. They voice their fear, receive reassurance and are charged to demand the release of the Children of Israel."),
      p("20:63–70","The contest","Ropes and staffs seem to move. Mūsā feels fear. As the contest turns, the magicians bow and profess faith in the Lord of the two brothers."),
      p("20:77–79","A passage through the sea","Mūsā receives instructions to travel at night. The sea overtakes Pharaoh and the pursuing army.")
    ],["harun","mother-of-musa","asiya"],[["Mizan · Sharing the mission","/mizan/context-20-32/"]]),
  entry("harun","Hārūn","هارون","What it means to stand in for a brother","Harun Aaron brother Musa Manzilah deputy",["prophets","lessons"],
    "How does sharing a mission differ from acting for someone during a specific absence?","7:142",[
      p("20:29–36","An assistant from the family","Prophet Mūsā (peace be upon him) names Prophet Hārūn (peace be upon him) when asking for a helper. His request connects shared responsibility with remembrance of God."),
      p("7:142","Forty nights","When Mūsā leaves for the appointed time, he instructs Hārūn to take his place among the people, put things right and avoid the path of those causing harm.")
    ],["musa","ibrahim"],[["Mizan · The comparison with Hārūn","/mizan/manzilah/"],["How long did the charge last?","/mizan/context-7-142/"]]),
  entry("dhul-kifl","Dhū al-Kifl","ذو الكفل","Patience in a shared portrait","Dhul Kifl Dhulkifl Dhu al Kifl Ezekiel",["prophets"],
    "Which qualities are shared by everyone in each list?","21:85",[
      p("21:85–86","A place among the patient","The passage groups Dhū al-Kifl (peace be upon him) with Ismāʿīl and Idrīs, joining their patience with God’s mercy."),
      p("38:48","A second mention","Dhū al-Kifl is again named in a group. ClearQuran uses Ezekiel here. The Arabic gives the name Dhū al-Kifl without supplying a separate biography.")
    ],["idris","al-yasa"]),
  entry("dawud","Dāwūd","داود","The case of the single ewe","Dawud David justice judgment judgement sheep",["prophets","lessons"],
    "How do the disputants’ opening request and God’s closing instruction answer one another?","38:23",[
      p("38:17–20","Wisdom and speech","The account introduces Prophet Dāwūd (peace be upon him) in worship. It pairs the strengthening of his kingdom with wisdom and the ability to decide matters."),
      p("38:21–25","Two disputants enter","One man has a single ewe. He says the owner of ninety-nine wants that one too. Dāwūd answers the claim, recognises a test and turns to God for forgiveness."),
      p("38:26","A charge to the ruler","The closing instruction warns Dāwūd that following desire can lead a judge away from justice.")
    ],["sulayman","justice"]),
  entry("sulayman","Sulaymān","سليمان","The king who heard an ant","Sulayman Solomon David ants birds army",["prophets","lessons"],
    "What does a warning spoken by an ant move a king to ask for?","27:19",[
      p("27:15–17","Knowledge and command","Prophet Sulaymān (peace be upon him) succeeds Prophet Dāwūd (peace be upon him). He speaks of the language of birds, then the account turns to his assembled forces."),
      p("27:18–19","An unheard danger","An ant warns the colony that the approaching troops could crush them without noticing. Sulaymān smiles and asks for help to be grateful and do what pleases God.")
    ],["sheba","dawud","bee"]),
  entry("ilyas","Ilyās","إلياس","A question about Baal","Ilyas Elias Elijah Baal",["prophets","nations"],
    "Which appeal to the ancestors does Ilyās make? Compare Hūd’s exchange with ʿĀd.","37:125",[
      p("37:123–126","Whom do you call upon?","Prophet Ilyās (peace be upon him) questions those who invoke Baal. He reminds them that God is Lord of their ancestors as well as of them."),
      p("37:127–132","A different reception","The rejection Ilyās encounters among his people gives way to a passage about his remembrance among later generations.")
    ],["hud","al-yasa"]),
  entry("al-yasa","Al-Yasaʿ","اليسع","A name in two lists","Al Yasa Alyasa Elisha",["prophets"],
    "How can the Arabic help a reader recognise a name when an English rendering varies?","6:86",[
      p("6:84–87","In a sequence of names","The Arabic of 6:86 places Al-Yasaʿ (peace be upon him) between Ismāʿīl and Yūnus. The linked ClearQuran edition uses Elijah in that position."),
      p("38:48","Read the names again","In this shorter list, the Arabic again places Al-Yasaʿ after Ismāʿīl. ClearQuran here uses Elisha. The difference is in the English rendering.")
    ],["ilyas","dhul-kifl"]),
  entry("yunus","Yūnus","يونس","A prayer in the darkness","Yunus Jonah whale fish ship prayer",["prophets","lessons"],
    "What can we learn by reading the prayer alongside the events at sea?","21:87",[
      p("37:139–148","At sea and on shore","Prophet Yūnus (peace be upon him) boards a laden boat and a fish swallows him. Cast ashore in illness, he finds shelter beneath a growing plant. His mission continues among a great many people."),
      p("21:87–88","A voice in the darkness","A second passage gives the prayer. Yūnus acknowledges his wrong and praises his Lord. His rescue becomes a promise of hope for believers.")
    ],["ayyub","nuh"]),
  entry("zakariya","Zakariyyā","زكريا","A quiet prayer for an heir","Zakariya Zachariah Zechariah Yahya inheritance",["prophets","lessons"],
    "What does Zakariyyā want his heir to inherit, and what qualities does he ask for?","19:6",[
      p("19:2–6","A private appeal","Prophet Zakariyyā (peace be upon him) speaks of his age, his wife’s inability to conceive and what will happen after him. He asks for an heir who will be pleasing to God."),
      p("19:7–11","News and a sign","The answer includes a son’s name. When Zakariyyā asks for a sign, he is told that he will be unable to speak to people for three nights. He signals to his people to offer praise.")
    ],["yahya","ishaq","maryam"],[["Mizan · The meaning of inheritance","/mizan/context-19-6/"]]),
  entry("yahya","Yaḥyā","يحيى","Wisdom in childhood","Yahya John Zachariah Zechariah kindness",["prophets","lessons"],
    "What does the passage place alongside wisdom when it describes Yaḥyā as a child?","19:12",[
      p("19:7–11","A name announced","The news of Prophet Yaḥyā (peace be upon him) comes in response to his father’s prayer. His father wonders how a son can be born to them in old age."),
      p("19:12–15","An address to the son","The voice of the passage turns directly to Yaḥyā and the scripture. His childhood wisdom stands alongside tenderness, devotion and kindness to his parents.")
    ],["zakariya","isa"]),
  entry("isa","ʿĪsā","عيسى","A child speaks in the cradle","Isa Jesus Maryam Mary speech",["prophets"],
    "What does the child say about his relationship with God and his duty to his mother?","19:30",[
      p("19:27–29","A gesture","When Lady Maryam (peace be upon her) returns carrying her child, the people accuse her. She points towards the infant. They ask how a conversation with him could be possible."),
      p("19:30–36","The answer","Prophet ʿĪsā (peace be upon him) identifies himself as a servant of God and speaks of scripture, prayer, charity and kindness to his mother."),
      p("3:59–61","A point of comparison","A second passage compares ʿĪsā with Ādam. Read that comparison before the invitation to respond to a dispute in 3:61.")
    ],["maryam","mubahilah","adam"]),
  entry("muhammad","Muḥammad","محمد","The Messenger and those who follow him","Muhammad Mohammed Mohammad Prophet seal example",["prophets","lessons"],
    "How do these passages connect the Prophet’s example to the choices his followers face?","33:40",[
      p("33:40","The seal of the prophets","The verse names Prophet Muḥammad (peace and blessings be upon him and his family) and describes his role as Messenger and seal of the prophets."),
      p("33:21","An example","Earlier in the same surah, the Messenger is held up as an example for those who look to God and the Last Day."),
      p("9:40","Two people in a cave","The passage recalls the moment of expulsion and a conversation in a cave. One companion reassures the other of God’s presence."),
      p("3:144","A question for followers","The passage asks what people will do if the Messenger dies or is killed. The question turns attention towards their own response."),
      p("96:1–5","An instruction to read","The opening of Surah al-ʿAlaq links reading to creation and learning. The calendar’s commemoration of revelation draws on a tradition about the passage. These verses give no date.")
    ],["mubahilah","purification","wilayah"],[["Turath · Stories of the Prophet","/turath/stories/prophet/"],["The Prophet’s life","/timeline/household/muhammad/"]]),
  entry("maryam","Maryam","مريم","Under the palm tree","Mary mother of Jesus Isa dates birth",["women"],
    "Who speaks for Maryam when she returns to her people?","19:25",[
      p("19:16–21","News in seclusion","Lady Maryam (peace be upon her) withdraws from her people. Startled by a visitor, she seeks refuge in God. The visitor identifies himself as a messenger and announces a son."),
      p("19:22–26","A tree and a stream","Labour brings Maryam to a palm trunk. At her lowest point she hears reassurance and directions for finding water and shaking down ripe dates."),
      p("19:27–33","A silent answer","Her people confront her as she carries her son. Maryam points to the child, who speaks of his prophetic calling and his duty to his mother.")
    ],["isa","mother-of-musa","zakariya"]),
  entry("asiya","Pharaoh’s wife","امرأة فرعون","A home close to God","Asiya Asiyah Asia آسیة آسية Pharaoh faith Egypt",["women","lessons"],
    "What does she ask to be near, and what does she ask to leave behind?","66:11",[
      p("28:8–9","A child in the palace","When Pharaoh’s household finds the child, Pharaoh’s wife argues for his life. She imagines the possibility of taking him in as a son."),
      p("66:11","A prayer for rescue","In her prayer she asks God to rescue her from Pharaoh and his actions. The verse presents her as an example for believers. It identifies her by relationship. The name Āsiyah appears in the report linked below.")
    ],["mother-of-musa","musa","maryam","pharaoh-believer"],[["Ṣaḥīḥ al-Bukhārī 3433 · The name Āsiyah","https://sunnah.com/bukhari:3433"],["Source comparison · Āsiyah and Zaynab","/book/stories/#pharaoh-wife"],["Zaynab and the captives","/turath/stories/karbala/#zaynab"]]),
  entry("mother-of-musa","The mother of Mūsā","أم موسى","A promise by the river","Moses Musa sister river Pharaoh mother of Musa",["women","lessons"],
    "Which decisions by the women of this household bring mother and child together again?","28:7",[
      p("28:7–9","A frightening instruction","The mother of Prophet Mūsā (peace be upon him) receives a promise that her son will return. The next scene places him in Pharaoh’s household, where a woman pleads for his life."),
      p("28:10–11","A sister watches","The mother almost reveals what has happened. She asks the child’s sister to follow him. The girl watches from a distance."),
      p("28:12–13","The offer","The child will not nurse. His sister offers to find a family to care for him. The mother receives him back and comes to know the truth of the promise.")
    ],["asiya","musa","maryam"]),
  entry("sheba","The Queen of Sheba","ملكة سبأ","A council, a gift and a glass floor","Saba Bilqis Balkis Yemen queen of Sheba consultation",["women","nations"],
    "How does the queen test the intentions of a powerful ruler?","27:32",[
      p("27:20–24","A report from Sheba","A hoopoe returns to Prophet Sulaymān (peace be upon him) with news of a woman who rules a people and has an impressive throne."),
      p("27:29–35","The queen consults","The queen reads out a letter and asks her advisers for counsel. They speak of their military strength. She recalls what conquest does to a city and sends a gift."),
      p("27:41–44","An unexpected surface","The queen is asked about a disguised throne and mistakes a glass floor for water. She ends by declaring her submission to God alongside Sulaymān.")
    ],["sulayman","justice","evidence"]),
  entry("light","The Verse of Light","آية النور","A lamp within glass","light nur noor lamp niche candle oil",["parables"],
    "Where does the image of the lamp end and the invitation to think about guidance begin?","24:35",[
      p("24:35","One image inside another","A lamp appears inside glass. The glass evokes a bright celestial body. The passage follows the light back to its oil and its tree, then turns to guidance."),
      p("24:36","From lamp to houses","In the next verse the image gives way to houses where God’s name is remembered. The linked study asks how commentators connect these images with people.")
    ],["good-word","bee","purification"],[["Twelver and Sunni readings of the light","/explore/light/"]]),
  entry("bee","The bee","النحل","From a dwelling to a sign","honey bee nahl inspiration healing",["parables"],
    "To whom is the guidance given, and who is asked to reflect on it?","16:68",[
      p("16:68","Finding a home","The passage describes God directing the bee to make its dwelling in mountains, trees and structures people build."),
      p("16:69","Paths and colours","The focus shifts from where bees live to the paths they travel. A liquid of different colours emerges. The account ends by turning to the reader’s capacity to reflect.")
    ],["light","sulayman"],[["Compare interpretations of the bee","/explore/bee/"]]),
  entry("cave","The sleepers in the cave","أصحاب الكهف","An errand after a long sleep","Kahf cave youth dog sleepers",["nations","lessons"],
    "What do the young people need to know when they wake, and which questions are later readers warned against pursuing?","18:19",[
      p("18:9–13","Seeking shelter","The young believers take refuge in a cave. They ask for mercy and direction, fall into a long sleep and are eventually awakened."),
      p("18:19–21","A trip for food","Unsure how much time has passed, they plan to send one of their party to buy food discreetly. Their discovery gives the story a wider audience."),
      p("18:22","The temptation to count","Several guesses about the number of sleepers and their dog appear in succession. The verse directs the debate towards the limits of available knowledge.")
    ],["evidence","yunus","barrier"],[["Source comparison · The companions and later reports","/book/stories/#cave"],["Biography · Imam al-ʿAskarī","/timeline/household/askari/"]]),
  entry("garden-harvest","The owners of the garden","أصحاب الجنة","Who may share the harvest?","garden harvest orchard fruit poor charity garden owners Sadiq",["parables","lessons"],
    "What is the owners’ intention before the loss, and what do they acknowledge afterwards?","68:24",[
      p("68:17–20","A harvest planned","The orchard owners intend to pick the produce the next morning without setting aside an exception. During the night, disaster reaches the garden."),
      p("68:21–25","A plan to shut others out","They call each other at dawn, setting off with instructions to keep the poor away from their harvest."),
      p("68:26–33","Recognising the loss","At the garden they first doubt where they are, then recognise their loss. One reminds them of what they should have acknowledged. They admit wrongdoing; the story ends as a warning.")
    ],["giving","shuayb","good-word"],[["Illustrated book · source comparison (not a chapter)","/book/stories/#garden"],["Jaʿfar al-Ṣādiq · biography","/timeline/household/sadiq/"]]),
  entry("luqman-advice","Luqmān’s counsel","لقمان","Faith, responsibility and the way one speaks","Luqman Luqmaan wisdom father son patience counsel",["lessons"],
    "How does the movement from gratitude to modest conduct connect belief and daily life?","31:17",[
      p("31:12–13","Wisdom and gratitude","Luqmān is given wisdom. He warns his son against giving God partners, treating it as a grave injustice."),
      p("31:14–16","Duty and accountability","The passage includes commands about gratitude to parents and the limits of obedience to them. Even deeds as small as a seed are known to God."),
      p("31:17–19","Conduct in the world","Luqmān’s advice links prayer, encouraging right conduct, opposing wrong and perseverance. It ends with warnings against pride and harsh speech.")
    ],["good-word","justice","evidence"],[["Illustrated book · source comparison (not a chapter)","/book/stories/#luqman"],["Al-Ḥasan ibn ʿAlī · biography","/timeline/household/hasan/"]]),
  entry("ruined-town","The traveller at a ruined town","القرية الخاوية","A century and a sign","ruins ruined town hundred years Uzayr Ezra revival resurrection Mahdi Qaim",["parables","lessons"],
    "What does the traveller learn through death and revival, and how does that differ from a claim of prolonged life?","2:259",[
      p("2:258","The preceding dispute","A ruler contests Ibrāhīm’s argument about God’s power. The exchange concerns life, death and the sun."),
      p("2:259","A century passes","An unnamed traveller asks about the revival of a ruined settlement. God causes his death and raises him a hundred years later; he is shown the preservation of food and the restoration of bones."),
      p("2:260","Another request for understanding","Ibrāhīm asks to see how God brings the dead to life. This is another scene bearing on resurrection, rather than a continuation of the traveller’s biography.")
    ],["ibrahim","cave","evidence"],[["Illustrated book · source comparison (not a chapter)","/book/stories/#ruins"],["Al-Mahdī · biography","/timeline/household/mahdi/"],["The awaited sign · comparative reading","/explore/awaited-sign/"]]),
  entry("barrier","Dhū al-Qarnayn and the barrier","ذو القرنين والسد","Power exercised as a responsibility","Dhul Qarnayn Zulqarnain Gog Magog barrier justice governance",["nations","lessons"],
    "Why does he refuse the payment, and to whom does he attribute the achievement?","18:95",[
      p("18:93–94","A community seeks help","A people who have difficulty making themselves understood ask Dhū al-Qarnayn to protect them from the corruption of Gog and Magog, offering a payment."),
      p("18:95–97","Authority and cooperation","He regards the means granted him by his Lord as better than the offered payment, asks the people to work with him and makes a barrier."),
      p("18:98","The limit of human achievement","He attributes the outcome to God's mercy and declares that the barrier will not last beyond the divine promise.")
    ],["cave","sulayman","justice"],[["Source comparison · The barrier and entrusted authority","/book/stories/#barrier"],["Biography · Imam ʿAlī","/timeline/household/ali/"],["Biography · Imam al-Ṣādiq","/timeline/household/sadiq/"]]),
  entry("petition","A woman brings her complaint","المجادلة","A grievance heard and a legal remedy","Khawlah Khawla Zihar petition woman complaint husband Fatima Fadak",["women","lessons"],
    "What changes when a woman’s appeal is answered by a specific set of legal instructions?","58:1",[
      p("58:1","The appeal","The opening verse affirms that God hears the woman's argument about her husband and her appeal to Him. It does not give her name."),
      p("58:2–3","The disputed practice","The next verses condemn the formula called ẓihār, which likens a wife to the speaker's mother; they distinguish this formula from actual motherhood and prescribe an expiation."),
      p("58:4","Alternatives and obligation","The verse gives alternatives where someone cannot carry out the preceding remedy. The context is a particular marital wrong, not a ruling about Fadak.")
    ],["asiya","justice","mubahilah"],[["Source comparison · The complaint and Fāṭimah’s petition","/book/stories/#petition"],["Biography · Fāṭimah al-Zahrāʾ","/timeline/household/fatima/"],["Mizan · Fadak","/mizan/fadak/"]]),
  entry("meal","Feeding the needy, orphan and captive","ويطعمون الطعام","Generosity without seeking thanks","Insan Dahr meal food charity fasting vow captive orphan Ali Fatima",["household","lessons"],
    "How does the Quran describe the giver’s intention, and what do occasion reports add?","76:8",[
      p("76:5–7","The righteous","The passage begins with the reward of the righteous and turns to their keeping of commitments and awareness of the Last Day."),
      p("76:8–10","Giving without repayment","They feed the vulnerable despite the value of the food and seek God's pleasure rather than recognition or payment. The words do not identify the donors by name."),
      p("76:11–12","The answer to sincerity","The final verses describe divine protection, joy and reward for their patience. Later accounts linking the meal to the Prophet's family require separate evaluation.")
    ],["giving","purification","garden-harvest"],[["Source comparison · Variants of the household meal","/book/stories/#meal"],["Biography · Fāṭimah al-Zahrāʾ","/timeline/household/fatima/"],["Biography · Imam ʿAlī","/timeline/household/ali/"]]),
  entry("two-gardens","Two men and two gardens","صاحب الجنتين","When wealth seems permanent","two gardens vineyards orchard owner rich wealth Hasan",["parables","lessons"],
    "What is the difference between possessing wealth and treating it as a guarantee?","18:35",[
      p("18:32–36","The owner’s confidence","One of two men has fruitful gardens and other resources. He assumes his possessions will not perish and doubts the Hour."),
      p("18:37–41","The companion’s answer","The companion recalls human creation and reminds the owner that prosperity depends on God. He challenges the assumption that the gardens will remain."),
      p("18:42–44","Security lost","The destruction of the property removes the owner's imagined protection; the passage ends by returning authority and lasting reward to God.")
    ],["garden-harvest","giving","qarun"],[["Source comparison · Al-Ḥasan’s generosity","/book/stories/#two-gardens"],["Biography · Imam al-Ḥasan","/timeline/household/hasan/"]]),
  entry("qarun","Qārūn and his wealth","قارون","What wealth is for","Qarun Karun Korah treasure wealthy charity Baqir",["nations","lessons"],
    "What does the counsel in 28:77 say about both this life and the next?","28:77",[
      p("28:76–77","Wealth and responsibility","Qārūn possesses immense wealth and is counselled not to exult in it. He is urged to use it for the next life, remember his worldly share, do good and avoid corruption."),
      p("28:78–80","Two standards of value","He ascribes his fortune to his own knowledge. Some people admire his prosperity; those given knowledge direct attention to the greater reward."),
      p("28:81–82","A reversal","Qārūn loses what he trusted. Those who had admired his position reconsider their assumptions about prosperity.")
    ],["musa","two-gardens","giving"],[["Source comparison · Al-Bāqir on charity and dependants","/book/stories/#qarun"],["Biography · Imam al-Bāqir","/timeline/household/baqir/"]]),
  entry("pharaoh-believer","A believer in Pharaoh’s court","مؤمن آل فرعون","Reasoning in the face of power","believer pharaoh court Musa concealed faith defend Zaynab Abu Bakr",["nations","lessons"],
    "How does the believer challenge the treatment of Mūsā without assuming his listeners already accept his message?","40:28",[
      p("40:28–29","An objection","A believer associated with Pharaoh’s people, whose faith has been concealed, asks why Mūsā should be harmed for proclaiming his Lord and bringing signs."),
      p("40:30–35","Lessons of earlier generations","He warns his community by recalling earlier peoples and their rejection of messengers, including the uncertainty after Yūsuf."),
      p("40:36–45","A competing claim to guidance","Pharaoh challenges the message, while the believer calls his people to follow a different path and entrusts his concern to God.")
    ],["musa","asiya","justice"],[["Source comparison · Defence and later analogies","/book/stories/#pharaoh-believer"],["Zaynab and the captives","/turath/stories/karbala/#zaynab"],["Biography · Imam Zayn al-ʿĀbidīn","/timeline/household/sajjad/"]]),
  entry("elephant","The people of the elephant","أصحاب الفيل","Divine protection and the sanctuary","elephant fil Abraha sanctuary Kaaba Mecca Husayn",["nations","lessons"],
    "Which details about the sanctuary come from the Quran, and which come from historical commentary?","105:1",[
      p("105:1–2","An event recalled","The surah recalls the people of the elephant and God's frustration of their plan. It does not give their leader's name, the location or the year."),
      p("105:3–5","The outcome","The final verses describe divine judgment. Later commentaries tell the story in connection with the sanctuary in Mecca. That identification is not part of the verse wording.")
    ],["ibrahim","muhammad","coastal-town"],[["Source comparison · The sanctuary and Imam al-Ḥusayn","/book/stories/#elephant"],["The Prophet’s life","/timeline/household/muhammad/"],["Imam al-Ḥusayn’s life","/timeline/household/husayn/"]]),
  entry("trench","The people of the trench","أصحاب الأخدود","Responsibility in the face of persecution","trench ditch ukhdud buruj persecution witnesses believers Karbala",["nations","lessons"],
    "How does this passage distinguish faith, persecution and accountability?","85:7",[
      p("85:4–7","Those who witnessed the wrong","The verses condemn those responsible for the ordeal of the believers and speak of their witnessing what was done. The passage does not name the people involved."),
      p("85:8–10","The reason and the judgment","It presents belief in God as the reason for the persecution and warns those responsible who do not repent. Later historical accounts require separate evaluation.")
    ],["pharaoh-believer","coastal-town","justice"],[["Source comparison · Moral testimony after Karbala","/book/stories/#trench"],["Karbala · historical reading","/turath/stories/karbala/"],["Imam al-Ḥusayn’s life","/timeline/household/husayn/"]]),
  entry("runner","A believer from the edge of town","رجل من أقصى المدينة","Speaking when others reject the message","Yasin Ya Sin runner Habib Najjar messengers Hani Muslim ibn Aqil guest",["nations","lessons"],
    "What reasons does the unnamed believer give for supporting the messengers?","36:20",[
      p("36:13–19","The disputed message","The people of an unnamed town reject the messengers' claim. The messengers answer that their task is to convey the message clearly."),
      p("36:20–25","The believer's appeal","A man calls his people to follow the messengers, pointing to their lack of demand for payment and to worship of the One who created him."),
      p("36:26–29","The contrast","The account presents the believer’s reward and his wish that his people understood it. The Quran neither supplies his name nor equates him with a later historical figure.")
    ],["pharaoh-believer","justice","coastal-town"],[["Source comparison · Hāniʾ and responsibility to a guest","/book/stories/#runner"],["Karbala · historical reading","/turath/stories/karbala/"],["Imam al-Ḥusayn’s life","/timeline/household/husayn/"]]),
  entry("coastal-town","The coastal town and the Sabbath","أصحاب السبت","The purpose of warning","Sabbath coastal town sea fish admonish wrongdoing sabt Husayn",["nations","lessons"],
    "Why keep warning others when they may not listen?","7:164",[
      p("7:163","A test","The inhabitants of a coastal town face a test concerning their Sabbath observance. The verse does not supply a location by name."),
      p("7:164","Two reasons to speak","Some ask why the admonishers continue. The latter answer with their responsibility before God and the possibility that the people will change."),
      p("7:165–166","The result","The verses distinguish the people who opposed wrongdoing from those who transgressed. They do not explicitly settle the fate of everyone else.")
    ],["runner","trench","justice"],[["Source comparison · The reported Sabbath allusion","/book/stories/#coastal-town"],["Karbala · historical reading","/turath/stories/karbala/"],["Imam al-Ḥusayn’s life","/timeline/household/husayn/"]]),
  entry("good-word","A good word","الكلمة الطيبة","The roots of a tree","roots tree fruit speech good word",["parables","lessons"],
    "What might fruit that returns season after season suggest about a kind word?","14:24",[
      p("14:24–25","A living comparison","The passage invites the reader to picture a rooted tree whose branches reach upwards. Its repeated fruitfulness adds a sense of time to the comparison."),
      p("14:26","Pulled up from the ground","For the harmful word, the image changes. The tree has lost its footing. Consider which parts of the first image have disappeared.")
    ],["giving","evidence","light"]),
  entry("giving","A grain and a stone","حبة وصفوان","What survives a gift?","charity generosity spending donations",["parables","lessons"],
    "What does the giver do after giving, and why does it matter?","2:261",[
      p("2:261","An abundant harvest","One grain puts out seven ears, each carrying a hundred grains. The passage uses that harvest to illustrate the possibilities of giving in God’s way."),
      p("2:262–264","After the rain","A reminder of generosity can wound the recipient. The passage moves from the harvest to the image of rain stripping a layer of soil from bare rock.")
    ],["good-word","wilayah"]),
  entry("mubahilah","Mubāhalah","المباهلة","Who came with the Prophet?","Mubahilah Mubahala Mubahalah Najran Anfusana Ahlul Bayt Ali Fatima Hasan Husayn",["household"],
    "Which descriptions appear in the verse, and which names come from the account of the encounter?","3:61",[
      p("3:59–60","A comparison before a challenge","The passage compares the creation of Prophet ʿĪsā (peace be upon him) with that of Prophet Ādam (peace be upon him). This supplies the subject of the dispute that follows."),
      p("3:61","Those invited","Each side is to summon its children, women and selves before invoking God against whoever lies. The verse gives the groups. In Ṣaḥīḥ Muslim 2404d, Saʿd relates that Prophet Muḥammad (peace and blessings be upon him and his family) called ʿAlī, Fāṭimah, al-Ḥasan and al-Ḥusayn (peace be upon them)."),
      p("3:64","A further invitation","A few verses later, the address turns to common ground with the People of the Book. Reading these invitations together raises a question about the different purposes of each.")
    ],["isa","purification","muhammad"],[["Ṣaḥīḥ Muslim 2404d · Those called","https://sunnah.com/muslim:2404d"],["Turath · The delegation from Najran","/turath/stories/mubahilah/"],["Ḥayāt al-qulūb · The three-day interval","/turath/reading/hayat-mubahilah-days/"],["Mizan · The scope of the invitation","/mizan/mubahilah/"],["Compare the two gatherings","/explore/cloak/"]]),
  entry("purification","The Verse of Purification","آية التطهير","Who is addressed as the Household?","Ahlul Bayt Kisa cloak Ahl al Bayt wives purification",["household","women"],
    "How do commentators weigh the surrounding address to the wives and the reports of the cloak?","33:33",[
      p("33:32","The address before it","The verse addresses the wives of Prophet Muḥammad (peace and blessings be upon him and his family) and gives guidance about speech."),
      p("33:33","The Household","The instructions turn to the home, prayer and charity. The verse then speaks of God’s will to purify the Household. In Ṣaḥīḥ Muslim 2424, ʿĀʾishah recalls the Prophet gathering al-Ḥasan, al-Ḥusayn, Fāṭimah and ʿAlī (peace be upon them) beneath a cloak."),
      p("33:34","A reminder in the homes","The next verse calls for remembrance of the verses and wisdom recited in the homes. A central interpretive question is whether the cloak report specifies everyone included or identifies members of a wider group.")
    ],["mubahilah","wilayah"],[["Al-Kāfī 1/4/64/1 · The Household and authority","https://thaqalayn.com/hadith/1/4/64/1"],["Ṣaḥīḥ Muslim 2424 · The cloak","https://sunnah.com/muslim:2424"],["Compare the reports","/explore/cloak/"],["Mizan · Who is included?","/mizan/purification/"]]),
  entry("wilayah","The Verse of Wilāyah","آية الولاية","Prayer, giving and allegiance","Wilayah Wilayat Wali Walayah Ali ring charity bowing Ahlul Bayt",["household"],
    "What would the identification of a particular person add to the verse’s description of believers?","5:55",[
      p("5:55","A description to examine","The verse names God and His Messenger, then describes believers through prayer, almsgiving and bowing. The linked study examines the Twelver interpretation connecting this description to Imam ʿAlī ibn Abī Ṭālib (peace be upon him)."),
      p("5:56","The following verse","The next verse returns to allegiance to God, His Messenger and those who believe. Compare the two verses before weighing the reports about the occasion.")
    ],["giving","purification","mubahilah"],[["Mizan · The meaning of walī","/mizan/wilayah/"],["Turath · Evidence for Wilāyah","/turath/dossiers/wilayah/"],["Biography · Imam ʿAlī","/timeline/household/ali/"]]),
  entry("evidence","Before passing on news","التثبت","A warning about preventable harm","rumours rumors lies gossip reports fact check verify evidence",["lessons"],
    "What might happen between hearing a claim and learning whether it was true?","49:6",[
      p("49:6","Before acting","A report of uncertain reliability reaches a community. The verse asks believers to investigate before ignorance leads to harm and regret."),
      p("49:11–12","The cost of suspicion","The same surah returns to the harm done by mockery, humiliating names, suspicion and speaking behind someone’s back.")
    ],["yusuf","cave","justice"]),
  entry("justice","When loyalty is tested","العدل","Two pressures on a witness","witness testimony family justice enemies fairness impartiality",["lessons"],
    "Whose interests are hardest for a witness to set aside?","4:135",[
      p("4:135","Those closest to us","The challenge to the witness reaches as far as giving evidence against oneself, parents or relatives. Wealth and poverty can also place pressure on a judgement."),
      p("5:8","Those we oppose","A second passage considers the opposite pressure. Hostility towards a people can tempt a witness to abandon fairness.")
    ],["dawud","shuayb","evidence"],[["Mizan · Testimony and family","/mizan/context-4-135/"],["Mizan · Justice under hostility","/mizan/context-5-8/"]])
];

export const storyPath=(id:string)=>"/quran/stories/"+id+"/";
export const passagePath=(ref:string)=>"/quran/"+ref.replace(":","/")+"/";
// Narrative and biography slugs predate one another; preserve both canonical paths.
export const prophetStoryId=(biographyId:string)=>biographyId==="alyasa"?"al-yasa":biographyId==="zakariyya"?"zakariya":biographyId;
export const biographyIdForStory=(id:string)=>id==="al-yasa"?"alyasa":id==="zakariya"?"zakariyya":id;
export const storyForId=(id:string)=>quranStories.find(story=>story.id===id);
export function passageIncludes(passage:Passage,ref:string){
  const [surah,verse]=ref.split(":");
  const [chapter,start]=passage.ref.split(":");
  return chapter===surah&&Number(verse)>=Number(start)&&Number(verse)<=passage.end;
}
export const storiesForVerse=(ref:string)=>quranStories.filter(story=>story.passages.some(p=>passageIncludes(p,ref)));

function normalize(s:string){
  return westernDigits(s).normalize("NFD").toLowerCase().replace(/ٱ/gu,"ا").replace(/[\p{M}ـʿʾ’'ʻ]/gu,"")
    .replace(/[^\p{L}\p{N}]+/gu," ").trim();
}
export function storyCategory(value:unknown){
  return storyGroups.find(([key])=>key===value)?.[0]??"";
}
export function searchQuranStories(q:string,category=""){
  const term=westernDigits(q.slice(0,100)).trim();
  const reference=term.match(/^(\d{1,3})\s*[:：/]\s*(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?$/u);
  const chapterOnly=term.match(/^(?:(?:surah?|سورة)\s+)?(\d{1,3})$/iu);
  if(reference&&Number(reference[3]??reference[2])>(chapters[Number(reference[1])-1]?.ayahCount??0))return [];
  const words=normalize(term).split(" ").filter(Boolean);
  return quranStories.filter(row=>{
    if(category&&!row.categories.some(group=>group===category))return false;
    if(reference){
      const start=Number(reference[2]),end=Number(reference[3]??start);
      const overlaps=row.passages.some(part=>{
        const [chapter,first]=part.ref.split(":").map(Number);
        return chapter===Number(reference[1])&&start>0&&end>=start&&end>=first&&start<=part.end;
      });
      return overlaps;
    }
    if(chapterOnly)return row.passages.some(p=>p.ref.startsWith(chapterOnly[1]+":"));
    const haystack=normalize([row.title,row.arabic,row.aliases,row.subtitle,row.question,
      ...row.passages.map(p=>p.heading)].join(" "));
    return words.every(word=>/\p{Script=Arabic}/u.test(word)?haystack.includes(word):haystack.split(" ").includes(word));
  });
}
