/**
 * Source reviews for records whose selected route array is empty.
 * These are not additional routes or individual grades. The related witnesses
 * remain in their own editions, with their own provenance and limitations.
 */
export type RouteGapReview={
 kind:"Omitted route"|"Anthology extract"|"Attributed text";
 finding:string;
 limit:string;
 sources:{label:string;url:string}[];
 checked:string;
};
const checked="2 January 2027";
const source=(label:string,url:string)=>({label,url});
const najaf=(book:string,v:number,p:number)=>"https://najafdesertlibrary.com/book/"+encodeURIComponent(book)+"/v/"+v+"/p/"+p;
export const routeGapReviews:Record<string,RouteGapReview>={
 "thaqalayn-34-1-11-2":{
  kind:"Omitted route",checked,
  finding:"Al-Ṣadūq’s Man lā yaḥḍuruhu al-faqīh, vol. 1, printed report 89, pp. 45–46, attributes the instruction about the order of wudu to al-Bāqir without displaying a chain at this passage. At p. 46 the attributed quotation ends after the repair instruction; the subsequent analogy to the adhan appears in the compiler’s prose. Al-Ḥurr al-ʿĀmilī, Wasāʾil al-Shīʿa, vol. 1, chapter 34, no. 1181, explicitly characterizes al-Ṣadūq’s transmission as mursal (مرسلا) and separately cites al-Kāfī 3:34 no. 5. The two upper paths of that Kāfī witness converge on Ḥammād ibn ʿĪsā, Ḥarīz and Zurārah. The later Tahdhīb and Istibṣār citations pass through al-Kulaynī.",
  limit:"The parallel supports comparison of the order of ablution, not restoration of an omitted Faqīh route. The Wasāʾil citation uses a different Faqīh pagination (1:28 no. 89) and notes small wording variation. Its characterization is not a new individual evaluation; neither a Kāfī route nor a Sunni grade may be transferred. The English adhan analogy should not be treated as part of the quoted Imam report. A matching attributed chain in a separately identified Faqīh edition would warrant reassessment.",
  sources:[source("Thaqalayn · Arabic 34/1/11/2","https://thaqalayn.com/ar/hadith/34/1/11/2"),source("Faqīh · vol. 1 p. 45 · report 89","https://library.misbah-inc.com/faqih/1/45/"),source("Faqīh · vol. 1 p. 46 · quotation boundary","https://library.misbah-inc.com/faqih/1/46/"),source("Wasāʾil · vol. 1 pp. 448–449 · chapter 34 no. 1181","https://alkafeel.net/islamiclibrary/hadith/wasael-1/wasael-1/was1024.html"),source("Ṣaḥīḥ al-Bukhārī 159 · separate practice witness","https://sunnah.com/bukhari:159")]
 },
 "thaqalayn-9-2-5-12":{
  kind:"Anthology extract",checked,
  finding:"The Muʿjam extract 9/2/5/12 is attributed material rather than a displayed complete route. Al-Mufīd’s al-Irshād 1:179–180 reports the two trusts and their non-separation in his presentation of the farewell pilgrimage, invoking collective agreement rather than listing named intermediaries. His separate account at 1:232 attributes an admonition to ʿAlī. Al-Tirmidhī 3788 gives a Sunni comparison with a lower route through al-Aʿmash, ʿAṭiyya from Abū Saʿīd and Ḥabīb ibn Abī Thābit from Zayd ibn Arqam.",
  limit:"The two Irshād passages are different settings and do not establish the immediate source or exact chain of the abbreviated Muʿjam wording. Tirmidhī is a separate report, not a witness to every no-error proposition in the extract. Do not transfer its grade or count the anthology as another independent transmission. Identify the compiler’s exact antecedent and collate its wording before adding a route.",
  sources:[source("Muʿjam · Arabic 9/2/5/12","https://thaqalayn.com/ar/hadith/9/2/5/12"),source("Al-Irshād · vol. 1 pp. 179–180","https://babelmadina.com/livre/irshad/44"),source("Al-Irshād · vol. 1 p. 232 · separate attributed address","https://babelmadina.com/livre/irshad/58"),source("Jāmiʿ al-Tirmidhī 3788 · separate comparison text","https://sunnah.com/tirmidhi:3788")]
 },
 "thaqalayn-32-1-156-3":{
  kind:"Attributed text",checked,
  finding:"Al-Ṭabrisī’s al-Iḥtijāj 1:256–258 presents a related account through Yaḥyā ibn ʿAbd Allāh ibn al-Ḥasan, from his father ʿAbd Allāh ibn al-Ḥasan, attributed to ʿAlī. Al-Muttaqī al-Hindī’s Kanz al-ʿUmmāl 16:185–186, no. 44216, gives the same lower attribution and credits Wakīʿ. The two accounts name ʿĀʾisha (unlike the unnamed woman in the Nahj passage), retain her previous respect and leave reckoning to God. The Iḥtijāj version does not contain the same extended grievance clause; the Kanz version has closer wording. Ibn Abī al-Ḥadīd’s Sharḥ 9:189 treats the identification in commentary.",
  limit:"A biographical notice dates the father’s birth to 70 AH, after the event; no connecting intermediary is identified in these displayed attributions. The adjacent al-Aṣbagh report is a separate unit. The shared lower attribution is not two independent routes, and Kanz is a later compilation, not a recovered original Wakīʿ edition. Bukhārī 7100 preserves a distinct account of ʿAmmār’s speech, not this address. No selected route or individual grade for Nahj 156 is established. Collation of an earlier source with an explicit connected route remains necessary.",
  sources:[source("Nahj · Arabic 32/1/156/3","https://thaqalayn.com/ar/hadith/32/1/156/3"),source("Al-Iḥtijāj · vol. 1 p. 256","https://najafdesertlibrary.com/book/الاحتجاج/v/1/p/256"),source("Al-Iḥtijāj · p. 257 · continuation","https://najafdesertlibrary.com/book/الاحتجاج/v/1/p/257"),source("Al-Iḥtijāj · p. 258 · adjacent material","https://najafdesertlibrary.com/book/الاحتجاج/v/1/p/258"),source("Kanz al-ʿUmmāl · vol. 16 p. 185 · no. 44216","https://babelmadina.com/livre/s_kanz/2976"),source("Kanz al-ʿUmmāl · p. 186 · continuation and attribution","https://babelmadina.com/livre/s_kanz/2977"),source("Biographical notice · ʿAbd Allāh al-Maḥḍ · birth date (secondary)","https://ar.al-shia.org/عبد-الله-المحض-بن-الحسن-المثنى/"),source("Bukhārī 7100 · distinct Companion speech","https://sunnah.com/bukhari:7100")]
 },
 "thaqalayn-32-1-67-2":{
  kind:"Attributed text",checked,
  finding:"Al-Khaṭīb’s Maṣādir Nahj al-Balāgha wa-asānīduh 2:53–54 numbers this Saqīfa exchange 65 rather than the digital 67. The note associates the neglected fruit of the tree analogy with the Prophet’s household; that gloss belongs to the commentary, not an identified transmitter. Al-ʿArshī’s Istinād Nahj al-Balāgha pp. 45–46 (number 64) lists leads to Abū Ḥayyān al-Tawḥīdī’s al-Baṣāʾir 59b and al-Murtaḍā’s Amālī 1:198. These antecedents have not been individually collated here.",
  limit:"A bibliographical cross-reference is not a chain. Bukhārī 3799 provides the distinct Sunni instruction about the Anṣār; Bukhārī 6830 recounts the succession meeting from ʿUmar’s perspective, not the exact retort attributed to ʿAlī. Neither supplies an independent route for this dialogue or settles the succession dispute. The differing local sermon numbers do not by themselves evidence a textual alteration. Locate the cited earlier works and verify direct attribution, rather than reconstructing a chain from the later bibliographer.",
  sources:[source("Nahj · Arabic sermon 67","https://arabic.balaghah.net/node/2755"),source("Maṣādir · vol. 2 p. 53 · no. 65",najaf("مصادر نهج البلاغة وأسانيده",2,53)),source("Maṣādir · vol. 2 p. 54 · comparison and gloss",najaf("مصادر نهج البلاغة وأسانيده",2,54)),source("Istinād · p. 45 · no. 64",najaf("استناد نهج البلاغة",1,45)),source("Istinād · p. 46 · bibliography",najaf("استناد نهج البلاغة",1,46)),source("Bukhārī 3799 · separate Anṣār witness","https://sunnah.com/bukhari:3799"),source("Bukhārī 6830 · succession recollection","https://sunnah.com/bukhari:6830")]
 },
 "thaqalayn-32-2-58-362":{
  kind:"Attributed text",checked,
  finding:"Ibn Abī al-Ḥadīd’s Sharḥ Nahj al-Balāgha 17:141 reproduces the letter to the provinces as no. 58, including ʿAlī’s attributed insistence on shared belief and his account of the dispute over ʿUthmān. Its apparatus records a small alternate spelling in the imagery of heat (حمشت / حميت). That is evidence of a variant reading, not a change in the letter’s stated distinction between common belief and the contested grievance.",
  limit:"The reproduced text and its apparatus do not give a connected transmission route. Bukhārī 3181 gives Sahl ibn Ḥunayf’s differently situated recollection, and Bukhārī 447 presents the prophetic report about ʿAmmār; neither supplies a route for this letter. The attributed author’s account is a historical claim, not neutral proof that every party’s description was accurate. An earlier dated witness containing the complete letter and a traceable route would change the documentation; no additional report grade follows from this comparison.",
  sources:[source("Nahj · Arabic letter 58","https://thaqalayn.com/ar/chapter/32/2/58"),source("Ibn Abī al-Ḥadīd · Sharḥ vol. 17 p. 141 · text and apparatus","https://almntqim.com/٢٢٠١_شرح-نهج-البلاغة-ابن-أبي-الحديد-ج-١٧/١٤١_الصفحة٥٨-من-كتاب-له-عليه-السلام-كتبه-إلى-أهل-الأمصار-يقص-فيه-ما-جرى-بينه-وبين-أهل-صفين"),source("Bukhārī 3181 · separate Sahl recollection","https://sunnah.com/bukhari:3181"),source("Bukhārī 447 · distinct report concerning ʿAmmār","https://sunnah.com/bukhari:447")]
 }
};
