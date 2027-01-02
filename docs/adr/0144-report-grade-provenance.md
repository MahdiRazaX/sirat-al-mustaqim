# ADR 0144 — Distinguish report grades from other attributions

Status: accepted for implementation and subject to release verification, 2 January 2027.

## Decision
The previous 209/244 “grading or collection attribution” count was a broad text-presence check. Some non-empty entries were merely a locator, a statement of a gap, a narrator assessment or al-Behbūdī’s non-selection. Replace it with an explicit, mutually exclusive record-level classification of the displayed evidence. Neither a named adverse grade nor ṣaḥīḥ constitutes authentication by this project. The classification is an editorial reading of existing documentation, with five newly checked evaluations, not a fresh grading of all chains.

| Displayed evidence | Records |
| --- | ---: |
| Named individual evaluation (includes adverse and qualified assessments) | 97 |
| Collection attribution only (Bukhārī/Muslim) | 98 |
| Named chain characterization only | 3 |
| Non-selection only | 3 |
| Narrator assessment only | 1 |
| No individual grade recorded | 42 |

198 carry a named grade, named chain characterization or collection attribution; 46 lack even those. 147 do not have a named individual evaluation. This is not a decrease in verified hadith authenticity; it is a correction of the metric. Unknown future IDs fail closed. Keep five unmapped selected-route records visible, not invented; all 244 retain Arabic passage checks and reading notes. Collection membership is not a second witness. Filter categories and detail links preserve query/tradition/study; exact report URLs resolve directly.

## Five source checks
- Al-Kāfī 1/4/2/4: [Mirʾāt 2/286, report 4](https://lib.rafed.net/view.php?b_id=1001&page=300&type=c_fbook), Dār al-Kutub al-Islāmiyya 2nd ed. — weak; Arabic name al-Ḥusayn supported by transcription, not a comprehensive manuscript collation. Non-selection separately retained.
- Al-Kāfī 1/4/52/1: [Mirʾāt 3/141](https://lib.rafed.net/view.php?b_id=1011&page=141&type=c_fbook), same edition — first unknown, second sound, abbreviated similarity cannot authenticate every first-route clause. Compare pp.144–145 and Quran 68:4, 59:7, 4:80 in context; not a report citing 53:4.
- Al-Kāfī 1/4/13/5: [Mirʾāt 2/358](https://books.rafed.net/view/1001/page/358), same edition — first weak, second sound; retain ambiguity of the displayed branches and the different exegetical mappings. Compare 24:35, 24:40, 57:12.
- Al-Kāfī 2/1/47/3: Mirʾāt 8/122 in the specifically linked Akhbariyyah transcription — weak. Correct the two opening branches (ʿAlī ibn Ibrāhīm through his father versus ʿAlī ibn Muḥammad al-Qāsānī directly to the common tail). 32:23–25 has its own historical context. Digital pagination and wording variants in reports do not establish alteration of the Quran.
- Ibn Mājah 144: [Dorar’s attribution of al-Albānī, Ṣaḥīḥ Ibn Mājah no. 118](https://dorar.net/h/jZg4Jz9Q?osoul=1) — ḥasan; print still to be checked. Kāmil 14/11 shared saying, 14/12 longer encounter, 14/10 distinct guidance claim; no transfer of grade across versions, sources or propositions.

Al-Muḥsinī’s Irshād anthology extract 9/2/5/12 has a candidate [al-Irshād vol.1 pp.231–232 (Dār al-Mufīd, 2nd ed., 1414/1993)](https://babelmadina.com/livre/irshad/58), within a speech attributed to ʿAlī. The differing wording and absence of a named chain in the candidate mean the route remains unmapped.

## Verification and limits
Unit assertions cover disjoint exhaustive classification, named grade provenance, route correction, exact source search and filter intersections; desktop/mobile browser flows cover all categories and five new source panels. Require CI and protected preview, existing licensed snapshot hash and exact 100 assessment checks before production. Pinned report notes used by the cumulative dossier and chain panels are retained byte-for-byte; new grade evidence is supplementary on the report detail. No new endorsements, corpus copies, Quran text, permissions, Mizan assessment, or daily feed changes. No automatic score increase. Most printed editions and independent narrator/chain assessments remain open.
