# ADR 0049 — In-context readings of guidance and explanation

Accepted for AI editorial implementation on 2026-12-30. Independent scholarly review is pending.

## Release checkpoint before this batch

PR 11 (collection search), main 258fbb4617a6af8faced542784a05067a57d815a, passed pull-request CI 52884442104 and main CI 52884953693. Protected preview dpl_5AnVXSdENKL5rdLo7aGvGpKSBVta verified the unchanged licensed reader, 19 semantic checks and pagination. Production dpl_4dtzi9NBKZzWxQ4GP2ATNjEFEkxc was READY with the public alias; 25 public routes were checked, including all 100 current assessments/editions, an Arabic verse and Arabic/English text search. Responsive automated checks at 320/390/1280/1440 passed using the public placeholder. Browser submission verified Ghadir Khumm and 2404d, then followed the exact Muslim report. This is a search and navigation improvement, not a new hadith corpus or completion of all research. The existing daily feed is unchanged.

## Source work

Three new close readings extend the nine existing readings to twelve. Each distinguishes Quran context, the abridged Sunni commentary, the Twelver commentary, additional Arabic al-Mizan reading and the inference tested against exact reports. The precise digital edition URLs and locators are in tafsir-readings.json. Read individually, not as a bulk corpus:

- 16:43–44: Ibn Kathir, Nur vol. 8 section 6, Arabic al-Mizan 16:41–64 (at 16:43–44 and report discussion). Bukhari 631 (teaching), Muslim 2408a (Book and household). Delegated teaching and household duties are not identical propositions, nor is either a list of successors. The verse identifies the Prophet's duty, not all later exegetes.
- 21:71–73: Ibn Kathir, Nur vol. 10 (PDF page 75; direct verse view), Arabic al-Mizan 21:48–77 (at 21:73 and report discussion). Al-Kafi 1/4/15/1 (al-Majlisi, Mir'at 2:376, marfu') and 1/4/25/2 (Mir'at 2:443, weak resembling muwaththaq). Al-Mizan's reference to the same attributed address from al-Kafi and Uyun is not independent corroboration. The latter report contrasts 21:73 and 28:41. The digital Sarwar rendering of the opening contrast differs from the Arabic reference to God's command; no claim of a changed Arabic edition.
- 32:23–25: Ibn Kathir, Nur vol. 14 section 3, Arabic al-Mizan 32:15–30 (at 32:23–25). Nur privileges the apparent legislative meaning of command here while considering creative command. Al-Kafi 1/4/25/2 is relevant by analogy only; its cited verse is 21:73. Do not treat distinct Twelver exegeses as a single position.

Supplemental audits for almizan-16-44, almizan-21-73 and almizan-32-24 now document the textual context and scope, keyed to the existing source records. The original records are frozen: editing even their notes would invalidate the evidence digests of the current Mizan dossiers, as verified by the first PR CI failure. The separate audit layer preserves those digests. The count of 87 tafsir leads and 77 locator-only source records is unchanged; three of the latter have a new audit, so 74 lack an accompanying audit. The public index distinguishes these counts. Linked named grades are reported as such, not our own authentication. The Arabic and linked English digital editions were examined, not independently collated against print; the sources remain subject to their edition rights. No source text is copied into the application. Behbudi's nonselection of these reports is not a grade.

## Limits and next work

These passages support a divine guidance argument without resolving the post-prophetic selection rule. A demonstrably independent report explicitly connecting the offices, a checked chain and variant comparison, or stronger contrary evidence can change the assessment. No Mizan verdict, Quran text, licensed edition, research feed, permission or endorsement is changed. The remaining locator-only entries need individual close readings; a count of indexed verses is not a count of completed commentary studies. Tests check exact links, semantic distinctions, index counts and responsive navigation. Production release still requires the immutable reader checksum and populated-reader verification under ADR 0044.
