# ADR 0135 — Eight historical book comparisons and the remaining-guide filter

Date: 2 January 2027

## Decision

Add eight original, source-specific close readings to existing expanded book guides. Preserve the catalogue titles, edition attributions, URLs, verse associations, licensed Quran text, assessment feed and source rights. These bring the candidate to 78/100 original and expanded book guides (22 original, 56 expanded), and 102 guide comparisons including 24 devotional guides. The 22 still missing are individually discoverable with a complement filter which excludes general source-shelf and report guides. No whole-book, chain-authentication or scholarly-review claim follows from these counts.

| Existing guide | Specific reading and independent limits |
|---|---|
| qurashi-yazid | Opposition group / Emphatic orders to Walid; 48:10 Ibn Kathīr and Nūr; Bukhārī 7111, al-Kāfī 1/3/23/6. Pledge at Ḥudaybiyyah and Ibn ʿUmar’s application regarding Yazīd are not identical propositions. Named grades and letter variants remain distinct. |
| amini-kazim | Texts proving his Imamate, note 16; 2:124 direct commentaries; al-Kāfī 1/4/71/12–13 (ṣaḥīḥ and weak in Mirʾāt 3/337); Bukhārī 7145. Civil testament versus designation; Amīnī’s Sulaymān citation is not a second independent witness. |
| jawad-newborn | Imamate at a young age, note 17; 19:12 direct commentaries; al-Kāfī 1/4/91/7 and 1/4/122/3 share the Ibn Asbāṭ route; differing named weak judgments and non-selection. Medoff’s account of contested accession, not corroboration of the report. |
| qurashi-hadi | Invitation and Medina account, 49:6 direct commentaries and 4:83 Muslim 1479a; al-Kāfī 1/4/123/7, mursal Mirʾāt 6/124. Copy acquired 243 AH versus Madelung’s arrival date 233 AH, not a demonstrated alteration. |
| qurashi-askari | Letters 1–2 and note 6, Tuḥaf English parallel and Arabic digital pages 496–497, direct 4:58 commentary pair and Bukhārī 4400. The Arabic ending is Quran 9:105, including the believers; English Tuḥaf links 9:94. Digital reference discrepancy, not proven textual alteration or independent letter witness. Arabic imprint and manuscript/grade still open. |
| wofis-jawad | Imamate section, seventh/eighth-year issue, Medoff and al-Kāfī 1/4/73/13 (majhūl Mirʾāt 3/378); both 19:12 commentaries. Confessional numbering not a Quranic roster. |
| rizvi-prophet | Lesson 36 sections 1–2; 33:21 direct commentary pair, Bukhārī 3 and Nahj sermon 192. Nūr cites Nahj saying 9 rather than sermon 192; distinct propositions, no complete route supplied for the sermon. |
| sabouri-medina | List and Uhud section; 3:155 direct pair, Arabic al-Mīzān 3:149–155 and Bukhārī 3698. Pardon is explicit, guide-to-verse connection editorial; historical roster and complete character judgments do not follow. |

Exact document names, locators, URLs, contrary readings and limits are in passage-readings.json; source pages were read in context, not bulk copied. Collection attribution differs from named individual grading. Where no parallel Sunni historical designation was found, that gap remains explicit rather than substituting a general analogy for independent testimony.

## Verification

Unit tests assert each new guide occurs once, includes its original edition and separate witnesses, and appears in reciprocal verse paths. Browser tests at 390 and 1440 px open all eight guide comparisons and exact source links, and test the remaining-guide filter, comparison counts, query preservation, clear search and actual unreviewed destination. The protected preview and production must retain the immutable licensed reader and all 100 assessment records. Update audited score only after verified live release.
