# 0086 — From thematic readings to ten focal verse comparisons

Date: 2027-01-01 (Toronto)

Status: Accepted for implementation; release evidence subject to CI, protected preview and public semantic verification under ADR 0044.

## Context and decision

The existing thematic readings contain useful interpretive comparisons, but ten of their focal or supporting verses had no standalone entry in the per-verse tafsir index. Add `thematic-tafsir-readings.json` without replacing either of the two existing note collections. Use the same reading pane, index and explicit reciprocal thematic links; these are original AI editorial paraphrases, not a new corpus, Mizan reassessment, translation or attribution of scholarly approval.

Each focal passage was checked in the Ibn Kathīr English abridgement (Quran.com) and Nūr al-Qurʾān English display at Thaqalayn. The corresponding Al-Islam.org edition/section is linked as alternate access to the same Nūr commentary, not a second witness. Individual report locations and language checks in the notes qualify the comparisons.

| Verse | Existing thematic reading | Focal evidence and limits |
|---|---|---|
| 24:35 | light | Ibn Kathīr's glass/heart reading; Nūr's light as guidance and its bearers. Al-Kāfī 1/4/13/5 Arabic/English and al-Tawḥīd 14/2/15/5 Arabic give distinct mappings. Ibn Shammūn's name is clearer in Arabic. Al-Behbūdī's displayed non-inclusion is not an individual positive grade. |
| 24:36 | light | Mosques in Ibn Kathīr's 24:36–38 block; Nūr's syntactic options and devotional application. The al-Thaʿlabī attribution via Rūḥ al-maʿānī in Nūr note 6 is indirect; do not assert an independently verified chain. |
| 57:12 | light | Both direct commentaries emphasize faith and conduct. The application to Imams is from the **same** Kāfī 1/4/13/5 entry, not a new independent report. Its appended similar report does not reproduce this specific clause. |
| 16:68 | bee | Both commentators read the animal and direction; Nūr distinguishes uses of waḥy. Al-Mīzān 16:65–77 (displayed vol. 24 pp. 123–150), traditions no. 3 cites al-Qummī through ʿAlī ibn Mughīra; its author labels these readings metaphorical. |
| 16:69 | bee | Physical benefit and reflection; ethical illustration versus Bukhārī 5684's specific reported episode. Same al-Qummī report and same Ibn Kathīr commentary block as 16:68. No medical advice or universal remedy asserted. |
| 2:1 | openings | Competing readings of the letters, including shared alphabet challenge. Nūr's attributions to al-Ṣādiq, Zayn al-ʿĀbidīn and al-Riḍā are cited as such; no chain collation or decoding formula. |
| 2:3 | unseen | General faith and practice; Kamāl al-Dīn 39/1/5/3 differs from 39/1/5/2 and 39/2/31/19 (the latter two share unnamed intermediaries and Dāwūd route). Do not infer personal identity from a general category. |
| 6:158 | awaited-sign | Bukhārī 4635 offers a different sign. Kamāl al-Dīn 39/1/5/4 Arabic distinguishes the attributed response and author's ensuing Yūsuf argument; no prediction date or new grade. |
| 67:30 | receding-water | Physical water and a transmitted comparison. Al-Ghayba 27/1/27/3 and /5 share Saʿd ibn ʿAbd Allāh but have different speakers/propositions; the attribution of the specific twelfth Imam is commentary. |
| 61:9 | promise-of-guidance | Repeated clause, with 9:33 and 48:28. Kamāl al-Dīn 39/2/55/16 Arabic/English reviewed; quote location is ambiguous, translated phrase differs, the report is not a present-day instruction. |

The index increases from 95 to 105 distinct standalone notes, of 6,236 Quran verses, approximately 1.68%. These are ten new focal *readings*, not ten new Mizan studies or ten independent hadith witnesses. The earlier 77/77 audited supplemental source records and 100 Mizan assessments are preserved. The two exact direct links, alternate Nūr display, report locators where relevant, explicit challenges, and existing thematic routes are contained in each JSON entry.

## Acceptance checks

- Ten new keys do not collide with the 87 previous and eight Imam-focused notes. Exactly one indexed note per ref; all prior source audits remain unchanged.
- For each focal verse, test direct locators, the existing thematic ID and the route in both directions, plus source-specific limitations, not just status.
- Browser regression at 320, 390, 1280 and 1440; exact Arabic-digit search, link destination, counts, no horizontal overflow. Placeholder CI exercises paths and links; actual verse panes require licensed-snapshot preview/public verification.
- Release must use only the existing Vercel project and immutable reader snapshot; no changes to Quran text, research edition feed, security or permissions. Keep the scorecard at 7/10 for per-verse tafsir until broader coverage justifies a different mark; 105/6,236 is not comprehensive. No change to the overall score merely for ten additional notes.
