// Original reading exercises, not Mizan assessments or new corpus evidence.
// Exact source locators are drawn from the existing dossiers and verse readings.
type Witness={label:string;url:string;observation:string};
type Checkpoint={verse:string;quran:string;sunni:Witness;shia:Witness;limit:string;test:string};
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
 }
};
export function checkpointVersePath(ref:string){return "/quran/"+ref.replace(":","/")+"/#tafsir";}
