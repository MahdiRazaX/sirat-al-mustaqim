// Editorial classification of the displayed grading provenance, not an authentication judgment.
export const gradeKinds = {
  "named-grade": "Named individual evaluation",
  "collection": "Collection attribution only",
  "chain-status": "Chain characterization only",
  "non-selection": "Non-selection only",
  "narrator-only": "Narrator evaluation only",
  "ungraded": "No individual grade recorded"
} as const;
export type GradeKind = keyof typeof gradeKinds;
export const gradeGroups: Record<GradeKind,readonly string[]> = {
  "named-grade": [
    "abudawud-1460", "abudawud-3646", "abudawud-4282", "abudawud-4284",
    "abudawud-4285", "ahmad-1371", "ahmad-883", "ibnmajah-116",
    "ibnmajah-144", "thaqalayn-1-2-1-1", "thaqalayn-1-2-18-1", "thaqalayn-1-2-18-2",
    "thaqalayn-1-2-18-3", "thaqalayn-1-2-2-2", "thaqalayn-1-3-10-10", "thaqalayn-1-3-10-9",
    "thaqalayn-1-3-19-1", "thaqalayn-1-3-2-4", "thaqalayn-1-3-23-6", "thaqalayn-1-4-1-1",
    "thaqalayn-1-4-108-7", "thaqalayn-1-4-12-3", "thaqalayn-1-4-126-1", "thaqalayn-1-4-13-5",
    "thaqalayn-1-4-130-12", "thaqalayn-1-4-130-5", "thaqalayn-1-4-2-2", "thaqalayn-1-4-2-4",
    "thaqalayn-1-4-25-2", "thaqalayn-1-4-52-1", "thaqalayn-1-4-59-1", "thaqalayn-1-4-59-2",
    "thaqalayn-1-4-59-3", "thaqalayn-1-4-59-4", "thaqalayn-1-4-59-5", "thaqalayn-1-4-59-6",
    "thaqalayn-1-4-59-7", "thaqalayn-1-4-64-1", "thaqalayn-1-4-64-4", "thaqalayn-1-4-70-1",
    "thaqalayn-1-4-80-1", "thaqalayn-1-4-80-2", "thaqalayn-1-4-80-4", "thaqalayn-1-4-80-5",
    "thaqalayn-1-4-82-1", "thaqalayn-1-4-82-2", "thaqalayn-2-1-136-5", "thaqalayn-2-1-139-9",
    "thaqalayn-2-1-148-2", "thaqalayn-2-1-148-7", "thaqalayn-2-1-164-1", "thaqalayn-2-1-34-1",
    "thaqalayn-2-1-43-1", "thaqalayn-2-1-47-3", "thaqalayn-2-1-66-6", "thaqalayn-2-1-72-3",
    "thaqalayn-2-2-34-1", "thaqalayn-3-1-19-2", "thaqalayn-3-1-19-4", "thaqalayn-3-1-19-8",
    "thaqalayn-3-1-19-9", "thaqalayn-3-1-22-5", "thaqalayn-3-1-40-1", "thaqalayn-3-1-40-4",
    "thaqalayn-3-4-1-1", "thaqalayn-3-4-2-15", "thaqalayn-3-4-56-7", "thaqalayn-3-4-9-1",
    "thaqalayn-3-5-1-1", "thaqalayn-34-1-22-1", "thaqalayn-4-2-18-5", "thaqalayn-41-1-4-100",
    "thaqalayn-41-1-4-26", "thaqalayn-41-1-4-27", "thaqalayn-41-1-4-28", "thaqalayn-41-1-4-29",
    "thaqalayn-41-1-4-30", "thaqalayn-43-2-7-12", "thaqalayn-5-3-94-3", "thaqalayn-6-2-28-5",
    "thaqalayn-6-5-16-2", "thaqalayn-7-7-16-8", "thaqalayn-8-1-143-1", "thaqalayn-8-1-341-1",
    "thaqalayn-8-1-66-1", "thaqalayn-9-4-2-7", "tirmidhi-2230", "tirmidhi-2954",
    "tirmidhi-2999", "tirmidhi-3095", "tirmidhi-3712", "tirmidhi-3713",
    "tirmidhi-3733", "tirmidhi-3775", "tirmidhi-3786", "tirmidhi-3787",
    "tirmidhi-3788",
  ],
  "collection": [
    "bukhari-1", "bukhari-107", "bukhari-1145", "bukhari-1393",
    "bukhari-1417", "bukhari-159", "bukhari-163", "bukhari-1916",
    "bukhari-2004", "bukhari-2444", "bukhari-2587", "bukhari-2704",
    "bukhari-3181", "bukhari-338", "bukhari-3448", "bukhari-3455",
    "bukhari-3456", "bukhari-3461", "bukhari-3475", "bukhari-3595",
    "bukhari-3698", "bukhari-3706", "bukhari-3714", "bukhari-3748",
    "bukhari-4066", "bukhari-4154", "bukhari-4240", "bukhari-4339",
    "bukhari-4350", "bukhari-4400", "bukhari-4416", "bukhari-4431",
    "bukhari-447", "bukhari-45", "bukhari-4584", "bukhari-4596",
    "bukhari-4606", "bukhari-4750", "bukhari-4770", "bukhari-4782",
    "bukhari-4818", "bukhari-4890", "bukhari-50", "bukhari-53",
    "bukhari-5507", "bukhari-6013", "bukhari-631", "bukhari-6491",
    "bukhari-6530", "bukhari-6565", "bukhari-678", "bukhari-6830",
    "bukhari-687", "bukhari-7", "bukhari-7100", "bukhari-7218",
    "bukhari-7219", "bukhari-7222", "bukhari-8", "muslim-1406d",
    "muslim-1479a", "muslim-1480a", "muslim-155a", "muslim-156",
    "muslim-1757c", "muslim-1759a", "muslim-1779", "muslim-1821a",
    "muslim-1821d", "muslim-1823", "muslim-1825", "muslim-1827",
    "muslim-193a", "muslim-226a", "muslim-2363", "muslim-2387",
    "muslim-2404a", "muslim-2404b", "muslim-2404d", "muslim-2408a",
    "muslim-2408d", "muslim-2424", "muslim-2577a", "muslim-2699a",
    "muslim-2704a", "muslim-2725a", "muslim-2779a", "muslim-2808a",
    "muslim-2889a", "muslim-2907a", "muslim-2916a", "muslim-2996",
    "muslim-3022a", "muslim-395a", "muslim-418a", "muslim-686a",
    "muslim-705d", "muslim-810",
  ],
  "chain-status": [
    "thaqalayn-1-4-126-18", "thaqalayn-2-1-99-26", "thaqalayn-2-2-59-2",
  ],
  "non-selection": [
    "thaqalayn-34-1-11-2", "thaqalayn-34-1-30-1", "thaqalayn-34-1-59-1",
  ],
  "narrator-only": [
    "thaqalayn-28-1-30-1",
  ],
  "ungraded": [
    "bihar-43-261", "istibsar-1-64", "malik-22-12", "malik-46-3",
    "thaqalayn-10-4-91-1", "thaqalayn-11-2-23-1", "thaqalayn-11-2-6-10", "thaqalayn-12-1-1-270",
    "thaqalayn-12-1-16-1", "thaqalayn-13-19-6-1", "thaqalayn-13-2-3-1", "thaqalayn-13-41-4-1",
    "thaqalayn-14-2-15-5", "thaqalayn-22-2-4-10", "thaqalayn-24-2-14-10", "thaqalayn-24-2-14-11",
    "thaqalayn-24-2-14-12", "thaqalayn-24-2-14-13", "thaqalayn-27-1-27-3", "thaqalayn-27-1-27-5",
    "thaqalayn-27-1-30-6", "thaqalayn-28-1-22-3", "thaqalayn-28-1-22-8", "thaqalayn-28-1-30-2",
    "thaqalayn-28-1-33-1", "thaqalayn-29-1-26-2", "thaqalayn-29-1-30-1", "thaqalayn-29-1-32-8",
    "thaqalayn-29-1-73-10", "thaqalayn-29-1-79-1", "thaqalayn-32-1-156-3", "thaqalayn-32-1-67-2",
    "thaqalayn-32-2-58-362", "thaqalayn-39-1-5-2", "thaqalayn-39-1-5-3", "thaqalayn-39-1-5-4",
    "thaqalayn-39-2-31-19", "thaqalayn-39-2-33-6", "thaqalayn-39-2-55-16", "thaqalayn-9-2-5-12",
    "thaqalayn-9-3-40-1", "wasail-1-418",
  ],
};
const classification = new Map<string,GradeKind>(Object.entries(gradeGroups).flatMap(([kind,ids])=>ids.map(id=>[id,kind as GradeKind] as const)));
export function gradeKind(id:string):GradeKind{return classification.get(id)??"ungraded";}
export type GradeCheck={grade:string;label:string;url:string;limit:string;checked:string};
export const gradeChecks:Record<string,GradeCheck> = {
  "thaqalayn-1-4-2-4": {
    "grade": "Al-Majlisī · ḍaʿīf (ضعيف) · Mirʾāt al-ʿuqūl 2/286; al-Behbūdī did not select it.",
    "label": "Mirʾāt al-ʿuqūl · Dār al-Kutub al-Islāmiyya, 2nd ed., vol. 2, p. 286, report 4",
    "url": "https://lib.rafed.net/view.php?b_id=1001&page=300&type=c_fbook",
    "limit": "The printed-page transcription names Muḥammad ibn al-Ḥusayn, agreeing with the Arabic rather than the English name. Al-Majlisī’s weak classification applies to report 4, not the adjacent report 3. The separate non-selection gives no reason. The covenant argument must still be tested against Quran 2:124 and the other route.",
    "checked": "2 January 2027"
  },
  "thaqalayn-1-4-52-1": {
    "grade": "Al-Majlisī · first route majhūl (مجهول), second ṣaḥīḥ (صحيح) · Mirʾāt 3/141; al-Behbūdī did not select it.",
    "label": "Mirʾāt al-ʿuqūl · Dār al-Kutub al-Islāmiyya, 2nd ed., vol. 3, p. 141, report 1",
    "url": "https://lib.rafed.net/view.php?b_id=1011&page=141&type=c_fbook",
    "limit": "The second attribution ends at al-Bāqir and refers to similar content. The sound classification cannot be transferred to the first attribution or each of its words. The commentary at pp. 144–145 limits the scope of delegation; it does not permit independent alteration of divine rulings.",
    "checked": "2 January 2027"
  },
  "thaqalayn-1-4-13-5": {
    "grade": "Al-Majlisī · first route ḍaʿīf (ضعيف), second ṣaḥīḥ (صحيح) · Mirʾāt 2/358; al-Behbūdī did not select it. Non-selection is not a positive individual grade.",
    "label": "Mirʾāt al-ʿuqūl · Dār al-Kutub al-Islāmiyya, 2nd ed., vol. 2, p. 358, report 5",
    "url": "https://books.rafed.net/view/1001/page/358",
    "limit": "Al-Majlisī distinguishes two isnāds and discusses an alternative mapping of the glass in Tafsīr ʿAlī ibn Ibrāhīm. The digital report displays three branches; do not assign the second classification to every branch, nor reconstruct wording absent from the abbreviated parallel.",
    "checked": "2 January 2027"
  },
  "thaqalayn-2-1-47-3": {
    "grade": "Al-Majlisī · ḍaʿīf (ضعيف) · Mirʾāt 8/122 in the linked Arabic transcription; pagination may differ by edition.",
    "label": "Mirʾāt al-ʿuqūl · Akhbariyyah Arabic transcription, vol. 8, p. 122, report 3",
    "url": "https://akhbariyyah.net/ar/2026/03/24/%D9%85%D8%B1%D8%A2%D8%A9-%D8%A7%D9%84%D8%B9%D9%82%D9%88%D9%84-%D8%AC-8-%D9%85%D8%AD%D9%85%D8%AF-%D8%A8%D8%A7%D9%82%D8%B1-%D8%A7%D9%84%D9%85%D8%AC%D9%84%D8%B3%D9%8A/",
    "limit": "The matching Arabic transcription supplies the weak classification. Its discussion of an explanatory addition concerning an evil deed pertains to the report wording and some copies, not a finding about the Quran text. Print collation and individual narrator checks remain open.",
    "checked": "2 January 2027"
  },
  "ibnmajah-144": {
    "grade": "Al-Albānī · ḥasan (حسن) · Ṣaḥīḥ Ibn Mājah no. 118, attributed by Dorar; Sunnah.com independently displays ḥasan without naming the grader.",
    "label": "Dorar · al-Albānī, Ṣaḥīḥ Ibn Mājah no. 118; cross-reference Sunan Ibn Mājah 144",
    "url": "https://dorar.net/h/jZg4Jz9Q?osoul=1",
    "limit": "Dorar matches the report and identifies the evaluator; the printed grading edition remains to be collated. The grade is not another witness and cannot be transferred to Tirmidhī’s wording or Kāmil 14/10–12. The affection and guidance propositions remain separate.",
    "checked": "2 January 2027"
  }
};
