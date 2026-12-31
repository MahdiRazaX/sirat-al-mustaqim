# ADR 0051 — Link the two calendar catalogues without merging dates

Status: accepted for implementation · 30 December 2026

## Existing coverage

The annual catalogue has 89 records; the dated reading catalogue has 56.
Identity-by-identity mapping yields 54 distinct annual cards with dedicated
readings and 35 without. No catalogue rows, date rules, computed occurrences,
citations, calendar exports or Quran text were changed. The new reciprocal
links represent reading connections, not independent attestations. Same-day
ziyārāt and other observances are not automatically mapped to a historical event.

Two reading records differ in date: the Prophet's birth (12 versus 17 Rabīʿ I)
and the first Fāṭimiyyah entry (7 versus 8 Rabīʿ II). Three readings are
single-subject presentations of combined annual cards (the Prophet and al-Ḥasan
on 28 Ṣafar; Muslim ibn ʿAqīl and Hānī). Three Qadr nights preserve the
difference between the named Hijri day and its starting evening.

## Source-specific reading

* [Subḥānī, The Message, ch. 5](https://al-islam.org/message-jafar-subhani/chapter-5-birth-prophet),
  sections on date and the two versions: contrasts 12 and 17, favoring the
  latter. He is a later author, not an independent witness to the birth.
* [Al-Kāfī 1/4/111/0](https://thaqalayn.net/hadith/1/4/111/0):
  introductory chronology in the accessible Thaqalayn digital edition
  records 12 Rabīʿ I and Friday; al-Behbūdī did not select this entry.
  This is a chapter notice, not a numbered chained report. A print-edition
  collation and its provenance are still needed. It challenges an
  overly simple Sunni-12 versus Shia-17 distinction.
* [Ṣaḥīḥ Muslim 1162e](https://sunnah.com/muslim:1162e), book 13, report
  256, Abū Qatādah's narration: Monday fasting is connected to the birth
  and revelation. It gives no month-day. Neither this report nor Quran
  33:21 and 21:107 fixes 12 or 17. The weekday variation remains unresolved.
* [Al-ʿAbbās Shrine notice 9615](https://alkafeel.net/news/index?id=9615&lang=en)
  and [procession 9618](https://alkafeel.net/news/index?id=9618&lang=en),
  opening paragraphs: the first announces the seventh in 1441 AH; the
  second records a procession on the eighth, 5 Dec 2019.
  These are contemporary reports of observance, not early witnesses to
  Fāṭimah's death. A locality's procession does not prove an annual death date.
* [I.M.A.M., 13 Jan 2021](https://imam-us.org/why-are-there-varying-dates-for-some-islamic-events),
  opening example: confirms communities commemorate al-Ḥasan on both 7
  and 28 Ṣafar, without independently resolving the historical chronology.

All notes above are original AI analysis. No source translation or edition is
republished. The source pages were read on 30 Dec; wider primary historical
collation, named grading of specific conflicting narrations and review of
the 35 unmatched cards' explanatory depth remain open. No scholarly endorsement.

## Verification

Unit tests assert all identities, months, expected dates, preserved variants,
combined cards, night notation and source limitations. Browser tests open the
12 Rabīʿ I reading from the 17 Rabīʿ I annual card, read the comparative
sources, return to the annual card and check reflow at 320, 390, 1280 and
1440 pixels. Production must retain 100 assessments and the immutable
licensed Quran snapshot as required by ADR 0044. Do not count these reading
links as new studies.
