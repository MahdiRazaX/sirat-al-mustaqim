# 0022 · Reading position, comparison and guided study

## Decision

Keep the reader on its current verse during an orientation change, a change of type size or a switch into or out of focus mode. When a verse is taller than the viewport, preserve the relative reading position within the verse. Suppress temporary scroll positions during a layout change and return control immediately on reader input. The Quran viewer still uses the existing licensed edition.

The homepage, licenses and debate directory derive their counts from the same published study projection and the same verdict eligibility checks. Edition dates use Toronto civil time, with the original timestamp retained in the source record. A filtered share names the selected evidence and carries the full verdict separately with its confidence. Direct links follow the existing edition and evidence checks.

The comparison link uses `#<study-id>-compare`. A single evidence category controls both traditions. Narrow screens default to stacked text with an optional split view. Context studies show only the direct commentary pair in this view. A pending study retains its references and has no verdict or comparison of a withdrawn edition.

The timeline adds an ordered event selector and preserves the existing anchors, people, date filters and sources. Reading journeys combine links into three sequences. The optional `journey` parameter is matched against curated paths only. Explicit checkmarks and per-journey resets belong to the reader’s browser. Checkmarks track a reading action, independent of automatic visit history, and confer no endorsement. A changed study always opens its current edition.

## Research scope

The companion at `/appointment/` tests one premise of the first succession argument. It is separately identified as an AI source study. It leaves the edition feed, sealed assessments, scale and human review history untouched. The comparison tests divine initiative, the scope of a command, the person identified, the office and its timing. Distinguish authority attributed to God from a public instruction naming a successor. Distinguish an early participant’s conclusion from an instruction of the Prophet. The opposing readings and conditions for revision are visible with the assessment.

Direct commentary links use the [English abridgement of Ibn Kathīr](https://quran.com/2:30/tafsirs/en-tafisr-ibn-kathir) and [Nūr al-Qurʾān](https://thaqalayn.com/quran/2/30) for 2:30, 2:124, 2:247, 38:26, 28:68, 33:36, 4:59, 3:159 and 42:38. See `apps/web/lib/appointment.ts` for the thirteen individually linked reports, their precise locators and the limitations of the reported grades. The [book-relative address for al-Bukhārī 7218](https://sunnah.com/bukhari/93/78) identifies the number and the complete report. The digital editions remain external. No external text, permissions or grade rules are imported.

## Checks

Run the build, unit suite and the public site and verdict Playwright tests. On the licensed preview verify that 2:255 is still current on returning to portrait and after leaving focus mode, that the landing page resumes there, and that the raw study digests still match the public reader. Test the comparisons with narrow and wide screens, no horizontal document overflow, unavailable verdicts, linked journeys, shared filters and timeline navigation.
