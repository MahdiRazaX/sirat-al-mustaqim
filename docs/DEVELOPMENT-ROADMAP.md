# Development roadmap — target January 1, 2027

## Planning assumptions

Baseline: Sunday, December 13, 2026. Target: Friday, January 1, 2027, America/Toronto. There are nineteen calendar days between those dates. Week one means December 14–20, the first full build week after this handoff. Holiday availability, permissions and scholarly review are material dependencies. The date is a target, not a guarantee.

A solo developer can build interfaces and workflows in this window more readily than a comprehensive verified corpus. Work in parallel: engineering builds the local app; research secures sources and locators; editors recruit reviewers and approve a small content set. Do not hide missing scholarship behind polished screens.

## Week one — build the complete local vertical slice

| Day | Date | Engineering deliverable | Research/editorial deliverable | Exit evidence |
|---|---|---|---|---|
| 1 | Mon Dec 14 | Initialize local app, pinned versions/lockfile, integrated brand tokens, four reading layouts, fixture adapter, CI plan | Freeze decision register; assign rights and reviewer owners; first-article dossier | Local home and institutional reading page matching design/brand; no external account needed |
| 2 | Tue Dec 15 | Quran verse/token/root fixture routes; immutable corpus adapter and import manifest validator | Select canonical text candidate and numbering convention; inspect terms and files | Click word → morphology → root; original fixture unchanged; no real text marked approved |
| 3 | Wed Dec 16 | Claim/source/edition/passages, citations and exact-reference search | Build source bibliography and exact locator examples; log counterevidence | Claim → edition → passage trace works; draft excluded from search |
| 4 | Thu Dec 17 | Mizan R01–R04, evidence families, qualitative matrix and review snapshot | Draft rubric and review qualifications; select scoped comparison topic | Dependent reports do not inflate evidence; unratified finding remains draft |
| 5 | Fri Dec 18 | Turath account variants and shared event/date model; calendar and timeline views | Collect independently sourced date alternatives; keep shared-link chronology pending | Both date views show the same sourced alternatives and uncertainty |
| 6 | Sat Dec 19 | Verified-user contribution flow, private draft studio, review/appeal states and release procedure implementation | Review first dossier and rights decisions; test name/honorific style | Contributor/AI publish attempts denied at DB boundary; own-work approval denied |
| 7 | Sun Dec 20 | Integrate navigation, accessibility, phone layouts, test/build checks and local demo | Inventory ready vs pending content; approve or return drafts | Complete local journey, tests and documented gaps; choose launch scope |

The database publication tests in day 6 may require a local database. If unavailable, record that blocker and finish interface work; the publishing feature stays disabled. Do not substitute a passing mock for a real authorization test.

## Days eight through nineteen

| Dates | Focus | Completion gate |
|---|---|---|
| Dec 21–23 | Implement/review real corpus import and rights checks; complete source catalogue; editorial review | Canonical checksums, counts and source notices match named version; human import approval |
| Dec 24–26 | Permission hardening, privacy review, abuse handling, backup/restore rehearsal; reduced staffing expected | Public/AI cannot read private material; release and withdrawal remove stale projections |
| Dec 27–28 | Freeze content scope; final scholarly and rights review; performance and mobile/RTL checks | Every public claim, date, practice and excerpt in inventory has allowed use and review |
| Dec 29 | Release-candidate review | Signed release checklist, critical failures resolved, fallback chosen if needed |
| Dec 30–31 | Only necessary corrections and release rehearsal; production actions only if separately authorized | Verified deployment candidate, smoke-test plan, rollback and human release authority |
| Jan 1, 2027 | Target launch | Authorized publication of the approved inventory; no unreviewed features quietly enabled |

## Proposed full-core first-release inventory

- Premium brand, About, methodology, contribution guidelines and correction contact path.
- Quran reader covering all surahs/verses from an approved canonical import; every token clickable and roots/morphology included only when a licensed, aligned corpus has passed review. Do not advertise “complete word/root explorer” if annotations are partial.
- A working Mizan interface and one reviewed, narrowly scoped comparative dossier; no numerical formula before ratification.
- Turath archive with three reviewed account dossiers, clearly distinguishing source presence and authenticity.
- Three to five short verified encyclopedia articles, potentially including the founding expression. Counts are proposed workload targets, not a requirement to rush a weak article.
- Timeline/calendar with a small reviewed event set and all sourced alternatives within that set; at least one reviewed practice/supplication record if permissions and qualified review are ready. State coverage on the page.
- Verified account contributions, private editorial review and controlled human release, if actual authorization tests pass.
- Source catalogue, rights notices, accessible search, revision history and a disabled-or-verified public AI answer feature.

## Fallback and deferral

If rights or review are incomplete by December 28, launch a smaller read-only institution with approved pages and source catalogue. Exclude blocked text and unverified findings. If the canonical Quran corpus is not cleared, do not present a fixture as a public Quran; defer that module honestly. If authorization or privacy tests fail, keep contributions, studio and AI unpublished. If no credible reviewed content remains, move the public date instead of publishing simulated scholarship.

Later: broader tafsir/hadith ingestion, semantic search, larger historical catalogue, Atlas relationship explorer, manuscripts, personal calendar exports, public bulk API and numerical Mizan research. Data rights and human review remain prerequisites.

## Ownership and daily tracking

Assign actual names at kickoff for product owner, engineering lead, source-rights lead, editorial lead and scholarly review coordinator. Until named, roles are unfilled dependencies. Track each task with ID, owner, status, dependency, evidence link and risk. End each day with a runnable local state and one next milestone. Replan scope when a dependency slips; do not relabel pending work as done.

## Brand integration at day one

Start from `design/brand` and the enhanced brand integration/display contracts. Implement typography-only masthead, square controls and shared four-layout components before page-specific variations. Use generated tokens; validate all seven reference widths, print evidence/visited-link behavior, dark and reduced-motion states. Native Arabic and intended-font inspection remain acceptance tasks; the unchanged supplied deck/PDF are substituted-font references. Brand-library samples are excluded from production fixtures and approved retrieval.
