export type ImamReading={
 id:string; title:string; verses:string[]; reading:string; limit:string;
 sources:[string,string][]; chapters:string[];
};

export const imamReadings:ImamReading[]=[
  {
    id:"ali",title:"What could people afford?",
    verses:["58:12-13"],
    reading:"Before speaking privately with the Prophet (peace and blessings be upon him and his family), give something in charity. The verse makes room for those who have nothing. In a report preserved by al-Ṭabrisī and quoted by al-Majlisī, Imam ʿAlī (peace be upon him) changes a dinar into ten dirhams so he can give one at a time. In al-Tirmidhī, when asked what others could manage, he suggests as little gold as a barley grain weighs. Read the two decisions together. What he would give himself is one question. What he would ask of others is another.",
    limit:"Al-Ṭabarī also gives the exchange of coins through Mujāhid. The shared narrator limits independent support. The discussion of affordability has a different route. Al-Tirmidhī calls it ḥasan gharīb, while the displayed Darussalam grade is weak. The verses set no amount.",
    sources:[
      ["Al-Majlisī · Biḥār al-anwār · 35:381, report 4, quoting Iʿlām al-warā through Mujāhid","https://najafdesertlibrary.com/book/بحار-الأنوار/v/35/p/381"],
      ["Al-Ṭabarī · Jāmiʿ al-bayān · 58:12, Abū Kurayb through Layth and Mujāhid","https://quran.ksu.edu.sa/tafseer/tabary/sura58-aya12.html"],
      ["Jāmiʿ al-Tirmidhī · 3300, ʿAlī ibn ʿAlqamah’s route and the gloss on the weight of gold","https://sunnah.com/tirmidhi:3300"]
    ],chapters:[]
  },
  {
    id:"hasan",title:"A son speaks after his father’s death",
    verses:["42:23","33:33"],
    reading:"In al-Mufīd’s account, Imam al-Ḥasan (peace be upon him) breaks down while remembering his father. The people weep with him. When he speaks again, he describes the household God purified and then recites the appeal for affection in 42:23. He identifies love of this family as a good deed. Read the second half of the verse with the first. What might that affection ask of the people listening to a bereaved son?",
    limit:"Al-Mufīd gives the address through Abū Mikhnaf, Ashʿath ibn Sawwār and Abū Isḥāq among others. Its precise wording needs further assessment. In al-Bukhārī, Saʿīd ibn Jubayr points to the Prophet’s family, while Ibn ʿAbbās reads the appeal more broadly through kinship across Quraysh. That exchange concerns the verse and cannot authenticate the speech.",
    sources:[
      ["Al-Mufīd · al-Irshād · 2:7, transmission of the first address after ʿAlī’s death","https://najafdesertlibrary.com/book/الإرشاد/v/2/p/7"],
      ["Al-Mufīd · al-Irshād · 2:8, the congregation weeps and al-Ḥasan explains the good deed","https://najafdesertlibrary.com/book/الإرشاد/v/2/p/8"],
      ["Ṣaḥīḥ al-Bukhārī · 4818, Ṭāwūs on two readings of 42:23","https://sunnah.com/bukhari:4818"]
    ],chapters:["mubahalah"]
  },
  {
    id:"husayn",title:"The messenger who never returned",
    verses:["33:22-24"],
    reading:"Four riders arrive from Kufa. Imam al-Ḥusayn (peace be upon him) first asks about the people they left behind. Then he asks about one man, his messenger Qays ibn Mushir. In Miskawayh’s account, the riders describe how Qays called on people to support the Imam before he was killed. Al-Ḥusayn weeps and recites the closing words of 33:23. Some have fulfilled their pledge. Others still wait. What does a pledge ask of the people who live to hear this news?",
    limit:"Sharaf al-Dīn preserves the application to Qays and cites earlier history. His account adds no new eyewitness. In al-Bukhārī, Anas remembers the verse in connection with his uncle at Uḥud and others like him. Applying the verse to Qays later makes a different claim from identifying the occasion of revelation.",
    sources:[
      ["Miskawayh · Tajārib al-umam · 2:65, four riders and the question about Qays","https://najafdesertlibrary.com/book/تجارب-الأمم/v/2/p/65"],
      ["Miskawayh · Tajārib al-umam · 2:66, the news and recitation of 33:23","https://najafdesertlibrary.com/book/تجارب-الأمم/v/2/p/66"],
      ["Sharaf al-Dīn · al-Majālis al-fākhirah · p. 108, Qays and notes 2–3","https://najafdesertlibrary.com/book/المجالس-الفاخرة-في-مصائب-العترة-الطاهرة/v/1/p/108"],
      ["Ṣaḥīḥ al-Bukhārī · 2805, Anas ibn al-Naḍr at Uḥud","https://sunnah.com/bukhari:2805"]
    ],chapters:["companions"]
  },
  {
    id:"sajjad",title:"The woman who finished the verse",
    verses:["3:133-134"],
    reading:"In al-Ṣadūq’s account, an enslaved woman pours water for Imam ʿAlī Zayn al-ʿĀbidīn (peace be upon him) before prayer. The pitcher slips and cuts his face. She recites the words about restraining anger. He says he has restrained it. She continues with pardon. He answers that God has forgiven her. When she reaches God’s love for those who do good, he sets her free. She chooses where to pause. Each time, she leaves room for an answer.",
    limit:"The English edition adds “I saw” where the Arabic has ʿAbd al-Razzāq begin the story without explicitly claiming to have witnessed it. His source for the scene remains unclear. Al-Bukhārī’s report on strength as control of anger illuminates the first response but does not attest the encounter.",
    sources:[
      ["Al-Ṣadūq · al-Amālī · session 36, report 15, Arabic and English at ʿAbd al-Razzāq’s introduction","https://thaqalayn.com/hadith/29/1/36/15"],
      ["Ṣaḥīḥ al-Bukhārī · 6114, Abū Hurayrah on strength and anger","https://sunnah.com/bukhari:6114"]
    ],chapters:["tears-of-yaqub"]
  },
  {
    id:"baqir",title:"What must a leader hand on?",verses:["4:58-59"],
    reading:"Before the command to obey comes a command to return trusts and judge fairly. Burayd al-ʿIjlī asks Imam Muḥammad al-Bāqir (peace be upon him) who must return what. In his account, each Imam must deliver the books, knowledge and arms to his successor. The next verse turns to the people.",
    limit:"Ibn Kathīr reads 4:58 as covering every trust. That leaves room for a leader’s duties, but the inventory and the line of succession come from the report. Al-Majlisī records its chain as weak according to the prevalent view.",
    sources:[
      ["Al-Kulaynī · al-Kāfī 1/4/59/1, Burayd from al-Bāqir · al-Majlisī, Mirʾāt al-ʿuqūl 3:179","https://thaqalayn.com/hadith/1/4/59/1"],
      ["Ibn Kathīr · abridged commentary on al-Nisāʾ 4:58, the scope of trusts","https://quran.com/4:58/tafsirs/en-tafisr-ibn-kathir"]
    ],
    chapters:["dawud-and-the-dispute"]
  },
  {
    id:"sadiq",title:"Why are the names missing?",verses:["4:59","33:33"],
    reading:"Abū Baṣīr asks Imam Jaʿfar al-Ṣādiq (peace be upon him) why 4:59 leaves those in authority unnamed. The Imam asks how believers learned the number of units in prayer. His answer turns on the Prophet’s role in explaining revelation. The report identifies ʿAlī, al-Ḥasan and al-Ḥusayn and recalls the gathering under the cloak.",
    limit:"Al-Majlisī grades both routes sound. They converge at Muḥammad ibn ʿĪsā. In al-Bukhārī, Ibn ʿAbbās connects the verse with an expedition commander. An occasion of revelation does not settle the whole scope of authority. The prayer analogy still needs evidence for whom the Prophet designated.",
    sources:[
      ["Al-Kulaynī · al-Kāfī 1/4/64/1, Abū Baṣīr’s question and the cloak · al-Majlisī, Mirʾāt al-ʿuqūl 3:213","https://thaqalayn.com/hadith/1/4/64/1"],
      ["Ṣaḥīḥ al-Bukhārī · 4584, Ibn ʿAbbās on ʿAbd Allāh ibn Ḥudhāfah and 4:59","https://sunnah.com/bukhari:4584"]
    ],
    chapters:["mubahalah","aaron-at-tabuk"]
  },
  {
    id:"kazim",title:"What makes a good listener?",verses:["39:17-18","2:163-164"],
    reading:"In Hishām ibn al-Ḥakam’s account, Imam Mūsā al-Kāẓim (peace be upon him) begins with people who listen and follow the best of what they hear. He asks Hishām to consider the signs in the world around him. Later he speaks of two proofs. Messengers, prophets and Imams guide people outwardly. Reason works within.",
    limit:"Ibn Kathīr also links listening to understanding and action. The two proofs are the report’s teaching. Al-Majlisī marks the chain as interrupted. The linked Arabic includes the Imams in the outward proof. Its accompanying English sentence lists only prophets and messengers.",
    sources:[
      ["Al-Kulaynī · al-Kāfī 1/1/0/12, opening and the two proofs, Arabic and English · al-Majlisī, Mirʾāt al-ʿuqūl 1:38","https://thaqalayn.com/hadith/1/1/0/12"],
      ["Ibn Kathīr · abridged commentary on al-Zumar 39:18, listening and acting","https://quran.com/39:18/tafsirs/en-tafisr-ibn-kathir"]
    ],
    chapters:["sulayman-and-the-letter"]
  },
  {
    id:"rida",title:"Who stands beside the Prophet?",
    verses:["3:59-61"],
    reading:"At Marv, a debate turns on anfusanā, “ourselves.” In al-Rayyān ibn al-Ṣalt’s account, the scholars take it to mean the Prophet Muḥammad (peace and blessings be upon him and his family) himself. Imam ʿAlī al-Riḍā (peace be upon him) asks them to consider whom the Prophet actually summoned. He places ʿAlī under “ourselves,” the two grandsons under “our sons” and Fāṭimah under “our women.”",
    limit:"Saʿd’s account in Ṣaḥīḥ Muslim names the four. It leaves the allocation of roles unstated. Ibn Kathīr records a gloss including both the Prophet and ʿAlī under “ourselves” and prefers a version whose chain stops short of the Companion. Representing the Prophet here does not establish equality in every office.",
    sources:[
      ["Al-Ṣadūq · ʿUyūn akhbār al-Riḍā · 23–1, third passage on divine choice","https://thaqalayn.com/hadith/11/2/23/1"],
      ["Ṣaḥīḥ Muslim · 2404d, Saʿd’s third recollection","https://sunnah.com/muslim:2404d"],
      ["Ibn Kathīr · Arabic tafsir on 3:61, Jābir and the mursal version through al-Shaʿbī","https://quran.com/3:61/tafsirs/ar-tafsir-ibn-kathir"]
    ],chapters:["mubahalah"]
  },
  {
    id:"jawad",title:"What can a visitor measure?",
    verses:["19:12-15","46:15"],
    reading:"ʿAlī ibn Asbāṭ studies the height of Imam Muḥammad al-Jawād (peace be upon him) so he can describe him to friends in Egypt. In his account the Imam answers with two ages. Yaḥyā receives judgment as a child. Another verse describes a person reaching forty. If God can grant judgment at different ages, what can a visitor discover by measuring a child’s height?",
    limit:"Both entries in al-Kāfī repeat the same chain through Muʿallā ibn Muḥammad. Al-Majlisī grades it weak according to the prevailing view in one place and weak in the other. Ibn Kathīr reads 19:12 as early understanding and devotion in Yaḥyā. The precedent leaves open who designated al-Jawād.",
    sources:[
      ["Al-Kulaynī · al-Kāfī 1/4/91/7 · al-Majlisī, Mirʾāt al-ʿuqūl 4:249","https://thaqalayn.com/hadith/1/4/91/7"],
      ["Al-Kāfī 1/4/122/3 · the same observer · Mirʾāt al-ʿuqūl 6:100","https://thaqalayn.com/hadith/1/4/122/3"],
      ["Ibn Kathīr · Maryam 19:12, judgment in childhood","https://quran.com/19:12/tafsirs/en-tafisr-ibn-kathir"]
    ],chapters:["jawad-and-the-child"]
  },
  {
    id:"hadi",title:"If Thamūd were guided, how did they refuse?",verses:["41:17","17:15","20:134"],
    reading:"A letter attributed to Imam ʿAlī al-Hādī (peace be upon him) asks how God could guide the people of Ṣāliḥ when they chose blindness. Here, the letter says, God made the path known. If guidance had compelled their choice, refusal would have been impossible. The letter pairs the warning delivered by a messenger with the ability to respond.",
    limit:"Ibn Kathīr records two similar readings of guidance here, explaining the way and calling people to it. Agreement on the word leaves the wider question of human freedom open. Ibn Shuʿbah presents the letter without a chain at its opening.",
    sources:[
      ["Ibn Shuʿbah al-Ḥarrānī · Tuḥaf al-ʿuqūl, p. 469, opening of the letter on compulsion and delegation","https://najafdesertlibrary.com/book/تحف-العقول-عن-آل-الرسول-صلى-الله-عليه-وآله/v/1/p/469"],
      ["Tuḥaf al-ʿuqūl · p. 486, the test, the messengers and the reply about Thamūd","https://najafdesertlibrary.com/book/تحف-العقول-عن-آل-الرسول-صلى-الله-عليه-وآله/v/1/p/486"],
      ["Ibn Kathīr · abridged commentary on Fuṣṣilat 41:17, the explanations of Ibn ʿAbbās and al-Thawrī","https://quran.com/41:17/tafsirs/en-tafisr-ibn-kathir"]
    ],
    chapters:["salih-and-the-calf","salih-and-ali"]
  },
  {
    id:"askari",title:"A birth announced in confidence",
    verses:["18:19-20"],
    reading:"The sleepers send one companion to buy food. They must trust him with their whereabouts and ask him to be discreet. A letter attributed to Imam al-Ḥasan al-ʿAskarī (peace be upon him) brings a similar tension into a family’s good news. A child has been born. The Imam wants Aḥmad ibn Isḥāq to share his joy and asks him to keep the news private. Aḥmad’s grandson transmits the account.",
    limit:"This comparison is ours. The letter does not cite the cave. Ibn Kathīr explains the youths’ caution through the danger of discovery. In a separate report Ibn Bilāl recalls two succession notices without naming the successor. Al-Majlisī calls that report disputed. Neither notice authenticates the birth letter or establishes the child’s identity.",
    sources:[
      ["Al-Ṣadūq · Kamāl al-dīn · book 2, chapter 40, report 16, the letter to Aḥmad ibn Isḥāq","https://thaqalayn.com/hadith/39/2/40/16"],
      ["Al-Kulaynī · al-Kāfī 1/4/76/1 · Ibn Bilāl · al-Majlisī, Mirʾāt al-ʿuqūl 4:1","https://thaqalayn.com/hadith/1/4/76/1"],
      ["Ibn Kathīr · al-Kahf 18:19–20, the errand and the risk of discovery","https://quran.com/18:19/tafsirs/en-tafisr-ibn-kathir"]
    ],chapters:[]
  },
  {
    id:"mahdi",title:"When relatives disagree",
    verses:["11:42-46","12:8-10","12:89-92"],
    reading:"Isḥāq ibn Yaʿqūb asks about relatives who dispute the Imam’s claim. The reply attributed to Imam al-Mahdī (peace be upon him) recalls Nūḥ’s son, then compares the Imam’s uncle Jaʿfar and his children to Yūsuf’s brothers. Read the two stories to their endings. A wave separates Nūḥ from his son. Yūsuf’s brothers acknowledge their fault and hear words of forgiveness.",
    limit:"Al-Ṣadūq and al-Ṭūsī both transmit through al-Kulaynī from Isḥāq. Al-Muḥsinī rates the excerpt reliable. It remains one correspondent’s account. Ibn Kathīr also distinguishes kinship from the promise of rescue in 11:46. That distinction alone cannot identify the letter’s author or predict how the family dispute ended.",
    sources:[
      ["Al-Ṣadūq · Kamāl al-dīn · book 2, chapter 43, report 4, opening reply","https://thaqalayn.com/hadith/39/2/43/4"],
      ["Al-Ṭūsī · Kitāb al-Ghaybah · report 247, letter to Isḥāq","https://thaqalayn.com/hadith/27/1/37/3"],
      ["Āṣif al-Muḥsinī · Muʿjam al-aḥādīth al-muʿtabarah · 3/98/1, muʿtabar excerpt","https://thaqalayn.com/hadith/9/3/98/1"],
      ["Ibn Kathīr · Hūd 11:46, the scope of the promise to Nūḥ","https://quran.com/11:46/tafsirs/en-tafisr-ibn-kathir"]
    ],chapters:["ark","unrecognised"]
  }
];
