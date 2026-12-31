# ADR 0056 — Inheritance, ministry and the rare title naqīb

31 December 2026 · Original AI analysis; independent scholarly review pending.

## Scope

Expand Dalālah's extended guides from 14 to 18 using existing Mizan IDs; all
100 questions and their language notes remain. Add direct token-level
comparisons, named witnesses, contrasting readings and an evidentiary test.
Link 4:7, 20:30 and 20:32 to their extended guides; preserve the existing
7:142 link to the khalīfah reading as well as the new rank guide's link back
to 7:142. Each guide's primary Mizan link must lead to its own question
rather than the first related topic. No new debate, source edition, vote,
assessment, Quran text, licensed content, rights or feed changes. The navigation association lives in a separate map, not in the pinned word-note JSON. An initial PR test detected stale cumulative dossier pins after changing the note metadata; the note bytes were restored rather than refreshing or weakening any pins. The cumulative and chain tests must pass unchanged.

## In-context sources and findings

- **27:16:1 and 19:6:1–2**: [Corpus 27:16](https://corpus.quran.com/wordbyword.jsp?chapter=27&verse=16), [19:6](https://corpus.quran.com/wordbyword.jsp?chapter=19&verse=6), [4:7](https://corpus.quran.com/wordbyword.jsp?chapter=4&verse=7), [35:32](https://corpus.quran.com/wordbyword.jsp?chapter=35&verse=32).
  Distinguish the person inherited from and the entity inherited. 35:32
  names the Book explicitly, 4:7 names shares of what parents and relatives
  leave. [Ibn Kathīr 27:16](https://quran.ksu.edu.sa/tafseer/katheer/sura27-aya16.html)
  takes the inheritance to be royal and prophetic, not wealth; [Nūr 27:16](https://thaqalayn.com/quran/27/16)
  argues against excluding wealth and invokes an attributed speech.
  [Bukhārī 3092–3093](https://sunnah.com/bukhari/57/2) includes ʿĀʾishah's
  account of the claim and refusal, through ʿUrwah and Ibn Shihāb.
  The numbers share one displayed report; no independent event testimony
  is implied. [Al-Kāfī 7/2/12/1](https://thaqalayn.com/hadith/7/2/12/1)
  distinguishes the knowledge inherited by ʿAlī and estate (تركة) by Fāṭimah;
  al-Majlisī ḥasan, Mirʾāt 3/132; al-Behbūdī not selected. This is not a
  deed for the specific land. Separate alleged prior gift, estate share,
  the prophetic exception and property classification.
- **19:6**: [Ibn Kathīr](https://quran.ksu.edu.sa/tafseer/katheer/sura19-aya6.html)
  reproduces competing readings, including the mixed one transmitted via Abū
  Ṣāliḥ. [Al-Ṭabarī](https://quran.ksu.edu.sa/tafseer/tabary/sura19-aya6.html)
  expressly prefers material wealth from Zechariah and prophecy from Jacob's
  family, and records indicative and jussive recitations (preferring the
  former). Both preserve overlapping material rather than independent
  witnesses. [Nūr 19:6–8](https://thaqalayn.com/quran/19/6) records differing
  interpretations and argues for property. Its digital text misnumbers Fāṭir
  as surah 95 while quoting 35:32; the verse locator used here is 35:32,
  not a claim about alteration of Quran text. It invokes al-Iḥtijāj without
  the full transmission needed to authenticate the speech. Distinguish
  the possibility of an interpretation from proof of the historical claim.
- **20:29:3, 25:35:9, 7:142:16**:
  [Corpus wazīr lemma](https://corpus.quran.com/search.jsp?q=lem%3Awaziyr+pos%3An)
  gives two noun tokens. [Corpus 7:142](https://corpus.quran.com/wordbyword.jsp?chapter=7&verse=142)
  identifies the separate deputy imperative. [Ibn Kathīr 20:29](https://quran.ksu.edu.sa/tafseer/katheer/sura20-aya29.html),
  [25:35](https://quran.ksu.edu.sa/tafseer/katheer/sura25-aya35.html),
  [7:142](https://quran.ksu.edu.sa/tafseer/katheer/sura7-aya142.html)
  distinguish ministry and deputation. Nūr [vol. 9 20:29–32](https://al-islam.org/es/node/29534)
  was read through Al-Islam.org because the Thaqalayn verse page did not load;
  [7:142](https://thaqalayn.com/quran/7/142) also inspected.
  [Bukhārī 4416](https://sunnah.com/bukhari:4416) and [Muslim 2404a](https://sunnah.com/muslim/44/47)
  both reach Saʿd. [Maʿānī al-akhbār 28/1/30/1](https://thaqalayn.com/hadith/28/1/30/1)
  presents a different attributed explanation from Jābir via Abū Hārūn al-ʿAbdī;
  [2](https://thaqalayn.com/hadith/28/1/30/2) invokes Saʿd through the attribution
  to al-Sajjād; no named grade supplied on these pages. Al-Ṣadūq's
  [chapter commentary](https://thaqalayn.com/chapter/28/1/30) extends the
  comparison counterfactually past death. Preserve explicit prophetic
  exception, delegated duty, shared witness and unresolved scope.
- **5:12:11, 7:160:4, 18:97:8, 50:36:10**:
  [Corpus n-q-b root](https://corpus.quran.com/qurandictionary.jsp?q=nqb)
  lists three derived tokens; only 5:12 is naqīb. [7:160](https://corpus.quran.com/wordbyword.jsp?chapter=7&verse=160)
  counts tribes, not individual leaders. Building on ADR 0053, compare
  [Ibn Kathīr 5:12](https://quran.ksu.edu.sa/tafseer/katheer/sura5-aya12.html)
  (including ʿAqabah representatives and gharīb Ibn Masʿūd analogy),
  [Nūr 5:12](https://thaqalayn.com/quran/5/12) (notes 1–2), [Muslim 1821a](https://sunnah.com/muslim:1821a)
  (different title, khalīfah), and [Al-Kāfī 1/4/126/18](https://thaqalayn.com/hadith/1/4/126/18)
  (same title, descendant count and Qāʾim; al-Majlisī marfūʿ Mirʾāt 6/233,
  al-Behbūdī not selected). This is new word-level cross-reading of existing
  report evidence, not a second chain audit or a new independent witness.

All are linked digital witnesses (KSU Arabic tafsir, Corpus exact tokens,
Thaqalayn Arabic/English hadith and English Nūr, Al-Islam.org Nūr vol. 9,
Sunnah.com Arabic/English). Print editions, variant manuscripts, narrator
biographies and certain permissions for full modern translations remain
uncollated; only original summaries, short lexical forms and links are
published. No full copyrighted passages reproduced or rights broadened.

## Verification and remaining gap

Unit assertions verify guide count, exact token locators, related questions,
primary Mizan destinations, source restrictions and caveats. Browser
assertions extend the all-guide responsive path (320/390/768/1440 px) and
check the four headings, specific source links and reciprocal inheritance
navigation. Production release must still pass ADR 0044: the public
checkout's empty edition is not production; only the immutable snapshot
may populate the reader. Preserve existing 100 assessments. No automatic
promotion of scholarly status. Four additional extended guides improve
coverage but most of the 100 notes still lack a read-in-context guide;
independent scholarly review and full print collation are outstanding.
