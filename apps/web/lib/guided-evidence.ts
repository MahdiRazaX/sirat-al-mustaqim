// Original reading exercises, not Mizan assessments or new corpus evidence.
// Exact source locators are drawn from the existing dossiers and verse readings.
type Witness={label:string;url:string;observation:string};
type Checkpoint={checked?:string;verse:string;quran:string;sunni:Witness;shia:Witness;limit:string;test:string};
const report=(label:string,url:string,observation:string):Witness=>({label,url,observation});
const s=(label:string,id:string,observation:string)=>report(label,"https://sunnah.com/"+id,observation);
const t=(label:string,id:string,observation:string)=>report(label,"https://thaqalayn.com/hadith/"+id,observation);
export const guidedEvidence:Record<string,Checkpoint>={
 mubahilah:{
  verse:"3:61",quran:"The invitation in the dispute about Jesus names the categories of sons, women and selves, not the individuals.",
  sunni:s("Ṣaḥīḥ Muslim · 2404d · Saʿd, third virtue","muslim:2404d","Saʿd identifies the four relatives called by the Prophet Muhammad (peace be upon him and his family). The same Companion also transmits two other virtues; those are different occasions."),
  shia:report("Nūr al-Qurʾān · Al-Islam.org, vol. 3 §6 · 3:61, explanations 1 and 5","https://al-islam.org/enlightening-commentary-light-holy-quran-vol-3/section-6-surah-aal-imran-verses-55-64-promise-rescue-jesus","The commentary assigns the categories to the two grandsons, Fāṭimah and ʿAlī (peace be upon them). Its conclusion about the significance of the selves clause is an interpretation."),
  limit:"The shared identification is strong evidence of distinctive representation. It does not equate two persons in every respect or itself specify succession.",
  test:"Separate the names supplied by Saʿd from the verse's categories; then ask what further report would establish authority beyond this encounter."
 },
 purification:{
  verse:"33:33",quran:"Read the purification clause with the surrounding address to the Prophet's wives. The change of grammatical address is evidence to interpret, not a list of names.",
  sunni:s("Ṣaḥīḥ Muslim · 2424 · Ṣafiyyah from ʿĀʾishah","muslim:2424","ʿĀʾishah relates the gathering of the four relatives under the cloak and the recitation of the purification clause. The two collection-side routes converge before her."),
  shia:t("Al-Kāfī · 1/4/64/1 · Abū Baṣīr; Mirʾāt 3/213","1/4/64/1","Al-Ṣādiq's attributed explanation connects the cloak and obedience passages and distinguishes Umm Salamah's position. Al-Majlisī grades both routes ṣaḥīḥ in the cited digital display."),
  limit:"The accounts share the inclusion of these relatives but do not have the same narrator or occasion. Ibn Kathīr also includes the wives; Nūr reads the clause more narrowly. Inclusion alone is not proof of exclusion or lifelong immunity from error.",
  test:"Compare the preceding and following address and the attributed response to Umm Salamah. What independent wording would determine whether the clause excludes other family members?"
 },
 thaqalayn:{
  verse:"4:59",quran:"This is a related obedience passage. It names God, the Messenger and holders of authority; the two weighty things are wording from reports, not this verse.",
  sunni:s("Ṣaḥīḥ Muslim · 2408a · Yazīd ibn Ḥayyān from Zayd ibn Arqam","muslim:2408a","Zayd recalls an exhortation to adhere to the Book and remember duties to the household. Tirmidhī 3788 has stronger adherence wording and two branches, one also through Zayd."),
  shia:t("Al-Kāfī · 1/4/64/1 · Abū Baṣīr; Mirʾāt 3/213","1/4/64/1","The attributed explanation connects the Book and family with continuing guidance and the command to obey. Its two routes to Abū Baṣīr do not constitute separate eyewitnesses of Khumm."),
  limit:"The common concern is enduring regard for the household; the authority inferred from the formulations differs. Muslim's wording should not be silently replaced by Tirmidhī's or al-Kāfī's.",
  test:"Compare the imperatives, speakers and shared Zayd witness before treating the different formulations as evidence for a binding interpretive office."
 },
 "context-2-30":{
  verse:"2:30",quran:"God announces the placing of a khalīfah on earth. The angels' question and the teaching of names establish the narrative setting.",
  sunni:s("Ṣaḥīḥ al-Bukhārī · 3455 · Abū Hurayrah","bukhari:3455","The report contrasts the prophets governing Israel with later caliphs and addresses priority of pledges. It presupposes their existence without describing every selection procedure."),
  shia:t("Al-Kāfī · 1/4/2/2 · Zayd al-Shaḥḥām; Mirʾāt 2/285","1/4/2/2","The report distinguishes Abraham's appointment to imamate from earlier stages of his mission. Its opening includes an unnamed intermediary; it does not describe Adam directly."),
  limit:"Ibn Kathīr's generations reading and Nūr's vicegerency reading address the same Quranic agency differently. A precedent for divine appointment does not by itself establish a named post-Prophetic successor.",
  test:"Compare 2:30 with the direct personal commission in 2:124 and the pledge report. Identify which proposition would actually connect the two offices."
 },
 imamate:{
  verse:"2:124",quran:"Abraham's trial, a personal grant of leadership and the exclusion of wrongdoers are explicit. The duration of the exclusion is not stated as a separate rule.",
  sunni:report("Ibn Kathīr · KSU Arabic digital edition · 2:124, discussion of the grant","https://quran.ksu.edu.sa/tafseer/katheer/sura2-aya124.html","He presents Abraham as an exemplar because he accepted the divine commands. He also discusses the exclusion of unjust office holders."),
  shia:report("Nūr al-Qurʾān · Thaqalayn English display · 2:124, Imamat, The Climax of Abraham's Honour","https://thaqalayn.com/quran/2/124","The commentary treats this as a distinct dignity after earlier responsibilities, arguing from the covenant and exclusion of wrongdoers to the qualification of later Imams."),
  limit:"Both acknowledge the grant and moral qualification; the distinct rank and the lifelong reach of the prohibition are additional interpretive claims.",
  test:"Distinguish present wrongdoing from past wrongdoing followed by repentance. What wording would establish an enduring disqualification rather than only the condition at appointment?"
 },
 "context-21-73":{
  verse:"21:73",quran:"The passage describes leaders guiding by divine command in the setting of the prophetic family, alongside worship and righteous deeds.",
  sunni:report("Ibn Kathīr · Quran.com English abridgment · 21:71–75","https://quran.com/21:73/tafsirs/en-tafisr-ibn-kathir","The leaders are examples who invite to God with His permission and practice what they teach."),
  shia:t("Al-Kāfī · 1/4/25/2 · Ṭalḥah ibn Zayd; Mirʾāt 2/443","1/4/25/2","Al-Ṣādiq's attributed contrast between 21:73 and 28:41 makes the direction of guidance decisive. Al-Majlisī calls this version weak resembling trustworthy, not ṣaḥīḥ."),
  limit:"The word leaders can apply to opposing moral directions. The attribution supports a Twelver reading of divine priority but cannot alone prove a named succession or authenticate the report.",
  test:"Compare the same plural noun at 28:41 and the guidance clause here; distinguish God's agency from the qualifications of a particular successor."
 },
 "ghadir-khumm":{
  verse:"5:67",quran:"The verse commands delivery of revelation. It does not contain the mawlā declaration or name its occasion.",
  sunni:s("Jāmiʿ al-Tirmidhī · 3713 · Abū al-Ṭufayl, Companion uncertainty","tirmidhi:3713","The short declaration extends the Prophet's mawlā relation to ʿAlī. Shuʿbah is uncertain whether the Companion is Abū Sarīḥah or Zayd; this is not two independently established witnesses."),
  shia:report("Nūr al-Qurʾān · Al-Islam.org, vol. 4 §10 · 5:67","https://al-islam.org/enlightening-commentary-light-holy-quran-vol-4/section-10-surah-al-maidah-verses-67-77-christian-deviation-truth","It reads the emphatic command as a particular divine disclosure at Ghadīr, connected with ʿAlī's appointment."),
  limit:"Ibn Kathīr's universal duty to convey revelation is compatible with a specific occasion, but does not confirm it. The short declaration neither cites 5:67 nor specifies a date of transfer.",
  test:"Read the command and declaration separately. A connected occasion report and wording identifying the office and its commencement would make the designation inference stronger."
 },
 "context-3-159":{
  verse:"3:159",quran:"Pardon, consultation and reliance on God are joined. The final instruction addresses the Prophet in the singular.",
  sunni:s("Ṣaḥīḥ Muslim · 1779 · Anas, consultation","muslim:1779","The report describes consultation with several Companions; it is evidence of actual consultation, not a description of choosing a successor."),
  shia:t("Al-Kāfī · 2/1/99/26 · attributed address of al-Ḥasan; Mirʾāt 9/258","2/1/99/26","The ethical portrait praises seeking advice from people expected to advise well. The displayed chain contains unnamed Iraqi intermediaries and a raised link."),
  limit:"Counsel and divinely commissioned leadership can coexist. Neither report makes every decision a majority vote; neither denies consultation.",
  test:"Compare the addressee of the verse with 42:38's collective description. Determine which affairs are open to counsel before applying either to succession."
 },
 saqifah:{
  verse:"42:38",quran:"Consultation is described as a quality of believers. The verse does not record who attended Saqifah or nominate anyone.",
  sunni:s("Ṣaḥīḥ al-Bukhārī · 6830 · Ibn ʿAbbās, ʿUmar's retrospective speech","bukhari:6830","ʿUmar recalls disagreement, the absence of ʿAlī and others, and warns against treating the first agreement as a precedent for pledging without consultation."),
  shia:report("Nahj al-balāghah · Al-Islam.org Arabic and English · Sermon 67","https://al-islam.org/nahjul-balagha-part-1-sermons/sermon-67-why-didnt-you-argue","The reply attributed to ʿAlī challenges the appeal to kinship when closer relatives were passed over. It is a later compiled reaction, not a continuous named chain of attendance."),
  limit:"The accounts differ in genre and standpoint. A first pledge, a public pledge and a dispute about representation are not mutually exclusive.",
  test:"Ask which sources establish participation before the first agreement, rather than approval afterwards; a full contemporaneous attendance record is missing."
 },
 "delayed-pledge":{
  verse:"42:38",quran:"The consultation principle does not tell us when a particular person assented or why.",
  sunni:s("Ṣaḥīḥ al-Bukhārī · 4240–41 · ʿĀʾishah's account","bukhari:4240","The same account describes a grievance over exclusion, a delay and reconciliation following Fāṭimah's death. These are not separate independent witnesses."),
  shia:report("Nahj al-balāghah · Al-Islam.org Arabic and English · Letter 62, opening explanation","https://al-islam.org/node/20890","The letter attributed to ʿAlī presents concern for the community as the reason for giving assistance despite his objection. It is an attributed justification, not a dated record of every act of assent."),
  limit:"Later cooperation is compatible with a continuing disagreement about entitlement. The al-Kāfī 8/1/341/1 coercion account has a singular/plural translation discrepancy that the dossier preserves.",
  test:"Separate date, outward pledge, stated motive and prior entitlement; seek independent evidence resolving the discrepancy rather than reading the later act backwards."
 },
 "prophetic-choice":{
  verse:"4:59",quran:"The command of obedience does not name a successor. Read it alongside 2:124 and 42:38 rather than treating either appointment or consultation as automatically exclusive.",
  sunni:s("Ṣaḥīḥ al-Bukhārī · 7218 · Ibn ʿUmar from ʿUmar","bukhari:7218","ʿUmar distinguishes Abū Bakr's appointment of him from the Prophet's leaving the matter open in his understanding. This is a stated interpretation at a later time."),
  shia:t("Al-Kāfī · 1/4/64/1 · Abū Baṣīr; Mirʾāt 3/213","1/4/64/1","The attributed explanation says that the Prophet supplied identities for a general command, analogously to other religious details, linking obedience and the Household."),
  limit:"This is a direct tension between later claims about designation. Compare their premises and provenance: neither the Quranic command alone nor ʿUmar's retrospective description resolves every Prophetic report.",
  test:"Check whether an independently transmitted Prophetic statement specifies the person, office and duration; distinguish preference, a general relation and appointment."
 },
 "kufa-letters":{
  verse:"49:6",quran:"This is a thematic comparison: verify consequential news. The Quran gives no count of invitations to al-Ḥusayn (peace be upon him).",
  sunni:report("Al-Ṭabarī · Tārīkh · Arabic, ABLibrary vol. 4 p. 262","https://ablibrary.net/book_content/b/6254/262","The previously examined passage gives about 53 sheets for a particular dispatch and allows more than one sender per sheet."),
  shia:report("Al-Mufīd · Al-Irshād · Dār al-Mufīd Arabic vol. 2 p. 38","https://ablibrary.net/book_content/b/4068/38?lang=ar","The corresponding passage gives about 150 sheets. The later Nafas al-mahmūm also gives 150, without establishing an independent earlier witness."),
  limit:"The chronicle numbers differ for a comparable dispatch. Sheets, signatures and independent narrators are not interchangeable; Arabic hosts did not reopen in this review.",
  test:"Collate these two printed passages and their underlying witnesses before attempting a total. The shared evidence supports invitations, not a precise total."
 },
 "route-blocked":{
  verse:"4:97",quran:"The passage distinguishes constrained circumstances from responsibility where a choice is possible; 4:98 adds an exception. It is an editorial parallel, not a record of Karbala.",
  sunni:report("Al-Ṭabarī · Tārīkh · ABLibrary Arabic vol. 4 p. 304","https://ablibrary.net/book_content/b/6254/304","The previously examined account records a constraint on the party's freedom of choice."),
  shia:report("Al-Mufīd · Kitāb al-Irshād · I.K.A. Howard, Tahrike Tarsile Quran pp. 305–326, excerpt part 4","https://al-islam.org/articles/journey-imam-husayn-shaykh-al-mufid","The translated excerpt preserves a disagreement about freedom of choice. This is alternate access to al-Mufīd, not an additional independent source."),
  limit:"A challenge to free choice does not reveal every participant's private intention. The Quran supplies an ethical framework only; historical dependence and the individual grading remain open.",
  test:"Compare the accounts in context for actual consent versus constraint. Seek a separately transmitted account of the dispute."
 },
 "water-order":{
  verse:"5:8",quran:"The duty of justice in hostility is explicit. The connection to Karbala is moral interpretation, not a historical item in the Quran.",
  sunni:report("Al-Ṭabarī · Tārīkh · ABLibrary Arabic vol. 4 pp. 311–312","https://ablibrary.net/book_content/b/6254/312","The earlier passage examination records restriction of water as a matter of responsibility in the historical narrative."),
  shia:report("Al-Mufīd · Al-Irshād · Dār al-Mufīd Arabic vol. 2 pp. 86–87","https://ablibrary.net/book_content/b/4068/87?lang=ar","The earlier comparison also records the deprivation and comments about thirst."),
  limit:"The shared historical theme does not authenticate every reported statement. Both passages were previously documented; the digital Arabic pages could not be re-read through the web index in this review.",
  test:"Collate the sources' attribution of responsibility with independent witnesses. Do not substitute an ethical verse for a historical record."
 },
 "ashura-eve":{
  verse:"73:20",quran:"The Quran describes night recitation and worship. It does not record the eve of ʿĀshūrāʾ.",
  sunni:report("Al-Ṭabarī · Tārīkh · ABLibrary Arabic vol. 4 pp. 316–317","https://ablibrary.net/book_content/b/6254/316","The prior reading describes worship and recitation as reasons in the historical account."),
  shia:report("Al-Mufīd · Al-Irshād · Dār al-Mufīd Arabic vol. 2 p. 91","https://ablibrary.net/book_content/b/4068/91?lang=ar","The earlier documented reading similarly gives prayer and forgiveness as the purpose of the request. The later narrative of companions includes a distinct attributed recollection."),
  limit:"Agreement across chronicle texts may reflect shared transmission; the selected history passages have no separately established individual grade. Arabic pages were not successfully reopened in this review.",
  test:"Distinguish the stated purpose of worship from a later devotional interpretation. Seek independent preservation of the relevant words."
 },
 "kufa-court":{
  verse:"33:33",quran:"The Household passage is a related moral context; it names no speaker at the court after Karbala.",
  sunni:s("Ṣaḥīḥ al-Bukhārī · 3748 · Anas ibn Mālik","bukhari:3748","Anas recalls al-Ḥusayn's resemblance to the Prophet in the aftermath before Ibn Ziyād."),
  shia:report("Al-Mufīd · Al-Irshād · Dār al-Mufīd Arabic vol. 2 pp. 114–115","https://ablibrary.net/book_content/b/4068/114?lang=ar","The previously documented account names Zayd ibn Arqam and attributes a protest to him; the Arabic page was not successfully reopened in this review."),
  limit:"Different named speakers and remembered remarks cannot be combined into one quotation. They may be separate recollections or related versions; dependence remains unresolved.",
  test:"Compare named witnesses and exact propositions rather than merging accounts. An earlier independent route documenting the remarks would materially clarify the comparison."
 },
 "wudu-feet":{
  verse:"5:6",quran:"The verse joins washing and wiping to different parts of the body; the case of the feet and its syntactic attachment are debated. The final clause gives purification, not difficulty, as the purpose.",
  sunni:s("Ṣaḥīḥ al-Bukhārī · 159 · Ḥumrān from ʿUthmān","bukhari:159","Ḥumrān describes ʿUthmān demonstrating ablution and washing the feet, then relating the Prophet's practice. Ibn Kathīr's commentary also adduces reports of incomplete washing."),
  shia:t("Al-Kāfī · 3/1/19/8 · Zurārah; Mirʾāt 3/104","3/1/19/8","Zurārah transmits a statement requiring wiping rather than substituting washing as the obligation. The named Imam is implicit in the displayed Arabic; al-Majlisī grades it ḥasan, al-Behbūdī ṣaḥīḥ."),
  limit:"These are different report routes, not alternate translations of one testimony. The Sunni report establishes a contrary practice; the Twelver report supplies an explicit rule. Neither alone settles the grammar of every recitation.",
  test:"Compare the verse's two verbs, the attachment of the feet and the documented bare-foot practices. What evidence would show whether the washing or wiping was intended as the obligatory act?"
 },
 "combined-prayers":{
  verse:"17:78",quran:"The verse sets a span from the sun's decline to the darkness of night and singles out dawn recitation. Both cited commentaries relate the passage to five prayers; exact practice requires additional evidence.",
  sunni:s("Ṣaḥīḥ Muslim · 705d · Ibn ʿAbbās via Saʿīd ibn Jubayr","muslim:705d","The account reports combining in Medina without fear or rainfall. Wakīʿ and Abū Muʿāwiyah's branches converge at al-Aʿmash and ultimately Ibn ʿAbbās, who explains the aim as avoiding hardship."),
  shia:t("Al-Kāfī · 3/4/9/1 · Zurārah from al-Ṣādiq; Mirʾāt 15/51","3/4/9/1","Al-Ṣādiq attributes combined congregational prayers without an exceptional cause to the Prophet and explains the purpose as greater latitude. Al-Majlisī grades this route muwaththaq; al-Behbūdī did not select it."),
  limit:"The reports converge on a practice without the exceptional causes mentioned, through different named routes. A permission and an everyday obligation are different propositions; neither excerpt abolishes five distinct prayers.",
  test:"Compare the wording about causes, the speaker supplying each explanation and the timings. What additional evidence would determine whether combination is occasional or ordinarily permissible?"
 },
 "fasting-dawn":{
  verse:"2:187",quran:"The verse gives dawn and nightfall as the temporal limits. The phrase about distinguishable threads is qualified by dawn in the present text.",
  sunni:s("Ṣaḥīḥ al-Bukhārī · 1916 · ʿAdī ibn Ḥātim via al-Shaʿbī","bukhari:1916","ʿAdī recalls trying to distinguish physical cords; the Prophet's explanation treats the contrast as night and approaching daylight. The testimony is about the interpretation of the phrase."),
  shia:report("Nūr al-Qurʾān · Thaqalayn · 2:187, The Dawn","https://thaqalayn.com/quran/2/187","The commentary distinguishes the early, vertically appearing light from the later spreading light on the horizon. It also retells ʿAdī's story, citing Majmaʿ al-Bayān vol. 2 p. 281, not another eyewitness."),
  limit:"The common ʿAdī incident cannot be counted twice as independent historical confirmation. The direct commentary explains the passage, not an independently graded additional report. Exact local timetables require a separate astronomical and juristic inquiry.",
  test:"Compare the qualifying phrase about dawn, the single remembered incident and the commentary's horizon description. Identify which question requires astronomical evidence rather than another retelling."
 },
 "mahdi-lineage":{
  verse:"33:33",quran:"The purification clause concerns the Household. It supplies neither a birth record nor a genealogy of the Mahdi. The association here is editorial context.",
  sunni:s("Sunan Abī Dāwūd · 4284, book 38 no. 6 · Umm Salamah","abudawud/38/6","Umm Salamah transmits a prediction linking the Mahdi with Fāṭimah's descendants. Al-Albānī grades the report ṣaḥīḥ in this edition; the prediction does not state his father's identity."),
  shia:t("Al-Kāfī · 1/4/126/1 · al-Jawād via Abū Hāshim; Mirʾāt 6/203","1/4/126/1","Al-Jawād is the attributed narrator of a recognition account that lists successors and ends with an unnamed son of al-Ḥasan. Al-Majlisī grades the route ṣaḥīḥ; al-Behbūdī did not select it."),
  limit:"The descent claim is compatible with the Twelver line but is broader than it. The latter account supplies the distinctive designation within its own tradition, not an independent Sunni identification.",
  test:"Map the two genealogical propositions separately. Which evidence would uniquely identify the promised descendant rather than only establish descent from the Household?"
 },
 "mahdi-name":{
  verse:"33:5",quran:"The instruction on naming people by their fathers concerns attribution of parentage, not the future redeemer. This is a related interpretive context.",
  sunni:s("Sunan Abī Dāwūd · 4282 · Ibn Masʿūd via Zirr and ʿĀṣim","abudawud:4282","The compiler preserves versions including a father's-name formula, while Sufyān's wording specifies the man's matching name; the compiler aligns ʿUmar and Abū Bakr's wording with Sufyān. Al-Albānī grades the entry ḥasan ṣaḥīḥ."),
  shia:t("Al-Kāfī · 1/4/126/1 · al-Jawād via Abū Hāshim; Mirʾāt 6/203","1/4/126/1","The final figure is described by descent from al-Ḥasan without giving his personal name. This is not a variant Arabic wording of Abū Dāwūd's report."),
  limit:"The father's-name wording is a real counterpoint to the Twelver identification; the compiler preserves variation rather than uniform wording. All recorded Sunni branches here converge at ʿĀṣim, not multiple Companion witnesses.",
  test:"Compare the compiler's explicit version labels with the genealogy in the Twelver account. Collate early manuscripts and other routes before judging the status of the longer wording."
 },
 "absence-birth":{
  verse:"28:5",quran:"The divine promise to the oppressed follows the narrative of Pharaoh and the Israelites. Application to al-Qāʾim is an exegetical analogy, not an explicit birth notice.",
  sunni:s("Sunan Abī Dāwūd · 4284 · Umm Salamah; al-Albānī","abudawud/38/6","The prediction about descent from Fāṭimah does not specify an occultation or establish that a particular person was already born at the time of transmission."),
  shia:t("Al-Kāfī · 1/4/80/5 · Zurārah from al-Ṣādiq; Mirʾāt 4/39","1/4/80/5","This account anticipates dispute over the birth and attributes a prayer for recognition to al-Ṣādiq. Al-Majlisī grades the route majhūl; al-Behbūdī did not select it. Report 1 anticipates an absence but has a separate uncertain or weak grade."),
  limit:"The attributed anticipation of disagreement is not itself an independently dated birth record. Different routes and grades do not combine into a uniform authentication; the Sunni prediction does not resolve the historical question.",
  test:"Seek dated testimony of the birth and independent preservation of the earlier predictions. Distinguish the theological expectation, a disputed historical identification and confidence in a particular route."
 },
 "household-heirs":{
  verse:"33:6",quran:"The verse names the Prophet's wives as mothers of the believers and assigns priority to blood relations in God's decree. It does not list those forbidden to receive charity or name the successors.",
  sunni:s("Ṣaḥīḥ Muslim · 2408a, book 44 · Zayd ibn Arqam via Yazīd ibn Ḥayyān","muslim:2408a","Zayd distinguishes wives' family membership from the relatives subject to a charity restriction. He identifies several families, not only the figures gathered under the cloak. These are his answers to later questions, distinct from the sermon."),
  shia:t("Al-Kāfī · 1/4/64/1 · Abū Baṣīr; Mirʾāt 3/213","1/4/64/1","The explanation attributed to al-Ṣādiq applies the kinship clause to the transfer of authority after al-Ḥusayn. Al-Majlisī grades both routes ṣaḥīḥ; they converge at Abū Baṣīr. This is an attributed interpretation, not merely a definition of recipients of charity."),
  limit:"A relation can determine one legal right without defining every use of the Household. The later questions to Zayd and the report attributed to al-Ṣādiq address different propositions. Muslim 2408d also phrases Zayd's answer differently.",
  test:"List the family groups in Zayd's explanation, then identify exactly which clause al-Ṣādiq invokes and for what purpose. What additional evidence would establish that the categories have identical boundaries?"
 },
 "context-19-6":{
  verse:"19:6",quran:"Zakariyyā asks for an heir connected with the house of Yaʿqūb. Neither the request nor the narrative directly identifies the contents of the estate or mentions Fadak.",
  sunni:s("Sunan Abī Dāwūd · 3641, book 26, report 1 · Abū al-Dardāʾ; al-Albānī","abudawud:3641","The report in the knowledge chapter presents scholars as inheriting prophetic knowledge rather than money. It comes through Kathīr ibn Qays from Abū al-Dardāʾ; the displayed al-Albānī grade is ṣaḥīḥ."),
  shia:t("Al-Kāfī · 1/2/2/2 · Abū al-Bakhtarī from al-Ṣādiq; Mirʾāt 1/103","1/2/2/2","The report likewise describes scholarly inheritance through the prophets' teachings, adding a concern for the reliability of knowledge. Al-Majlisī grades it ḍaʿīf; al-Behbūdī did not select it."),
  limit:"The parallel educational maxims have different lower transmitters and different grading attributions. They are not two eyewitness accounts of a dispute over a specific estate. The direct commentaries differ in their application of inheritance to property and knowledge.",
  test:"Compare the subject of each maxim with the Quranic request for an heir. An explicit early application to a particular estate would address a distinct legal inference; do not make the educational setting do that work alone."
 },
 fadak:{
  verse:"27:16",quran:"Solomon succeeds David; the passage immediately mentions knowledge and communication with birds. Neither the inheritance verb nor the narrative names Fadak or specifies a gift by the Prophet Muhammad.",
  sunni:s("Ṣaḥīḥ al-Bukhārī · 4240–41, book 64, report 278 · ʿĀʾishah via ʿUrwah","bukhari:4240","The report relates Fāṭimah's claim for inherited property and Abū Bakr's refusal based on an attributed prophetic estate rule. It also records a dispute and a later reconciliation with ʿAlī. Collection attribution is not a new assessment of every historical detail."),
  shia:t("Al-Kāfī · 1/4/130/5 · ʿAlī ibn Asbāṭ, attributed exchange of al-Kāẓim with al-Mahdī; Mirʾāt 6/267","1/4/130/5","The later account presents Fadak as a gift before the Prophet's death, invoking 17:26, witnesses and earlier possession. The route includes an uncertain intermediary; al-Majlisī labels it majhūl, and al-Behbūdī did not select it."),
  limit:"These are not two versions of the same event. A valid gift during life would raise a different property question from inheritance after death; a reported refusal does not independently demonstrate that a gift occurred or failed. Ibn Kathīr and Nūr also read Solomon's inheritance differently.",
  test:"Separate the claimed title, the date of acquisition, possession and the estate rule. An independently dated record of the gift or an explicit contrary title record could materially change the conclusion."
 },
 "khums-gains":{
  verse:"8:41",quran:"The allocation of a fifth is set within a passage recalling the encounter at Badr. The breadth of the acquisition expression and the intended scope of the allocation must be examined separately.",
  sunni:s("Ṣaḥīḥ al-Bukhārī · 53, book 2, chapter 40 · Ibn ʿAbbās via Abū Jamrah","bukhari:53","The delegation of ʿAbd al-Qays receives an instruction to give a fifth of the spoils alongside other obligations. The Arabic names maghnam, not a computation of annual trade profit. This is a collection attribution."),
  shia:t("Al-Kāfī · 1/4/130/12 · Aḥmad ibn Muḥammad ibn ʿĪsā ibn Yazīd; Mirʾāt 6/273","1/4/130/12","The attributed written reply defines benefit to include profit from trade, cultivation after expenses and gifts. The recipient of the question is not named in the displayed wording; al-Majlisī grades the record majhūl, and al-Behbūdī did not select it."),
  limit:"The delegation report does not settle the extension to ordinary income, and the later letter is evidence of a distinct interpretation with a transmission gap. A broader definition of gain need not alone establish the full method of assessing khums.",
  test:"Distinguish the verse's setting, the report's wording about spoils and the later definition of benefit. Seek an expressly applicable, separately graded early instruction on non-war gains before extending the legal rule."
 },
 "dry-ablution":{
  checked:"2 January 2027",verse:"4:43",quran:"The verse permits clean earth for purification in the stated conditions and names the face and hands. Its wording does not describe every motion or settle the extent of the hands.",
  sunni:report("Ṣaḥīḥ al-Bukhārī · 338 · ʿAmmār via ʿAbd al-Raḥmān ibn Abzā","https://sunnah.com/bukhari:338","The attributed demonstration for ʿAmmār uses the face and hands; the collector presents this as a prophetic response to a purification question. This is collection attribution, not a newly assigned grade."),
  shia:report("Al-Kāfī · 3/1/40/1 · Zurārah; Mirʾāt 13/171; Ṣaḥīḥ al-Kāfī 1/205","https://thaqalayn.com/hadith/3/1/40/1","The demonstration attributed to al-Bāqir specifies his forehead and hands once. Two collection-side routes converge at Aḥmad ibn Muḥammad ibn Abī Naṣr before Ibn Bukayr and Zurārah. Al-Majlisī gives ḥasan or muwaththaq; al-Behbūdī ṣaḥīḥ."),
  limit:"The witnesses describe distinct attributed demonstrations, not identical wording or independent witnesses of the very same lesson. Neither report alone settles every detail of the practice.",
  test:"Compare the Arabic terms for face, forehead and hands in the respective locators. Which further report would settle the boundary of wiping rather than merely repeat the general permission?"
 },
 "travel-prayer":{
  checked:"2 January 2027",verse:"4:101",quran:"The verse links travel and fear in its permission to shorten prayer; read the subsequent instructions for prayer in danger before inferring the rule for safe travel.",
  sunni:report("Ṣaḥīḥ Muslim · 686a · Yaʿlā ibn Umayyah from ʿUmar","https://sunnah.com/muslim:686a","The Arabic identifies Yaʿlā (the English display says Yahya). He asks ʿUmar about shortening despite safety; ʿUmar attributes to the Prophet an answer treating it as a concession from God. Collection attribution."),
  shia:report("Tahdhīb al-Aḥkām · 43/2/7/12 · Zurārah; al-Ghaffārī 3/334","https://thaqalayn.com/hadith/43/2/7/12","Zurārah asks al-Bāqir about prayer during fear and during travel. The attributed answer includes both, with stronger grounds in fear. Al-Ghaffārī grades ṣaḥīḥ; al-Behbūdī did not select this report."),
  limit:"Both materials bear on shortening without fear, but they answer different questions and do not have a shared transmitter here. An allowed concession does not by itself establish whether shortening is obligatory.",
  test:"Identify which claim concerns eligibility in safety and which concerns obligation. Look for an expressly graded report addressing the latter rather than assume the ordinary meaning of concession settles it."
 },
 "food-scripture":{
  checked:"2 January 2027",verse:"5:5",quran:"The verse grants reciprocal permissibility of the food of the People of the Book. Read this alongside the prohibitions in 5:3; the scope of the food term is the issue.",
  sunni:report("Ibn Kathīr · Quran.com English abridgement · 5:5, food section","https://quran.com/5:5/tafsirs/en-tafisr-ibn-kathir","The commentary interprets the food term as their slaughtered animals and lists earlier authorities for that interpretation. Its statement of consensus is the author's claim, not an individual grade or proof of every circumstance."),
  shia:report("Al-Kāfī · 6/5/16/2 · Samāʿa; Mirʾāt 22/60","https://thaqalayn.com/hadith/6/5/16/2","Samāʿa asks al-Ṣādiq about permissible food and the attributed answer specifies grains. The chain includes Muḥammad ibn Sinān and ʿAmmār ibn Marwān. Al-Majlisī grades weak by the prevalent view; al-Behbūdī did not select it."),
  limit:"These are different interpretive propositions: a commentary's cited opinions and a particular, disputed-grade report. They cannot independently establish the absence of all restrictions or the validity of every slaughter method.",
  test:"Set the claimed definition of food beside the other restrictions in 5:3. Seek a separately graded report explicitly addressing meat from the People of the Book before treating either definition as exhaustive."
 },
 "divorce-home":{
  checked:"2 January 2027",verse:"65:1",quran:"The verse regulates divorce and its waiting period, including the instruction about residence and its stated exception. The application to different types of divorce requires separate examination.",
  sunni:report("Ṣaḥīḥ Muslim · 1480a · Book 18, report 45 · Fāṭimah bint Qays","https://sunnah.com/muslim/18/45","Fāṭimah bint Qays's account concerns an irrevocable divorce, no maintenance and a different place of residence. It is a particular case in the collection, not a general ruling about every divorce."),
  shia:report("Al-Kāfī · 6/2/28/5 · Saʿd ibn Abī Khalaf; Mirʾāt 21/154","https://thaqalayn.com/hadith/6/2/28/5","The answer attributed to Mūsā al-Kāẓim distinguishes the irrevocable case from the revocable waiting period and directly discusses the residence words of 65:1. Al-Majlisī grades ṣaḥīḥ; al-Behbūdī did not select it."),
  limit:"The two different witnesses converge on the importance of the type of divorce; neither licenses ignoring the verse's instruction in a revocable case. Their reports do not exhaust all legal conditions or competing opinions.",
  test:"Identify the precise scope of each witness before comparing maintenance and residence. What report or legal reasoning would extend or limit this case to a different type of divorce?"
 },
 "oath-expiation":{
  checked:"2 January 2027",verse:"5:89",quran:"The verse distinguishes inadvertent speech from deliberate oaths. It names feeding, clothing or historical emancipation and a conditional three-day fast when unable to fulfill the alternatives.",
  sunni:report("Ibn Kathīr · KSU Arabic digital tafsir · 5:89","https://quran.ksu.edu.sa/tafseer/katheer/sura5-aya89.html","The commentary distinguishes intentional from unintentional speech and records multiple explanations of the ordinary food provision, including opinions on quantity. These are exegetical and juristic discussions, not a single eyewitness report."),
  shia:report("Al-Kāfī · 7/7/16/8 · Abū Ḥamza al-Thumālī; Mirʾāt 24/339","https://thaqalayn.com/hadith/7/7/16/8","The answer attributed to al-Ṣādiq specifies a measure of food, historical emancipation and the consecutive-day fallback if unable. It omits clothing. Al-Majlisī grades ṣaḥīḥ; the digital entry records al-Behbūdī did not select it (لم يخرجه)."),
  limit:"The report's shorter list is not a textual variant of the Quran and cannot remove a written alternative. The precise quantity or consecutiveness requires separate legal evidence; nonselection is not an individual weak grade.",
  test:"Locate the alternatives and the conditional clause in the Quran, then compare the report's omissions and additions. What evidence would decide the legal application without treating a report as changed scripture?"
 },
 "uhud-pardon":{
  checked:"2 January 2027",verse:"3:155",quran:"The verse acknowledges a lapse in the community, connects it with prior conduct and states forgiveness. It does not enumerate the people covered or grant a general exemption from later accountability.",
  sunni:report("Ṣaḥīḥ al-Bukhārī · 3698 · ʿUthmān ibn Mawhab from Ibn ʿUmar","https://sunnah.com/bukhari:3698","In an exchange concerning ʿUthmān, Ibn ʿUmar acknowledges a lapse and invokes divine pardon. He separates other questions about ʿUthmān's conduct rather than deriving a single verdict from all of them. Collection attribution."),
  shia:report("Nūr al-Qurʾān · Al-Islam.org · vol. 3 §16, 3:155 and explanations","https://al-islam.org/enlightening-commentary-light-holy-quran-vol-3/section-16-surah-aal-imran-verses-149-155-delinquency-dread-some-muslims-battle-uhud","The commentary distinguishes those forgiven from other moral categories and draws lessons concerning repentance. It notes disagreement over historical identifications; its categories are exposition rather than a separately graded named eyewitness report."),
  limit:"Forgiveness of a described lapse and evaluation of other acts are distinct propositions. The commentary and Ibn ʿUmar's response do not furnish an agreed exhaustive roster, or guarantee either praise or blame for all subsequent conduct.",
  test:"Read the reason and the pardon together. What named, independently sourced evidence would be needed to tie a separate act by an individual to this pardon?"
 },
 "hidden-hypocrisy":{
  checked:"2 January 2027",verse:"9:101",quran:"The verse describes concealed hypocrisy among certain people around and within Medina and contrasts God's knowledge with what the Messenger does not know. It does not name the individuals.",
  sunni:report("Ibn Kathīr · KSU Arabic digital tafsir · 9:101","https://quran.ksu.edu.sa/tafseer/katheer/sura9-aya101.html","Ibn Kathīr distinguishes discerning signs and particular revelations from knowing every individual. His cited Qatāda explanation warns against people presuming to allocate others to salvation or punishment."),
  shia:report("Nūr al-Qurʾān · Thaqalayn digital commentary · 9:101","https://thaqalayn.com/quran/9/101","The commentary distinguishes the Prophet's ordinary knowledge from knowledge supplied by God through revelation. It calls attention to persistent hypocrisy without giving a comprehensive list of names."),
  limit:"Both commentaries explain the same revealed words; they are not independent witnesses identifying hidden individuals. Selective divine disclosure does not follow as evidence that a particular unnamed person was hypocritical.",
  test:"Compare 9:101 and 47:30. Distinguish a possible indication, an explicit report of identification and a later inference about a person's hidden belief."
 },
 "later-believers":{
  checked:"2 January 2027",verse:"59:10",quran:"The prayer asks forgiveness for earlier believers and freedom from malice toward believers. Read it with 59:8–9 and distinguish its ethical scope from the preceding distribution context.",
  sunni:report("Ibn Kathīr · KSU Arabic digital tafsir · 59:10","https://quran.ksu.edu.sa/tafseer/katheer/sura59-aya10.html","Ibn Kathīr treats the later followers as the third category in the distribution discussion and describes following good examples; he cites 9:100 and records Mālik's restrictive legal inference and an attributed response from ʿĀʾishah."),
  shia:report("Al-Ṣaḥīfah al-Sajjādiyyah · supplication 4, §§3 onward · Chittick translation","https://al-islam.org/sahifa-al-kamilah-al-sajjadiyya-imam-ali-zayn-al-abidin/4-blessing-upon-attesters-messengers","The supplication attributed to al-Sajjād praises the companions who fulfilled the demands of companionship and prays for faithful followers. This is a devotional witness with explicit qualifications, not a historical eyewitness survey of each companion."),
  limit:"The prayer commends faith and faithful conduct. The tafsir's legal inference and the supplication's qualified praise are different kinds of evidence; neither establishes an exhaustive verdict on each individual.",
  test:"Locate the qualifications in 59:10, the commentary's application and the supplication's wording. What new historical evidence about a particular act would be needed to judge that act separately?"
 },
 "hatib-letter":{
  checked:"2 January 2027",verse:"60:1",quran:"The opening verse prohibits the forbidden relationship with hostile persecutors; 60:8 distinguishes those who do not engage in persecution. The identity and explanation of a particular person come from reports.",
  sunni:report("Ṣaḥīḥ al-Bukhārī · 4890 · ʿUbayd Allāh ibn Abī Rāfiʿ from ʿAlī","https://sunnah.com/bukhari:4890","ʿAlī's transmitted account records Ḥāṭib's stated concern for his family and denial of disbelief, and the Prophet's acceptance of that explanation. Sufyān's closing comment distinguishes the transmitted account from the verse citation as circulated."),
  shia:report("Nūr al-Qurʾān · Thaqalayn digital commentary · 60:1, occasion of revelation","https://thaqalayn.com/quran/60/1","The commentary, using al-Ṭabrisī's Majmaʿ al-Bayān narrative, connects the verse with Ḥāṭib and repeats the explanation concerning his family and the accepted excuse. It adds narrative particulars; it is later exegesis, not a new eyewitness chain."),
  limit:"The reports are relevant to a specific explanation and ethical distinction; the common narrative does not establish independence for every detail. Neither a wrongful act nor a past merit alone identifies the hidden belief of every individual.",
  test:"Compare the exact placement of the verse citation with the commentary's occasion claim, then distinguish the stated explanation from an inference about inward belief."
 },
 "slander-burden":{
  checked:"2 January 2027",verse:"24:11",quran:"Verses 24:11–19 condemn circulating slander, assign individual responsibility and require evidence. Neither the name of the accused nor the details of a particular historical account are given in this verse.",
  sunni:report("Ṣaḥīḥ al-Bukhārī · 4750 · ʿĀʾishah, Tafsīr of al-Nūr","https://sunnah.com/bukhari:4750","The account attributes a recollection of a false accusation and vindication to ʿĀʾishah. The compiler's chapter connects it with 24:12–13. This is collection attribution; the account is not proof of a different allegation."),
  shia:report("Al-Kāfī · 2/1/148/2 · Ibn Abī ʿUmayr; Mirʾāt digital 0/429","https://thaqalayn.com/hadith/2/1/148/2","The warning attributed to al-Ṣādiq applies 24:19 to broadcasting harmful information even when directly perceived. Ibn Abī ʿUmayr transmits through an unnamed associate. Al-Majlisī gives ḥasan ka-l-ṣaḥīḥ; al-Behbūdī did not select it. The digital volume 0 requires print collation."),
  limit:"A moral instruction about circulating harmful information is not a second eyewitness account of the earlier accusation. The chain gap and edition anomaly should remain visible; neither report warrants repeating an unsupported accusation.",
  test:"Separate the historical account, the standard of evidence in the verse and the general warning in the later report. Ask which would actually substantiate a claim about an individual."
 },
 "earth-inheritance":{
  checked:"2 January 2027",verse:"21:105",quran:"The verse promises inheritance to God's righteous servants and refers to Zabūr following the Reminder. It does not name the future leader or define precisely where the inheritance is realized.",
  sunni:report("Ibn Kathīr · KSU Arabic digital tafsir · 21:105","https://quran.ksu.edu.sa/tafseer/katheer/sura21-aya105.html","Ibn Kathīr discusses inheritance in this world and the next, reports alternative explanations of Zabūr and the Reminder, and cites authorities who interpret the earth as Paradise."),
  shia:report("Nūr al-Qurʾān · Al-Islam.org · vol. 10 §7, 21:105, Mahdi paragraphs","https://al-islam.org/enlightening-commentary-light-holy-quran-vol-10/section-7-righteous-shall-inherit-earth","The commentary reports from Majmaʿ al-Bayān an interpretation attributed to al-Bāqir that applies the righteous servants to followers of the Mahdi. Its accompanying shared Sunni and Twelver Mahdi traditions are not all individually graded in this passage."),
  limit:"A particular application can fit a broader promise, but neither the verse nor repetition of the promise establishes a specific identity or time. The two commentaries are interpretations, not independent witnesses of a future event.",
  test:"Compare the alternatives for earth and for the preceding scriptures. What separately verified report would connect the promise to an identified leader without excluding the broader reading?"
 },
 "religion-promise":{
  checked:"2 January 2027",verse:"9:33",quran:"The verse states the purpose of sending the Messenger with guidance and true religion. The completion of that promise and its relationship to a future person are interpretive questions.",
  sunni:report("Sunan Abī Dāwūd · 4284 · Book 38, report 6 · Umm Salamah","https://sunnah.com/abudawud/38/6","Through Saʿīd ibn al-Musayyab from Umm Salamah, the report attributes descent of the Mahdi from Fāṭimah to the Prophet. The digital entry gives al-Albānī's ṣaḥīḥ grade. It does not quote 9:33."),
  shia:report("Kamāl al-Dīn · 39/2/55/16 · Abū Baṣīr from al-Ṣādiq","https://thaqalayn.com/hadith/39/2/55/16","The report cites 9:33 and attributes to al-Ṣādiq an interpretation whose realization is associated with the Qāʾim's emergence. The route includes ʿAlī ibn Abī Ḥamzah before Abū Baṣīr; no individual named grade is displayed."),
  limit:"The lineage report and the exegetical attribution support different propositions; one is not a second witness to the words of the other. Neither the shared theme nor the verse identifies a particular date or proves the contested birth history.",
  test:"Test separately the lineage claim and the interpretation of when the promise is realized. Seek a source expressly linking the two with a named, examinable route."
 },
 "selective-return":{
  checked:"2 January 2027",verse:"27:83",quran:"The verse describes a gathering of a group from each community that denied the signs. Compare the universal gathering described in 18:47 and the questioning in the next verse.",
  sunni:report("Ibn Kathīr · KSU Arabic digital tafsir · 27:83","https://quran.ksu.edu.sa/tafseer/katheer/sura27-aya83.html","The author places the gathering within the day of resurrection and understands a group from each people as groups of deniers assembled for questioning. He does not infer a separate worldly return."),
  shia:report("Nūr al-Qurʾān · Al-Islam.org · vol. 13 §7, 27:83, rajʿah discussion","https://al-islam.org/enlightening-commentary-light-holy-quran-vol-13/section-7-coming-day-judgment","The commentary uses the distinction between a subset here and the universal gathering in 18:47 to argue for a return before resurrection. It also notes a minority interpretive view of return as renewed government."),
  limit:"The same Quranic distinction permits rival chronological readings: groups within the general resurrection or a separate gathering before it. Neither commentary is an eyewitness; the verse does not enumerate returned individuals.",
  test:"Read 27:83–85 and 18:47 together. Which further textual or separately graded report would establish that the subgroup must be gathered on a different occasion?"
 },
 "jesus-death":{
  checked:"2 January 2027",verse:"4:159",quran:"The verse refers to belief before a death and to Jesus's testimony on the day of resurrection. The antecedent of the possessive expression is disputed and cannot be chosen simply from its translation.",
  sunni:report("Ṣaḥīḥ al-Bukhārī · 3448 · Abū Hurayrah via Saʿīd ibn al-Musayyab","https://sunnah.com/bukhari:3448","The prophetic report predicts Jesus's descent. The Arabic then explicitly assigns the invitation to recite 4:159 to Abū Hurayrah, not to the quoted prophetic speech. Collection attribution."),
  shia:report("Al-Ghaybah (al-Ṭūsī) · 27/1/30/6 · report 154, Abū Saʿīd al-Khudrī","https://thaqalayn.com/hadith/27/1/30/6","The abridged narrative attributed to the Prophet addresses Fāṭimah and links prayer by Jesus to a household Mahdi identified with the Husaynid line. Its opening refers to a preceding chain and lists a continuation via Abū Hārūn al-ʿAbdī; no individual grade is displayed."),
  limit:"Abū Hurayrah's verse citation and the other report of prayer are different evidence. Even if both descent traditions are established, neither alone decides every reading of whose death the verse mentions.",
  test:"Read the pronoun within 4:157–159 and mark exactly where Abū Hurayrah's comment begins. What direct exegetical report would settle the antecedent independently of a descent prediction?"
 },
 "jesus-sign":{
  checked:"2 January 2027",verse:"43:61",quran:"Within the Jesus passage the verse connects a sign or knowledge with the Hour, with the precise referent debated. It does not name the leader of a prayer.",
  sunni:report("Ṣaḥīḥ Muslim · 156 · Jābir ibn ʿAbd Allāh via Abū al-Zubayr","https://sunnah.com/muslim:156","The account attributes Jesus's descent and refusal to lead prayer to the Prophet; the commander is unnamed. Three upper routes converge at Ḥajjāj ibn Muḥammad before Ibn Jurayj and Abū al-Zubayr. Collection attribution."),
  shia:report("ʿUyūn Akhbār al-Riḍā · 12/1/16/1 · vol. 2, 46-1 · al-Ḥasan ibn al-Jahm","https://thaqalayn.com/hadith/12/1/16/1","In the attributed dialogue with al-Maʾmūn, al-Riḍā identifies the leader as the Mahdi from his progeny and Jesus as praying behind him. The surrounding discussion rejects deification of prophets and Imams. No named individual grade is shown."),
  limit:"The broader prayer motif and the specific identity claim occur in distinct transmissions. Neither report directly quotes 43:61, and the unnamed commander cannot be silently supplied with the later report's name or lineage.",
  test:"Distinguish the verse's referent, the unnamed commander in Muslim and the specific attribution in ʿUyūn. Identify what further independent evidence would connect the verse to that particular person."
 },
  "infallibility": {
    "checked": "2 January 2027",
    "verse": "53:3",
    "quran": "The negation of speech from desire follows the denial that the addressee's companion went astray; 53:4 then identifies revelation.",
    "sunni": {
      "label": "Sunan Abī Dāwūd · 3646 · ʿAbd Allāh ibn ʿAmr; al-Albānī ṣaḥīḥ",
      "url": "https://sunnah.com/abudawud:3646",
      "observation": "The report recounts concern about recording Muhammad's speech in anger and pleasure, followed by his permission to write. Ibn Kathīr also includes the account in his 53:1–4 discussion; that citation is not a new transmission."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn digital · 53:3–4",
      "url": "https://thaqalayn.com/quran/53/3",
      "observation": "The commentary extends the defense against private desire to statements and decisions concerning ʿAlī, citing reports associated with his succession and Ghadīr. Those reports are presented within the commentary, not authenticated here."
    },
    "limit": "The report concerns truthful speech in the context of recording it; the commentary argues for wider protection. Neither supports treating every later attribution as genuine or equating human technical advice with revealed legislation.",
    "test": "Read 53:1–4, then classify recited revelation, recorded teaching and ordinary expertise (Muslim 2363) separately. What establishes that a particular report belongs to the protected class?"
  },
  "context-53-4": {
    "checked": "2 January 2027",
    "verse": "53:4",
    "quran": "The emphatic restriction in 53:4 follows 53:3; the antecedent of the pronoun and the kind of speech under discussion must be read together.",
    "sunni": {
      "label": "Ibn Kathīr · Quran.com English abridgement · 53:1–4",
      "url": "https://quran.com/53:4/tafsirs/en-tafisr-ibn-kathir",
      "observation": "The grouped explanation treats the verse as assurance that the commanded communication reaches people without alteration; it also cites the writing report of ʿAbd Allāh ibn ʿAmr and an answer about intercession."
    },
    "shia": {
      "label": "Al-Kāfī · 1/4/52/1 · Abū Isḥāq al-Naḥwī from al-Ṣādiq",
      "url": "https://thaqalayn.com/hadith/1/4/52/1",
      "observation": "The attribution advances a distinct argument about entrusting religious matters to the Messenger and then ʿAlī and the Imams; the report cites 59:7 and 4:80. Its similar second route converges at ʿĀṣim ibn Ḥumayd and Abū Isḥāq. Al-Behbūdī did not select it; no individual weak grade follows from that."
    },
    "limit": "The pronoun is not a list of future interpreters. Nūr's wider application at 53:3–4 and the Kāfī attribution are arguments of scope, not a second Quran text or proof of each Imam's particular statements.",
    "test": "Mark the referent of the pronoun, the two distinct Quran citations in Kāfī, and the conclusion about delegation. Which step still needs an independently traceable report?"
  },
  "context-69-44": {
    "checked": "2 January 2027",
    "verse": "69:44",
    "quran": "Read 69:43–47 as a conditional defense of revelation: the consequence depends on a hypothetical false attribution.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 69:44",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura69-aya44.html",
      "observation": "The explanation rejects the opponents' allegation that Muhammad added to, diminished or invented the message and attributed it to God. The condition describes what would happen if that allegation were true."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn digital · 69:44–47",
      "url": "https://thaqalayn.com/quran/69/44",
      "observation": "The commentary treats the four linked verses as an argument for the integrity of Quranic revelation and draws a moral lesson for other people who claim to speak for God."
    },
    "limit": "Both interpreters read the same conditional text; agreement does not multiply historical testimony. Neither declares that the threatened condition occurred, nor identifies the reliability of a later transmitter.",
    "test": "Separate the condition from its consequence and the commentators' ethical application. What sort of evidence, distinct from this conditional, would demonstrate that a particular attribution was false?"
  },
  "context-16-44": {
    "checked": "2 January 2027",
    "verse": "16:44",
    "quran": "The verse continues the discussion of earlier messengers and identifies an explanatory purpose for the Reminder sent to Muhammad, alongside people's reflection.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 16:44",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura16-aya44.html",
      "observation": "Ibn Kathīr identifies the Reminder as the Quran and the Prophet as clarifying matters left general or difficult to understand. Readers' reflection is directed toward guidance."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn verse edition · 16:44",
      "url": "https://thaqalayn.com/quran/16/44",
      "observation": "Nūr proposes a distinction between public revelation and divinely given explanatory knowledge particular to the Prophet. Its discussion also gives a broader role to trustworthy expertise, not just recitation."
    },
    "limit": "The shared premise of a teaching function is exegetical agreement, not agreement on every report that claims to preserve that teaching. The verse does not itself settle the identity or authority of all later teachers.",
    "test": "Try applying both interpretations to a general prayer command. What can the Prophet explain, and what independent provenance would establish that a later detailed instruction preserves his explanation?"
  },
  "context-5-99": {
    "checked": "2 January 2027",
    "verse": "5:99",
    "quran": "Between the warning and assurance of 5:98 and the contrast of good and bad in 5:100, 5:99 assigns conveyance to the Messenger and knowledge of concealed matters to God.",
    "sunni": {
      "label": "Ibn Kathīr · Quran.com English abridgement · 5:96–99",
      "url": "https://quran.com/5:99/tafsirs/en-tafisr-ibn-kathir",
      "observation": "The grouped commentary sets the duty of conveying within God's warning and knowledge of what people reveal or hide; it does not supply a named successor in the discussion of this verse."
    },
    "shia": {
      "label": "Al-Kāfī · 1/4/64/4 · al-Bāqir; Mirʾāt 3/250",
      "url": "https://thaqalayn.com/hadith/1/4/64/4",
      "observation": "The account connects 5:55, 5:67 and 5:3 with the declaration about ʿAlī and a duty to explain authority as other religious obligations were explained. The named hearers converge in ʿUmar ibn Udhaynah's report. Al-Majlisī: ḥasan; al-Behbūdī did not select it."
    },
    "limit": "Nūr at 5:98–99 stresses the recipient's responsibility; the separate Kāfī narrative interprets other verses as a particular commission. General conveyance neither rules out a particular commission nor demonstrates the narrative by itself.",
    "test": "Compare the general duty here to the specified charge attributed in Kāfī. Identify exactly which passage the report cites, rather than treating 5:99 as its quoted text."
  },
  "manzilah": {
    "checked": "2 January 2027",
    "verse": "20:29",
    "quran": "Moses asks God for a helper from his family as part of a petition to carry out the mission to Pharaoh; he has not yet named the brother at this point.",
    "sunni": {
      "label": "Ṣaḥīḥ al-Bukhārī · 4416 · Book 64, report 438 · Saʿd via Muṣʿab",
      "url": "https://sunnah.com/bukhari:4416",
      "observation": "The report places the rank analogy in the context of ʿAlī's deputyship on the Tabūk expedition, with prophecy explicitly excepted. The two upper paths named there converge at Shuʿbah."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Al-Islam.org · vol. 9 §2, 20:29–32",
      "url": "https://al-islam.org/enlightening-commentary-light-holy-quran-vol-9/section-2-ministry-moses",
      "observation": "The commentary treats the helper as bearing part of the leader's responsibility and relates this petition to the rank report. It argues a broader significance for ʿAlī rather than merely a word-for-word comparison."
    },
    "limit": "The historical analogy and Moses's revealed prayer are different texts. Nūr cites the rank tradition; its reuse does not establish another eyewitness. The analogy can support a wider office but its duration and extent need independent evidence.",
    "test": "From 20:29 alone, identify who chooses the assistant and what task he will assist. Then test how much the reported Tabūk appointment adds beyond this analogy."
  },
  "context-20-30": {
    "checked": "2 January 2027",
    "verse": "20:30",
    "quran": "20:30 identifies Aaron as Moses's brother, the person requested in 20:29; it is a named relationship in that earlier narrative, not a name for a later Imam.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 20:30",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura20-aya30.html",
      "observation": "Ibn Kathīr explains the petition as assistance by Moses's brother and cites attributed comments by Ibn ʿAbbās and ʿĀʾishah about his prophethood and its benefit to Moses."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Al-Islam.org · vol. 9 §2, 20:29–32",
      "url": "https://al-islam.org/enlightening-commentary-light-holy-quran-vol-9/section-2-ministry-moses",
      "observation": "Nūr distinguishes Aaron's being a relative from his being an appointed messenger who follows Moses as leader. The discussion also states that Aaron died before Moses, which constrains a literal chronological parallel."
    },
    "limit": "Kinship, office and chronological succession are separate propositions. Saʿd's rank report does not make ʿAlī literally Moses's brother or a prophet, and the two tafsirs discuss the same earlier story rather than independent sightings.",
    "test": "Read 20:29–32 and mark the person, relation and task separately. What evidence would show that the analogy transfers a function rather than the whole biography?"
  },
  "context-20-32": {
    "checked": "2 January 2027",
    "verse": "20:32",
    "quran": "20:32 requests participation in Moses's affair, followed by the aim of abundant remembrance in 20:33–35.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 20:32",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura20-aya32.html",
      "observation": "At this verse Ibn Kathīr glosses sharing the affair in terms of sharing consultation. The short entry should be read beside his explanation of Aaron's prophethood at 20:29–30."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Al-Islam.org · vol. 9 §2, 20:29–32",
      "url": "https://al-islam.org/enlightening-commentary-light-holy-quran-vol-9/section-2-ministry-moses",
      "observation": "Nūr reads the partnership as a participation in both the work and messenger rank, with Aaron remaining subordinate to Moses. It later relates this to the distinction from prophethood in the rank report."
    },
    "limit": "Consultation and a shared prophetic mission are not identical roles. Neither interpretation of Aaron's participation alone specifies an office held after another person's death. The rank report expressly excludes one important feature.",
    "test": "Compare the petition with God's answer at 20:36. Which aspect of the requested partnership can still make sense under the non-prophetic exception, and what additional evidence would establish permanent succession?"
  },
  "context-7-142": {
    "checked": "2 January 2027",
    "verse": "7:142",
    "quran": "The forty-night appointment is paired with Moses's instruction to Aaron to act in his place among the people and maintain proper conduct.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 7:142",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura7-aya142.html",
      "observation": "The commentary places Aaron's deputyship before Moses leaves for the mountain and regards the reform instruction as a reminder to an already honored prophet. It separately discusses traditions on the month of the appointment."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn verse edition · 7:142, Tradition of Rank",
      "url": "https://thaqalayn.com/quran/7/142",
      "observation": "Nūr invokes the rank report and distinguishes the Twelver inference of immediate vicegerency for ʿAlī from the temporary setting of Tabūk. It cites other attributed occasions; these require individual source and route checks."
    },
    "limit": "The direct text identifies an appointment during Moses's absence. An extension to lifelong or posthumous authority is a proposition of analogy and transmission, not another Quran clause. Both commentaries share the verse's historical setting.",
    "test": "Identify the temporal boundary and the reform instruction, then compare an analogy confined to that episode with a broader promise. What report independent of that context would distinguish the readings?"
  },
  "aaron-exception": {
    "checked": "2 January 2027",
    "verse": "7:142",
    "quran": "7:142 is the earlier example of deputyship; the exclusion of later prophecy in the rank report is not wording in this verse itself.",
    "sunni": {
      "label": "Ṣaḥīḥ Muslim · 2404a · Saʿd through ʿĀmir; confirmation to Saʿīd",
      "url": "https://sunnah.com/muslim:2404a",
      "observation": "The account gives the rank analogy with the prophecy exception; Saʿīd ibn al-Musayyab relates asking Saʿd directly to confirm the report. Bukhārī 4416 also reaches Saʿd, through Muṣʿab, not a different Companion."
    },
    "shia": {
      "label": "Maʿānī al-Akhbār · 28/1/30/1 · Abū Hārūn al-ʿAbdī from Jābir",
      "url": "https://thaqalayn.com/hadith/28/1/30/1",
      "observation": "The report presents Jābir's answer to a question about the rank saying, explaining succession in life and after death and obligatory obedience. Those are the attributed answer's words, not an extra prophetic clause. No named individual grade is displayed."
    },
    "limit": "The routes reach different named Companions, but the attributed matn and the accompanying interpretation must not be combined. A permanent succession claim needs the provenance of Jābir's explanation and consideration of the specific Tabūk context.",
    "test": "Read the quotation and the words that answer the question as two distinct units. What would remain if the explanatory attribution were unestablished but Saʿd's reported analogy remained?"
  },
  "divine-justice": {
    "checked": "2 January 2027",
    "verse": "4:40",
    "quran": "The verse pairs refusal to wrong anyone even by the smallest measure with multiplication of good and additional reward.",
    "sunni": {
      "label": "Ṣaḥīḥ Muslim · 2577a · Abū Dharr through Abū Idrīs",
      "url": "https://sunnah.com/muslim:2577a",
      "observation": "The report attributes a prohibition of oppression to God and enjoins people not to wrong one another. It concludes with individual accountability for deeds; the wording is transmitted as a divine saying through the Prophet, not Quran text."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn verse edition · 4:40, divine justice",
      "url": "https://thaqalayn.com/quran/4/40",
      "observation": "Nūr interprets the small measure and multiplied reward, arguing that the usual causes of injustice such as need and ignorance do not apply to God. The explanation is a theological inference."
    },
    "limit": "Ibn Kathīr likewise relates the verse to reckoning and divine reward. The distinct report reinforces the principle but is not an alternative wording of 4:40 or proof of a single numerical multiplier for every deed.",
    "test": "Separate a minimum entitlement from a reward beyond it. What additional evidence would justify a claim about the exact arithmetic or final judgment of a particular person?"
  },
  "context-4-135": {
    "checked": "2 January 2027",
    "verse": "4:135",
    "quran": "4:135 requires justice and testimony even against oneself and close relatives, and warns against bias toward either rich or poor and avoidance of testimony.",
    "sunni": {
      "label": "Ṣaḥīḥ Muslim · 1827 · Book 33, report 21 · ʿAbd Allāh ibn ʿAmr",
      "url": "https://sunnah.com/muslim:1827",
      "observation": "The report praises justice in rulings, family relations and entrusted responsibilities. Three collection-side names converge at Sufyān ibn ʿUyaynah; this is one connected report, not three Companion witnesses."
    },
    "shia": {
      "label": "Al-Kāfī · 2/4/1/2 · Muʿāwiyah ibn Wahb; Mirʾāt 12/527",
      "url": "https://thaqalayn.com/hadith/2/4/1/2",
      "observation": "Al-Ṣādiq's attributed response about dealings with associates and the wider community includes giving testimony both for and against them, and returning entrusted property. Both al-Majlisī and al-Behbūdī grade it ṣaḥīḥ."
    },
    "limit": "The two reports complement rather than duplicate one another; the verse remains the direct instruction. Neither loyalty to a revered person nor dislike of an opponent establishes the truth of a particular disputed event.",
    "test": "Apply the explicit standard to opposing narratives of one event. What documentary claim and independently traceable witness would you need before changing a judgment?"
  },
  "context-5-8": {
    "checked": "2 January 2027",
    "verse": "5:8",
    "quran": "The instruction to bear fair witness in 5:8 expressly disallows the hatred of a group as a reason to abandon justice.",
    "sunni": {
      "label": "Ṣaḥīḥ al-Bukhārī · 2587 · Book 51, report 21 · al-Nuʿmān via ʿĀmir",
      "url": "https://sunnah.com/bukhari:2587",
      "observation": "Al-Nuʿmān recalls a gift his father withdrew after the Prophet asked whether his other children had received the like. The episode illustrates a different temptation to partiality, preference within one's household."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn verse edition · 5:8, invitation to justice",
      "url": "https://thaqalayn.com/quran/5/8",
      "observation": "The commentary explicitly rejects hostility or tribal rivalry as grounds for violating the rights of others and links impartiality with piety, consistent with the direct command."
    },
    "limit": "The report about a gift is an ethical parallel, not an occasion-of-revelation report for 5:8. The general standard does not pre-judge every historical accusation or settle every law of gifts.",
    "test": "Compare the different biases in 4:135 and 5:8. In a contested claim, would you accept the same quality of evidence if the names of the parties were reversed?"
  },
  "context-4-58": {
    "checked": "2 January 2027",
    "verse": "4:58",
    "quran": "4:58 addresses restoration of trusts to their rightful recipients and justice in judgment; the following verse addresses obedience.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 4:58",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura4-aya58.html",
      "observation": "The commentary reports variants of the return of the Kaʿbah key to ʿUthmān ibn Ṭalḥah, including differing attributions about who requested it, and treats the command as general irrespective of the reported occasion."
    },
    "shia": {
      "label": "Al-Kāfī · 1/4/59/5 · Ibn Abī Yaʿfūr; Mirʾāt 3/182",
      "url": "https://thaqalayn.com/hadith/1/4/59/5",
      "observation": "The attributed statement of al-Ṣādiq says an Imam knows his successor before death and delivers his testament to him. The report's heading relates to knowing the succeeding Imam; neither its wording nor the heading quotes 4:58. Al-Majlisī and al-Behbūdī: ṣaḥīḥ."
    },
    "limit": "Nūr also relates the key narrative and extends the trust language to leadership. Returning a physical deposit and entrusting an office are distinct applications; overlapping key narratives are not independently authenticated simply because two commentaries cite them.",
    "test": "List the recipient of the key, the principle of fair judgment and the attributed rule of succession. Which separate testimony would identify a particular officeholder rather than establish a general duty?"
  },
  "context-4-83": {
    "checked": "2 January 2027",
    "verse": "4:83",
    "quran": "4:83 rebukes immediate circulation of security or alarm news and recommends referral to the Messenger and those entrusted with authority so informed people can assess it.",
    "sunni": {
      "label": "Ṣaḥīḥ Muslim · 1479a · ʿUmar's reported account",
      "url": "https://sunnah.com/muslim:1479a",
      "observation": "The account describes ʿUmar's checking a circulated rumor that the Prophet had divorced his wives, and attributes a connection to 4:83 to ʿUmar. Ibn Kathīr cites this narrative and explains the extraction of reliable information."
    },
    "shia": {
      "label": "Al-Kāfī · 2/1/160/1 · Muḥammad ibn ʿAjlān; Mirʾāt 11/60",
      "url": "https://thaqalayn.com/hadith/2/1/160/1",
      "observation": "The attributed statement of al-Ṣādiq explicitly invokes 4:83 to admonish publicizing confidential information. Al-Majlisī labels the route majhūl; al-Behbūdī judges it ṣaḥīḥ. The evaluations are not silently reconciled."
    },
    "limit": "The sources give different applications of a verification rule, not two accounts of the earlier rumor. Nūr also reasons about leadership and independent judgment; referral here does not itself enumerate the holders of authority or establish unconditional obedience in every matter.",
    "test": "Distinguish the verse's instruction, the reported confirmation of a particular rumor and the later Imam's attributed admonition. What independently sourced evidence would be needed to identify the authority in every period?"
  },
  "context-1-5": {
    "checked": "2 January 2027",
    "verse": "1:5",
    "quran": "The prayer shifts from speaking about God to addressing Him directly, bringing exclusive worship and the request for help together.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 1:5",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura1-aya5.html",
      "observation": "Ibn Kathīr reads the foregrounded object of both verbs as exclusive and explains worship as the goal, seeking help as what enables it. He also relates the division of the opening prayer in the report from Abū Hurayrah."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 1:5",
      "url": "https://thaqalayn.com/quran/1/5",
      "observation": "Nūr distinguishes ultimate divine agency from the ordinary means through which assistance reaches people. Dependence on God and the use of means therefore are not automatically competing propositions."
    },
    "limit": "The two commentaries converge on exclusive worship. Neither the grammar nor an example of ordinary assistance by itself settles which forms of ritual invocation are justified.",
    "test": "Identify the two verbs, their object and their different purposes. What further evidence would be required to distinguish ordinary assistance from a contested devotional practice?"
  },
  "straight-path": {
    "checked": "2 January 2027",
    "verse": "1:6",
    "quran": "A worshipper who already addresses God in 1:5 nevertheless asks for guidance in 1:6. The plural petition is repeated in prayer.",
    "sunni": {
      "label": "Ibn Kathīr · Quran.com English abridgement · 1:6",
      "url": "https://quran.com/1:6/tafsirs/en-tafisr-ibn-kathir",
      "observation": "The abridged commentary brings together direction and success in following it. Its discussion explicitly answers why an already guided believer still needs to ask for firmness and continued guidance."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 1:6",
      "url": "https://thaqalayn.com/quran/1/6",
      "observation": "Nūr similarly treats guidance as recurring and capable of degrees, rather than a possession acquired once. Its answer applies even to the prayer of a person already close to God."
    },
    "limit": "Both readings allow continuing guidance. Naming a particular guide or identifying a particular historical institution demands additional testimony; the petition itself supplies no name.",
    "test": "Distinguish discovering the path, persisting on it and increasing in guidance. Which of these needs would disappear if an individual had already accepted the faith?"
  },
  "context-1-7": {
    "checked": "2 January 2027",
    "verse": "1:7",
    "quran": "The concluding petition describes a path by its people and contrasts it with paths associated with anger and deviation.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 1:7",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura1-aya7.html",
      "observation": "Ibn Kathīr treats the description in 1:7 as clarifying the straight path and connects those favored by God to the classes enumerated in 4:69. He also transmits particular early identifications of the contrasting paths."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 1:7",
      "url": "https://thaqalayn.com/quran/1/7",
      "observation": "Nūr likewise uses 4:69 to explain the favored groups, connecting the petition to following righteous exemplars and their conduct, not simply to an abstract direction."
    },
    "limit": "The parallel use of 4:69 is a shared scriptural argument, not two independent historical witnesses. Particular historical glosses must not become blanket judgments about living individuals or communities.",
    "test": "Read 4:69 against 1:7. Separate the Quranic categories, the commentators’ historical identifications and the behavior the worshipper is being asked to avoid."
  },
  "context-2-186": {
    "checked": "2 January 2027",
    "verse": "2:186",
    "quran": "Within a passage about fasting, the verse answers a question concerning God with a direct promise of nearness and response, followed by a call for faith and obedience.",
    "sunni": {
      "label": "Ibn Kathīr · Quran.com English abridgement · 2:186",
      "url": "https://quran.com/2:186/tafsirs/en-tafisr-ibn-kathir",
      "observation": "The abridged commentary cites reports about supplication receiving different forms of response, including prevention of harm, and warns against impatience or requests involving misconduct."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 2:186",
      "url": "https://thaqalayn.com/quran/2/186",
      "observation": "Nūr draws attention to the place of this verse in the fasting sequence and its direct invitation to pray. It connects response with the relationship of the worshipper to God rather than with physical distance."
    },
    "limit": "A promise of response does not specify that every requested outcome must occur in the form or time desired. Direct prayer alone does not adjudicate every separately argued doctrine of intercession.",
    "test": "Compare the direct answer here with the commands on fasting around it. Identify what comes from the verse and what is supplied by the cited accounts about forms of response."
  },
  "context-20-109": {
    "checked": "2 January 2027",
    "verse": "20:109",
    "quran": "The scene concerns the final gathering; the exception to ineffective intercession is governed by divine permission and approved speech.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 20:109",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura20-aya109.html",
      "observation": "Ibn Kathīr compares this exception with 2:255, 53:26 and 21:28. He also cites the judgment-day account in which the Prophet is granted permission after supplicating, rather than acting with autonomous power."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 20:109",
      "url": "https://thaqalayn.com/quran/20/109",
      "observation": "Nūr similarly interprets the exception as subject to divine authorization and the suitability of the intercessor and beneficiary. Its discussion rejects a conception of intercession as an unrestricted substitute for moral responsibility."
    },
    "limit": "The verse sets a condition, not a complete list of authorized intercessors or a technique for obtaining intercession. The specific persons and circumstances supplied by reports require separate transmission review.",
    "test": "Read the conditions in 20:109 beside 2:255 and 21:28. Which proposed claims would require a separate report naming a person, and which follow from the verse alone?"
  },
  "ayat-al-kursi": {
    "checked": "2 January 2027",
    "verse": "2:255",
    "quran": "The verse begins with God's uniqueness and sustaining life, then connects divine knowledge, permission, the expanse of the kursī and the effortless preservation of heaven and earth.",
    "sunni": {
      "label": "Ibn Kathīr · Quran.com English abridgement · 2:255",
      "url": "https://quran.com/2:255/tafsirs/en-tafisr-ibn-kathir",
      "observation": "The abridgement attributes the footstool interpretation to Ibn ʿAbbās, explicitly distinguishing it from a prophetic report. It reports al-Ḥākim's authenticity judgment for that attribution and separately explains the absence of fatigue in preserving creation."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 2:255",
      "url": "https://thaqalayn.com/quran/2/255",
      "observation": "Nūr interprets the expanse in terms of God's knowledge and comprehensive sovereignty, while also citing a comparison of the scale of the kursī and throne attributed to al-Ṣādiq. The scale comparison is not an independent grade of the report."
    },
    "limit": "The comparison of creation to a ring in a desert occurs in both discussions with different attributions and formulations; shared imagery is not proof of independent transmission. Neither establishes bodily dimensions for God from this verse.",
    "test": "Separate the explanation of the kursī, the attributed size comparison, the report on the verse's excellence and the verse's statement about preservation. Which proposition does each actually support?"
  },
  "context-42-11": {
    "checked": "2 January 2027",
    "verse": "42:11",
    "quran": "The creator of the heavens and earth makes pairs among creatures, while the same verse denies likeness to God and affirms hearing and sight.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 42:11",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura42-aya11.html",
      "observation": "Ibn Kathīr contrasts the creation of pairs with the incomparable Creator, for whom no analogue exists; the affirmation of hearing and sight follows the denial of likeness."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 42:11",
      "url": "https://thaqalayn.com/quran/42/11",
      "observation": "Nūr extends that denial to divine essence and attributes and distinguishes God's knowledge and perception from the bounded senses of created beings."
    },
    "limit": "Denying bodily likeness does not by itself require treating every reference to a created throne or other object as figurative. Nor does a literal object establish God's bodily location.",
    "test": "Identify the subject of each statement about pairs, incomparability, hearing and seeing. What would an interpretation of 2:255 have to add to claim that God occupies a bounded place?"
  },
  "context-3-59": {
    "checked": "2 January 2027",
    "verse": "3:59",
    "quran": "Jesus is compared with Adam in the context of the dispute about Jesus; Adam's creation illustrates the efficacy of God's command.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 3:59",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura3-aya59.html",
      "observation": "Ibn Kathīr argues that fatherless birth does not imply divinity: Adam's creation without either parent makes the inference inconsistent if applied to Jesus alone."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 3:59",
      "url": "https://thaqalayn.com/quran/3/59",
      "observation": "Nūr presents the same comparison in the setting of a reported encounter with Christian interlocutors, highlighting an argument from a premise the interlocutors already accept."
    },
    "limit": "The analogy concerns creation by divine power, not an assertion that the two prophets have identical histories or attributes. Agreement on the scriptural argument does not independently authenticate details of the reported encounter.",
    "test": "State the premise challenged by 3:59. Which part is the explicit Quranic comparison, and which part in the commentary reconstructs the occasion of the dispute?"
  },
  "context-3-64": {
    "checked": "2 January 2027",
    "verse": "3:64",
    "quran": "The invitation to the People of the Book identifies common terms of worship, rejects partners and human lordship alongside God, and anticipates refusal.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 3:64",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura3-aya64.html",
      "observation": "Ibn Kathīr reads the appeal as general to Jews and Christians and discusses its use in the reported letter to Heraclius. He explicitly offers alternatives to reconcile the chronology of that letter with the Najrān delegation."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 3:64",
      "url": "https://thaqalayn.com/quran/3/64",
      "observation": "Nūr emphasizes cooperation on shared principles without relinquishing the religious disagreement, explaining that the ending leaves the invitation intact even if it is refused."
    },
    "limit": "Common terms are a proposed basis for cooperation, not evidence that the earlier dispute was resolved. The reported letter and delegation also need not belong to one occasion.",
    "test": "Compare the movement from 3:59 to the invitation in 3:64. Which conditions are shared principles, and which proposed chronology would need independent evidence about the audiences?"
  },
  "context-2-177": {
    "checked": "2 January 2027",
    "verse": "2:177",
    "quran": "The verse moves beyond an exclusive focus on direction toward a composite account of righteousness, combining faith, spending, prayer, obligations and perseverance.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 2:177",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura2-aya177.html",
      "observation": "Ibn Kathīr reads charitable spending on designated recipients and the giving of zakāt as distinct parts of the verse, alongside conviction, keeping promises and patience."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 2:177",
      "url": "https://thaqalayn.com/quran/2/177",
      "observation": "Nūr likewise treats the description as joining belief and practical duties, distinguishing assistance to those in need from the independently named obligatory alms."
    },
    "limit": "The verse's critique of reducing righteousness to orientation does not abolish the prayer direction; nor do two separately listed forms of giving settle every calculation of particular legal obligations.",
    "test": "Sort the attributes of righteousness into conviction, worship, material giving and conduct under difficulty. Which items would be missed if the reader reduced the verse to just a direction or a doctrinal formula?"
  },
  "context-33-32": {
    "checked": "2 January 2027",
    "verse": "33:32",
    "quran": "This verse explicitly addresses the Prophet's wives in the feminine plural and conditions their distinction upon piety, including how they speak.",
    "sunni": {
      "label": "Ibn Kathīr · Quran.com English abridgement · 33:32",
      "url": "https://quran.com/33:32/tafsirs/en-tafisr-ibn-kathir",
      "observation": "The abridgement treats the guidance as an instruction to the wives and an example for other women; its combined treatment of the next verse also argues that the surrounding address supports including the wives in the household."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 33:32",
      "url": "https://thaqalayn.com/quran/33/32",
      "observation": "Nūr distinguishes the manner of speaking from its content and attends to the conditional nature of the wives' distinction. Those observations concern the explicit addressees of this verse."
    },
    "limit": "The initial feminine address is evidence for continuity, but is not a complete account of the grammatical transition within 33:33. The commentators' conclusions about that clause must be examined with its own wording and the cloak reports.",
    "test": "Mark the address in 33:32 and the forms in the purification clause. Which inference relies on continuity, and what separate evidence would establish the group described by the shifted forms?"
  },
  "context-33-34": {
    "checked": "2 January 2027",
    "verse": "33:34",
    "quran": "The instruction to remember what is recited in the wives' houses brings the domestic audience to the foreground after the purification clause.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 33:34",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura33-aya34.html",
      "observation": "Ibn Kathīr links the wisdom named alongside God's signs to Prophetic practice and presents access to revelation in the homes as a special educational opportunity."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 33:34",
      "url": "https://thaqalayn.com/quran/33/34",
      "observation": "Nūr distinguishes remembering from communicating what is learned and discusses whether wisdom denotes the deeper content of revelation or Prophetic practice, favoring the former explanation."
    },
    "limit": "The explicit return to the wives is compatible with either a continuous household address or a distinct intervening address. It cannot alone exclude or include anyone in the purification clause.",
    "test": "Compare the domestic possessive forms before and after the purification clause. Test both readings of the intervening audience, then identify what the reported cloak participants actually establish."
  },
  "context-33-6": {
    "checked": "2 January 2027",
    "verse": "33:6",
    "quran": "The verse joins the Prophet's precedence, the maternal status of his wives and the priority of blood relationships in a single discussion of different kinds of relationship.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 33:6",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura33-aya6.html",
      "observation": "Ibn Kathīr explains the maternal designation through respect and prohibition of marriage, distinguishing that status from ordinary rules of access to relatives."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 33:6",
      "url": "https://thaqalayn.com/quran/33/6",
      "observation": "Nūr connects blood-relative priority with the ending of the earlier inheritance arrangements between brothers in faith, and notes that the honorary maternal relationship does not confer inheritance from the wives."
    },
    "limit": "A title may have several consequences without transferring every consequence of biological motherhood. Neither reading makes this verse a complete roster for the purification clause.",
    "test": "Distinguish the Prophet's precedence, the wives' maternal designation and the inheritance priority of blood relatives. Which statement is being invoked in a household membership argument, and why?"
  },
  "succession": {
    "checked": "2 January 2027",
    "verse": "26:214",
    "quran": "The Quran commands the Prophet to warn his closest kin. It does not quote his speech at a particular gathering or name a successor.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 26:214–220 (via 26:215)",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura26-aya215.html",
      "observation": "The Arabic commentary covering 26:214–220 cites the public Ṣafā warning through Ibn ʿAbbās; it also records family-meal reports from ʿAlī, one with responsibility for debts and succession among the family, another with brotherhood and companionship. A longer al-Bayhaqī version includes an unnamed intermediary out of Ibn Isḥāq."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 26:214 (shared 26:214–217 section)",
      "url": "https://thaqalayn.com/quran/26/214",
      "observation": "Nūr's shared commentary on 26:214–217 gives a family-meal narrative in which Abū Lahab interrupts the first invitation and ʿAlī alone responds at the later gathering; it reads the response as bearing on succession."
    },
    "limit": "The public warning and meals must not be collapsed into one event. Both commentaries relate meal traditions; different formulations and chain limitations require comparison, not an assumption of independent corroboration or of the same scope of succession.",
    "test": "Separate the warning command, the Ṣafā account, the family relationship in the meal reports and the claim of general succession. Which exact wording and chain would have to establish the last claim?"
  },
  "context-26-215": {
    "checked": "2 January 2027",
    "verse": "26:215",
    "quran": "The command following the warning to close kin instructs the Prophet to be gentle with believing followers; 26:216 then addresses disobedience.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 26:214–220 (via 26:215)",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura26-aya215.html",
      "observation": "The Ibn Kathīr section covering 26:214–220 distinguishes the warning to the Prophet's relatives from the conduct directed toward believers. It also records family gathering versions with materially different descriptions of the offered relationship."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 26:215 (shared 26:214–217 section)",
      "url": "https://thaqalayn.com/quran/26/215",
      "observation": "The Nūr section shared with 26:214 emphasizes the combination of admonition and affection and interprets the following disobedience clause in relation to the kin who rejected the invitation."
    },
    "limit": "This is the same pair of commentary sections used at 26:214, not two new independent witnesses. Neither relational category by itself defines a hereditary right, and the reports of a summons remain separate from this ethical instruction.",
    "test": "Read 26:214–216 in order. Who is the audience of each instruction, and what additional testimony would connect the command to treat believing followers gently with a particular office?"
  },
  "context-28-4": {
    "checked": "2 January 2027",
    "verse": "28:4",
    "quran": "The verse supplies the historical subjects immediately before the promise in 28:5–6: Pharaoh's domination of Egypt and a group subjected to oppression.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 28:4",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura28-aya4.html",
      "observation": "Ibn Kathīr identifies the vulnerable group as the Children of Israel and explains Pharaoh's division of the inhabitants as a means of imposing his rule. He locates the threat to that rule in the later Moses narrative."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 28:4",
      "url": "https://thaqalayn.com/quran/28/4",
      "observation": "Nūr also identifies the oppressed as the Children of Israel and interprets social division as an instrument of oppressive government. It goes beyond the historical scene to argue that the pattern recurs."
    },
    "limit": "The two explanations share an immediate Quranic referent; the wider political pattern is inference, not an additional eyewitness report. The verse does not name a later Imam or predict the date of a later deliverance.",
    "test": "Identify the people described in 28:4, then read the corresponding pronouns in 28:5–6. Which textual step takes the reader from the immediate history to a recurring model?"
  },
  "occultation": {
    "checked": "2 January 2027",
    "verse": "28:5",
    "quran": "The promise reverses the oppression described in 28:4 and specifies leadership, inheritance and empowerment; 28:6 names Pharaoh and Hāmān again.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 28:5",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura28-aya5.html",
      "observation": "Ibn Kathīr links the fulfillment to Israelite inheritance at 7:137 and 26:59. He sees the reversal within the Moses narrative as establishing God's power against Pharaoh's plans."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 28:5",
      "url": "https://thaqalayn.com/quran/28/5",
      "observation": "The shared commentary on 28:5–6 reads the deliverance as an instance of a wider principle and identifies the Mahdi as its prospective fullest realization. It cites an attributed recitation by ʿAlī in Nahj al-Balāghah, rather than naming the Mahdi in the Quranic words."
    },
    "limit": "The historical fulfillment and later application are distinct. Al-Kāfī 1/4/80/1 separately concerns fidelity in occultation, not the immediate referent of 28:5; al-Majlisī judges its route unknown or weak according to the prevalent view, and al-Behbūdī did not select it. A later application is not a proven exclusive original referent.",
    "test": "Compare the named opponents in 28:6 and the wording of the later application. What additional evidence would identify the promised later leader or establish the date of his appearance?"
  },
  "context-24-55": {
    "checked": "2 January 2027",
    "verse": "24:55",
    "quran": "The promise to people of faith and righteous conduct combines succession, religious establishment and an exchange of fear for security; continued monotheistic worship is its stated setting.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 24:55",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura24-aya55.html",
      "observation": "Ibn Kathīr interprets early expansion under the Prophet and first caliphs as realization of the promise. He reads Jābir ibn Samurah's twelve-ruler report as a set of just Quraysh rulers (not necessarily consecutive), explicitly rejecting identification with the Twelve Imams because most did not exercise political rule; he includes the future Mahdi in that set."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 24:55",
      "url": "https://thaqalayn.com/quran/24/55",
      "observation": "Nūr presents different explanations of the earlier recipients and of the promised beneficiaries. It includes the first Muslims as a historical example and understands the Mahdi's government as the most complete extension, not the only possible fulfillment."
    },
    "limit": "Political rule is a substantive point of disagreement: Nūr distinguishes first realizations from a fuller Mahdi application. Neither interpretation gives a calendar deadline. Historical success alone does not prove that every ruler met the religious and moral conditions.",
    "test": "List the verse's three promised changes and its moral conditions. What evidence would distinguish a partial realization from a complete one without assuming either a specific ruler or a deadline?"
  },
  "hour-knowledge": {
    "checked": "2 January 2027",
    "verse": "7:187",
    "quran": "The question asks when the Hour will occur; the verse twice reserves its knowledge to God and describes its arrival as sudden.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 7:187",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura7-aya187.html",
      "observation": "Ibn Kathīr records alternative accounts of the questioners and favors a Meccan context. He explains different interpretations of the burden upon heaven and earth and makes the exact timing God's knowledge alone."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 7:187",
      "url": "https://thaqalayn.com/quran/7/187",
      "observation": "Nūr distinguishes the beginning of resurrection from the subsequent reckoning and treats uncertainty about the time as compatible with belief in the event. It also transmits an analogy to the Qāʾim's appearance attributed through al-Riḍā in Nūr al-Thaqalayn."
    },
    "limit": "Both commentaries distinguish belief in the event from knowing its exact time. The analogy concerning the Qāʾim is a reported application in Nūr, not the original explicit subject of the Quranic question.",
    "test": "Read the two statements reserving knowledge, then separate the question about resurrection from the later analogy. Does information about a sign disclose a date?"
  },
  "reappearance-date": {
    "checked": "2 January 2027",
    "verse": "7:187",
    "quran": "This is a thematic comparison with the undisclosed timing of the Hour, not a Quranic statement of a numerical date for the Qāʾim.",
    "sunni": {
      "label": "Sunan Abī Dāwūd · 4285 · Abū Saʿīd; al-Albānī ḥasan",
      "url": "https://sunnah.com/abudawud:4285",
      "observation": "The attributed prophetic description of the Mahdi includes justice and a seven-year period of rule. The period describes duration, not a starting year; the page attributes a ḥasan grade to al-Albānī."
    },
    "shia": {
      "label": "Al-Kāfī · 1/4/82/1 · Abū Ḥamzah; Mirʾāt 4/170",
      "url": "https://thaqalayn.com/hadith/1/4/82/1",
      "observation": "The attributed statement of al-Bāqir refers to earlier timings of seventy and one hundred forty and explicitly denies a further time disclosed to the Imams. Two upper paths converge at al-Ḥasan ibn Maḥbūb. Al-Majlisī: ṣaḥīḥ; al-Behbūdī did not select it."
    },
    "limit": "Neither report provides a present date. These are different propositions: a duration of rule and a reported conditional timetable subsequently withheld. The analogy at 7:187 cannot turn one into the other.",
    "test": "Distinguish a duration, an earlier conditional timing and a disclosed future date. Which statement in either report would have to give a starting point for a modern calculation?"
  },
  "context-32-24": {
    "checked": "2 January 2027",
    "verse": "32:24",
    "quran": "In the context of Moses and his Book in 32:23, God makes leaders among the people, with guidance by His command associated with patience and certainty.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 32:24",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura32-aya24.html",
      "observation": "Ibn Kathīr treats patience in obeying and certainty in revelation as characteristics of leaders who guide to truth; he also describes the loss of that standing through changed conduct and cites Sufyān on the connection between patience, conviction and leadership."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 32:24",
      "url": "https://thaqalayn.com/quran/32/24",
      "observation": "Nūr distinguishes divine appointment from human desires and reads the continuing verbal forms as indicating enduring guidance and certainty. It cites an attributed explanation of al-Ṣādiq distinguishing leaders who guide by God's command from another kind of leadership."
    },
    "limit": "The verse attributes making such leaders to God and identifies qualities; it does not specify a later roster or imply that patience alone automatically grants an office. The two interpretations address the relationship between qualification and appointment differently.",
    "test": "Mark the divine subject of the appointment, the leaders' stated activity and the moral conditions. What independent evidence would identify a particular later leader as appointed?"
  },
  "twelve-successors": {
    "checked": "2 January 2027",
    "verse": "5:12",
    "quran": "The covenant explicitly concerns the Children of Israel and twelve representatives, while its promises are conditioned on named obligations.",
    "sunni": {
      "label": "Ibn Kathīr · Quran.com English abridgement · 5:12",
      "url": "https://quran.com/5:12/tafsirs/en-tafisr-ibn-kathir",
      "observation": "The abridgement describes tribal representatives in the Mosaic account and notes another group of twelve at the pledge of ʿAqabah. It does not equate the representatives with a line of twelve later caliphs."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 5:12",
      "url": "https://thaqalayn.com/quran/5/12",
      "observation": "Nūr interprets the number as a parallel for twelve successors and appeals to attributed reports naming ʿAlī first and the Mahdi last. Its own argument distinguishes Israelite tribal representatives from the later succession claim."
    },
    "limit": "Muslim 1821a reports Jābir ibn Samurah's account of twelve caliphs, with the Quraysh phrase conveyed by his father. It supplies a count and lineage category, not the twelve names. The number is compatible with the Twelver argument but cannot itself select a unique roster.",
    "test": "Compare three different sets of twelve: Israelite representatives, the pledge delegates and the reported successors. Which wording gives a tribal category, and what additional report would identify each successor?"
  },
  "context-5-13": {
    "checked": "2 January 2027",
    "verse": "5:13",
    "quran": "After the covenant and twelve representatives in 5:12, this verse describes breaches and their consequences, recognizes exceptions, and includes an instruction concerning forgiveness.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 5:13",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura5-aya13.html",
      "observation": "Ibn Kathīr interprets the resulting hardness and displacement of words as consequences of breach. He notes differing views on the later applicability of the instruction to pardon."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 5:13",
      "url": "https://thaqalayn.com/quran/5/13",
      "observation": "Nūr connects the passage to the theme of keeping covenants in 5:1 and describes moral and spiritual consequences of breaking promises. It points to 9:77 as a parallel concerning hypocrisy."
    },
    "limit": "Appointing a set of representatives is not a guarantee about the fidelity of every member of the represented community. Do not transfer the rebuke to a contemporary religious population, or infer a judgment about later leaders solely from a numerical analogy.",
    "test": "Read the covenant conditions in 5:12 and the consequences in 5:13 together. What exactly is said about breaches, exceptions and the individuals who hold representative roles?"
  },
  "obedience-scope": {
    "checked": "2 January 2027",
    "verse": "4:59",
    "quran": "The verse commands obedience to God, the Messenger and those entrusted with authority, and directs disputes back to God and the Messenger.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 4:59",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura4-aya59.html",
      "observation": "Ibn Kathīr discusses an Ibn ʿAbbās report about a deputed commander, and identifies the holders of authority broadly with rulers and people of knowledge. He conditions obedience on lawful commands and understands the referral clause through the Quran and Sunnah."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 4:59",
      "url": "https://thaqalayn.com/quran/4/59",
      "observation": "Nūr argues that unqualified obedience would require inerrancy and identifies the holders of authority with the Imams. It distinguishes those Imams from delegates to whom conditional obedience may be owed; the identities depend on attributed explanatory reports."
    },
    "limit": "The two readings differ on whether ordinary fallible authorities fit the category. The verse itself names neither a specific ruler nor a closed list; both scope and identity need argument. A report about obedience to a delegate need not answer the full theological question.",
    "test": "Underline the two repeated obedience commands and the terms of the dispute clause. Test a command that conflicts with revelation under delegated and infallible-authority readings; then ask which report establishes who has the latter status."
  },
  "context-5-56": {
    "checked": "2 January 2027",
    "verse": "5:56",
    "quran": "The concluding sentence follows the walī passage in 5:55 and describes those allied to God, the Messenger and the believers as the victorious party of God.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 5:56",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura5-aya56.html",
      "observation": "Ibn Kathīr explains acceptance of this alliance as a source of success in this world and the hereafter. His short commentary retains the plural reference to believers."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 5:56",
      "url": "https://thaqalayn.com/quran/5/56",
      "observation": "Nūr sees the collective description and its promised victory as evidence for organized religious and governmental guardianship, rather than merely individual friendship. Its interpretation builds directly on its preceding reading of 5:55."
    },
    "limit": "A collective outcome can support a political reading but does not independently identify a single officeholder or settle the exclusivity of the preceding verse's description. The argument from 5:55 and its reports must be examined separately.",
    "test": "Trace the three objects of allegiance and the group described as victorious. Which part of an argument about a single Imam comes from 5:55 rather than this statement of the outcome?"
  },
  "wilayah": {
    "checked": "2 January 2027",
    "verse": "5:55",
    "quran": "The verse places the walī relationship alongside God and the Messenger and characterizes believers by prayer and zakāt in connection with bowing.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 5:55",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura5-aya55.html",
      "observation": "Ibn Kathīr records the ring-charity explanations, including variants from Ibn Mardawayh, and explicitly rejects their chains as weak or containing unknown transmitters. He also cites al-Ṭabarī's account of Abū Jaʿfar treating ʿAlī as one of the believing group."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 5:55",
      "url": "https://thaqalayn.com/quran/5/55",
      "observation": "Nūr treats the ring-giving account as the occasion and reads the plural wording as referring specifically to ʿAlī, with walī denoting guardianship. The commentary appeals to the surrounding verses and links the interpretation to Ghadīr."
    },
    "limit": "A report found in Sunni exegesis is not thereby accepted by its commentator; Ibn Kathīr's negative judgments remain visible. Al-Kāfī 1/4/64/4 separately connects the verse and ʿAlī's authority; this is a later attributed explanation, not a second verified eyewitness of the ring event.",
    "test": "Separate the lexical question about walī, the grammatical description of the believers and the claimed ring event. Which named routes and wording would establish the event and an exclusive designation rather than exemplary inclusion?"
  },
  "context-5-3": {
    "checked": "2 January 2027",
    "verse": "5:3",
    "quran": "The completion declaration lies within a passage about dietary restrictions and divine favor; the verse does not state a calendar date or the words of an announcement.",
    "sunni": {
      "label": "Ibn Kathīr · Quran.com English abridgement · 5:3",
      "url": "https://quran.com/5:3/tafsirs/en-tafisr-ibn-kathir",
      "observation": "The English abridgement understands the declaration as the perfection of the religion and cites Ṭāriq ibn Shihāb's report of ʿUmar's dating to ʿArafah. It discusses the uncertainty about the Friday detail in one transmission."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 5:3",
      "url": "https://thaqalayn.com/quran/5/3",
      "observation": "Nūr identifies the day with Ghadīr and connects the completion of religion to ʿAlī's designation. It explicitly relates this conclusion to the promise in 24:55."
    },
    "limit": "Al-Kāfī 1/4/64/4 links the completion clause to wilāyah, but the Arabic marks Abū al-Jārūd as excepted from the final attribution; do not assign that clause to all six named lower transmitters. Al-Majlisī: ḥasan; al-Behbūdī did not select. The ʿArafah account is substantive contrary evidence, not proof of textual alteration.",
    "test": "Compare the two reported dates and locate the exact completion clause in each source. What distinct testimony would establish the date of its initial revelation rather than a later recitation or explanation?"
  },
  "mawla-meaning": {
    "checked": "2 January 2027",
    "verse": "5:67",
    "quran": "The verse emphatically commands the Messenger to convey revelation and promises protection; the Ghadīr formula itself is wording from a report rather than a verse.",
    "sunni": {
      "label": "Jāmiʿ al-Tirmidhī · 3713 · Abū Sarīḥah or Zayd; ḥasan gharīb",
      "url": "https://sunnah.com/tirmidhi:3713",
      "observation": "The short formula extends the Prophet's mawlā relationship to ʿAlī. Shuʿbah is uncertain whether the Companion was Abū Sarīḥah or Zayd ibn Arqam. Al-Tirmidhī calls it ḥasan gharīb; the display gives the Darussalam ṣaḥīḥ label."
    },
    "shia": {
      "label": "Al-Amālī (al-Ṣadūq) · 29/1/26/2 · Abū Isḥāq",
      "url": "https://thaqalayn.com/hadith/29/1/26/2",
      "observation": "The attributed response of ʿAlī ibn al-Ḥusayn to Abū Isḥāq explains the formula as announcement of the Imam after the Prophet. It is an explicit interpretation by a later Imam, not an additional prophetic sentence. No individual grade is displayed."
    },
    "limit": "Ibn Kathīr at 5:67 reads proclamation generally, while Nūr connects the verse to Ghadīr and succession. The short formula supports a distinctive relation but does not use an explicit office title; the attributed later explanation supplies that interpretation, requiring its own transmission assessment.",
    "test": "Compare the repeated word mawlā in the short report with the specific office named in the later response. What evidence could distinguish a declaration of governing authority from another form of allegiance?"
  },
  "delegation-rank": {
    "checked": "2 January 2027",
    "verse": "3:61",
    "quran": "The invitation concerning Jesus lists sons, women and selves as participants; identification of the individual representatives comes from the transmitted accounts.",
    "sunni": {
      "label": "Ṣaḥīḥ Muslim · 2404d · Saʿd ibn Abī Waqqāṣ",
      "url": "https://sunnah.com/muslim:2404d",
      "observation": "Saʿd recounts three different virtues of ʿAlī; the third connects the invitation to the Prophet's summons of ʿAlī, Fāṭimah, al-Ḥasan and al-Ḥusayn. The report identifies the chosen persons but does not individually gloss the word anfusanā."
    },
    "shia": {
      "label": "ʿUyūn Akhbār al-Riḍā · 11/2/23/1 · third verse in debate",
      "url": "https://thaqalayn.com/hadith/11/2/23/1",
      "observation": "In the debate attributed to al-Riḍā, he identifies ʿAlī with the selves expression and argues this constitutes distinctive honor. The passage also adduces a separate likeness report; it is later exegesis, not an independent eyewitness of the delegation."
    },
    "limit": "Both witnesses support distinctive representation, but one is a Companion's account of the occasion and the other an attributed later interpretation. Equality in every office, including prophethood, is not entailed by participation in this particular challenge.",
    "test": "Distinguish names given by Saʿd, the specific mapping argued by al-Riḍā and the proposed transfer of office. Which additional premise would establish authority without erasing the differences between Prophet and representative?"
  },
  "two-trusts-words": {
    "checked": "2 January 2027",
    "verse": "3:103",
    "quran": "The Quran commands collective adherence to God's rope and avoidance of division. The different two-trust formulations are hadith evidence, not wording of this verse.",
    "sunni": {
      "label": "Ṣaḥīḥ Muslim · 2408a · Zayd ibn Arqam",
      "url": "https://sunnah.com/muslim:2408a",
      "observation": "Zayd's account at Khumm explicitly urges adherence to the Book and reiterates responsibility toward the Prophet's family. In contrast, Tirmidhī 3788 uses a joint adherence formulation and the image of the Book as a rope."
    },
    "shia": {
      "label": "Maʿānī al-Akhbār · 28/1/33/1 · Abū Saʿīd via ʿAṭiyyah",
      "url": "https://thaqalayn.com/hadith/28/1/33/1",
      "observation": "This attributed report joins the Book as a rope with the Prophet's kindred and says they will not separate before the pool. The route through Fuḍayl ibn Marzūq, ʿAṭiyyah and Abū Saʿīd overlaps at ʿAṭiyyah and Abū Saʿīd with one Tirmidhī 3788 route; no individual grade is displayed."
    },
    "limit": "Ibn Kathīr at 3:103 identifies the rope with the covenant or Quran; Nūr emphasizes collective unity. Muslim's family wording should not be replaced with Tirmidhī's joint adherence wording; the Shia and Sunni reports sharing ʿAṭiyyah and Abū Saʿīd do not supply independent lower witnesses.",
    "test": "Compare what each report actually says about holding the Book, the kindred and their continued relationship. Which proposition has separate lower transmission and which is shared?"
  },
  "context-4-7": {
    "checked": "2 January 2027",
    "verse": "4:7",
    "quran": "The verse grants both men and women assigned shares in what parents and relatives leave, whether little or much. Estate classification comes before allocation.",
    "sunni": {
      "label": "Ṣaḥīḥ al-Bukhārī · 4240–4241 · ʿĀʾishah via ʿUrwah",
      "url": "https://sunnah.com/bukhari:4240",
      "observation": "The account records Fāṭimah's claim to assets and Abū Bakr's reliance on an alleged prophetic-estate exception. It presents a dispute about disposition, not a denial that women generally inherit."
    },
    "shia": {
      "label": "Al-Kāfī · 7/2/12/1 · Zurārah from al-Bāqir; Mirʾāt 3/132",
      "url": "https://thaqalayn.com/hadith/7/2/12/1",
      "observation": "The attributed Imam distinguishes ʿAlī's inheritance of knowledge from Fāṭimah's inheritance of the Prophet's belongings. Al-Majlisī grades it ḥasan; al-Behbūdī did not select it."
    },
    "limit": "Ibn Kathīr's English abridgement on 4:7 and Nūr at 4:7 both affirm the general shares against exclusion. This supports the general entitlement, not title to each property; a pre-death gift and an estate exception raise separate questions. Muslim 1759a and Bukhārī 4240 share ʿĀʾishah via ʿUrwah rather than supplying independent lower testimony.",
    "test": "Identify the asset, its ownership at death or earlier transfer, and the scope of the alleged exception before calculating a share."
  },
  "prayer-leadership": {
    "checked": "2 January 2027",
    "verse": "4:102",
    "quran": "The verse addresses the Prophet's leadership of prayer in danger. Its use here is editorial comparison, not an account of his final illness or an appointment procedure.",
    "sunni": {
      "label": "Ṣaḥīḥ al-Bukhārī · 687 · ʿUbaydullāh ibn ʿAbdullāh from ʿĀʾishah",
      "url": "https://sunnah.com/bukhari:687",
      "observation": "The attributed account states that Abū Bakr was assigned congregational prayer during illness; the Prophet subsequently prayed seated, with Abū Bakr following him and the congregation following Abū Bakr. Muslim 418a shares the lower narrator and ʿĀʾishah. Bukhārī 678 comes from Abū Mūsā and also reports the appointment to prayer."
    },
    "shia": {
      "label": "Sayyid Murtaḍā al-ʿAskarī · The Prophet's Last Prayer · Al-Islam.org · Imamat and analysis sections",
      "url": "https://al-islam.org/prophets-last-prayer-sayyid-murtadha-al-askari/prophets-last-prayer",
      "observation": "The Twelver author expressly presents the Sunni succession inference, including the attributed al-Ashʿarī argument from preference in prayer, then challenges the inference and compares other prayer deputies. This is a later analytical argument, not another bedside witness."
    },
    "limit": "Ibn Kathīr and Nūr discuss the ritual situation of 4:102, not transfer of political office. Repeated appointment to prayer can indicate trust and suitability; neither the cited assignment nor the direct verse states that it binds the community after the Prophet's death.",
    "test": "What additional wording would turn a temporary worship duty into a named appointment to political leadership? Separate evidence for each office."
  },
  "last-document": {
    "checked": "2 January 2027",
    "verse": "2:282",
    "quran": "The immediate rule concerns dated debts, their written record and witnesses. It supplies an editorial analogy about the importance of documentation, not the text of a lost document.",
    "sunni": {
      "label": "Ṣaḥīḥ al-Bukhārī · 4431 · Ibn ʿAbbās",
      "url": "https://sunnah.com/bukhari:4431",
      "observation": "Ibn ʿAbbās reports a request to write something to prevent misguidance and disagreement over it; no completed document or named successor appears. Muslim 2387 is ʿĀʾishah's distinct report of an intended writing concerning Abū Bakr."
    },
    "shia": {
      "label": "Al-Kāfī · 1/4/126/1 · al-Jawād through Abū Hāshim; Mirʾāt 6/203",
      "url": "https://thaqalayn.com/hadith/1/4/126/1",
      "observation": "The account identifies al-Khiḍr as the questioner and attributes to him testimony about ʿAlī and the succeeding Imams. Al-Majlisī grades it ṣaḥīḥ; al-Behbūdī did not select it. It does not describe the Thursday exchange."
    },
    "limit": "Ibn Kathīr and Nūr on 2:282 discuss recording debts. Neither supplies the requested document's content. The Twelver named-succession report and the Sunni report about Abū Bakr are evidence of distinct propositions and occasions, not competing transcripts of the unfinished writing.",
    "test": "Look for an expressly linked early witness naming both the Thursday request and its intended contents; absent that link do not merge the three accounts."
  },
  "pledge-kinship": {
    "checked": "2 January 2027",
    "verse": "42:38",
    "quran": "Consultation is praised as a communal practice alongside prayer and generosity. The verse does not name a tribe, a candidate or a specific election method.",
    "sunni": {
      "label": "Ṣaḥīḥ al-Bukhārī · 6830 · Ibn ʿAbbās reports ʿUmar's later address",
      "url": "https://sunnah.com/bukhari:6830",
      "observation": "ʿUmar recounts the Saqīfah dispute, including the argument that Arabs would recognize Quraysh, and warns against an allegiance without consultation. 4240–4241 separately attributes to ʿAlī an objection that his family was not consulted and had a claim through kinship."
    },
    "shia": {
      "label": "Nahj al-Balāghah · sermon 67 · question about the Saqīfah arguments · Al-Islam.org Arabic & English",
      "url": "https://al-islam.org/nahjul-balagha-part-1-sermons/sermon-67-why-didnt-you-argue",
      "observation": "The brief attributed retort challenges an argument from the Prophet's tree that disregards its fruit. The lengthy historical commentary below it is not part of the sermon. The compiled passage does not supply a connected chain."
    },
    "limit": "Ibn Kathīr on 42:38 links counsel to decisions and the succession council; Nūr distinguishes consultation in public affairs from divinely assigned matters, including Imamate. A Quraysh criterion alone cannot distinguish eligible Quraysh candidates, and an appeal to closer kinship alone does not settle the office without an additional premise.",
    "test": "Compare a broad tribal eligibility rule, a closer family claim and an explicit divine appointment. What evidence would distinguish their conclusions?"
  },
  "successor-precedents": {
    "checked": "2 January 2027",
    "verse": "42:38",
    "quran": "The injunction commends consultation but does not itself settle a single binding method of replacing the Prophet or a later ruler.",
    "sunni": {
      "label": "Ṣaḥīḥ al-Bukhārī · 7218 · ʿAbdullāh ibn ʿUmar",
      "url": "https://sunnah.com/bukhari:7218",
      "observation": "The reported answer treats both appointing a successor (Abū Bakr's practice) and leaving the matter open (ʿUmar's account of the Prophet) as precedents. 7219, from Anas, describes ʿUmar's public appeal for allegiance to Abū Bakr as a different occasion."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 42:38",
      "url": "https://thaqalayn.com/quran/42/38",
      "observation": "The commentary affirms consultation for administration and cites an attributed reply of ʿAlī about issues already governed by Quran and Sunnah; it explicitly exempts divine matters including Imamate from consultation."
    },
    "limit": "Ibn Kathīr's reference to ʿUmar's council and the cited Bukhārī answer document the Sunni procedural argument. Nūr supplies the Twelver distinction between office appointed by God and ordinary affairs. The reported view of ʿUmar is not an independent report of the Prophet's intention; whether explicit designation occurred remains a separate disputed premise.",
    "test": "Test whether the reported alternatives are both procedures accepted by ʿUmar, then identify what other source would establish that the Prophet required one of them."
  },
  "civil-conflict": {
    "checked": "2 January 2027",
    "verse": "49:9",
    "quran": "The Quran calls the two parties believers while requiring reconciliation, correction of aggression and a just settlement. Recognition as believers does not erase responsibility.",
    "sunni": {
      "label": "Ibn Kathīr · KSU Arabic digital · 49:9",
      "url": "https://quran.ksu.edu.sa/tafseer/katheer/sura49-aya9.html",
      "observation": "Ibn Kathīr invokes the description of both groups as believers against automatic exclusion through sin and connects the verse to the report about al-Ḥasan's reconciliation. Bukhārī 2704 attributes the latter prophecy to Abū Bakrah (Arabic; not Abū Bakr despite the English display)."
    },
    "shia": {
      "label": "Nūr al-Qurʾān · Thaqalayn English digital · 49:9",
      "url": "https://thaqalayn.com/quran/49/9",
      "observation": "Nūr extends the reconciliation principle to earlier stages of contention, emphasizes correction of wrongdoing and insists that reconciliation restore justice rather than merely quiet the dispute."
    },
    "limit": "Bukhārī 2704, quoted in the commentary, is not an extra independent witness each time it is quoted. Both readings preserve communal status while requiring justice; this does not make both positions equally correct or determine every individual's accountability.",
    "test": "Locate the verse's terms for faith, wrongdoing and equitable settlement. Which separate evidence is needed to identify the aggressor in a later conflict?"
  },
  "basra-authority": {
    "checked": "2 January 2027",
    "verse": "33:6",
    "quran": "The Prophet's precedence and the maternal title of his wives are stated separately. The verse establishes neither a military command for the wives nor a rule resolving political disagreements.",
    "sunni": {
      "label": "Ṣaḥīḥ al-Bukhārī · 7100 · Abū Maryam hearing ʿAmmār",
      "url": "https://sunnah.com/bukhari:7100",
      "observation": "The attributed address in Kufa recognizes ʿĀʾishah's status as the Prophet's wife in both worlds while insisting that loyalty to God must not be confused with following her political position. This preserves respect and disagreement within the same report."
    },
    "shia": {
      "label": "Nahj al-Balāghah · letter 1 · address to Kufa · Al-Islam.org Arabic & English",
      "url": "https://al-islam.org/nahjul-balagha-part-2-letters-and-sayings/letter-1-addressed-people-kufa-proceeding-battle-jamal",
      "observation": "The attributed letter appeals to Kufans and presents ʿAlī's account of the dispute over ʿUthmān, the earlier allegiance and subsequent conflict. The separate commentary's claims about motives are not the letter's wording."
    },
    "limit": "Ibn Kathīr and Nūr on 33:6 distinguish the Prophet's own precedence from his wives' maternal status. Bukhārī's attributed speech and the later compiled letter are different voices; neither proves a duty to obey every appeal by any respected relative.",
    "test": "Separate the title, reported address and claim to binding authority. Find a specific instruction establishing a political command before inferring one from the title."
  },
  "siffin-responsibility": {
    "checked": "2 January 2027",
    "verse": "49:9",
    "quran": "The text gives a principle for opposing aggression and restoring justice, but no list of individual intentions or participants in Ṣiffīn.",
    "sunni": {
      "label": "Ṣaḥīḥ Muslim · 2916a · Umm Salamah; compare Bukhārī 447",
      "url": "https://sunnah.com/muslim:2916a",
      "observation": "The attributed prophetic prediction identifies the rebellious group in relation to ʿAmmār. Bukhārī 447 reaches Abū Saʿīd via ʿIkrimah, while Muslim reaches Umm Salamah via Saʿīd ibn Abī al-Ḥasan and his mother. Bukhārī 3181 separately attributes a warning against overconfidence in one's judgement to Sahl ibn Ḥunayf."
    },
    "shia": {
      "label": "Nahj al-Balāghah · letter 58 · report of the dispute with the Syrians · Al-Islam.org Arabic & English",
      "url": "https://al-islam.org/node/20886",
      "observation": "The letter attributed to ʿAlī affirms a shared God, Prophet and religious call, but describes a conflict about responsibility for ʿUthmān and claims the opposing party initially rejected reconciliation. The speaker's judgement of outward conduct is distinct from individual intentions."
    },
    "limit": "Ibn Kathīr and Nūr on 49:9 require distinguishing aggression from membership of the believing community. The two prophetic reports have distinct Companion attributions; their wider transmission still needs collation. The letter is an attributed retrospective position, not a census of everyone's knowledge or motive.",
    "test": "Evaluate the indicated group, the claims of the parties and individual responsibility in separate columns; what testimony could establish what a particular individual knew?"
  },
  "temporary-marriage": {
    "checked": "2 January 2027",
    "verse": "4:24",
    "quran": "The disputed clause concerns enjoyment and due payment in lawful marriage. Its wording does not give an explicit date or announce a later prophetic prohibition.",
    "sunni": {
      "label": "Ṣaḥīḥ Muslim · 1406d · Sabrah al-Juhanī through his son",
      "url": "https://sunnah.com/muslim:1406d",
      "observation": "The reported statement permits the practice earlier and announces a prohibition until the Day of Resurrection. This is a separate hadith claim concerning legal repeal, not a phrase found in the canonical verse."
    },
    "shia": {
      "label": "Al-Kāfī · 5/3/94/3 · Ibn Abī ʿUmayr via an unnamed intermediary",
      "url": "https://thaqalayn.com/hadith/5/3/94/3",
      "observation": "The attributed statement from al-Ṣādiq supplies a specified term in its explanatory recitation. Al-Majlisī's displayed grade is ḥasan; al-Behbūdī did not select it. The digital Mirʾāt locator displays volume 0, p. 227; print volume requires verification."
    },
    "limit": "Ibn Kathīr at 4:24 presents the prohibition argument and earlier interpretations; Nūr takes the clause as temporary marriage and disputes repeal. The extra wording in the report is not canonical text in the approved Quran reader. A recital or explanation, a legal permission and a later repeal claim need separate evidence; this does not settle present legal practice.",
    "test": "Identify the words in the verse itself and the extra language in the transmitted account; what dated independent evidence and interpretive rule would establish repeal?"
  },
  "hurr-prayer": {
    "checked": "2 January 2027",
    "verse": "4:102",
    "quran": "The verse gives guidance for prayer in danger. Connecting it to Karbala is thematic, not an assertion that the verse was revealed for that episode.",
    "sunni": {
      "label": "Al-Ṭabarī · Tārīkh · Muhaddith Arabic digital · entry 445 · report of joint prayer and separate claims",
      "url": "https://muhaddith.org/ar/b/tbtrk/p/445",
      "observation": "The Arabic history attributes joint congregational prayer to al-Ḥusayn and al-Ḥurr's company, followed by a distinct exchange about political claims and instructions. The narrative does not describe a pledge at the prayer."
    },
    "shia": {
      "label": "Al-Mufīd · Al-Irshād · Najaf Desert Arabic digital · vol. 2 p. 79",
      "url": "https://najafdesertlibrary.com/book/الإرشاد/v/2/p/79",
      "observation": "Al-Mufīd gives a similar exchange in which al-Ḥurr declines to lead separately, and al-Ḥusayn leads the prayers. He also preserves al-Ḥusayn's subsequent claim to the rightful authority of the Ahlul Bayt. The parallel wording may reflect shared historical material."
    },
    "limit": "The direct commentaries on 4:102 concern worship, not this event. Both accounts support religious deference; neither explicitly makes it a political transfer of authority. Similar wording is not two independently established routes. The Muhaddith entry has its own pagination; it is an alternate Arabic locator, not the cited Al-Aʿlamī printed page.",
    "test": "Identify which phrases describe worship and which concern authority. What independent wording would establish that a political commitment was made?"
  },
  "yazid-pledge": {
    "checked": "2 January 2027",
    "verse": "48:10",
    "quran": "The verse is about allegiance to the Prophet and fidelity to God's covenant; the Karbala connection is editorial, not a claim that the same authority or promise attaches to Yazīd.",
    "sunni": {
      "label": "Al-Ṭabarī · Tārīkh · Muhaddith Arabic digital · entry 445 · governor's reported letter",
      "url": "https://muhaddith.org/ar/b/tbtrk/p/445",
      "observation": "The directive attributed to ʿUbayd Allāh ibn Ziyād requires allegiance from al-Ḥusayn and his followers before a further decision. The wording reserves the outcome; it includes no express guarantee of safe passage."
    },
    "shia": {
      "label": "Al-Mufīd · Al-Irshād · Najaf Desert Arabic digital · vol. 2 p. 86",
      "url": "https://najafdesertlibrary.com/book/الإرشاد/v/2/p/86",
      "observation": "Al-Mufīd attributes the letter-reading account to Ḥassān ibn Qāʾid al-ʿAbsī and preserves the demand and reserved decision. The parallel is a shared document tradition, not independently established copies of an original signed letter."
    },
    "limit": "Ibn Kathīr expressly identifies the verse's pledge as the Hudaybiyyah pledge; Nūr also treats allegiance to the Messenger as a covenant with God. A demand by a later governor is not the same pledge. Both historical accounts distinguish a prerequisite from a promised outcome, without proving the precise unwritten expectations.",
    "test": "What would the letter need to say to guarantee a specified consequence? Compare a condition for review with an unconditional assurance."
  },
  "negotiation-terms": {
    "checked": "2 January 2027",
    "verse": "49:6",
    "quran": "The verse urges verification before accepting consequential news. Its application to a later disputed historical report is editorial rather than an identification of the original occasion.",
    "sunni": {
      "label": "Al-Ṭabarī · Tārīkh · Muhaddith Arabic digital · entry 445 · Abū Mikhnaf · rival reports of the negotiations",
      "url": "https://muhaddith.org/ar/b/tbtrk/p/445",
      "observation": "Abū Mikhnaf attributes one three-option account to Mujālid ibn Saʿīd, al-Ṣaqʿab ibn Zuhayr and others; via ʿAbd al-Raḥmān ibn Jundab, ʿUqbah ibn Simʿān specifically denies the alleged personal handover to Yazīd and transfer to a frontier. The denial is not a denial of all negotiations."
    },
    "shia": {
      "label": "Al-Mufīd · Al-Irshād · Najaf Desert Arabic digital · vol. 2 p. 87",
      "url": "https://najafdesertlibrary.com/book/الإرشاد/v/2/p/87",
      "observation": "Al-Mufīd preserves the reported letter from ʿUmar ibn Saʿd presenting three options, including the disputed one. The proposition occurs in a negotiator's account rather than a verbatim statement with independently established authorization from al-Ḥusayn."
    },
    "limit": "Ibn Kathīr and Nūr on 49:6 discuss verification of claims, including the report concerning al-Walīd. The historical accounts share material; the accompanying witness's denial is meaningful contrary testimony, but cannot prove that every private exchange was heard. The specific terms remain disputed, without assigning motives.",
    "test": "Separate the negotiator's representations, the accompanying witness's denial and any independently attested words of al-Ḥusayn; what evidence could adjudicate the exact offer?"
  },
  "companions-choice": {
    "checked": "2 January 2027",
    "verse": "33:23",
    "quran": "The verse praises believers faithful to a divine covenant; Ibn Kathīr and Nūr discuss earlier applications. Karbala is a thematic connection, not an assertion of the verse's original occasion.",
    "sunni": {
      "label": "Al-Ṭabarī · Tārīkh · Muhaddith Arabic digital · entry 445 · Abū Mikhnaf · attributed testimony of ʿAlī ibn al-Ḥusayn",
      "url": "https://muhaddith.org/ar/b/tbtrk/p/445",
      "observation": "The history preserves the attributed speech releasing companions from obligation and their replies of continued loyalty. It gives named attributions from several participants, not proof that everyone faced identical practical choices."
    },
    "shia": {
      "label": "Al-Mufīd · Al-Irshād · Rafed Arabic digital · vol. 2 pp. 91–92",
      "url": "https://books.rafed.net/view/429/page/91",
      "observation": "The narration attributed to ʿAlī ibn al-Ḥusayn describes his father's permission, praise of companions and the response first voiced by al-ʿAbbās. The continuation on p. 92 specifically addresses the sons of ʿAqīl. The cited speech substantially overlaps the history."
    },
    "limit": "The report supports a voluntary moral commitment rather than an unconditional command to stay. Permission from a leader is not a guarantee of practical freedom or absence of social pressure. Their attributed covenant is not evidence that 33:23 was first revealed for these companions.",
    "test": "Identify the words of permission and the responses independently. What evidence would distinguish permission in principle from a genuinely available choice for particular people?"
  },
  "hurr-return": {
    "checked": "2 January 2027",
    "verse": "39:53",
    "quran": "The verse invites those who have wronged themselves not to despair of God's mercy. Both direct commentaries emphasize repentance; connecting it to al-Ḥurr is thematic, not a claim of original revelation.",
    "sunni": {
      "label": "Al-Ṭabarī · Tārīkh · Muhaddith Arabic digital · entry 445 · al-Ḥurr's attributed acknowledgement and repentance",
      "url": "https://muhaddith.org/ar/b/tbtrk/p/445",
      "observation": "The historical narrative presents al-Ḥurr acknowledging his earlier obstruction and seeking repentance. It records a response of forgiveness attributed to al-Ḥusayn. The acknowledgement is difficult to reconcile with an account of uninterrupted political support."
    },
    "shia": {
      "label": "Al-Mufīd · Al-Irshād · Najaf Desert Arabic digital · vol. 2 p. 100",
      "url": "https://najafdesertlibrary.com/book/الإرشاد/v/2/p/100",
      "observation": "The continuation of the attributed dialogue in al-Irshād records al-Ḥurr's acknowledgement and request for repentance, with al-Ḥusayn's affirmative answer. The shared wording is a parallel historical account, not an independently judged report chain."
    },
    "limit": "Earlier religious courtesy and subsequent repentance need not contradict each other. 39:53 supports the moral framework; the historical sources document reported conduct and speech rather than independent proof of divine judgement. No claim of a complete psychological reconstruction.",
    "test": "Distinguish earlier deference, acknowledgement of wrongdoing and the reported response; what source would establish uninterrupted support rather than a change in conduct?"
  }
};
export function checkpointVersePath(ref:string){return "/quran/"+ref.replace(":","/")+"/#tafsir";}
