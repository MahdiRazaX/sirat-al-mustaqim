# 0145 — Dalālah context comparisons: 23 additional close readings

**Date:** 2027-01-02  
**Status:** proposed; no live score change. Independent editorial review pending.

## Scope and evidence

ADR 0143 completed the 68 distinct focal verses of Prophets and Imam Ḥusayn evidence questions. Next, comparatively read the existing extended word guides' context verses; these are selected lexical and narrative comparators, not assertions of occasions of revelation. The prior 388 standalone notes had 95 of 155 distinct Dalālah context verses. This batch adds 23, bringing the proposed count to **411/6,236 (6.59%)**, with **5,825** verses without standalone close readings. **118/155** Dalālah context references now have such a note; 37 remain. The 103 extended guides and their existing word counts are unchanged.

The direct witnesses are the King Saud University Arabic Ibn Kathīr and the Thaqalayn English Nūr al-Qurʾān presentations at each exact focal locator, except where KSU retrieval was unsuccessful (Ibn Kathīr English abridgement on Quran.com for 43:57, 10:14, 4:80). Grouped passage ranges are recorded explicitly. All 23 were separately read in context and original editorial comparisons distinguish Quran, commentator, relayed reports and inference. No translation or copyrighted source text is copied. The 4:80, 10:14, 43:57 and 60:8 notes also compare exact Sunni report records on Sunnah.com; 43:57 records al-Tirmidhī's evaluation as conveyed by Ibn Kathīr and the displayed Darussalam assessment distinctly. Secondary Twelver report references mentioned by commentators are not represented as freshly checked chains. No human endorsement, rights change or Mizan grade change.

New locators: **2:283, 4:25, 6:128, 8:1, 65:6, 7:188, 4:158, 43:57, 33:4, 4:98, 5:2, 4:69, 50:16, 10:14, 17:24, 4:80, 4:23, 4:11, 69:45, 3:101, 8:75, 9:100, 60:8.** Full source and comparison fields are in `apps/web/lib/dalalah-context-tafsir.json`.

The key distinctions include:
- 4:25 and 6:128 as lexical controls for 4:24, not a ruling derived from payment or root alone.
- 7:188 distinguishes counterfactual knowledge from a disclosed time of the Hour or reappearance.
- 4:158 and 43:57 distinguish Jesus as antecedent from claims about specific reports or dates.
- 50:16 preserves the distinct angelic and divine-nearness interpretations without conflating them.
- 4:80 considers the Sunni commander report and Nūr's Thaqalayn-based application as different arguments, not independent proof of a succession claim.
- 4:11 and 8:75 distinguish an estate allocation from a determination of Fadak's property status or spiritual authority.

## Reader navigation and tests

Every already-reviewed context reference now has a separate direct `#tafsir` link in its Dalālah guide (the existing word/explore and corpus locators remain intact). Reciprocal links in the verse notes go directly to the matching word-guide `#uses` section. Coverage uses distinct verse references and does not count automatic links as additional studies. Unit tests enforce source editions, unique focal coverage, all 100 unchanged Mizan questions, and deduplication. Desktop/mobile tests cover the real Dalālah link, exact tafsir index results, and (with a populated licensed edition) reverse navigation.

## Remaining work

37 linked references still lack a standalone note: 58:4, 6:153, 24:15, 33:53, 11:114, 39:54, 6:130, 7:23, 24:61, 9:71, 47:11, 8:40, 6:165, 2:22, 28:41, 11:17, 5:90, 6:145, 22:30, 48:28, 2:233, 16:64, 25:35, 7:160, 18:97, 50:36, 4:94, 42:42, 6:164, 18:47, 67:8, 33:15, 72:14, 53:26, 112:4, 38:34, 13:40. The direct Nūr presentations at 58:4 and 6:153 could not be read through the public web at this check; alternate editions need individual verification. The remaining 35 are not represented as reviewed. Complete these before elevating this specific coverage dimension. The overall tafsir and Dalālah scores remain unchanged until protected preview, licensed reader, current main, CI and live alias verification under ADR 0044. No changes to the daily edition feed.

Release sequencing: #101 is a separate report-grade provenance batch and remains in flight; this patch does not modify its grade data or shared release scorecard. Vercel returned the free-tier daily deployment quota error in the prior release attempt. Combine only against the current verified base after the quota expires, preserving both branches and the licensed snapshot. Do not deploy from the empty Git checkout.
