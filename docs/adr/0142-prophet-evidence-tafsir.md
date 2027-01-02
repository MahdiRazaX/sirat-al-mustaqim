# ADR 0142 — Comparative Quran notes for existing prophetic evidence questions

Status: accepted for implementation; live proof to be appended only after release.
Date: 2027-01-02

## Decision

Add 20 independently authored, verse-specific close readings to the existing Quran and Prophets/Imam Ḥusayn evidence journey. Distinguish the text's own speakers and setting from direct Sunni and Twelver commentary, later reported applications, shared witnesses and reader comparisons. Do not expand unrelated sections. No source edition text, permission, feed or assessment changes.

Focal references: 2:249, 2:250, 2:251, 3:52, 5:27, 5:28, 5:29, 6:87, 7:124, 7:125, 7:126, 11:37, 11:40, 11:54, 11:55, 11:56, 11:81, 11:84, 11:85, 11:86.

Both focal direct commentaries were read in their actual group or individual verse. Nūr 7:124 was inaccessible on its individual Thaqalayn URL; the grouped 7:124–125 passage in Al-Islam.org vol. 6 §14 and the adjacent Thaqalayn page were read. The sources are not presented as independent eyewitnesses. A pair of direct commentaries is sufficient for a comparison when an additional report would be irrelevant or unverified. The data includes exact locators, original paraphrases and limits. The al-Maḥāsin 1/105 no. 87 Arabic wording materially clarifies the difference in the 5:29 interpretations; its named individual grade remains open. For 3:52, Mirʾāt al-ʿUqūl vol. 26 p. 266 explicitly grades report 396 majhūl; Thaqalayn labels the locator 16/266, a bibliographic discrepancy, not a Quran alteration. 11:86 distinguishes the commercial context from the reported greeting to al-Qāʾim, whose al-Kāfī 1/4/107/2 route bears a majhūl attribution. Al-Ṣadūq's al-Amālī 45/18 is collective ark analogy rather than an exclusive definition of al-Ḥusayn, and has no newly verified named individual grade. Correct the pre-existing 5:28 guide attribution: the commentary says the reason for restraint is reverence for God, not incapacity; a legal conclusion about self-defence is editorial.

The exact evidence question gets a path/evidence parameter and stable anchor, with the relevant panel opened. Existing Quran links are retained; an additional close-reading link is shown only if a note exists. The reciprocal links explain connection type rather than implying an occasion of revelation. Count distinct verses once. The index and evidence page derive coverage from the same data: 38/68 current question-linked verses, 30 still without standalone readings. Total standalone notes 358/6236 (5.74%), 5,878 without such notes. This is not comprehensive coverage.

## Checks

Unit tests require distinct note count, exact direct sources, complete reciprocal coverage for every existing question with a note and precise alternative source/grade limits. Browser tests at 390 px and 1280 px start with a Quran reference search, move to a specific non-first evidence item, return to the close note, and check the al-Qāʾim report locator. Protected preview and production require exact immutable edition hash, 6,236 reader verses, all 100 assessments, and actual routes. No score increase before public verification; substantial coverage deficit remains.
