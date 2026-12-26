# Public Quran reader and argument verdicts · 25 December 2026

## Access

The production site is open for reading and indexing. The sitemap includes the public directory pages, 114 surah paths and 16 debate paths. Existing verse queries and topic fragments continue to work. Public reading does not grant editing privileges, enable private endpoints or change repository visibility. The preview retains its indexing restriction.

## Text and publication

The chapter directory uses Tanzil chapter metadata and editorial Latin names. The chapter pages render the existing released edition through the same validation as the verse reader. No scripture is committed in the directory. The repository placeholder for the licensed edition contains no text. A production build needs the current approved-for-display snapshot at build time. Verify its identity against the previous deployment when reusing it. If the source is unavailable, the reader reports that condition.

## Scope of a verdict

Each comparison in `apps/web/lib/debates.ts` identifies two arguments, the type of judgment, a reason, an objection, a revision test and source records from both traditions. The AI comparison decides the stated question, which may be narrower than the original historical or theological dispute. The original published analysis remains accessible. A decision on burden of proof can favor the narrower claim even when the underlying event is uncertain.

The edition digest and referenced records must match before the reader can display a verdict. A new edition requires a fresh comparison. Supplementary sources and alternate edition links in the reader are outside the edition digest. Review those dependencies whenever the cited passages or locators change. For 53:3, the Corpus treebank link returned 1:1. The grammar page identifies 53:3. The reader uses the latter and the book-relative links for Muslim 1759a and 2404d. The published catalogue remains intact.

## Verification

Run `npm run check` and the public site Playwright suite. Before release, verify the preview uses the released edition. Check deployment identity, production indexing directives, every chapter and the debate outcomes against the public reader. Verify the verse link into a long chapter after fonts load, the translation switch, and the links between debates and original source records on narrow touch screens.
