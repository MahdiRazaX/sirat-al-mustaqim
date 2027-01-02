# ADR 0141 — Extend the Kāmil al-Ziyārāt cited-edition crosswalk

**Date:** 2 January 2027 · **Scope:** selected exact report locators, original AI editorial comparison. Independent review pending.

## Decision

Extend the existing 13 digital-to-print mappings to 22. Preserve the Thaqalayn English and Arabic report URLs, author and Sayyid Mohsen Al-Husayni Al-Milani's translation attribution; the alternate is Ibn Qūlawayh, ed. Jawād al-Qayyūmī and committee, Nashr al-Fiqāhah, first edition, Ghadīr 1417 AH ([imprint p. 2](https://najafdesertlibrary.com/book/كامل-الزيارات/v/1/p/2)). This is not a licence grant, a complete work collation, independent transmission or a grading decision. Do not copy either edition.

| Digital report | Arabic print passage actually checked | Distinction / limit |
|---|---|---|
| [24/2/11/1](https://thaqalayn.com/hadith/24/2/11/1) | [p. 92](https://najafdesertlibrary.com/book/كامل-الزيارات/v/1/p/92), [p. 93](https://najafdesertlibrary.com/book/كامل-الزيارات/v/1/p/93) continuation | Attributed Najaf salutation, transmitter name addition and bracketed greeting; opening only |
| [24/2/14/12](https://thaqalayn.com/hadith/24/2/14/12) | [p. 116](https://najafdesertlibrary.com/book/كامل-الزيارات/v/1/p/116), [p. 117](https://najafdesertlibrary.com/book/كامل-الزيارات/v/1/p/117) conclusion | Yaʿlā account and bracketed transmitter variant; overlapping lower routes in Ibn Mājah 144 and Tirmidhī 3775 |
| [24/2/14/13](https://thaqalayn.com/hadith/24/2/14/13) | [p. 117](https://najafdesertlibrary.com/book/كامل-الزيارات/v/1/p/117) | Naṣr vs Naḍr, pronoun dependency; compare Tirmidhī 3733's longer route and conditional wording, not its grade transferred to Kāmil |
| [24/2/19/2](https://thaqalayn.com/hadith/24/2/19/2) | [p. 137](https://najafdesertlibrary.com/book/كامل-الزيارات/v/1/p/137), [p. 138](https://almntqim.com/1133_كامل-الزيارات/138_الصفحة) (second digital host) | Unnamed prophet; footnote concerns alternate intermediate link, not a full grade |
| [24/2/19/3](https://thaqalayn.com/hadith/24/2/19/3) | [p. 138](https://almntqim.com/1133_كامل-الزيارات/138_الصفحة), [p. 139](https://najafdesertlibrary.com/book/كامل-الزيارات/v/1/p/139) | Report's identification of Ismāʿīl and return motif, not Quran wording |
| [24/2/79/1](https://thaqalayn.com/hadith/24/2/79/1) | [p. 358](https://najafdesertlibrary.com/book/كامل-الزيارات/v/1/p/358), [p. 359](https://najafdesertlibrary.com/book/كامل-الزيارات/v/1/p/359) | Opening salutation, bracketed variants and commentary distinct from prayer; not a complete liturgical collation |
| [24/2/79/5](https://thaqalayn.com/hadith/24/2/79/5) | [p. 375](https://najafdesertlibrary.com/book/كامل-الزيارات/v/1/p/375) | Continuation and heir salutations; editor notes attribution difficulty, p. 374 unavailable |
| [24/2/106/1](https://thaqalayn.com/hadith/24/2/106/1) | [p. 536](https://najafdesertlibrary.com/book/كامل-الزيارات/v/1/p/536), [826] | Saʿd from al-Riḍā, promised reward, no historical date |
| [24/2/106/2](https://thaqalayn.com/hadith/24/2/106/2) | [p. 536](https://najafdesertlibrary.com/book/كامل-الزيارات/v/1/p/536), [827] | Nephew/aunt wording and unnamed intermediary; not the same route |

Sunni comparison passages are [Ibn Mājah 144](https://sunnah.com/ibnmajah:144), [Tirmidhī 3775](https://sunnah.com/tirmidhi:3775) and [Tirmidhī 3733](https://sunnah.com/tirmidhi:3733); the existing individual Arabic report checks retain the specific transmission and grading distinctions. The digital page heading sometimes names the next chapter even where the preceding report continues (p. 117). The Najaf Desert Library p. 138 and p. 374 fetches were unavailable; the former was checked via Almntqim p. 138, the latter is explicitly partial. These hosts represent the cited print edition, not independent manuscript witnesses.

**Follow-up:** ADR 0147 locates the previously unavailable p. 374 opening in a second digital transcription of this same edition, with pp. 374–377 and a split report numbering. The historical limitations above describe the original batch; see that ADR for the corrected current pointer.

## Navigation and tests

The report index lists the 22 selected matches from volume 24, retains both original source links, states translation credit, and shows the checked continuations. The individual register, standalone tafsir and comparative readings link to the exact matching pointer; Arabic and English Thaqalayn source URLs normalize only for that pointer. Unmatched or chapter-level references do not inherit a match. Reverse index links retain the existing related readings and register context; no new report route, named grade or Mizan scale is counted. Unit and responsive browser tests cover locator uniqueness, original attribution, reciprocal links and boundary cases.

The 22 mappings cover the currently selected exact references identified in the close-reading data, not every Kāmil report, chapter-level devotional citation, manuscript witness, or chain. Print scan verification, the unavailable p. 374 opening, and individual grades remain open. Do not increase audit marks based on the number of links alone. No reader snapshot, Quran text, source permission, daily feed, database or security policy changes.
