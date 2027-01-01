import type { BookChapter } from "./book-types";

// The readings are original. Related ids point to the existing evidence notes.
// Verse ranges preserve narrative context and never assert an occasion of revelation.
export const storyChapters: BookChapter[] = [
  {
    id: "yusuf-shirt",
    title: "The shirt that came home",
    subtitle: "A father recognises a scent. A mother asks for justice.",
    verses: ["12:93-96", "12:16-18", "12:25-29", "12:84-87"],
    lives: ["yusuf", "yaqub"], people: ["fatima", "husayn", "sadiq"],
    kind: "Thematic comparison", scene: "shirt",
    opening: "Before the messenger arrives, Prophet Yaʿqūb (peace be upon him) can already smell his son. For a moment the reader knows what the people around him doubt. Prophet Yūsuf (peace be upon him) is alive, and his shirt is on its way home. When it touches his father’s face, his sight returns.",
    connection: "A shirt has come to this father before. The brothers brought one stained with false blood. In Egypt, a tear down the back of a shirt helped expose a false accusation. In a report from Imam Jaʿfar al-Ṣādiq (peace be upon him), Lady Fāṭimah (peace be upon her) stands on the Day of Judgment holding the bloodied shirt of Imam al-Ḥusayn (peace be upon him). She asks God to call his killers to account.",
    reflection: "Ibn Kathīr preserves al-Suddī’s suggestion that the brother who carried the false sign volunteered to bring the true one. Nūr al-Qurʾān lingers over the father’s recovered sight. Read the scenes again from the parent’s side. One parent receives news of a living son. The other carries the evidence of a son’s death into the presence of the Judge.",
    limit: "The Quran leaves the bearer unnamed. The report about Fāṭimah makes no reference to Yūsuf. The shared image invites this reading, while the attribution of the report and the meaning of the surah remain separate questions.",
    sources: [
      ["Nūr al-Qurʾān · An Enlightening Commentary · vol. 7, §11, 12:96", "https://al-islam.org/enlightening-commentary-light-holy-quran-vol-7/section-11-jacob-goes-yusuf"],
      ["Ibn Kathīr · Abridged commentary on 12:96–98 · al-Suddī’s account", "https://quran.com/12:96/tafsirs/en-tafisr-ibn-kathir"]
    ],
    studies: [], related: ["PH-YUS-01"]
  },
  {
    id: "musa-road",
    title: "Two prayers on the road",
    subtitle: "From Medina to Mecca, two verses trace the turns of a journey.",
    verses: ["28:21-22", "28:20", "28:23-25"],
    lives: ["musa"], people: ["husayn"],
    kind: "Historical account", scene: "road",
    opening: "A man comes running from the far end of the city. He has heard the leaders plotting to kill Prophet Mūsā (peace be upon him). In the space of two verses, the traveller asks God to rescue him from unjust people and then, facing Madyan, hopes for guidance to the right road.",
    connection: "Al-Mufīd places the first verse on the lips of Imam al-Ḥusayn (peace be upon him) as he leaves Medina. His family suggests a less travelled route to evade pursuit. He keeps to the main road. The second verse comes as he enters Mecca. A conversation about which road to take now lies between two prayers that stand next to one another in the Quran.",
    reflection: "Follow Mūsā a little farther. At the water of Madyan, a man seeking safety finds two women waiting for the shepherds to leave. He draws water for them before turning to the shade to ask for help himself. What can a person in need still give?",
    limit: "This account concerns the journey to Mecca, before the departure for Iraq. Its force depends on the reported recitation. Comparison of the Arabic editions and an earlier account of the journey could clarify the exact wording.",
    sources: [["Al-Mufīd · al-Irshād · vol. 2, p. 36 · continuation and Quran reference", "https://najafdesertlibrary.com/book/الإرشاد/v/2/p/36"]],
    studies: [], related: ["PH-MUS-01"]
  },
  {
    id: "water",
    title: "A handful of water",
    subtitle: "At one river a handful is permitted. At another, a thirsty man declines it.",
    verses: ["2:249-251", "5:8"],
    lives: ["dawud"], people: ["husayn", "sadiq"],
    kind: "Thematic comparison", scene: "river",
    opening: "Ṭālūt tells his troops that a river will test them. He makes one small allowance. A man may scoop water in the hollow of his hand. Across the river another measure of strength emerges as some look at the army ahead and others remember how often a small company has prevailed.",
    connection: "At Karbala, al-Ṭabarī describes a night expedition led by al-ʿAbbās ibn ʿAlī (peace be upon him). The guard offers Nāfiʿ ibn Hilāl a drink. Nāfiʿ refuses while Imam al-Ḥusayn (peace be upon him) and his companions are thirsty. Men fill the skins. Al-ʿAbbās and Nāfiʿ hold off the guard as the water goes back to camp.",
    reflection: "Earlier, in al-Mufīd’s account, al-Ḥusayn helped a thirsty rider from the opposing force bend the mouth of a waterskin. Generations of readers can bring that gesture to an ordinary drink. Dāwūd al-Raqqī describes seeing tears in the eyes of Imam al-Ṣādiq (peace be upon him) after he drank and remembered al-Ḥusayn.",
    limit: "The Quran leaves Ṭālūt’s river unnamed. In this expedition al-Ṭabarī assigns the refusal to Nāfiʿ. The separate story about al-ʿAbbās on ʿĀshūrāʾ needs its own witness. The remembrance report supplies no interpretation of 2:249.",
    sources: [
      ["Al-Ṭabarī · Tārīkh · Muʾassasat al-Aʿlamī, Beirut · 4:312 · the night expedition", "https://ablibrary.net/book_content/b/6254/312"],
      ["Al-Mufīd · al-Irshād · 2:78 · ʿAlī ibn al-Ṭaʿʿān’s waterskin", "https://najafdesertlibrary.com/book/الإرشاد/v/2/p/78"]
    ],
    studies: ["water-order"], related: ["PH-TAL-01", "TH-WATER-01"]
  },
  {
    id: "night",
    title: "One more night",
    subtitle: "What would you ask for if you were given until morning?",
    verses: ["21:87-88", "37:139-145", "73:1-8"],
    lives: ["yunus", "muhammad"], people: ["husayn", "sajjad"],
    kind: "Thematic comparison", scene: "night",
    opening: "Sūrat al-Ṣāffāt takes Prophet Yūnus (peace be upon him) from a laden ship to the belly of a great fish. Turn to al-Anbiyāʾ and listen to what he says there. In the darkness he affirms God’s oneness, praises Him and acknowledges his own wrong. God hears him.",
    connection: "On the eve of ʿĀshūrāʾ, Imam al-Ḥusayn (peace be upon him) sends his brother al-ʿAbbās (peace be upon him) back to the approaching force to ask for time. Al-Mufīd records what he wants to do with the hours that remain. He loves to pray, recite God’s book, call upon Him and seek forgiveness.",
    reflection: "The opening of al-Muzzammil measures the night in fractions and asks for a measured recitation. The account at Karbala gives the same hours two uses. Al-Ḥusayn asks for them to worship. He offers their darkness to his companions as cover if they wish to leave.",
    limit: "Yūnus is delivered from danger. Al-Ḥusayn asks for the freedom to spend a night in worship. The comparison concerns prayer under threat. The account does not say he recited the prayer of Yūnus.",
    sources: [["Al-Mufīd · al-Irshād · 2:91 · the reply and the gathering at dusk", "https://najafdesertlibrary.com/book/الإرشاد/v/2/p/91"]],
    studies: ["ashura-eve", "companions-choice"], related: ["TH-NIGHT-01"]
  },
  {
    id: "sacrifice",
    title: "The father and the ransom",
    subtitle: "A son answers a question. A father is asked to imagine another loss.",
    verses: ["37:100-107", "37:112-113"],
    lives: ["ibrahim", "ismail", "ishaq"], people: ["husayn", "rida"],
    kind: "Transmitted reading", scene: "mountain",
    opening: "The child has grown old enough to work alongside his father. Prophet Ibrāhīm (peace be upon him) tells him about the dream and asks what he thinks. The son answers for himself. He hopes that, if God wills, his father will find him patient. By the next verse the two have submitted together.",
    connection: "Ibn Kathīr identifies the son as Ismāʿīl (peace be upon him) and discusses the ram. A report attributed to Imam al-Riḍā (peace be upon him) takes both for granted and carries the story further. Ibrāhīm learns how Imam al-Ḥusayn (peace be upon him) will be killed. In the report, grief for the Prophet’s grandson takes the place of the grief he imagined at the loss of his own son.",
    reflection: "The passage leaves the father with his son alive. The reported conversation asks whether a father spared that loss can still feel its full weight for a child born far beyond his lifetime.",
    limit: "The verses describing the dream give no name for the son. The report’s exchange concerns grief and its reward. Its attribution requires further scrutiny before drawing a theological conclusion about the ransom itself.",
    sources: [["Ibn Kathīr · Abridged commentary on 37:107 · the ram and the identity of the son", "https://quran.com/37:107/tafsirs/en-tafisr-ibn-kathir"]],
    studies: [], related: ["PH-IBR-01","PH-ISH-01"]
  },
  {
    id: "ismail-promise",
    title: "Which Ismāʿīl?",
    subtitle: "One name in Maryam leads to two accounts of a prophet’s life.",
    verses: ["19:54-55", "2:127-128"],
    lives: ["ismail", "ibrahim"], people: ["husayn", "sadiq"],
    kind: "Transmitted reading", scene: "scroll",
    opening: "Who stands beside Prophet Ibrāhīm (peace be upon him) as he raises the foundations of the House? Al-Baqarah names Ismāʿīl (peace be upon him). In Maryam a messenger of that name keeps his word and calls his household to prayer and almsgiving. Here the reader learns nothing about his father.",
    connection: "In al-Mufīd’s Amālī, Samāʿah reports that Imam al-Ṣādiq (peace be upon him) distinguished this messenger from Ibrāhīm’s son. His people had injured him. When given the chance to ask God for anything, he took Imam al-Ḥusayn (peace be upon him) as his example. A longer account through Burayd in Kāmil al-Ziyārāt names Ismāʿīl ibn Ḥizqīl and describes his hope of returning alongside al-Ḥusayn.",
    reflection: "The usual direction of the comparison has turned around. We often look back to a prophet to understand Karbala. Here the transmitted story imagines a prophet looking forward to al-Ḥusayn for guidance.",
    limit: "Ibn Kathīr identifies Ibrāhīm’s son. Nūr al-Qurʾān offers both possibilities. In Kāmil, reports 1 and 4 pass through Muḥammad ibn Sinān and leave a link unnamed. Report 2 shares Samāʿah with al-Mufīd and leaves the prophet unnamed. Report 3 gives the patronymic. Its chain needs a separate assessment.",
    sources: [
      ["Ibn Qūlawayh · Kāmil al-Ziyārāt · chapter 19, reports 1–4 · Arabic", "https://thaqalayn.com/ar/chapter/24/2/19"],
      ["Al-Mufīd · al-Amālī · session 5, report 7 · Samāʿah from al-Ṣādiq", "https://thaqalayn.com/ar/hadith/13/5/7/1"],
      ["Nūr al-Qurʾān · An Enlightening Commentary · vol. 9, §4, 19:54–55", "https://al-islam.org/enlightening-commentary-light-holy-quran-vol-9/section-4-references-other-prominent-apostles-allah"],
      ["Ibn Kathīr · Abridged commentary on 19:54–55 · identification", "https://quran.com/19:54/tafsirs/en-tafisr-ibn-kathir"]
    ],
    studies: [], related: []
  },
  {
    id: "ark",
    title: "The mountain and the ark",
    subtitle: "A father calls across the water. His son has another refuge in mind.",
    verses: ["11:37-43", "11:45-47"],
    lives: ["nuh"], people: ["muhammad", "ali", "husayn"],
    kind: "Transmitted reading", scene: "ark",
    opening: "The waves already resemble mountains when Prophet Nūḥ (peace be upon him) calls to his son. The young man puts his trust in a mountain. His father tells him where safety lies. A wave comes between them before another answer can cross the water.",
    connection: "In al-Ṣadūq’s Amālī, Ibn ʿAbbās relates a saying addressed by Prophet Muḥammad (peace and blessings be upon him and his family) to Imam ʿAlī (peace be upon him). The ark stands for ʿAlī and the Imams descended from him. The report then changes the picture. As one star disappears, another rises.",
    reflection: "The ark asks a question about the moment of decision. Will I board? The stars raise a question about time. Whose guidance will I follow after the one I knew is gone? A Twelver reader approaches Imam al-Ḥusayn (peace be upon him) through both questions.",
    limit: "The report makes a collective comparison. A tradition naming al-Ḥusayn alone would need to be traced in its own right. Nūḥ’s plea for his son also warns against assuming that family ties alone settle the question of safety.",
    sources: [], studies: ["thaqalayn"], related: ["PH-NUH-01"]
  },
  {
    id: "maryam",
    title: "Five letters, a whispered prayer",
    subtitle: "How far can a reader follow a symbolic interpretation of Kāf Hā Yā ʿAyn Ṣād?",
    verses: ["19:1-7", "19:8-11"],
    lives: ["zakariyya", "yahya"], people: ["husayn", "mahdi"],
    kind: "Transmitted reading", scene: "prayer",
    opening: "After five separate letters, the opening of Maryam lets us hear a prayer spoken in secret. Prophet Zakariyyā (peace be upon him) tells his Lord that his bones have weakened and his hair has turned white. He asks for an heir. The answer comes with a name for the child.",
    connection: "In a disputed account preserved by al-Ṣadūq, the letters prompt a second story about this father. Kāf evokes Karbala, Hā the loss of the family, Yā Yazīd, ʿAyn the thirst of Imam al-Ḥusayn (peace be upon him) and Ṣād his patience. In that telling, Zakariyyā mourns before asking for a child of his own.",
    reflection: "What does the reader hear in the prayer after hearing that account? The prophet asks to love a child at an age when his own strength is ebbing. The possibility of bereavement gives his request a particular tenderness.",
    limit: "The symbolic account depends on a contested meeting and chain. Ibn Kathīr refers the reader to his earlier discussion of opening letters and proceeds to Zakariyyā’s prayer. The Arabic names of the letters alone cannot decide between readings.",
    sources: [["Ibn Kathīr · Abridged commentary on the opening of Maryam · 19:1–6", "https://quran.com/19:1/tafsirs/en-tafisr-ibn-kathir"]],
    studies: [], related: ["PH-ZAK-01"]
  },
  {
    id: "yahya",
    title: "Three moments of peace",
    subtitle: "The life remembered before the account of a death.",
    verses: ["19:12-15", "19:7", "19:33"],
    lives: ["yahya", "zakariyya", "isa"], people: ["husayn", "sajjad"],
    kind: "Historical account", scene: "garden",
    opening: "Read the three verses before the blessing of peace. Prophet Yaḥyā (peace be upon him) receives wisdom as a child. The passage speaks of tenderness, purity and kindness to his parents. Then it singles out the day he was born, the day he dies and the day he will be raised alive.",
    connection: "Ibn Shahrāshūb preserves a recollection attributed to Imam ʿAlī Zayn al-ʿĀbidīn (peace be upon him). His father, Imam al-Ḥusayn (peace be upon him), repeatedly mentioned Yaḥyā at their stops along the road. One remark recalls the indignity of presenting Yaḥyā’s head as a gift. In a separate account in al-Bukhārī, Anas remembers the head of al-Ḥusayn being brought before Ibn Ziyād.",
    reflection: "Anas recalls a family resemblance to the Prophet (peace and blessings be upon him and his family). The few words he offers restore a relationship to a scene of public humiliation. Maryam gives us a similar place to begin remembering Yaḥyā, as the child of parents who received his birth as good news.",
    limit: "The blessing in Maryam leaves the manner of death unstated. Anas’s account concerns al-Ḥusayn. It cannot verify what happened to Yaḥyā or the exact words spoken on the road to Iraq.",
    sources: [["Ṣaḥīḥ al-Bukhārī · 3748 · Anas on the encounter with Ibn Ziyād", "https://sunnah.com/bukhari:3748"]],
    studies: [], related: ["PH-YAH-01"]
  },
  {
    id: "mother",
    title: "What a mother carried",
    subtitle: "A verse about growing older asks the reader to look back before birth.",
    verses: ["46:15-16"],
    lives: [], people: ["fatima", "husayn", "sadiq"],
    kind: "Transmitted reading", scene: "prayer",
    opening: "The speaker is forty years old by the time we hear the prayer in al-Aḥqāf. The verse has already taken us through the strain of pregnancy, birth and weaning. At forty the child can finally give words to a debt that began before memory.",
    connection: "A report attributed to Imam al-Ṣādiq (peace be upon him) in al-Kāfī asks how Lady Fāṭimah (peace be upon her) could feel distress while carrying Imam al-Ḥusayn (peace be upon him). The answer turns on what she has been told about his future. She fears the violence her son will suffer. The account makes her love for him the very reason for her grief.",
    reflection: "The prayer reaches in two directions. The adult asks to give thanks for the good shown to both parents and to see goodness in the next generation. The mother’s part in the verse lasts a few words. The child’s answer takes a lifetime.",
    limit: "Al-Majlisī records disagreement about the report’s reliability. The reading applies the mother’s hardship to Fāṭimah. It gives no reason to assign every detail of the adult’s prayer exclusively to her son.",
    sources: [], studies: [], related: ["PH-PRE-01"]
  },
  {
    id: "allegiance",
    title: "The cost of changing sides",
    subtitle: "A public confession and a rider who has to cross the distance himself.",
    verses: ["7:120-126", "39:53"],
    lives: ["musa", "harun"], people: ["husayn"],
    kind: "Thematic comparison", scene: "desert",
    opening: "Pharaoh’s magicians fall in prostration. They name the Lord of Mūsā and Hārūn (peace be upon them both). Pharaoh challenges their right to believe without his permission. Even under threat, they ask God to pour patience upon them.",
    connection: "Al-Mufīd describes a rider moving little by little towards Imam al-Ḥusayn (peace be upon him). A man beside him notices that he is shaking. When al-Ḥurr finally crosses over, he names the harm he has done. He stopped the travellers from turning back. Can he still repent? Al-Ḥusayn offers him hope, and al-Ḥurr asks to defend the camp on horseback.",
    reflection: "The magicians must speak in front of the ruler who threatens them. Al-Ḥurr must speak to the man his own orders have harmed. Which part of a change of heart becomes possible only when someone else hears it?",
    limit: "The account places an admission and an offer of help together. Earlier participation in prayer cannot establish the moment al-Ḥurr changed his allegiance. The parallel with Pharaoh’s magicians is a reader’s comparison.",
    sources: [
      ["Al-Mufīd · al-Irshād · 2:99 · al-Ḥurr approaches the camp", "https://najafdesertlibrary.com/book/الإرشاد/v/2/p/99"],
      ["Al-Mufīd · al-Irshād · 2:100 · the question of repentance", "https://najafdesertlibrary.com/book/الإرشاد/v/2/p/100"]
    ],
    studies: ["hurr-return", "hurr-prayer"], related: ["PH-HUR-01"]
  },
  {
    id: "companions",
    title: "Who will stand with me?",
    subtitle: "A call for helpers and the freedom to leave.",
    verses: ["3:52-53", "61:14", "33:23"],
    lives: ["isa"], people: ["husayn", "sadiq", "sajjad"],
    kind: "Transmitted reading", scene: "night",
    opening: "Prophet ʿĪsā (peace be upon him) asks who will help him in God’s cause. The disciples answer together. They ask to be counted among the witnesses. In Sūrat al-Ṣaff, the question and answer return as an appeal to believers listening generations later.",
    connection: "A report attributed to Imam al-Ṣādiq (peace be upon him) presses the disciples’ words against the question of who actually came to the defence of the Prophet’s household. At Karbala, in a recollection attributed to Imam ʿAlī Zayn al-ʿĀbidīn (peace be upon him), his father Imam al-Ḥusayn (peace be upon him) releases the company from their pledge. They may go under cover of night.",
    reflection: "The two invitations run in opposite directions. One asks for helpers. The other gives those who have already come permission to leave. Al-ʿAbbās (peace be upon him) answers first for the family. The freedom to go makes the choice to stay intelligible.",
    limit: "Al-Majlisī grades the report about the disciples majhūl, meaning unknown. It names no companion at Karbala. The application to this gathering comes from reading it alongside al-Mufīd’s historical account.",
    sources: [["Al-Mufīd · al-Irshād · 2:91 · the release from the pledge", "https://najafdesertlibrary.com/book/الإرشاد/v/2/p/91"]],
    studies: ["companions-choice"], related: ["PH-ISA-01"]
  },
  {
    id: "mubahalah",
    title: "Whom he brought",
    subtitle: "How the words “our sons” come to include al-Ḥusayn.",
    verses: ["3:61", "3:59-60", "6:130", "7:23"],
    lives: ["muhammad", "isa"], people: ["muhammad", "ali", "fatima", "hasan", "husayn", "rida"],
    kind: "Identification", scene: "city",
    opening: "The dispute concerns Prophet ʿĪsā (peace be upon him). Ibn Kathīr places it in a conversation with Christians from Najrān. The Quran gives each side the same invitation. Bring the children, the women and yourselves, then join in calling God’s curse upon whoever lies.",
    connection: "Whom did Prophet Muḥammad (peace and blessings be upon him and his family) call? In Saʿd’s account, ʿAlī, Fāṭimah, al-Ḥasan and al-Ḥusayn (peace be upon them all). In a debate attributed to Imam al-Riḍā (peace be upon him), the grandsons stand under “our sons”. Asked whom “ourselves” includes, he names ʿAlī.",
    reflection: "In 7:23, two speakers admit that they have wronged themselves (anfusanā). In 6:130, speakers bear witness against themselves (ʿalā anfusinā). The ending changes after the preposition. In 3:61, anfusanā belongs to an invitation to summon people. The question of whom the Prophet chose brings the discussion back to the four names.",
    limit: "Saʿd’s account identifies the people called. Al-Riḍā’s argument assigns their roles. A claim about succession needs evidence about authority after the Prophet’s death. The presence of al-Ḥusayn at this moment can be considered on its own.",
    sources: [["Ibn Kathīr · Abridged commentary on 3:61 · the delegation from Najrān", "https://quran.com/3:61/tafsirs/en-tafisr-ibn-kathir"]],
    studies: ["mubahilah", "delegation-rank"], related: ["PH-MUB-01"]
  }
];
