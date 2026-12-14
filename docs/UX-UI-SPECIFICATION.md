# UX and interaction specification

Use `design/PAGE-SPECIFICATIONS.md` for page-level behavior and the brand/tokens for presentation. Internal research complexity should become readable evidence, not an exposed engineering dashboard.

## Core journeys

1. A reader searches a verse reference, opens the verse, selects a word, studies its morphology/root and follows an approved tafsir or claim citation.
2. A reader opens a comparative question, inspects named positions and R01–R04 classification, follows source evidence and understands the qualified finding and limits.
3. A reader explores a Turath story, switches from narrative to accounts, sees C01–C07 coverage separately from authenticity, and compares variants.
4. A reader finds an anniversary in the calendar, sees alternative dates and a region/method-qualified conversion, then opens the same event in the timeline.
5. A verified contributor submits a challenge, receives understandable review feedback and can appeal. Publication occurs only through independent human review.

## Visual system

Use the integrated brand master, square controls and four reading templates. Reading measure is 68ch, with 768/1024/1280px responsive steps. Validate at 320/390/768/1024/1280/1440/1920px, 200% zoom, dark/light, reduced motion, long source text and font fallback. Print includes findings, source citations and limitations in flow; it must not hide the evidence rail or print visited links invisibly. Brand state specimens remain demonstrative.

## Shared components

Wordmark; search/reference input; breadcrumb; table of contents; Arabic passage block; citation marker/drawer; source edition card; claim badge; comparison classification; coverage label; scholarly assessment card; date assertion list; devotional-practice source card; revision/review strip; correction action; private draft state; human release confirmation. Use consistent state names and text labels across modules.

## Interaction rules

Use native links for navigation, buttons for actions, labelled inputs and explicit form errors associated with fields. Preserve source deep links and browser history. Do not rely on hover for citations or Arabic word details. Source drawers announce their title, manage focus and close predictably. Long tables have a readable mobile alternative or labelled horizontal scroll; don't shrink them until the text becomes illegible.

Search should prioritize exact verse/book references over fuzzy or semantic results. Show query interpretations and filters. If an Arabic root is ambiguous, show named candidates instead of silently picking one. No answer state is preferable to invented scholarship.

## Required states

Loading; empty collection; no results; incomplete annotation; unresolved source rights; link-only source; insufficient evidence; alternative dates; pending scholarly review; unratified methodology; withdrawn publication; offline/fetch failure; stale revision; permission denied; submission received; changes requested. Each state explains what the reader can do next without exposing credentials, job internals or raw errors.

## Accessibility targets

Follow [WCAG 2.2](https://www.w3.org/TR/WCAG22/) AA as the release target. Check keyboard order, visible focus, contrast, 200/400% zoom, 320 CSS-pixel reflow, meaningful structure, Arabic language/direction, readable touch targets and screen-reader citation navigation. Target 44px controls where layout allows; meet applicable minimum target-size rules. Give complex charts/list equivalents. Test real Arabic combining marks and mixed English identifiers with human inspection.

## Performance and search indexing

Server-render public reading pages with stable canonical URLs and revision-aware structured metadata. Keep private studio/submissions out of indexing. Canonical source pages should be usable without client-side AI features. Load large graph or timeline enhancements only when requested. Avoid third-party trackers and unnecessary font/network dependencies. Proposed performance budget: public article LCP ≤2.5s, INP ≤200ms and CLS ≤0.1 at the 75th percentile once field data exists; before launch use realistic lab checks and clearly label them as lab results. These are engineering targets, not measured achievements.

## Acceptance

A person can complete all five journeys with a keyboard, on a phone and using both English and Arabic content, without mistaking fixtures, unreviewed claims, conversions or AI answers for institutional approval. Combine browser automation with manual Arabic typography, source interpretation and screen-reader review; automated accessibility scores alone do not establish conformance.
