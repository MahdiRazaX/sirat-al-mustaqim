# 0026 · Evidence dossiers for the foundational debates

Preview · 27 December 2026

The original comparisons define this series. The 16 dossiers are views of studies in the 100-study collection. They do not add studies or votes. The index is at /turath/dossiers/. Each detail page joins the published reader to the active Mīzān comparison, its original paired arguments, the focal word note, one close reading and a challenge. A changed edition, missing required citation, unmatched word study or revision mismatch withholds the dossier. Review the notes before changing foundation-revisions.json.

The source list deduplicates by report locator, otherwise by URL. Quran verse references are counted separately. Counts include grammar and commentary. Counts cannot establish corroboration. The Mīzān label is determined from the current all-evidence view. The six extra report locators in dossier-reports.ts are Dossier comparisons. They and the four supplementary commentary links in foundations.ts do not alter the scale, the amendment feed or the Quran. The report register also serves earlier readers. Rebuild it with node --import tsx scripts/report-register.mjs and inspect the diff.

## Source checks

Each dossier identifies its focal passage through testsByStudy. The twelve additional readings are located at Muslim 2725a and 1825, Bukhārī 6491 and 3455, Tirmidhī 3788, al-Kāfī 8/1/341/1, 1/4/52/1, 8/1/143/1, 1/4/126/1, 1/4/80/5 and 1/4/130/5, and Maʿānī 28/1/30/2. Grade notices are attributed to the linked digital witnesses. Print collation and full narrator criticism remain outstanding.

For al-Kāfī 1/4/52/1 compare the Arabic reference to character with Quran 68:4 and the English display pointing to 64:4. For 8/1/341/1 check the change of grammatical subject near the final pledge. These are digital reference and translation issues. Neither establishes a change in a manuscript. For Nūr al-Qurʾān on 20:29 the direct Thaqalayn page was unavailable during review. The alternative witness is An Enlightening Commentary, volume 9, Surah Ta Ha, verses 29–32, fourth request, Al-Islam.org.

## Verification

Run the evidence-views, report-directory and foundations suites with node --import tsx --test. Also check the current public reader, all 16 rendered dossier pages, links to the report directory and Mīzān, expanded sources and narrow layouts. No new authentication grade, source licence or human endorsement follows from a successful test.
