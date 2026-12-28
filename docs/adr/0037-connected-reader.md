# 0037 · Connecting a verse to Turath and the household

28 December 2026 · OpenAI Codex · Reader implementation and source inventory. This extends [the library decision](0024-owner-review-and-library.md) under the existing AI edition policy. The original questions and biographical comparisons remain open to correction and independent review.

## A durable address for each verse

The reader resolves `/quran/{chapter}/{verse}/` against the chapter lengths. A released edition supplies both the Arabic witness and Talal Itani’s English translation. Their display, credit and copying rules remain under SRC-TANZIL and SRC-CLEARQURAN-EN. Search keys, study questions and position annotations stay separate. There is no new text import.

The [sitemap](../../apps/web/app/sitemap.ts) includes the 6,236 individual verse addresses only when the public reader has a released snapshot. The verse route requests no indexing otherwise. Each reading guide and household profile has its own public URL. Public discovery excludes the private submission and review queues. Sitemap inclusion makes pages discoverable. Search engines decide what to index.

The [reader connections](../../apps/web/lib/verse-connections.ts) use explicit verse references and existing study IDs. A related reading may concern a study of the passage even if the cited work never quotes that verse. Distinguish direct references, thematic comparisons, transmission judgements and theological inferences. An empty result says only what has been connected so far.

The six commentary links continue SRC-FIELD-TAFSIR. They request a passage in Nūr al-Qurʾān, al-Mīzān, Majmaʿ al-Bayān, al-Tibyān, Ibn Kathīr or al-Ṭabarī. Some publishers group verses. The reader makes no claim that six discussions have been checked for every verse.

## Word positions

Thirteen local prompts combine a short contextual gloss, a question and a check against the selected Arabic form. Their addresses are 1:6:1–3, 2:255:7 and 42, 3:61:17 and 20, 5:55:2, 24:35:7, 9 and 12, and 33:33:20 and 24. The [lookup for 3:61:17](https://corpus.quran.com/wordmorphology.jsp?location=(3:61:17)) illustrates the link convention. Compare the selected word itself because word boundaries can differ. The links grant no local coverage guarantee for other positions.

This use of the [Quranic Arabic Corpus](https://corpus.quran.com/license.jsp) covers external navigation only. No morphology dataset or third-party gloss table enters the project. The separate [word-family analysis](0031-word-families.md) has its own scope and checks.

## What counts as a reading guide

The [guide index](../../apps/web/lib/turath-paths.ts) contains 352 distinct guide URLs and 352 distinct target URLs in this revision. Of those, 200 concern books, chapters, articles or individual source readings, 96 concern supplication and 50 concern visitation. The other six are the original individual devotional report readings, three in each devotional section. Counting by section alone therefore gives 99 and 53. A guide contains a bibliographic locator, an original question or comparison and links to further study. Several entries can concern one work.

| Register record | Source of guide data under `apps/web/lib/` | Guides |
| --- | --- | ---: |
| SRC-TURATH-GUIDES | `turath-books.json` and `turath-guides.json` | 46 |
| SRC-DEVOTION-REPORTS | Six individual reports in `turath-paths.ts` | 6 |
| SRC-GUIDES-ALISLAM | `phase2-books.json` (78), `phase2-shelf.json` (85), `phase2-devotions.json` (74) and eight entries in `phase2-prayers.json` | 245 |
| SRC-GUIDES-DUAS | Duas.org visitation entries in `phase2-prayers.json` | 20 |
| SRC-GUIDES-THAQ | Twenty chapters in `phase2-prayers.json` and fifteen source readings in `phase2-reports.json` | 35 |

The guide fields contain 318 distinct verse addresses and 98 distinct study IDs. Neither figure counts the full reader, the indexed hadith library or newly issued Mizan findings. An exact citation such as [the longer Najran narrative in Ḥayāt al-Qulūb, vol. 2](https://al-islam.org/hayat-al-qulub-vol-2-muhammad-baqir-majlisi/account-mubahila-imprecation-ceremony) helps a reader test the chronology. Evidence for an interval alone cannot establish three full days of debate.

SRC-DEVOTION-TITLES still covers a separate index of 72 Arabic and English title pairs, including 67 supplications and five visitations. All 54 numbered Ṣaḥīfah supplications have matching guides. The [fifteen Whispered Prayers](https://al-islam.org/15-whispered-prayers-sahifa-al-kamila-sajjadiyyah) form a different cycle. The bilingual index overlaps with the guides. Adding these totals would double-count prayers.

## Household chronology

The [household index](../../apps/web/lib/household.ts) connects fourteen profiles to 26 distinct verses and 31 studies. Five people already appear in the early history directory. The [biographical evidence](../../apps/web/lib/household-evidence.ts) records dates, witness locations, questions and connections separately. It contains 62 distinct source URLs.

* SRC-HOUSEHOLD-THAQ covers 28 Arabic and English openings of al-Kāfī, vol. 1, book 4, chapters 111 and 113–125, one chapter comparison at 1/4/69 and eighteen report links.
* SRC-HOUSEHOLD-ALISLAM covers the chronological appendix to al-Mīzān, vol. 1 and the attributed discussion in ʿUyūn akhbār al-Riḍā, vol. 1, chapter 23, report 23-1. A later interpreter and a participant in an earlier event have distinct roles.
* SRC-HOUSEHOLD-SUNNAH covers five URLs for al-Bukhārī 2704, 4240–4241 and 6830, Muslim 2404d and al-Tirmidhī 3713.
* SRC-HOUSEHOLD-IRANICA covers eight specialist articles. The evidence file gives each article’s passage and page range.

Compare the [Arabic](https://thaqalayn.com/ar/chapter/1/4/123) and [English](https://thaqalayn.com/chapter/1/4/123) chapter notices for Imam ʿAlī al-Hādī (peace be upon him). The first reported death year differs between them, 254 AH and 252 AH respectively. Both give 254 AH for the second date. Preserve the discrepancy without inferring its cause. Two language links to one work do not supply two independent attestations.

## Rights and verification

The new [source](../../research/SOURCE-REGISTER.csv) and [license](../../research/LICENSE-REGISTER.csv) rows LIC-074–081 record link-only uses. [Al-Islam.org](https://al-islam.org/faqs) directs would-be republishers to individual rightsholders. Retain the author, edition, locator and original questions. Seek separate clearance before reproducing or adapting source prose. Credit [Duas.org](https://www.duas.org/mobile/about-us.html) for its pages and check each attribution. [Thaqalayn’s terms](https://thaqalayn.com/terms) limit its CC BY 4.0 grant to rights held by the foundation. Keep the existing title credits. For [Sunnah.com](https://sunnah.com/about) and [Encyclopaedia Iranica](https://www.iranicaonline.org/), follow the edition links. This decision adds no source text, translations, scans, audio or corpus licenses.

For changes, check unique guide IDs and source URLs, chapter bounds, study IDs, report pointers, chronology variants and the title-to-guide mapping in the unit suites for Turath, verse connections and the household. Test a released reader on mobile and desktop, including copying Arabic verbatim, following a word lookup, opening a source and moving across chapter boundaries. Verify sitemap paths separately from any claim about search indexing. Review each cited edition before using a reading question to support a finding.
