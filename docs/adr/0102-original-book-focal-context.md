# ADR 0102 — Close readings at the original book guides' focal and surrounding verses

Date: 2027-01-01. Status: accepted for implementation; release proof belongs in the PR and live audit.

## Context

ADR 0100 recorded 163 standalone close readings, all 82 distinct focal verses of the 100 pinned studies, and 51 distinct passages in the 19 thematic guides. The 22 original book guides in `turath-books.json` had seven distinct focal verses without a standalone close reading. This batch closes that particular gap and adds eight adjacent context passages, without implying full Quran coverage.

## Evidence and decision

Read both named direct commentaries for each of the 15 individual verse locators: Ibn Kathīr (Quran.com English abridgement) and Nūr al-Qurʾān (Thaqalayn English commentary). Preserve the shared grouping of several passages in the displayed commentaries. Each row in `book-context-tafsir.json` identifies the exact two URLs, the relationship to the original guide and a separate source comparison; these are original analysis, not quotations or external endorsements.

- 2:256–257 (al-Ṣadūq, *Regarding the Chair*, Fyzee, WOFIS 1982): separate the two adjacent propositions and the source's apparent reference to 2:256 for words in 2:255. Abū Dāwūd 2682 (al-Albānī ṣaḥīḥ) supplies a particular occasion through Ibn ʿAbbās; Nūr describes a different account. Neither is the text of the Quran.
- 31:12–19 (Tuḥaf al-ʿuqūl, Badr Shahin, Ansariyan, long counsel and distinct short item no. 142): read gratitude, monotheism, parenthood, the limit on obedience, accountability, public responsibility, pride and measured speech in order. Al-Kāfī 1/1/0/12 directly cites 31:12, but Mirʾāt 1/38 labels this route mursal; al-Behbūdī did not select it. Bukhārī 3360 and Muslim 124a share the lower Ibn Masʿūd route; an English verse-number discrepancy is not scripture alteration. Bukhārī 5971, Muslim 49a, Abū Dāwūd 4084 and Bukhārī 3303 each serve a separate specific comparison. The counsel attributed to ʿAlī is not a direct recitation of every passage in this group, and its complete chain isn't displayed.
- 34:18–19 (al-Ṭūsī, *Reports of the Emissaries*, 294–295; Thaqalayn 27/1/40/3 and al-Muḥsinī selection 9/3/89/3): distinguish physical settlements from the attributed interpretive analogy. The original and selected versions share the correspondent and lower material; al-Muḥsinī's classification does not grade the other route. The digital translation discrepancy requires print collation; no motive attributed.
- 35:31–33 (al-Ṣadūq, *ʿUyūn*, chapter 23 report 23-1, Thaqalayn 11/2/23/1): locate the debate about election and distinguish its special household reading from Ibn Kathīr's broad community interpretation and Nūr's wider application. Neither adjacent verse is itself an independent designation report. Named grading and full print collation remain open.

Provide a direct link from each guide's exact verse section to a standalone note when one exists; only count notes with actual content. Expose the 22-guide coverage boundary on the index with separate navigation for the new readings. Preserve all original reader data, source rights, feed, pins and Mizan assessments.

## Accounting and limitations

178 unique standalone close readings / 6,236 verses (2.85%). Seven focal gaps of the 22 original book guides completed, eight adjacent contextual readings added; not full coverage of the later expanded books, devotional catalogue, or Quran. No score increase merely for added counts: per-verse tafsir remains 7/10. 77 of 77 previously locator-only supplemental leads audited as in ADR 0100, not independent witness verification. The separately maintained source records and daily feed are unchanged.

Unit tests assert unique locators and guide coverage; responsive browser tests verify exact Arabic-number reference search, direct guide-to-verse destinations, and reciprocal links when the licensed edition is populated.
