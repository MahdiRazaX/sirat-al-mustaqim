import type { BookChapter } from "./book-types";

// These are original reading notes. A narrator’s application of a passage
// and a historical witness to an event answer different questions.
export const imamChapters:BookChapter[]=[
  {
    id:"aaron-at-tabuk",title:"The brother left in charge",
    subtitle:"What did the Prophet entrust to ʿAlī when he left for Tabuk?",
    verses:["20:25-36","7:142"],lives:["musa","harun","muhammad"],people:["ali","muhammad"],
    kind:"Transmitted reading",scene:"mountain",
    opening:"Before facing Pharaoh, Mūsā asks God to make his speech understood. Then he asks for someone by name. His brother Hārūn will strengthen him and share the work. In al-Aʿrāf, when Mūsā leaves for the appointed nights, he asks Hārūn to take his place among the people. Peace be upon them both.",
    connection:"As Prophet Muḥammad (peace and blessings be upon him and his family) sets out for Tabuk, Imam ʿAlī ibn Abī Ṭālib (peace be upon him) asks why he must stay behind. In Saʿd’s account the Prophet answers by comparing their relationship to that of the two brothers, explicitly excluding any prophet after him. Al-Ṣadūq preserves a further reading attributed to Jābir. He understands the charge to continue after the Prophet’s death.",
    reflection:"Read the two Quranic scenes in sequence. Before the separation, Hārūn is already someone Mūsā has chosen to share his work. How much of that earlier relationship would a listener hear in the comparison at Tabuk?",
    limit:"Al-Bukhārī and Muslim both transmit through Shuʿbah, al-Ḥakam and Muṣʿab from his father Saʿd. The immediate setting supports temporary deputation. The extension beyond death belongs to Jābir’s reported explanation. Its transmission and the scope of the analogy need separate arguments.",
    sources:[
      ["Al-Ṣadūq · Maʿānī al-akhbār · 1/30/1, Abū Hārūn’s question to Jābir","https://thaqalayn.com/hadith/28/1/30/1"],
      ["Ṣaḥīḥ al-Bukhārī · 4416, expedition to Tabuk","https://sunnah.com/bukhari:4416"],
      ["Ṣaḥīḥ Muslim · 2404b, merits of ʿAlī","https://sunnah.com/muslim:2404b"],
      ["Ibn Kathīr · al-Aʿrāf 7:142, the appointment and the forty nights","https://quran.com/7:142/tafsirs/en-tafisr-ibn-kathir"]
    ],
    studies:["manzilah","aaron-exception","context-7-142"]
  },
  {
    id:"hasan-and-the-boat",title:"Why damage a boat?",
    subtitle:"Al-Ḥasan’s truce and the danger Mūsā could not yet see",
    verses:["18:65-71","18:78-82","49:9-10"],lives:["musa"],people:["hasan"],
    kind:"Transmitted reading",scene:"ark",
    opening:"Mūsā (peace be upon him) watches his companion damage a boat while they are aboard. He fears for the passengers. Only later does he learn who owns the vessel. Poor people work at sea in it, and a king is seizing ships by force. A damaged boat might stay in their hands.",
    connection:"In al-Ṣadūq’s account, Abū Saʿīd ʿAqīṣā challenges Imam al-Ḥasan ibn ʿAlī (peace be upon him) over his truce with Muʿāwiyah. Al-Ḥasan recalls how Mūsā objected before al-Khiḍr explained his actions. He tells his questioner that fighting on would have cost the lives of his followers.",
    reflection:"Al-Bukhārī preserves a practical detail. The envoys make an offer, and al-Ḥasan asks who will stand behind it. Read that question beside the boat. What would it take to keep a vulnerable community safe once the negotiators left?",
    limit:"Al-Ḥasan al-Baṣrī recounts the negotiations in al-Bukhārī. His account does not independently attest the exchange with ʿAqīṣā or establish what would have happened without the truce. The chain in al-Ṣadūq remains to be assessed. Quran 49:9–10 adds a separate demand for justice in reconciliation.",
    sources:[
      ["Al-Ṣadūq · ʿIlal al-sharāʾiʿ · vol. 1, ch. 159, report 2, Najaf Desert Library p. 249","https://najafdesertlibrary.com/book/علل-الشرائع/v/1/p/249"],
      ["Ṣaḥīḥ al-Bukhārī · 2704, the envoys and their guarantee","https://sunnah.com/bukhari:2704"],
      ["Ibn Kathīr · al-Kahf 18:79, the owners of the boat","https://quran.com/18:79/tafsirs/en-tafisr-ibn-kathir"]
    ],
    studies:["civil-conflict"]
  },
  {
    id:"tears-of-yaqub",title:"To whom do you speak of grief?",
    subtitle:"A father mourns a son. At Karbala a son survives his father.",
    verses:["12:84-87"],lives:["yaqub","yusuf"],people:["sajjad","husayn"],
    kind:"Transmitted reading",scene:"prayer",
    opening:"The sons of Yaʿqūb fear that remembering Yūsuf will consume their father. Yaʿqūb answers that he takes his sorrow to God. Then he sends them to look for Yūsuf and his brother. Peace be upon them. The search resumes while the father is still grieving.",
    connection:"In a report attributed to Imam Jaʿfar al-Ṣādiq (peace be upon him), food is set before Imam ʿAlī ibn al-Ḥusayn, al-Sajjād (peace be upon him). He weeps for his father, Imam al-Ḥusayn (peace be upon him). An attendant fears the grief will destroy him. Al-Sajjād answers in the words of Yaʿqūb in 12:86.",
    reflection:"The parallel begins with the person watching someone weep. The attendant sounds like the sons in 12:85. In each scene the mourner answers a worried listener by naming the One who can hear his grief.",
    limit:"Muḥammad ibn Sahl al-Baḥrānī leaves links unnamed before al-Ṣādiq. The report gives two durations, twenty or forty years. Neither is secure here. Anas’s account of the Prophet weeping for his son Ibrāhīm offers a parallel about mercy. It cannot confirm al-Sajjād’s exact words.",
    sources:[
      ["Al-Ṣadūq · al-Amālī · session 29, report 5, no. 221, final exchange","https://thaqalayn.com/hadith/29/1/29/5"],
      ["Ṣaḥīḥ al-Bukhārī · 1303, Anas on the death of Ibrāhīm","https://sunnah.com/bukhari:1303"],
      ["Ibn Kathīr · Yūsuf 12:84–86, the sons’ fear and their father’s answer","https://quran.com/12:86/tafsirs/en-tafisr-ibn-kathir"]
    ],
    studies:["context-2-186"],related:["PH-YUS-02"]
  },
  {
    id:"rida-at-court",title:"The office Yūsuf asked for",
    subtitle:"A question about accepting power at the court of al-Maʾmūn",
    verses:["12:47-49","12:54-56"],lives:["yusuf"],people:["rida"],
    kind:"Transmitted reading",scene:"city",
    opening:"Yūsuf (peace be upon him) has explained how the harvest can carry a people through years of hunger. When the king offers him a position of trust, Yūsuf asks for responsibility over the storehouses. His reasons in 12:55 are his ability to guard what is entrusted to him and his knowledge.",
    connection:"At Marv, al-Maʾmūn named Imam ʿAlī al-Riḍā (peace be upon him) heir to the caliphate. In a conversation recorded by al-Ṣadūq, a man challenges the Imam for accepting. Al-Riḍā invokes Yūsuf’s request and draws a distinction. Yūsuf asked to serve. Al-Riḍā says he was compelled.",
    reflection:"A reader can ask two questions of the same appointment. What good could the person do in office? How free was he to refuse it? The storehouses help explain the first. The exchange at court turns on the second.",
    limit:"Al-Ḥasan ibn Mūsā refers to unnamed companions in the report. The public pledge at Marv documents an appointment. It cannot by itself establish the private conversation, the degree of coercion or approval of the ruler’s conduct.",
    sources:[
      ["Al-Ṣadūq · ʿUyūn akhbār al-Riḍā · vol. 2, book 1, 10.1, English numbering 40-1","https://thaqalayn.com/hadith/12/1/10/1"],
      ["W. Madelung · Encyclopaedia Iranica · ʿAlī al-Reżā, I/8, pp. 877–880, appointment and pledge at Marv","https://www.iranicaonline.org/articles/ali-al-reza/"],
      ["Ibn Kathīr · Yūsuf 12:55, responsibility for the harvest","https://quran.com/12:55/tafsirs/en-tafisr-ibn-kathir"]
    ],
    studies:["context-4-58"]
  },
  {
    id:"jawad-and-the-child",title:"How old must a guide be?",
    subtitle:"An observer measures al-Jawād’s height and hears about Yaḥyā",
    verses:["19:12-15","19:29-31","46:15"],lives:["yahya","isa"],people:["jawad","rida"],
    kind:"Transmitted reading",scene:"garden",
    opening:"Maryam gives two scenes of childhood. God grants Yaḥyā wisdom while he is young. In the second scene, people wonder how they can address an infant. ʿĪsā answers them from the cradle. Peace be upon both prophets.",
    connection:"ʿAlī ibn Asbāṭ wants to describe Imam Muḥammad al-Jawād (peace be upon him) to people in Egypt. He studies his height. In al-Kāfī the Imam answers that scrutiny with Yaḥyā’s childhood and the age of forty in 46:15. In a separate exchange, his father Imam ʿAlī al-Riḍā (peace be upon him) answers concern about his son’s youth by recalling ʿĪsā.",
    reflection:"A visitor can report a child’s height with confidence. What would he need to learn before he could speak with the same confidence about the child’s judgment?",
    limit:"Al-Kāfī repeats Ibn Asbāṭ’s account through the same chain. Al-Majlisī rates it weak according to the prevailing view at 4:249 and weak at 6:100. He labels the father’s report majhūl, of uncertain standing. A precedent for wisdom in childhood still leaves the designation of a particular Imam to be shown.",
    sources:[
      ["Al-Kulaynī · al-Kāfī · 1/4/91/7, Ibn Asbāṭ · Mirʾāt al-ʿuqūl 4:249","https://thaqalayn.com/hadith/1/4/91/7"],
      ["Al-Kāfī · 1/4/122/3, parallel under al-Jawād · Mirʾāt 6:100","https://thaqalayn.com/hadith/1/4/122/3"],
      ["Al-Kāfī · 1/4/73/13, question in Khurasan · Mirʾāt 3:378","https://thaqalayn.com/hadith/1/4/73/13"],
      ["Ibn Kathīr · Maryam 19:12, understanding in childhood","https://quran.com/19:12/tafsirs/en-tafisr-ibn-kathir"]
    ],
    studies:["imamate"]
  },
  {
    id:"unrecognised",title:"When his brothers came",
    subtitle:"Yūsuf, the marketplace and a Twelver reading of the hidden Imam",
    verses:["12:58-60","12:88-90"],lives:["yusuf"],people:["sadiq","mahdi"],
    kind:"Transmitted reading",scene:"road",
    opening:"The brothers stand before Yūsuf (peace be upon him). He recognises them at once. They discuss provisions with him and leave without knowing whom they have met. When they return in distress, he asks what they once did to Yūsuf and his brother. Only then do they ask if it is really him.",
    connection:"Sudayr al-Ṣayrafī relates that Imam Jaʿfar al-Ṣādiq (peace be upon him) compared the holder of divine authority to Yūsuf. He asks his listener to imagine someone walking through their markets, entering their homes and remaining unrecognised. Twelver readers apply this image to Imam al-Mahdī (peace be upon him).",
    reflection:"Between 12:58 and 12:90, what changes for the brothers? They have already stood in the same room. It takes a question about their own past for them to understand who has been speaking.",
    limit:"Al-Majlisī grades the al-Kāfī report ḥasan, or good. Al-Nuʿmānī’s route converges at Ibn Abī Najrān, then Faḍālah and Sudayr. The two books preserve one informant’s recollection. The analogy explains how recognition could fail. The Imam’s identity, birth and length of life each require further evidence.",
    sources:[
      ["Al-Kulaynī · al-Kāfī · 1/4/80/4, Sudayr · Mirʾāt al-ʿuqūl 4:37","https://thaqalayn.com/hadith/1/4/80/4"],
      ["Al-Nuʿmānī · Kitāb al-Ghaybah · Thaqalayn 22/2/10/32, internal report 4","https://thaqalayn.com/hadith/22/2/10/32"],
      ["Ibn Kathīr · Yūsuf 12:58, the brothers’ expectations","https://quran.com/12:58/tafsirs/en-tafisr-ibn-kathir"]
    ],
    studies:["occultation","absence-birth","mahdi-lineage"]
  }
];
