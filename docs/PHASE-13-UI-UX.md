# Phase 13 · Mobile and desktop review

December 28, 2026 · Preview for review · [Design decisions](adr/0036-reader-layouts.md)

The most disruptive problems appeared when readers tried to change a study or check a citation. A phone could fit the width of the page while the study label wrapped a letter at a time and part of Compare disappeared. On a large screen readers still had to leave the argument to inspect a reference. The preview changes navigation and layout while retaining both readings, their citations and the Phase 12 review status.

## Findings and changes in order of impact

| Priority | Where readers lost time | Phone | Desktop |
| --- | --- | --- | --- |
| 1 | Switching studies and checking sources | Start on the question. Open Change study when needed. Select either tradition or both. A source opens above the passage, and closing it returns focus to the same button. | Keep both readings visible. Use the third column for the evidence map or the selected citations. |
| 1 | Finding a section in a long debate | The question, finding and sources have jump links. Six material choices fit in two rows. Selected text stays legible against the green background. | Keep the section links within reach while scrolling and retain the wider row of material choices. |
| 2 | Reaching a verse and continuing to read | Enlarge text, hide study tools or turn off English while retaining the Arabic. The bottom bar yields to text entry. | Place Arabic and translation in parallel. Retain source credits and controls above the text. |
| 2 | Browsing hundreds of titles and reports | Show 12 reports per page. Expand devotional titles by group. Keep filters in links. | Preserve the filter row, result count and page links. A reader can return to a filtered result page. |
| 3 | Knowing where to begin or resume | Keep the dark opening image and explain the three destinations. Add bottom navigation and named guided steps. | Keep Research and My path in view, with the wider collection menu available by keyboard. |

## Measured page lengths

Each value is the initial document height divided by the viewport height, including the header and footer. The numbers compare the published Phase 12 interface with the Phase 13 preview in Chromium. They measure scrolling distance, not comprehension or task time. The directory comparison covers the first page of results. All reports remain accessible.

| Starting page | Phone 390 × 844, before → after | Desktop 1440 × 900, before → after |
| --- | ---: | ---: |
| Home | 3.2 → 2.6 | 2.2 → 2.0 |
| Al-Fātiḥah | 5.9 → 6.0 | 4.8 → 4.5 |
| Compare 2:124 | 6.7 → 5.1 | 3.5 → 2.6 |
| Hadith reports | 39.5 → 5.5 | 20.3 → 3.1 |

Al-Fātiḥah gained a tenth of a phone screen with the reading controls. Keeping the controls easy to reach takes priority over shortening that page. The dashboard and directories retain small inline links for credits. Verify those with touch and increased system text.

## Evidence and limits

The browser suite checks 45 public routes and states at 390 and 1440 pixels. It includes empty results, an outdated review, a contributor gate and Arabic and English content. The comparison task adds small phones, landscape, tablet and wide displays from 320 to 1920 pixels. Six key pages at both main widths receive automated accessibility checks. Manual inspection of screenshots caught clipping and an active label that page width alone missed.

These checks cover signed-out Chromium with synthetic activity. Remaining work for an in-person review includes actual Android and iOS keyboards, screen readers, zoom, low light, personal accounts, moderation, and observed tasks with Arabic-first and English-first readers. Connection speed and performance on physical hardware remain unmeasured. No contribution was submitted. Independent scholarly review remains separate.

---

## Original review brief and follow-up checklist

Use the following scenarios for reader sessions and device testing. They describe the intended evaluation, including work that requires people or physical devices.

## First decide what the reader needs

Assess three different starting points. A visitor may come to read a verse, to understand a Sunni and Twelver Shia disagreement, or to trace a claim to its source. A returning reader may simply want to continue. On each page record what looks actionable first, what the reader expects it to do, what actually happens, and what can be removed or deferred without hiding evidence.

