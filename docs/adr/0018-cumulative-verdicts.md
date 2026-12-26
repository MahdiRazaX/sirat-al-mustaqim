# 0018 · The 16 cumulative Mizan verdicts

26 December 2026. The owner requested a comparison of the original sixteen debates. Each comparison gives a winner and a loser on a defined question. Both arguments have to explain the evidence. Several conclusions have support within both traditions. The site discloses its Twelver perspective and identifies the work as AI analysis.

## How to review the result

1. Compare what each source says in context. Distinguish the text of an account, its narrator’s interpretation and a commentator’s judgment.
2. Compare the accounts together. Look for common transmitters and distinguish an independent witness from a second edition or a later explanation. Reuse of a report elsewhere on the site gives it no additional weight.
3. Test the inference in both directions. Apply the same requirements for timing, wording, corroboration and scope to each candidate. State the strongest objection and evidence that could change the verdict.

For example, the reports of the family meal require comparison across the two works of al-Ṭabarī, Musnad Aḥmad 883 and 1371, and al-Mufīd’s al-Irshād 1:49–50. The route in al-Ṭabarī’s History 2:62–63 and his commentary on 26:214 overlaps despite the difference in wording. A reported family instruction, a universal succession order, an intention to write and a public pledge are four different propositions.

## Edition and display

The original catalogue and its citations stay intact. The sixteen new assessments use the documented updates feed. The 34 linked studies retain their earlier comparisons. The directory at /mizan/verdicts/ displays the sixteen comparisons, with their own source alignments, objections and tests. See /methodology/ for the decision rule.

The reader binds comparisons.json to the digest of the normalized revision from validUpdates. Supplementary locators in comparison-sources.json belong to the reader. They are outside the catalogue digest. Recheck them when updating any comparison. The reader withholds the decision if the edition, verse or required records no longer match. Bibliography establishes where to inspect evidence. Publication conveys no human endorsement.

## Checks

Run npm run check and the public site and verdict Playwright suites. Verify the production data snapshot against the preceding release, run scripts/check-public.mjs and check the index and detail pages on a narrow touch viewport. A deployment without the separately licensed snapshot cannot serve the reader.
