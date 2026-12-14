# ADR 0004 · Bilingual reading and linked source records

December 14, 2026 · Implemented for Development and Preview.

A reader can open a numbered verse from the home page, the search page or the Quran reader. A pasted Arabic verse is hashed locally and resolved against stored verbatim hashes. Identical wording at multiple locations returns every matching reference. Search supports Western, Arabic-Indic and Eastern Arabic-Indic digits. The reading surface uses one cream background across device color preferences.

## Editions

The English edition has its own rights, source bytes, checksum and revocable preview selection. The import binds each English locator to an existing verse in the pinned Tanzil edition. An administrator can remove the English selection independently, and repeating the import preserves that decision. English defaults on and readers may hide it.

The selected translation is Talal Itani’s ClearQuran, Allah Edition, dated October 9, 2026. Its SHA-256 is `138b00041d6013f2dd96e84038529044da53748e8c534942af37edd2a4ca3eb5`. Credit and the license appear alongside the reading controls. [Publisher’s terms](https://clearquran.com/download/) · [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/)

## Research scope

Mizan presents the working question and reading prompts. Turath gives the exact edition locators for the same three report records. Both projections reference the Arabic import, surah and ayah through a foreign key. The comparison is pending scholarly review. Assessing chains, dependency, contrary evidence or theological implications requires further research and independent review.

| Digital edition | Locator |
| --- | --- |
| Thaqalayn, Al-Kāfī | [Volume 8, book 1, chapter 143, hadith 1](https://thaqalayn.com/hadith/8/1/143/1) |
| Sunnah.com, Ṣaḥīḥ Muslim | [Hadith 810, book 6, hadith 313](https://sunnah.com/muslim:810) |
| Sunnah.com, Sunan Abī Dāwūd | [Hadith 1460, book 8, hadith 45](https://sunnah.com/abudawud:1460) |

The preview stores bibliographic metadata and reading questions. Upstream hadith texts and translations stay at their respective editions. The sample is limited to these locators and carries no corpus-wide coverage code or authenticity finding.

## Database boundary

Migrations 0004 and 0005 use forced row security. The API login has execution access to narrow read functions. Direct table reads and writes require the owner. Visibility is independently revocable. The source-preview routes require an enabled preview environment. Approved knowledge and AI retrieval continue to use their separate publication projection.
