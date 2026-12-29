// These are original reading guides. References use the reader's surah and ayah
// numbering. The sequence groups related narratives without assigning dates.
export type ProphetRecord = {
  id:string;
  name:string;
  arabic:string;
  aliases:string;
  era:string;
  intro:string;
  chapters:{title:string;summary:string;passages:string[]}[];
};

function chapter(title:string,summary:string,...passages:string[]){
  return {title,summary,passages};
}

export const prophetRecords:ProphetRecord[]=[
  {
    id:"adam",name:"Ādam",arabic:"آدم",aliases:"Adam",era:"Beginnings",
    intro:"The account opens with a question from the angels. What will happen when a human being is entrusted with a place on earth?",
    chapters:[
      chapter("The names", "The angels ask about violence and bloodshed. God teaches Ādam the names and asks him to tell the angels what he has learned.", "2:30-33"),
      chapter("The tree in the garden", "Iblīs refuses to bow. In the garden, Satan presents himself to Ādam and his wife as a trusted adviser. Both taste from the forbidden tree.", "2:34-36","7:19-22"),
      chapter("A prayer for mercy", "The couple acknowledge their wrong together. Al-Baqarah then tells how Ādam receives words from God and how guidance is promised for life on earth.", "7:23-25","2:37-39"),
      chapter("The two offerings", "One son threatens the other after only one offering is accepted. After the killing, a raven shows the surviving brother how to cover the body. The passage leaves both sons unnamed.", "5:27-31")
    ]
  },
  {
    id:"idris",name:"Idrīs",arabic:"إدريس",aliases:"Idris Enoch",era:"Beginnings",
    intro:"Two short portraits preserve his character. Neither supplies a place, a reign or a dated sequence of events.",
    chapters:[
      chapter("Raised in station", "Maryam describes Idrīs as truthful and a prophet. The next verse speaks of God raising him to a high station, without specifying a destination.", "19:56-57"),
      chapter("In the company of the patient", "Al-Anbiyāʾ places Idrīs alongside Ismāʿīl and Dhū al-Kifl. Their shared quality is patience, and the passage closes with God admitting them into His mercy.", "21:85-86")
    ]
  },
  {
    id:"nuh",name:"Nūḥ",arabic:"نوح",aliases:"Nuh Nooh Noah",era:"Beginnings",
    intro:"The ark appears midway through a dispute over who deserves to be heard. The story then turns to a father calling across the water.",
    chapters:[
      chapter("Who may stay with him?", "The leaders dismiss the people who follow Nūḥ. He refuses to drive the believers away and asks who could defend him before God if he did.", "11:25-31"),
      chapter("Building the ark", "God directs Nūḥ to build under His care. As people pass they mock him. When the command comes, he takes aboard pairs, believers and those of his family covered by the promise.", "11:36-41"),
      chapter("A wave between them", "Nūḥ calls his son to join him. The son trusts a mountain to shelter him, but a wave divides them. After the flood the ark comes to rest on al-Jūdī.", "11:42-44"),
      chapter("A father’s question", "Nūḥ asks about his son in light of the promise to his family. God corrects his understanding. Nūḥ seeks forgiveness before receiving the command to disembark in peace.", "11:45-48")
    ]
  },
  {
    id:"hud",name:"Hūd",arabic:"هود",aliases:"Hud Houd Ad Aad",era:"Beginnings",
    intro:"Hūd asks the people of ʿĀd to look at the things they build and the way they exercise power.",
    chapters:[
      chapter("A messenger from among them", "Hūd calls ʿĀd to worship God alone. He asks for no payment and invites them to seek forgiveness, linking repentance with rain and renewed strength.", "11:50-52"),
      chapter("Buildings on the heights", "He questions the monuments they raise, the security they expect from their buildings and the violence of their grip. He reminds them of their children, herds, gardens and springs.", "26:123-135"),
      chapter("Where Hūd places his trust", "His people blame their gods for having afflicted him. Hūd declares his trust in God. The account closes with the rescue of Hūd and the believers and the fate of those who rejected him.", "11:53-60")
    ]
  },
  {
    id:"salih",name:"Ṣāliḥ",arabic:"صالح",aliases:"Salih Saleh Thamud Thamood",era:"Beginnings",
    intro:"For Thamūd, a people who cut houses into the mountains, the test comes down to letting a she-camel graze and drink.",
    chapters:[
      chapter("Houses cut from rock", "Ṣāliḥ asks whether the people expect their gardens, springs and carved homes to keep them secure. They respond by demanding a sign.", "26:141-154"),
      chapter("A turn at the water", "Ṣāliḥ sets out separate turns for the people and the she-camel to drink. He warns them against harming her. These verses do not describe a calf witnessing what follows.", "26:155-158","11:64"),
      chapter("Three days", "After the people hamstring the she-camel, Ṣāliḥ gives them three days in their homes. God rescues him and those who believed with him.", "11:65-68")
    ]
  },
  {
    id:"ibrahim",name:"Ibrāhīm",arabic:"إبراهيم",aliases:"Ibrahim Abraham",era:"Abraham and his family",
    intro:"Ibrāhīm questions inherited worship, faces a public trial and prays for generations he will never meet.",
    chapters:[
      chapter("A conversation at home", "Ibrāhīm asks his father why he worships what cannot hear or see. Faced with a threat of stoning, he answers with peace and withdraws.", "19:41-48"),
      chapter("The largest idol", "When the smaller idols lie broken, Ibrāhīm challenges his people to question the largest one. They concede that the idols cannot speak. God makes the fire safe for him.", "21:51-71"),
      chapter("A dream shared with a son", "Ibrāhīm tells his son what he has seen in a dream and asks for his response. Both submit, and God provides a ransom. The scene leaves the son unnamed. Isḥāq is named in the later announcement.", "37:99-107","37:112-113"),
      chapter("Leadership and the covenant", "After Ibrāhīm fulfils a series of tests, God appoints him an imam for people. He asks about his descendants. The answer excludes wrongdoers from the covenant.", "2:124"),
      chapter("Raising the foundations", "Ibrāhīm and Ismāʿīl raise the foundations of the House. They ask God to accept their work, teach them the rites and send a messenger among their descendants.", "2:125-129")
    ]
  },
  {
    id:"lut",name:"Lūṭ",arabic:"لوط",aliases:"Lut Loot Lot",era:"Abraham and his family",
    intro:"Visitors carry news from the house of Ibrāhīm to the house of Lūṭ. Their arrival exposes the danger facing his guests.",
    chapters:[
      chapter("The warning to the town", "When Lūṭ challenges his people over their sexual conduct, their answer is a call to expel him and those with him.", "7:80-82"),
      chapter("The visitors", "The messengers explain their mission to Ibrāhīm, who pleads for the people of Lūṭ. When they reach Lūṭ, he fears for them and appeals to the crowd to spare his guests.", "11:69-70","11:74-80"),
      chapter("Leaving by night", "The visitors reveal that they are divine messengers. They direct Lūṭ to leave with his family during the night. The account singles out his wife among those left behind.", "11:81-83","7:83-84")
    ]
  },
  {
    id:"ismail",name:"Ismāʿīl",arabic:"إسماعيل",aliases:"Ismail Ismael Ishmael",era:"Abraham and his family",
    intro:"The name Ismāʿīl appears in a prayer at the House and in a brief portrait of fidelity to a promise.",
    chapters:[
      chapter("Two voices at the House", "Ismāʿīl raises the foundations with Ibrāhīm. They pray together for their work to be accepted and for a community devoted to God.", "2:125-129"),
      chapter("Keeping a promise", "Maryam praises a messenger named Ismāʿīl for keeping his word and urging his household to pray and give alms. The passage supplies no genealogy or details of the promise.", "19:54-55"),
      chapter("A question of identification", "The account of Ibrāhīm’s dream gives the son a voice without naming him. Identifying the son as Ismāʿīl requires an argument beyond the wording of the exchange.", "37:100-107","37:112-113")
    ]
  },
  {
    id:"ishaq",name:"Isḥāq",arabic:"إسحاق",aliases:"Ishaq Ishak Isaac",era:"Abraham and his family",
    intro:"The news of Isḥāq reaches a household surprised by the possibility of a child in old age.",
    chapters:[
      chapter("Two generations announced", "The visitors bring Ibrāhīm’s wife news of Isḥāq and, after him, Yaʿqūb. She asks how she could give birth at her age.", "11:69-73"),
      chapter("The gift of prophethood", "Maryam names Isḥāq and Yaʿqūb as prophets. Al-Anbiyāʾ connects this family with leadership, prayer, giving and good works.", "19:49-50","21:72-73"),
      chapter("A blessing and a distinction", "The account of the blessing given to Ibrāhīm and Isḥāq distinguishes descendants who do good from those who wrong themselves.", "37:112-113")
    ]
  },
  {
    id:"yaqub",name:"Yaʿqūb",arabic:"يعقوب",aliases:"Yaqub Yaqoob Yakub Jacob",era:"Abraham and his family",
    intro:"A father hears a dream, receives a bloodstained shirt and keeps looking for a son whom others have given up for lost.",
    chapters:[
      chapter("A dream to keep private", "Yaʿqūb warns Yūsuf against sharing the dream with his brothers. He speaks of the favour God bestowed on Ibrāhīm and Isḥāq.", "12:4-6"),
      chapter("The first shirt", "The brothers return in tears and blame a wolf. They bring a shirt marked with false blood. Yaʿqūb questions their account and asks God for help.", "12:16-18"),
      chapter("Grief and the search", "His eyes turn white with sorrow. He tells his sons that he brings his grief to God, then sends them to look for Yūsuf and his brother.", "12:83-87"),
      chapter("Sight restored", "Yūsuf sends his shirt home. Yaʿqūb senses his son’s scent before the bearer arrives. When the shirt is laid on his face his sight returns.", "12:93-98"),
      chapter("The final question", "As death approaches, Yaʿqūb asks his sons whom they will worship after him. Their answer traces their devotion back through their family.", "2:132-133")
    ]
  },
  {
    id:"yusuf",name:"Yūsuf",arabic:"يوسف",aliases:"Yusuf Yousuf Joseph",era:"Abraham and his family",
    intro:"A dream opens the story. Follow the shirts through three turning points in a family’s separation and reunion.",
    chapters:[
      chapter("The well and the caravan", "After Yūsuf tells his father his dream, his brothers plot to remove him. They leave him in a well, bring home a shirt stained with false blood and claim a wolf took him. A traveller draws him out.", "12:4-21"),
      chapter("The torn shirt", "Yūsuf runs to the door. A witness suggests testing the accusation by examining the tear in his shirt. The tear is at the back.", "12:23-29"),
      chapter("Two prisoners and their dreams", "In prison, two young men seek his help. Before giving the interpretations, Yūsuf explains his family’s faith in one God.", "12:35-42"),
      chapter("Grain for the lean years", "Asked to explain the king’s dream, Yūsuf recommends storing grain against famine. He seeks an inquiry into the earlier accusation and later asks to oversee the storehouses.", "12:43-56"),
      chapter("The shirt sent home", "Yūsuf reveals his identity to his brothers and releases them from reproach. He sends a shirt to restore his father’s sight. Reunited in Egypt, he recalls the dream of his childhood.", "12:88-101")
    ]
  },
  {
    id:"ayyub",name:"Ayyūb",arabic:"أيوب",aliases:"Ayyub Ayub Ayoob Job",era:"Trials and deliverance",
    intro:"Ayyūb’s prayer gives few details about what he endured. It records how he turned to God in pain.",
    chapters:[
      chapter("Calling on the Merciful", "Ayyūb names the harm that has reached him and appeals to God’s mercy. God answers, lifts his suffering and restores his family.", "21:83-84"),
      chapter("Water for washing and drinking", "In another account, Ayyūb is told to strike the ground with his foot. Cool water is provided. The passage praises his patience and leaves the duration of his illness unspecified.", "38:41-44")
    ]
  },
  {
    id:"shuayb",name:"Shuʿayb",arabic:"شعيب",aliases:"Shuayb Shuaib Shoaib Midian Madyan",era:"Trials and deliverance",
    intro:"Shuʿayb challenges dishonest trade. The people of Madyan ask what his prayer has to do with the way they use their wealth.",
    chapters:[
      chapter("What a customer is owed", "Shuʿayb calls his people to worship God alone. He asks them to weigh goods fairly and to give people their due.", "11:84-86"),
      chapter("Prayer and property", "The people ask whether his prayer gives him a say over their wealth. Shuʿayb answers that he too must live by the standards he teaches.", "11:87-90"),
      chapter("A threat of stoning", "His opponents say that only his clan protects him. Shuʿayb asks why his kin carry more weight with them than God. The account ends with the rescue of the believers.", "11:91-95")
    ]
  },
  {
    id:"musa",name:"Mūsā",arabic:"موسى",aliases:"Musa Moosa Moses",era:"Trials and deliverance",
    intro:"Three women help an infant survive Pharaoh’s rule. Years later, Mūsā returns to confront Pharaoh with his brother beside him.",
    chapters:[
      chapter("The child on the river", "As Pharaoh has boys killed, the mother of Mūsā entrusts him to the river. Pharaoh’s wife pleads for his life. His sister follows from a distance and helps bring him back to his mother.", "28:4-13"),
      chapter("Flight to Madyan", "A blow in a fight leaves a man dead. Mūsā asks God for forgiveness and flees after a warning. At Madyan he draws water for two women. Their father offers him work and marriage. The passage leaves the father unnamed.", "28:14-28"),
      chapter("A fire on the journey", "Travelling with his family, Mūsā sees a fire. He hears a call and receives two signs. He asks for Hārūn to support him because his brother speaks more fluently.", "28:29-35"),
      chapter("Before Pharaoh and at the sea", "The brothers are to speak gently and demand the release of the Children of Israel. Later, with the pursuers in sight, Mūsā strikes the sea at God’s command. A way opens for his people.", "20:42-47","26:60-68"),
      chapter("Forty nights away", "Mūsā leaves Hārūn in charge during his absence. At the appointed meeting God speaks to Mūsā and gives him the tablets. On returning he must confront the people’s devotion to the calf.", "7:142-145","20:85-94")
    ]
  },
  {
    id:"harun",name:"Hārūn",arabic:"هارون",aliases:"Harun Haroon Aaron",era:"Trials and deliverance",
    intro:"Hārūn shares his brother’s mission and later faces a crisis in the community entrusted to him.",
    chapters:[
      chapter("A brother requested by name", "Mūsā asks God for help from within his family. He names Hārūn and asks that they share the work. Maryam calls Hārūn a prophet.", "20:25-36","19:51-53"),
      chapter("A message for two voices", "God sends both brothers to Pharaoh. They express fear of his violence and receive reassurance before asking him to release the Children of Israel.", "20:42-47"),
      chapter("Left in charge", "Mūsā instructs Hārūn to take his place among the people and set things right. The charge is given in the context of the forty nights.", "7:142"),
      chapter("The calf and the danger of division", "Hārūn warns the people that the calf is a test. When Mūsā returns and questions him, Hārūn explains his fear of dividing the Children of Israel.", "20:88-94")
    ]
  },
  {
    id:"dhul-kifl",name:"Dhū al-Kifl",arabic:"ذو الكفل",aliases:"Dhu al-Kifl Dhul Kifl Zul Kifl Dhulkifl",era:"Kings and messengers",
    intro:"Two lists preserve this name. These passages leave his personal identity, dates and the details of his mission open.",
    chapters:[
      chapter("Named among the patient", "Al-Anbiyāʾ joins Dhū al-Kifl with Ismāʿīl and Idrīs in praise of their patience and righteousness.", "21:85-86"),
      chapter("Named among the excellent", "Ṣād places him alongside Ismāʿīl and al-Yasaʿ. Neither list explicitly uses the title of prophet for Dhū al-Kifl or gives him another personal name.", "38:48","21:85-86")
    ]
  },
  {
    id:"dawud",name:"Dāwūd",arabic:"داود",aliases:"Dawud Dawood David",era:"Kings and messengers",
    intro:"Dāwūd enters the account on a battlefield. Later passages ask what it takes to judge fairly when one party has much more power than another.",
    chapters:[
      chapter("The river and the battle", "Ṭālūt tests his troops at a river. The account names Dāwūd when he kills Jālūt and receives kingship and wisdom. It does not describe his individual conduct at the river.", "2:249-251"),
      chapter("Mountains, birds and iron", "The mountains and birds join his praise. God softens iron for Dāwūd and instructs him to take care in measuring the links of armour.", "38:17-20","34:10-11"),
      chapter("The field and the flock", "Dāwūd and Sulaymān consider a case involving sheep that strayed into a field. The passage singles out Sulaymān’s understanding of this case while crediting both with knowledge and judgment.", "21:78-80"),
      chapter("A claim over one ewe", "A man with one ewe complains about a brother who owns ninety-nine. Dāwūd responds, recognizes a test and turns to God. The account closes with a charge to judge justly and resist desire.", "38:21-26")
    ]
  },
  {
    id:"sulayman",name:"Sulaymān",arabic:"سليمان",aliases:"Sulayman Sulaiman Solomon Sheba Saba",era:"Kings and messengers",
    intro:"An ant, a hoopoe and a creature eating through a staff each reveal something about the reach and limits of a king’s knowledge.",
    chapters:[
      chapter("The warning of an ant", "Sulaymān succeeds Dāwūd. Hearing an ant warn its colony about his approaching forces, he smiles and asks God for help in showing gratitude and doing good.", "27:15-19"),
      chapter("News from Sabaʾ", "A hoopoe reports finding a woman ruling a people who worship the sun. Sulaymān decides to test the report and sends a letter. The queen consults her advisers.", "27:20-35"),
      chapter("A throne and a floor of glass", "The queen encounters a disguised throne and mistakes a glass surface for water. She concludes by declaring her submission with Sulaymān to God.", "27:38-44"),
      chapter("The staff gives way", "A creature eats through the staff on which Sulaymān rests. His fall reveals his death to the jinn and exposes the limits of their knowledge of the unseen.", "34:12-14")
    ]
  },
  {
    id:"ilyas",name:"Ilyās",arabic:"إلياس",aliases:"Ilyas Elias Elijah",era:"Kings and messengers",
    intro:"The account preserves a question Ilyās addressed to his people about the god they invoked.",
    chapters:[
      chapter("The appeal to Baʿl", "Ilyās asks why the people call upon Baʿl while forsaking the Creator. He reminds them that the same Lord sustained their ancestors.", "37:123-126"),
      chapter("Rejection and remembrance", "The people deny him. The passage turns from their response to the remembrance of Ilyās in later generations and his place among God’s believing servants.", "37:127-132")
    ]
  },
  {
    id:"alyasa",name:"Al-Yasaʿ",arabic:"اليسع",aliases:"Al Yasa Alyasa Elisha",era:"Kings and messengers",
    intro:"The Arabic names Ilyās and al-Yasaʿ occur in successive verses. Reading them side by side helps distinguish two figures whose English names can be confused.",
    chapters:[
      chapter("Two adjacent names", "Al-Anʿām names Ilyās in verse 85 and al-Yasaʿ in verse 86. The surrounding passage places them in a wider account of divine guidance.", "6:85-90"),
      chapter("A second mention", "Ṣād names al-Yasaʿ with Ismāʿīl and Dhū al-Kifl. The verse praises all three while leaving the events of his life unspecified.", "38:48")
    ]
  },
  {
    id:"yunus",name:"Yūnus",arabic:"يونس",aliases:"Yunus Younus Jonah Dhul Nun",era:"Kings and messengers",
    intro:"The account moves from a crowded ship to a solitary prayer in darkness, then to a community that believed.",
    chapters:[
      chapter("The laden ship", "Yūnus leaves for a ship, loses a drawing of lots and is swallowed by a great fish. The account recalls the importance of his praise of God.", "37:139-144"),
      chapter("The prayer in darkness", "In the darkness he affirms God’s oneness, glorifies Him and acknowledges his own wrong. God answers him and delivers him from distress.", "21:87-88"),
      chapter("On the shore", "Yūnus is cast out sick on open ground. God causes a gourd plant to grow over him, then sends him to a people numbering a hundred thousand or more.", "37:145-148"),
      chapter("A people who believed", "The surah bearing his name asks what happens when a town believes in time. It singles out the people of Yūnus, whose faith brings relief from punishment.", "10:98")
    ]
  },
  {
    id:"zakariyya",name:"Zakariyyā",arabic:"زكريا",aliases:"Zakariya Zakariyya Zechariah Zachariah Zacharias",era:"The final messengers",
    intro:"The sight of provision in Maryam’s sanctuary leads directly into Zakariyyā’s prayer for a child.",
    chapters:[
      chapter("Maryam in his care", "Zakariyyā finds Maryam supplied with provisions and asks their source. She attributes them to God. There he asks his Lord for good offspring.", "3:37-38"),
      chapter("A quiet request", "In private he speaks of his age, his wife’s inability to bear children and his concern for what will follow him. He asks for an heir in connection with the house of Yaʿqūb.", "19:2-6"),
      chapter("The sign of silence", "The news of Yaḥyā comes with a sign. Āl ʿImrān describes three days of communication by gestures. Maryam speaks of three nights and describes him signalling to the people.", "3:39-41","19:7-11"),
      chapter("The prayer answered", "Al-Anbiyāʾ recalls his plea for companionship, the gift of Yaḥyā and the healing granted to his wife. The passage remembers the family’s eagerness to do good.", "21:89-90")
    ]
  },
  {
    id:"yahya",name:"Yaḥyā",arabic:"يحيى",aliases:"Yahya John John the Baptist",era:"The final messengers",
    intro:"The account of Yaḥyā moves from a name announced before birth to wisdom in childhood and a blessing at three moments of life.",
    chapters:[
      chapter("A name announced", "Zakariyyā receives news of a son named Yaḥyā. The announcement in Āl ʿImrān calls the child a prophet among the righteous.", "19:7-9","3:39"),
      chapter("Wisdom in childhood", "Yaḥyā is charged to hold firmly to scripture. The account pairs early wisdom with tenderness, purity and care for his parents.", "19:12-14"),
      chapter("Three moments of peace", "The verse marks birth, death and resurrection. A few verses later, ʿĪsā speaks of the same three moments. Neither passage describes how Yaḥyā died.", "19:15","19:33")
    ]
  },
  {
    id:"isa",name:"ʿĪsā",arabic:"عيسى",aliases:"Isa Eesa Jesus Messiah son of Mary",era:"The final messengers",
    intro:"Maryam carries her infant back to her people. When they question her, she points to the child.",
    chapters:[
      chapter("News of a son", "Maryam asks how she can have a son when no man has touched her. The announcement names the Messiah, ʿĪsā son of Maryam. The birth account takes her to a palm tree.", "3:45-47","19:16-26"),
      chapter("A voice from the cradle", "The infant identifies himself as God’s servant and a prophet. He speaks of scripture, prayer, giving and kindness to his mother.", "19:27-34"),
      chapter("Signs and disciples", "ʿĪsā describes healing and restoring life by God’s permission. When he asks who will support him in God’s cause, the disciples answer.", "3:48-53"),
      chapter("The dispute over his death", "Al-Nisāʾ rejects the claim of those who say they killed and crucified ʿĪsā. It states that God raised him. These verses give no name for a substitute.", "4:157-158"),
      chapter("The comparison with Ādam", "Āl ʿImrān compares the creation of ʿĪsā with that of Ādam. The next verses lead into the invitation to mutual invocation known as Mubāhalah.", "3:59-61")
    ]
  },
  {
    id:"muhammad",name:"Muḥammad",arabic:"محمد",aliases:"Muhammad Mohammed Mohammad Ahmad",era:"The final messengers",
    intro:"The Quran recalls an orphan given shelter, a messenger driven from his home and a community asked how it will carry on after him.",
    chapters:[
      chapter("Shelter for an orphan", "Al-Ḍuḥā recalls the care given to the Prophet in childhood and in need. The passage turns that memory into a duty to care for orphans and respond kindly to those who ask.", "93:6-11"),
      chapter("A witness and a messenger", "Al-Aḥzāb names Muḥammad as God’s messenger and the seal of the prophets. It describes his work of bearing witness, giving good news, warning and calling people to God.", "33:40","33:45-48"),
      chapter("Two in the cave", "After being driven out, the Prophet reassures his companion in a cave of God’s presence. The verse recalls divine aid and leaves the companion unnamed.", "9:40"),
      chapter("The invitation at Mubāhalah", "In a dispute concerning ʿĪsā, the Prophet is told to invite both sides to summon their children, women and selves. Identifying the people he brought requires reports beyond the verse.", "3:59-61"),
      chapter("Under the tree", "Al-Fatḥ recalls a pledge under a tree and describes restraint near Mecca. Believers who had been barred from the Sacred Mosque receive a promise of safe entry.", "48:18","48:24-27"),
      chapter("What happens after the messenger?", "The Quran asks whether the community would turn back if Muḥammad were to die or be killed. The question concerns their fidelity and does not identify a successor.", "3:144")
    ]
  }
];