Review the full route inventory, including header, footer, menu, search and no-results views, the Quran index and reader, Mīzān, word studies, guided readings, timeline and people, Turāth books, reports, chains and comparisons, evidence dossiers, personal notes and bookmarks, methodology, licensing, review and correction, contributor access and authorized moderation screens. Include empty, loading, withheld, error, long-content and stale-link states. Use synthetic accounts and avoid sending live contributions.

## Mobile · Design for one hand

- Test at 320, 360, 390 and 430 CSS pixels in portrait and landscape. Check actual Android Chrome and iOS Safari with the keyboard open, changing browser bars, increased system text and interruptions. Check tablet portrait, landscape and split view separately.
- Inspect the opening screen in bright daylight and low light. Compare the hero before and after font loading. Check for glare, legibility and redundant shortcuts. Can a new visitor see how to read, search and resume without opening a menu?
- Put Arabic and English in a comfortable reading order. Check diacritics, line spacing, wrapping, verse markers, text selection and bidirectional punctuation. No clipped marks, forced horizontal scrolling or hidden verse after a jump.
- Measure thumb travel and accidental taps. Aim for 44 by 44 CSS pixels for standalone controls. Record spacing and inline links separately. Check reachability of back, next, bookmark and close actions. Test an on-screen keyboard covering the form.
- Compare a short, single-column explanation with progressive disclosure against the current layout. Try a source sheet that returns to the same claim. Preserve both readings and clear attribution. Avoid stacking panes that force readers to scroll from a statement to its support and back.

## Desktop · Design for reading and comparison

- Inspect 1024, 1280, 1440 and 1920 pixel windows and zoom to 200%. Test with a keyboard, mouse and trackpad. Check focus order, escape and back, new tabs, deep links and restoration of filters.
- Compare the current hierarchy with a visible study outline, aligned columns for the two readings and an optional source panel beside the selected claim. Keep long passages at a comfortable line length and avoid nested scroll traps. Verify that the reader can dismiss supporting material and continue with the same selection.
- Check heading rhythm, information density, whitespace, navigation, image crops, hover and focus states and whether the available width improves comprehension. Give both traditions equal visual weight. Test long English titles and mixed Arabic text.
- Compare ways to move between related evidence, copy stable links and keep a research trail visible without overwhelming a first-time reader.

## Shared task tests

| Start | Reader task | Evidence of success |
| --- | --- | --- |
| Home | Find ٢:٢٥٥ and return to the verse after inspecting a source | Right verse, visible marker and unchanged position |
| Home | Open the discussion of “ourselves” in 3:61 and identify the word study | Reader can distinguish wording from interpretation |
| Compare | Check 2:124 against both traditions and the Quran-only filter | Reader knows which finding is filtered and can return to all evidence |
| Karbala | Find the water order and trace the cited witness | Source and thematic parallel are distinguishable |
| Reading | Bookmark a verse, add a note and resume after closing the page | State survives as disclosed, history remains optional |
| Review | Check a citation and prepare a correction offline | Correct revision, zero unintended submissions and a clear path back |
| Missing source | Open an outdated link or fail a search | Reader gets a useful recovery action without a misleading claim |

For each device record first click, task completion, wrong turns, taps or keystrokes, scroll reversals, lost positions and the reader’s own explanation of the result. Include both novice and experienced readers, Arabic-first and English-first. Do not report simulated browser checks as participant feedback.

## Quality checks and decision

1. Compare before and after screenshots at the same width and scroll position. Include the first viewport and the reading, comparison, evidence and correction states. Check visual identity, contrast, text resizing, reduced motion, VoiceOver, TalkBack and a desktop screen reader.
2. Record cold and repeat loading, input responsiveness, layout shifts and transfer sizes on representative connections. Distinguish lab results from field measurements.
3. Rank failures by impact and frequency, with lost text, inaccessible controls, wrong attribution and dead ends first. Each finding needs a reproducible route, device, evidence, proposed change and a measurable retest.
4. Deliver separate mobile and desktop findings, prioritized fixes, and an annotated before-and-after preview for each. Retest shared tasks and review any regressions on the other device before recommending publication.
