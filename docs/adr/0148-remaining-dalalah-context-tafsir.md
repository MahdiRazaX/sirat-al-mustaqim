# ADR 0148 — Second Dalālah context comparison batch

Status: implemented on integration branch; **not live or score-bearing until CI, protected preview and production verification**.

## Decision

Add original in-context comparisons for 58:4, 6:153, 24:15, 33:53, 11:114, 39:54, 6:130, 7:23, 24:61, 9:71, 47:11, 8:40, 6:165, 2:22, 28:41, 11:17. Every entry has independently inspected Ibn Kathīr Arabic (KSU) and Nūr al-Qurʾān direct focal commentary; for 58:4, 6:153, 47:11 and 28:41, use the exact alternative Al-Islam.org edition locators because the verse host was inaccessible. The prior source gaps at 58:4 and 6:153 are no longer withheld. The 33:53 note also directly checks Bukhārī 4791, Anas through Abū Mijlaz, Sulaymān al-Taymī and Muʿtamir (no new individual grade). The 11:17 discussion preserves the substantive disagreement over ʿAlī as witness and keeps the book's role as imām distinct. Shared attribution, independent witnesses, lexical analogy, revelation wording and later inference are not interchangeable.

The existing reverse navigation covers all matching extended Dalālah guides. Desktop/mobile Playwright tests add the two formerly withheld direct comparisons and assert exact alternative locators when a populated edition is available. The unit suite explicitly counts distinct verses and validates direct sources. No corpus or Quran text changes, assessment feed changes, or claim of scholarly endorsement.

## Coverage after this proposed release

- 39 entries in this dedicated Dalālah notes file (23 + 16).
- 134/155 distinct extended Dalālah context verses have standalone verse notes; 21 remain without one: 5:90, 6:145, 22:30, 48:28, 2:233, 16:64, 25:35, 7:160, 18:97, 50:36, 4:94, 42:42, 6:164, 18:47, 67:8, 33:15, 72:14, 53:26, 112:4, 38:34, 13:40.
- 427/6,236 standalone in-context close readings; 5,809 without one. This is not comprehensive tafsir. Existing 100 studies and supplemental audits unchanged. The production scorecard remains unchanged until a verified safe release.
