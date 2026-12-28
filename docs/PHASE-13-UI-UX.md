# Phase 13 · A full review of the mobile and desktop experience

**Scope agreed.** The goal is for someone to find a passage, understand a disagreement and check a source without losing their place. Evaluate phones and computers independently. A result on one device does not close the issue on the other.

## Early measurements from the Phase 12 preview

A Chromium layout check on the initial implementation measured the full document height divided by the viewport height. Values include navigation and footer and represent initial page states. Each number is a prompt for investigation. A long page can work well if it helps a reader stay oriented.

| Page | 390 × 844 phone layout | 1440 × 900 desktop layout |
| --- | ---: | ---: |
| Home | 3.2 screens | 2.2 screens |
| Al-Fātiḥah | 5.9 | 4.8 |
| First guided reading | 3.6 | 2.8 |
| Compare the readings of 2:124 | 6.7 | 3.5 |
| Independent review index | 3.1 | 2.0 |

Start with the 2:124 comparison. On a phone, test whether a reader can switch readings, open evidence and return to the claim without retracing six screens. On desktop, check whether the two arguments and the selected passage can remain visible together. For Al-Fātiḥah, examine whether controls compete with the Arabic and translation. The visibility check flagged 13 visible links or controls smaller than 44 CSS pixels in at least one dimension at 390 pixels. Some are inline credits. Manually distinguish these from standalone controls and check actual tap areas.

Homepage navigation also deserves a first-click test. The three main destinations, research links, two featured readings and grouped shortcuts all compete to guide the first visit. Compare a simpler first viewport with the present design. Retain direct access to the deeper collections.

The current phone layout hides the plain-language descriptions of Mīzān and Turāth and visually reduces guided step names to numbers. Test short action labels such as “Compare arguments” and “Find a source” under each name. Try a named next step alongside the progress number. On desktop, test the existing labels and side-by-side evidence map against a source panel that stays with the active claim.

These are browser measurements and design questions. Physical devices, observed reader sessions and the full visual audit are still ahead.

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
