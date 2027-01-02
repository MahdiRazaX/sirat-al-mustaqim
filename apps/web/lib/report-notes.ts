// Original AI reading notes. Arrows run from a later transmitter toward the attributed source.
// Only explicitly compared segments are marked as shared. An omitted link is not a grade.
export type Reading={
  title:string; focus:string; finding:string; limit:string; routes?:string[][];
  grade?:string; terms:string; parallels:string[]; shared?:string[];
};
const sad=["Ḥātim ibn Ismāʿīl","Bukayr ibn Mismār","ʿĀmir ibn Saʿd","Saʿd ibn Abī Waqqāṣ"];
const umar=["Hishām ibn ʿUrwah","ʿUrwah","Ibn ʿUmar"];
const sharedLove=["Yaʿlā ibn Murrah"];
const love="thaqalayn-24-2-14-11", family="thaqalayn-1-4-64-1", office="thaqalayn-1-4-64-4";
const uyun="thaqalayn-11-2-23-1", amali="thaqalayn-29-1-26-2";
export const readings=new Map<string,Reading>([
  ["thaqalayn-1-4-2-2",{
    title:"When was Abraham made an Imam?",focus:"Divine appointment",terms:"إبراهيم الإمامة عهد Abraham Ibrahim",
    finding:"Al-Ṣādiq is reported to place Abraham’s imamate after his earlier honours, including prophethood and friendship with God. This supports a distinct appointment in 2:124.",
    limit:"The Arabic preserves the covenant clause before a gloss about leadership. The English display compresses the two. Compare report 4 before attributing the gloss to the Quran. The sequence supplies no name for a successor to Muḥammad.",
    routes:[["Muḥammad ibn al-Ḥasan","Unnamed intermediary","Muḥammad ibn Khālid","Muḥammad ibn Sinān","Zayd al-Shaḥḥām","Imam al-Ṣādiq"]],
    grade:"Al-Majlisī · weak · Mirʾāt al-ʿuqūl 2/285, as shown by Thaqalayn.",
    parallels:["thaqalayn-1-4-2-4",office]
  }],
  ["thaqalayn-1-4-2-4",{
    title:"The covenant and Abraham’s descendants",focus:"Divine appointment",terms:"إبراهيم الإمامة الظالمين",
    finding:"The account attributed to al-Bāqir also distinguishes the stages of Abraham’s calling. The reply to his question about descendants places a condition on the covenant.",
    limit:"The displayed Arabic has Muḥammad ibn al-Ḥusayn where the English renders al-Hassan. The matching Mirʾāt 2/286 transcription confirms al-Ḥusayn in this edition; other print witnesses remain to be collated. Similar teaching through different attributions still requires a dependence check.",
    routes:[["ʿAlī ibn Muḥammad","Sahl ibn Ziyād","Muḥammad ibn al-Ḥusayn","Isḥāq ibn ʿAbd al-ʿAzīz","Jābir","Imam al-Bāqir"]],
    grade:"Al-Majlisī · ḍaʿīf (ضعيف) · Mirʾāt al-ʿuqūl 2/286; al-Behbūdī did not select it.",parallels:["thaqalayn-1-4-2-2",office]
  }],
  ["muslim-2404d",{
    title:"The four summoned for Mubāhalah",focus:"Mubāhalah",terms:"مباهلة أنفسنا علي mubahila mubahala ourselves",
    finding:"In the third merit recalled by Saʿd, the Prophet calls ʿAlī, Fāṭimah, al-Ḥasan and al-Ḥusayn and identifies them as family.",
    limit:"The list makes the Twelver reading of “ourselves” plausible by elimination. Saʿd does not explicitly distribute the names across the three grammatical categories. Tirmidhī 2999 shares this route.",
    routes:[sad],shared:sad,parallels:["tirmidhi-2999",uyun,"muslim-2424"]
  }],
  ["tirmidhi-2999",{
    title:"One witness in two collections",focus:"Mubāhalah",terms:"أنفسنا أهل البيت مباهلة mubahila ourselves",
    finding:"This shorter account preserves the summons and family identification also found in Muslim 2404d. The shared segment reaches the same Companion through his son.",
    limit:"The two records document circulation of Saʿd’s account. Counting them as two eyewitnesses would overstate the evidence. The Arabic commentary’s Jābir attribution requires separate scrutiny.",
    routes:[["Qutaybah",...sad]],shared:sad,parallels:["muslim-2404d",uyun]
  }],
  [uyun,{
    title:"Who is included in “ourselves”?",focus:"Mubāhalah",terms:"أنفسنا الرضا مباهلة mubahila ourselves",
    finding:"In the third verse discussed at the court, the interlocutors identify the Prophet alone. The reply attributed to Imam al-Riḍā expressly assigns ʿAlī a place under “ourselves”.",
    limit:"This is an argument preserved in a later debate. It gives an interpretation of the summons, separate from the participant list and from any claim that every office transfers.",
    parallels:["muslim-2404d","tirmidhi-2999"]
  }],
  ["tirmidhi-3713",{
    title:"What does the short mawlā formula say?",focus:"Ghadir",terms:"غدير مولى علي mawla",
    finding:"The same relationship expressed by mawlā is applied to ʿAlī. Shuʿbah is unsure which Companion is named in the principal route. The compiler also mentions a route through Maymūn.",
    limit:"An alternative name in one route cannot be counted as two witnesses. The short wording leaves both political scope and timing to further argument.",
    grade:"Al-Tirmidhī · ḥasan gharīb. Darussalam · ṣaḥīḥ.",parallels:["ibnmajah-116","tirmidhi-3712",amali,office]
  }],
  ["tirmidhi-3712",{
    title:"What does “after me” add?",focus:"Ghadir",terms:"ولي بعدي علي ولاية",
    finding:"ʿImrān’s account answers complaints following an expedition with a statement about ʿAlī’s relationship to every believer after the Prophet. The timing strengthens the case for an enduring duty.",
    limit:"The immediate controversy also supports a defence of ʿAlī. Establish the kind of authority intended before treating the statement as a transfer of political office. The scene is distinct from the short mawlā account.",
    routes:[["Qutaybah","Jaʿfar ibn Sulaymān","Yazīd al-Rishk","Muṭarrif ibn ʿAbd Allāh","ʿImrān ibn Ḥuṣayn"]],
    grade:"Al-Tirmidhī · ḥasan gharīb. Darussalam · ḥasan.",parallels:["tirmidhi-3713",amali]
  }],
  ["ibnmajah-116",{
    title:"The question that precedes the declaration",focus:"Ghadir",terms:"أولى بالمؤمنين علي غدير",
    finding:"Al-Barāʾ’s account puts the Prophet’s priority over believers before his declaration concerning ʿAlī. Their proximity supports an authority reading.",
    limit:"The reliability of this route matters precisely because the preface carries the extra premise. The short version in Tirmidhī 3713 cannot by itself confirm that preface.",
    parallels:["tirmidhi-3713",amali]
  }],
  [amali,{
    title:"An Imam interprets mawlā",focus:"Ghadir",terms:"الإمام بعده غدير علي",
    finding:"Abū Isḥāq asks ʿAlī ibn al-Ḥusayn about the declaration. The reply interprets it as imamate after the Prophet.",
    limit:"The succession reading is explicit in the attributed explanation. Keeping the explanation separate from the words it interprets lets readers test both the chain and the inference.",
    routes:[["Zāfir ibn Sulaymān","Sharīk","Abū Isḥāq","Imam ʿAlī ibn al-Ḥusayn"]],parallels:["tirmidhi-3713","tirmidhi-3712",office]
  }],
  [office,{
    title:"Why was authority explained publicly?",focus:"Divine appointment",terms:"غدير ولاية علي الولاية",
    finding:"Al-Bāqir is reported to connect the instruction about ʿAlī’s authority with the duty of explanation and the announcement at Khumm. This supplies a bridge between the verses and the event within the Twelver argument.",
    limit:"Ibn Udhaynah groups six students for the first part. The Arabic explicitly excludes Abū al-Jārūd from the final explanation of 5:3. The English transition is garbled. The remaining names still reach us through a common transmitter.",
    shared:["Ibn Abī ʿUmayr","ʿUmar ibn Udhaynah","Abū Jaʿfar"],parallels:["tirmidhi-3713",amali,"thaqalayn-1-4-2-2"]
  }],
  ["muslim-2424",{
    title:"Who gathered under the cloak?",focus:"Purification",terms:"الكساء التطهير أهل البيت",
    finding:"ʿĀʾishah describes the Prophet gathering the four and reciting the purification clause. The action is strong evidence of inclusion.",
    limit:"This account gives no exchange with Umm Salamah. Use a separately identified witness for her question and distinguish joining the cloak from the wider address.",
    routes:[["Muṣʿab ibn Shaybah","Ṣafiyyah bint Shaybah","ʿĀʾishah"]],parallels:["tirmidhi-3787",family]
  }],
  ["tirmidhi-3787",{
    title:"What did Umm Salamah ask?",focus:"Purification",terms:"أم سلمة الكساء التطهير",
    finding:"ʿUmar ibn Abī Salamah places the gathering in his mother’s house. She asks about being with them. The response affirms her standing while distinguishing her place.",
    limit:"The wording makes selection significant. A request about joining those present differs from a question about every possible referent of the verse.",
    routes:[["Yaḥyā ibn ʿUbayd","ʿAṭāʾ ibn Abī Rabāḥ","ʿUmar ibn Abī Salamah"]],
    grade:"Al-Tirmidhī describes this route as gharīb. Darussalam grades the report ṣaḥīḥ.",parallels:[family,"muslim-2424"]
  }],
  [family,{
    title:"The cloak as an explanation of authority",focus:"Purification",terms:"أهل البيت الكساء الطاعة",
    finding:"In the account attributed to al-Ṣādiq, the Prophet’s selection of his household clarifies who is meant. Umm Salamah asks about family membership. In the opening exchange, prayer units illustrate how the Prophet explains a general command. The report also connects this group to the two trusts.",
    limit:"The two displayed routes converge at Abū Baṣīr. The later route refers back to similar content. Exact identity of each clause across the two routes remains uncertain.",
    shared:["Abū Baṣīr","Abū ʿAbd Allāh"],parallels:["muslim-2424","tirmidhi-3787",office,"bukhari-4584","bukhari-631"]
  }],
  ["bukhari-7218",{
    title:"Two precedents for succession",focus:"Succession",terms:"استخلف عمر خليفة",
    finding:"Ibn ʿUmar recounts his father contrasting nomination by Abū Bakr with the option he attributes to the Prophet. This is substantial evidence for how ʿUmar understood the precedent.",
    limit:"A retrospective account of the precedent is distinct from an instruction issued by the Prophet. Muslim 1823 shares the same family transmission.",
    routes:[["Sufyān",...umar]],shared:umar,parallels:["muslim-1823","bukhari-7219",office]
  }],
  ["muslim-1823",{
    title:"What the son inferred from his father’s reply",focus:"Succession",terms:"استخلف عمر خلافة",
    finding:"In the setting of ʿUmar’s injury, his son describes his own expectation after hearing two precedents. Distinguishing that inference from the reply matters for the question of nomination.",
    limit:"Muslim and Bukhārī transmit the exchange through Hishām and his father. They preserve one son’s testimony about the same decision.",
    routes:[["Abū Usāmah",...umar]],shared:umar,parallels:["bukhari-7218","bukhari-7219"]
  }],
  ["bukhari-7219",{
    title:"A pledge at the pulpit",focus:"Succession",terms:"بيعة السقيفة أنس",
    finding:"Anas describes the public pledge following the earlier meeting at Saqifah. The account distinguishes two stages in the consolidation of authority.",
    limit:"A later public pledge cannot tell us who was consulted at the earlier gathering or whether a prior designation bound them.",parallels:["bukhari-7218","muslim-1823"]
  }],
  ["ibnmajah-144",{
    title:"The Prophet and al-Ḥusayn in the street",focus:"Al-Ḥusayn",terms:"حسين مني الحسين karbala hussein",
    finding:"Yaʿlā describes play, an embrace and a declaration of affection. The narrative setting gives the saying a concrete example of conduct.",
    limit:"Yaʿlā also appears in Tirmidhī 3775 and Kāmil 2/14/11. Neither that shared witness nor the added scene supplies evidence about who spoke in Kufa.",
    routes:[["Yaḥyā ibn Sulaym","ʿAbd Allāh ibn ʿUthmān ibn Khuthaym","Saʿīd ibn Abī Rāshid",...sharedLove]],
    grade:"Al-Albānī · ḥasan (حسن) · Ṣaḥīḥ Ibn Mājah no. 118, attributed by Dorar; Sunnah.com independently displays ḥasan without naming the grader.",shared:sharedLove,parallels:["tirmidhi-3775",love]
  }],
  ["tirmidhi-3775",{
    title:"How many witnesses describe this bond?",focus:"Al-Ḥusayn",terms:"حسين سبط الحسين hussein",
    finding:"Yaʿlā transmits the saying linking love of al-Ḥusayn with divine love. The explanation of descendants in the English brackets belongs to the commentary.",
    limit:"This edition reads Saʿīd ibn Rāshid where Ibn Mājah 144 has ibn Abī Rāshid. The name difference needs checking against other witnesses before merging the intermediaries.",
    routes:[["Ismāʿīl ibn ʿAyyāsh","ʿAbd Allāh ibn ʿUthmān ibn Khuthaym","Saʿīd ibn Rāshid",...sharedLove]],
    grade:"Al-Tirmidhī and Darussalam · ḥasan.",shared:sharedLove,parallels:["ibnmajah-144",love]
  }],
  [love,{
    title:"Affection in Kāmil al-Ziyārāt",focus:"Al-Ḥusayn",terms:"حسين مني الحسين كربلاء",
    finding:"The saying about love of al-Ḥusayn also appears in a Twelver collection through Yaʿlā. The final word sibṭ receives a different English rendering here.",
    limit:"The displayed Arabic names differ at points from the Sunni entries. Shared testimony about love cannot authenticate report 10 on leadership.",
    routes:[["Yaḥyā ibn Sulaymān","ʿAbd Allāh ibn ʿUthmān ibn Khaytham","Saʿīd ibn Abī Rāshid",...sharedLove]],
    shared:sharedLove,parallels:["ibnmajah-144","tirmidhi-3775","thaqalayn-24-2-14-10"]
  }],
  ["abudawud-4284",{
    title:"How specific is the descent claim?",focus:"The Mahdi",terms:"المهدي فاطمة أم سلمة",
    finding:"Umm Salamah attributes to the Prophet a statement placing the Mahdi among Fāṭimah’s descendants. The closing praise of ʿAlī ibn Nufayl is attributed separately to a transmitter.",
    limit:"A broad family designation fits several branches. Kāmil 2/14/10 adds a narrower Husaynid claim through another route. Neither description supplies a dated birth witness.",
    routes:[["Ziyād ibn Bayān","ʿAlī ibn Nufayl","Saʿīd ibn al-Musayyib","Umm Salamah"]],
    grade:"Al-Albānī · ṣaḥīḥ, as displayed by Sunnah.com.",parallels:["thaqalayn-24-2-14-10"]
  }],
  ["thaqalayn-24-2-14-10",{
    title:"Guidance and the line of al-Ḥusayn",focus:"Al-Ḥusayn",terms:"القائم المهدي الأئمة الحسين",
    finding:"A report through al-Bāqir connects adherence to ʿAlī with the image of the rope and locates the Mahdi among al-Ḥusayn’s descendants. This is more specific than a statement of Fāṭimid descent.",
    limit:"The next report follows another route and only speaks of affection. The Arabic and English displays here also differ on Abī Muskān versus Ibn Muskān. Verify the name and grade independently.",
    routes:[["Zakariyyā al-Muʾmin","Abī Muskān (Arabic display)","Zayd, client of Ibn Hubayrah","Imam al-Bāqir"]],parallels:[love,"abudawud-4284"]
  }],
  ["muslim-2725a",{
    title:"A prayer taught to ʿAlī",focus:"Guidance",terms:"اهدني سددني علي straight path arrow",
    finding:"ʿAlī reports being taught to ask for guidance and accuracy. The road and the flight of an arrow give two images for staying on course.",
    limit:"The report supplies a living example of a guide who also seeks guidance. It does not identify a single referent for the path in 1:6.",
    routes:[["Ibn Idrīs","ʿĀṣim ibn Kulayb","Abū Burdah","ʿAlī"]],
    grade:"Muslim · included in his Ṣaḥīḥ",parallels:["muslim-395a","thaqalayn-28-1-22-3"]
  }],
  ["bukhari-6491",{
    title:"When an intention becomes a deed",focus:"Divine justice",terms:"حسنات سيئات ابن عباس reward",
    finding:"Ibn ʿAbbās attributes a distinction to the Prophet between intending good and performing it. A completed good deed can receive many times its value. The completed wrong is entered once.",
    limit:"The comparison illustrates asymmetric accounting. It does not specify a uniform multiplier for every person or resolve all cases of abandoned intentions.",
    routes:[["ʿAbd al-Wārith","Jaʿd Abū ʿUthmān","Abū Rajāʾ al-ʿUṭāridī","Ibn ʿAbbās"]],
    grade:"Al-Bukhārī · included in his Ṣaḥīḥ",parallels:["muslim-2577a","thaqalayn-2-1-136-5"]
  }],
  ["muslim-1825",{
    title:"Abū Dharr asks for office",focus:"Fitness to govern",terms:"أمانة أبو ذر authority trust appointment",
    finding:"In Abū Dharr’s account the Prophet answers a personal request for appointment by questioning his capacity and stressing accountability. Personal merit and fitness for a particular office can come apart.",
    limit:"An administrative appointment is an analogy here. This answer neither interprets Abraham’s covenant in 2:124 nor supplies a rule for every person who once did wrong.",
    routes:[["Bakr ibn ʿAmr","Al-Ḥārith ibn Yazīd al-Ḥaḍramī","Ibn Ḥujayrah al-Akbar","Abū Dharr"]],
    grade:"Muslim · included in his Ṣaḥīḥ",parallels:["thaqalayn-1-4-2-4","bukhari-3455"]
  }],
  ["thaqalayn-8-1-341-1",{
    title:"Who was brought to the pledge?",focus:"Saqīfah and its aftermath",terms:"سلمان بيعة مكرها فبايع سلمان المقداد",
    finding:"The account attributed to al-Bāqir names al-Miqdād, Abū Dharr and Salmān as holdouts. The Arabic moves from a plural refusal to a singular description of the Commander of the Faithful being brought under compulsion and then pledging.",
    limit:"The displayed English shifts the pledge under threat to a plural subject. This is a translation problem. The account gives no date for that scene. Compare the later reconciliation in Bukhārī 4240 before equating the two episodes. The displayed chain begins with Ḥanān.",
    routes:[["Ḥanān","His father","Abū Jaʿfar al-Bāqir"]],
    grade:"Thaqalayn cites al-Majlisī, Mirʾāt al-ʿuqūl 16/213, as ḥasan or muwaththaq. Al-Behbūdī’s non-inclusion gives no reason here.",
    parallels:["bukhari-4240","bukhari-7219"]
  }],
  ["bukhari-3455",{
    title:"Which pledge has priority?",focus:"Succession",terms:"بيعة خلفاء بني إسرائيل Abu Hurayrah caliphs",
    finding:"Abū Hurayrah contrasts a succession of prophets in Israel with multiple caliphs after the final prophet. The instruction gives priority to the earlier pledge and holds rulers accountable to God.",
    limit:"The priority rule can order rival claims once a valid pledge exists. The report leaves the validity conditions of the first pledge unstated. It does not name a successor or resolve a claim of prior designation.",
    routes:[["Shuʿbah","Furāt al-Qazzāz","Abū Ḥāzim","Abū Hurayrah"]],
    grade:"Al-Bukhārī · included in his Ṣaḥīḥ",parallels:["bukhari-7219","thaqalayn-1-4-64-4"]
  }],
  ["thaqalayn-1-4-52-1",{
    title:"What authority was entrusted to the Prophet?",focus:"Religious instruction",terms:"فوض علي أطيعوا إسحاق authority delegation",
    finding:"The first route attributes to al-Ṣādiq an argument from the Prophet’s character and the duty to obey him. The Arabic goes on to name ʿAlī as entrusted. The English makes a wider reference to the Imams explicit.",
    limit:"The character passage is 68:4. The displayed English cites 64:4, which concerns divine knowledge. The appended route ends at al-Bāqir and reports similarity without repeating the text. It cannot confirm each word of the first route.",
    routes:[["Ṣafwān ibn Yaḥyā","ʿĀṣim ibn Ḥumayd","Abū Isḥāq al-Naḥwī","Imam al-Ṣādiq"],["Ibn Abī Najrān","ʿĀṣim ibn Ḥumayd","Abū Isḥāq","Imam al-Bāqir"]],
    shared:["ʿĀṣim ibn Ḥumayd"],grade:"Al-Majlisī · first route majhūl (مجهول), second ṣaḥīḥ (صحيح) · Mirʾāt 3/141; al-Behbūdī did not select it.",
    parallels:["muslim-2363","abudawud-3646"]
  }],
  ["thaqalayn-8-1-143-1",{
    title:"The ring and the desert",focus:"Kursī",terms:"كرسي عرش زينب chair throne",
    finding:"In the closing comparisons the report attributed to al-Ṣādiq puts the Kursī above the veils and then compares it with the Throne. Read the references to 2:255 and 20:5 in sequence.",
    limit:"The English rendering uses throne language for both. The sequence distinguishes the two terms, but the analogy offers no physical units. A short closing variant changes the placement of the veils.",
    routes:[["Ṣafwān","Khalaf ibn Ḥammād","Al-Ḥusayn ibn Zayd al-Hāshimī","Imam al-Ṣādiq"]],
    grade:"The displayed al-Majlisī entry begins majhūl. The rest of the text and the volume reference need a print check.",parallels:["muslim-810"]
  }],
  ["thaqalayn-1-4-126-1",{
    title:"Who gives the list of successors?",focus:"Twelve leaders",terms:"الخضر أبو جعفر الثاني اثنا عشر twelve",
    finding:"In the account related by Imam al-Jawād, a visitor identifies a succession through the family and describes the last figure by descent while withholding his name. The testimony occurs inside the narrative.",
    limit:"The chain to the Imam and the earlier meeting narrated by him are distinct questions. Reading this sequence into Jābir’s report of a number requires an argument that both speakers describe the same office.",
    routes:[["A group of the compiler’s teachers","Aḥmad ibn Muḥammad al-Barqī","Abū Hāshim Dāwūd al-Jaʿfarī","Imam al-Jawād"]],
    grade:"Al-Majlisī · ṣaḥīḥ · Mirʾāt al-ʿuqūl 6/203, as recorded by Thaqalayn.",parallels:["bukhari-7222","muslim-1821a"]
  }],
  ["thaqalayn-1-4-80-5",{
    title:"Absence and a disputed birth",focus:"Occultation",terms:"غيبة زرارة ولادة المنتظر",
    finding:"Zurārah reports a prediction of absence before the rising and conflicting claims about a birth. The account also addresses how the believer should respond to uncertainty.",
    limit:"This is a description of expected doubt. Establishing a particular birth needs historical evidence beyond the prediction. The report does not identify the original audience of 28:5.",
    routes:[["ʿAbd Allāh ibn Mūsā","ʿAbd Allāh ibn Bukayr","Zurārah","Imam al-Ṣādiq"]],
    grade:"Al-Majlisī · majhūl · Mirʾāt al-ʿuqūl 4/39, as displayed by Thaqalayn.",parallels:["thaqalayn-1-4-80-1","abudawud-4284"]
  }],
  ["thaqalayn-1-4-130-5",{
    title:"A grant during the Prophet’s lifetime",focus:"Fadak",terms:"فدك موسى المهدي gift",
    finding:"The account sets Mūsā al-Kāẓim before the Abbasid al-Mahdī. Its argument depends on Fāṭimah receiving Fadak while the Prophet was alive. If that transfer was complete, the inheritance dispute starts from the wrong premise.",
    limit:"The transmitter tentatively identifies an intermediary as al-Sayyārī. The account presents the earlier transaction through a later exchange. It is not a surviving deed of conveyance.",
    routes:[["ʿAlī ibn Muḥammad ibn ʿAbd Allāh","Uncertain intermediary, possibly al-Sayyārī","ʿAlī ibn Asbāṭ"]],
    grade:"Al-Majlisī · majhūl · Mirʾāt al-ʿuqūl 6/267, as displayed by Thaqalayn.",parallels:["bukhari-4240","muslim-1759a"]
  }],
  ["thaqalayn-28-1-30-2",{
    title:"A quotation inside an argument",focus:"Manzilah",terms:"هارون موسى سعد المنزلة",
    finding:"The response attributed to Imam ʿAlī ibn al-Ḥusayn appeals to Saʿīd ibn al-Musayyib’s citation from Saʿd. Aaron’s exceptional position becomes the basis of an argument about rank.",
    limit:"The displayed route below concerns the conversation. Its embedded appeal goes back to Saʿd, also a witness in the Sunni material. A new argumentative setting adds reception history without automatically adding an eyewitness.",
    routes:[["Jaʿfar ibn Muḥammad ibn ʿUmārah","His father","Abū Khālid al-Kābulī"]],
    parallels:["bukhari-4416","muslim-2404a","thaqalayn-28-1-30-1"]
  }],
  ["tirmidhi-3788",{
    title:"How many voices support the wording?",focus:"Thaqalayn",terms:"عترة تمسكتم الأعمش حبيب عطية",
    finding:"The Arabic joins an Abū Saʿīd branch to a Zayd branch before giving the wording about holding fast and the two remaining together. Both pass through al-Aʿmash. The English introduction foregrounds Zayd.",
    limit:"A common text after two routes cannot establish that each branch separately preserved every clause. Compare the distinct charge concerning the family in Muslim 2408a.",
    shared:["Al-Aʿmash"],routes:[["Al-Aʿmash","ʿAṭiyyah","Abū Saʿīd"],["Al-Aʿmash","Ḥabīb ibn Abī Thābit","Zayd ibn Arqam"]],
    grade:"Al-Tirmidhī · ḥasan gharīb. Darussalam · ṣaḥīḥ, as displayed on Sunnah.com.",parallels:["muslim-2408a","muslim-2408d","thaqalayn-28-1-33-1"]
  }],
  ["bukhari-631",{
    title:"Learning prayer by watching",focus:"Prophetic explanation",terms:"صلوا رأيتموني prayer Malik",
    finding:"Mālik describes visitors returning to teach their families after observing the Prophet. The instruction takes his performance of prayer as their model.",
    limit:"This is an example of instruction by action. Al-Kāfī invokes the explanation of prayer units in a later argument about authority. The analogy and the observed lesson are different kinds of evidence.",
    routes:[["ʿAbd al-Wahhāb","Ayyūb","Abū Qilābah","Mālik"]],
    grade:"Al-Bukhārī · included in his Ṣaḥīḥ",parallels:[family]
  }],
  ["bukhari-4584",{
    title:"The expedition and those in authority",focus:"Obedience",terms:"ابن عباس عبد الله بن حذافة أولي الأمر",
    finding:"Ibn ʿAbbās connects 4:59 with the dispatch of ʿAbd Allāh ibn Ḥudhāfah on an expedition. The edition’s English makes the command role explicit. This is an attribution of occasion by a Companion.",
    limit:"An occasion need not exhaust a verse. Al-Kāfī 1/4/64/1 identifies ʿAlī, al-Ḥasan and al-Ḥusayn in an explanation attributed to al-Ṣādiq. Distinguish a specific delegated task from a claim of enduring authority.",
    routes:[["Ibn Jurayj","Yaʿlā ibn Muslim","Saʿīd ibn Jubayr","Ibn ʿAbbās"]],
    grade:"Al-Bukhārī · included in his Ṣaḥīḥ",parallels:[family]
  }],
  ["bukhari-53",{
    title:"A fifth of what?",focus:"Khums",terms:"المغنم الخمس Abdul Qais spoils",
    finding:"In Ibn ʿAbbās’s account of the ʿAbd al-Qays delegation, the Prophet includes payment of a fifth among instructions to carry home. The Arabic noun is al-maghnam. The English heading specifies war booty.",
    limit:"A heading tells us how the passage was classified. The body does not itemize trading profit or annual expenses. A delegation receiving general instructions need not already have engaged in every activity mentioned.",
    routes:[["ʿAlī ibn al-Jaʿd","Shuʿbah","Abū Jamrah","Ibn ʿAbbās"]],
    grade:"Al-Bukhārī · included in his Ṣaḥīḥ",parallels:["thaqalayn-1-4-130-12"]
  }],
  ["thaqalayn-1-4-130-12",{
    title:"What the written reply calls gain",focus:"Khums",terms:"الفائدة ربح الخمس profits trade",
    finding:"The question is about fāʾidah. The reply includes trading profit, cultivation after costs and a grant or prize. The chapter places this exchange in the discussion of khums.",
    limit:"The displayed reply does not itself repeat the fraction or name a particular Imam. Applying it to the expression in 8:41 requires a bridge between two different Arabic terms. The displayed chain below stops at the writer.",
    routes:[["A group of the compiler’s teachers","Aḥmad ibn Muḥammad ibn ʿĪsā ibn Yazīd (displayed name)"]],
    grade:"Al-Majlisī · majhūl · Mirʾāt al-ʿuqūl 6/273 as displayed by Thaqalayn.",parallels:["bukhari-53"]
  }],
  ["thaqalayn-4-2-18-5",{
    title:"A spreading band of light",focus:"Fasting",terms:"الصيام الفجر القبطية dawn prayer",
    finding:"Abū Baṣīr asks when eating must stop and morning prayer may begin. The reply attributed to al-Ṣādiq compares the visible spread of dawn to white fabric. Both questions turn on the same observation.",
    limit:"The comparison points to the sky. Bukhārī 1916 instead reports a failed experiment with cords. These accounts converge on an interpretation without describing the same conversation or specifying a modern calculation.",
    routes:[["ʿAlī ibn al-Ḥakam","ʿĀṣim ibn Ḥumayd","Abū Baṣīr","Imam al-Ṣādiq"]],
    grade:"Thaqalayn displays ṣaḥīḥ from al-Majlisī and al-Behbūdī (Ṣaḥīḥ al-Kāfī 2/71). The displayed Mirʾāt locator needs a print check.",parallels:["bukhari-1916"]
  }],
  ["bukhari-1916",{
    title:"Why the two cords failed",focus:"Fasting",terms:"الخيط عدي بن حاتم white black dawn",
    finding:"ʿAdī ibn Ḥātim reports comparing cords under his pillow. He attributes to the Prophet an explanation in terms of the contrast between night and day.",
    limit:"An exegete retelling ʿAdī’s episode supplies evidence of interpretation. A retelling alone does not establish an additional observer.",
    routes:[["Hushaym","Ḥuṣayn ibn ʿAbd al-Raḥmān","Al-Shaʿbī","ʿAdī ibn Ḥātim"]],
    grade:"Al-Bukhārī · included in his Ṣaḥīḥ",parallels:["thaqalayn-4-2-18-5"]
  }],
  ["thaqalayn-6-2-28-5",{
    title:"The question about remaining in the home",focus:"Divorce and residence",terms:"طلاق رجعة بيوتهن عدة",
    finding:"Saʿd raises the prohibition on expulsion in response to a statement about a divorce without a right of return. The answer attributed to Mūsā ibn Jaʿfar distinguishes the continuing waiting period after a single repudiation.",
    limit:"Changing the form of divorce changes the case addressed by this exchange. An interpretation about continued residence cannot settle every claim about support, safety or exceptions.",
    routes:[["Ibn Maḥbūb","Saʿd ibn Abī Khalaf","Mūsā ibn Jaʿfar"]],
    grade:"Al-Majlisī · ṣaḥīḥ · Mirʾāt al-ʿuqūl 21/154 as displayed by Thaqalayn.",parallels:[]
  }],
  ["thaqalayn-7-7-16-8",{
    title:"When the other remedies are unavailable",focus:"An unfulfilled oath",terms:"كفارة اليمين مساكين fasting",
    finding:"The reply attributed to al-Ṣādiq makes inability the condition for a three-day fast. Its wording further specifies consecutive days.",
    limit:"The list here does not repeat the clothing option in 5:89. The omission need not cancel a Quranic alternative. The extra detail about consecutive days is a distinct question from the sequence of remedies.",
    routes:[["ʿAlī ibn al-Ḥakam","Abū Ḥamzah al-Thumālī","Imam al-Ṣādiq"]],
    grade:"Al-Majlisī · ṣaḥīḥ · Mirʾāt al-ʿuqūl 24/339 as displayed by Thaqalayn. Al-Behbūdī’s omission gives no reason here.",parallels:[]
  }],
  ["thaqalayn-12-1-1-270",{
    title:"A prediction attributed through ʿAlī",focus:"Ṣiffīn",terms:"عمار الفئة الباغية Ali Siffin",
    finding:"The passage attributes to ʿAlī a prophetic prediction that the rebellious group would kill ʿAmmār. In Muslim 2916a, Umm Salamah reports a direct address to ʿAmmār. The accounts differ in grammatical person.",
    limit:"The Arabic opens by referring back to a chain. Only the final attribution appears below. Until that earlier route is traced, independence and the grade remain unresolved. Neither wording assigns intent to every participant.",
    routes:[["ʿAlī","The Prophet"]],grade:"Abbreviated reference to an earlier chain. No individual grade established here.",parallels:["muslim-2916a","bukhari-447"]
  }],
  ["muslim-2916a",{
    title:"Who addresses ʿAmmār?",focus:"Ṣiffīn",terms:"عمار أم سلمة الفئة الباغية",
    finding:"Umm Salamah reports a prediction spoken to ʿAmmār. Identifying the historical force involved then requires a separate account of his death.",
    limit:"The presence of several teachers at the beginning of this entry does not multiply the number of eyewitnesses. The selected segment is common to the presentation here.",
    routes:[["Shuʿbah","Khālid","Saʿīd ibn Abī al-Ḥasan","His mother","Umm Salamah"]],
    grade:"Muslim · included in his Ṣaḥīḥ",parallels:["thaqalayn-12-1-1-270","bukhari-447"]
  }]
]);
