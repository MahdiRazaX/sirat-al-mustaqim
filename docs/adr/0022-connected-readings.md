# 0022 · Connected readings, narrative history and report discovery

Accepted for the public reader on 27 December 2026.

## Decision

Combine the illustrated Quran entrance, the Mizan evidence desk and the chapter-based Turath reader. Keep a single cream reading palette. The reader can move directly from a verse to a word, a commentary, a named report, an argument or an episode where those links exist. Art is original scenery. It supplies no historical evidence. The desk separates Quran, tafsir, hadith, lived history and qualitative assessment. A related item does not by itself change the assessment of a proposition.

The established catalogue has 100 Mizan editions. The 16 authored readings in `apps/web/lib/theme-studies.ts` compare particular passages at their own URLs. Source labels, external locators, a Twelver reading, a Sunni reading, the argument and its limits travel together. The three narrative sequences in `apps/web/lib/stories.ts` contain 44 passages and 54 source records. They include the Prophet’s life, Mubāhalah and the maqtal of Karbala. Expose variant dates and competing accounts. Keep the proposed three-day dialogue out of the narrative until supported. Treat the readings and narratives as disclosed AI research. Neither collection changes the 100-edition update feed, any human endorsement, or the scale eligibility rules.

## Limits of comparison

An Arabic witness, an edition, an English translation, a translator’s parenthesis, a later commentary and a web page can disagree for different reasons. Establish the publication, volume and locator of both witnesses and identify what changed before inferring a variant. For example, compare the [Arabic](https://thaqalayn.com/ar/hadith/1/4/13/1) and [English](https://thaqalayn.com/hadith/1/4/13/1) displays with Quran 64:8 and 68:4. A mismatched reference is evidence about the displayed reference. Intent and textual transmission require independent evidence. Never attribute motive to a community from such a difference.

Four comparisons place two linked summaries side by side. They distinguish the two trusts in Mālik and al-Tirmidhī, Zayd’s replies following the Khumm sermon, the speaker attributions in the Thursday narrative, and the different grammatical forms for anger in two reports in al-Bukhārī. Each summary resolves to a specific bibliographic entry in that reading. Retain the context and routes of transmission when using the comparisons. The groupings on the research page make these accounts directly accessible from the index.

## Verse and word tools

The restricted public snapshot supplies all 6,236 verse records. Keep display text and source notices unchanged. Build the in-memory concordance from separate keys on the server. Normalize Arabic marks and alif variants only for lookup and measurement. Skip an opening basmala in the word index only where supplied as a prefixed invocation, preserving 1:1 and all in-verse occurrences. Show written forms, word positions and indexing rules. This is not morphological root analysis. List the 29 surahs with opening letters and include 42:2. Counting letters supplies no proof of a hidden code.

At release, 8,842 adjacent normalized pairs occur in two or more different verses. A comparison requires reading the context, including contrary examples. Count these as reproducible text comparisons separately from authored studies. Each verse offers six external commentary lookups. Only the Thaqalayn verse identifiers have been checked in full against a provider sitemap. Template generation cannot establish that a writer discussed a particular phrase, held a view or endorsed a claim. Preserve the local fallback when the licensed snapshot is absent.

## Catalogue provenance and reproduction

Thaqalayn (Stichting Thaqalayn), [catalogue](https://api.thaqalayn.com/v1/books), [terms](https://thaqalayn.com/terms) and [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) within the provider’s rights. Credit each work, author, translator, original URL and dataset changes. Use only descriptive metadata and identifiers. Keep the original text, translations, grading, images and other third-party material on the source site. Store no fetched source bodies in Git.

Read the current licence first. To reproduce the index, save the v1 books response and the provider’s sitemap files at https://thaqalayn.com/sitemap/ for hadith-0.xml through hadith-2.xml and verses-0.xml locally under the ignored outputs directory. Run

    node scripts/index-thaqalayn.mjs outputs/catalog-probe.json outputs/sirat-report-0.xml outputs/sirat-report-1.xml outputs/sirat-report-2.xml outputs/sirat-verses.xml

The release has 24 works, 40 volumes and 40,496 distinct report URLs, with language duplicates removed. This includes some preliminary material. The script groups consecutive record numbers within their published boundaries. Missing numbers stay missing. Unit tests expand the ranges and check uniqueness and SHA-256 digests of the sorted newline-joined identifiers. Link presence establishes neither independence, scholarly grading nor a full reading of every record. Review catalogue changes, the recorded date, tests and rights before any refresh. External commentary and story links are recorded as link-only sources.

## Submission boundary and operation

A visitor can prepare a cited private draft, read a small plain-text file on the device and export a text copy. There is no server intake, AI approval, upload or publication from this form. Future submissions need an isolated review queue, evidence verification, independent human approval, abuse prevention and a documented rights decision before release.

Keep only the empty snapshot placeholder in source control. Stage a source-only build with the protected reader projection, test it before promotion and run the public checks afterwards. Roll back by promoting the previous known-good deployment. No data migration is required.
