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
 }
};
export function checkpointVersePath(ref:string){return "/quran/"+ref.replace(":","/")+"/#tafsir";}
