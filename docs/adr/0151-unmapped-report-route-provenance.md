# ADR 0151 — Review the five remaining unmapped report routes without inventing routes

Date: 2 January 2027. Status: candidate, not live.

## Decision

The directory has 244 source records, 239 with one or more selected routes, five without. All five now have separately labelled source-specific provenance reviews, not fabricated route arrays or new grades. This is distinct from the Arabic-passage and grade-provenance audit in ADR 0144. The existing missing-chain filter still returns exactly five, and the record's Quran, person and comparison links are preserved. No rights, Quran, Mizan assessment or daily feed changes.

| Record | Individually inspected evidence | Limit |
| --- | --- | --- |
| 34/1/11/2 | Faqīh vol. 1 no. 89 pp. 45–46, Wasāʾil vol. 1 chapter 34 no. 1181 pp. 448–449, including its explicit mursal characterization and separate Kāfī 3:34 no. 5 citation | Page 46's adhan analogy is compiler prose after the attributed quotation. Parallel paths do not restore Faqīh's omitted route. |
| 9/2/5/12 | Muʿjam Arabic extract; al-Irshād 1:179–180 and 1:232; Jāmiʿ al-Tirmidhī 3788 | Different propositions/settings: exact anthology antecedent and chain not established. No transfer of evaluation. |
| 32/1/156/3 | al-Iḥtijāj 1:256–258 and Kanz al-ʿUmmāl 16:185–186 no. 44216, Ibn Abī al-Ḥadīd 9:189, Bukhārī 7100 | Shared lower attribution Yaḥyā → ʿAbd Allāh ibn al-Ḥasan → attributed ʿAlī; the chronological gap remains. Not two independent witnesses. Wording differs, no inference of motive. |
| 32/1/67/2 | al-Khaṭīb Maṣādir 2:53–54 (no. 65), al-ʿArshī Istinād pp. 45–46 (no. 64), Bukhārī 3799 and 6830 | Numbering and later bibliographical leads do not establish a route. Abū Ḥayyān and al-Murtaḍā leads not independently collated. |
| 32/2/58/362 | Ibn Abī al-Ḥadīd Sharḥ 17:141 (letter 58, apparatus), Bukhārī 3181 and 447 | Small Arabic variant in imagery, distinct Sunni historical reports; no recovered connected letter route. |

Exact public links are recorded in `apps/web/lib/report-route-gaps.ts`; summaries are original analysis of the identified digital pages and do not reproduce a corpus. The displayed grades are unchanged. In particular 147 records still lack a named individual evaluation. Named authorities' grades are version-specific; a bibliographical notice, source characterization, collection inclusion or shared attribution is not a grade.

## Verification

Unit coverage checks the exact complement of selected routes, source links, unchanged individual-grade boundary and key limitations. CI-selected browser tests visit every record through the actual missing-route filter at 390px and 1440px, check the source links, Quran link, explicit limitations and return path. All licensed-reader checks and CI must pass before release through ADR 0044. No score decrease or increase asserted until protected preview and live validation.

## Remaining

The five records still lack selected mapped routes; the review explains why. Earlier antecedents and manuscript/print comparisons, independent corroboration and individual grading remain open where not documented. More than half the registry has no named individual evaluation. This does not authenticate any entry or imply scholarly endorsement.
