# 0021 · Public reading and research experience

## Decision

Use a consistent set of destinations on desktop and mobile. Home brings together direct verse lookup, text search, the last reading position, a featured debate, links to the collections and the latest four dated studies. Latest research uses the same validated feed as Mizan at request time. The server can reuse a feed response for five minutes before checking again. If the feed cannot be validated, omit the latest list. Mizan retries the feed on the client and withholds the verdicts if that check fails. The source catalogue remains accessible.

In the Quran reader the font controls, translation switch, verse progress and focus mode change presentation only. The reader keeps the edition credits, verse links and individual checksums. A saved verse opens its place in the complete surah.

Mizan keeps the existing review, source and revision checks. Both arguments appear together with the confidence level. Phones have a single evidence selector, while wider screens show the same choices as buttons. Share links encode the study and active evidence view. A shared link opens the current edition, so an old finding may no longer be available. A changed edition must pass the existing checks before a winner can appear. The balance illustrates a qualitative result. It has no numerical weights.

Turath lets readers combine a collection, named author or compiler, subject, tradition and assessment. It reveals up to 16 more records at a time. A year and person can narrow the timeline together. Search offers related people, events and report pairings alongside the source and verse results.

## Attribution

Where the work heading gives a name, use that heading. For the five named report collections the filter follows the compiler credits in the digital editions linked below.

- [Ṣaḥīḥ al-Bukhārī](https://sunnah.com/bukhari)
- [Ṣaḥīḥ Muslim](https://sunnah.com/muslim)
- [Jāmiʿ al-Tirmidhī](https://sunnah.com/tirmidhi)
- [Sunan Abī Dāwūd](https://sunnah.com/abudawud)
- [Al-Kāfī, volume 1](https://thaqalayn.com/book/1)

Unmapped works remain available by collection. A compiler credit says nothing about the authenticity of an individual report. These are navigation labels only. This change includes no imported texts, new redistribution rights, religious judgments or endorsements.

## Reader privacy and verification

The browser stores preferences, explicit bookmarks, the last verse and at most twelve recent destinations in `sirat.reader.v1` on the current origin. A shared device can reveal these to other users of the same browser profile. Readers can disable history, clear it separately from bookmarks or remove individual bookmarks under Saved. Storage failures leave changes in memory for the current page session. No reader account, server sync or analytics service is added. Sharing requires a reader action.

Use the existing project checks and Playwright suite. Verify mobile and desktop layouts, bookmark persistence and deletion, named editions, direct and filtered debate links, pending revisions and the current feed on a preview provisioned with the existing licensed edition. The GitHub placeholder alone cannot verify rendering of the licensed text.
