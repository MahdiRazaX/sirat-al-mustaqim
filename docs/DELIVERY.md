> Connected reading update · December 14, 2026. The protected Quran reader now pairs all 6,236 Arabic verses with Talal Itani’s English. Quran 2:255 links to one open Mizan question and three Turath report references in Neon. The hosted mobile reading path and all three pages passed browser and automated accessibility checks. [Current preview and source records](PHASE-1-CONTENT.md).

> Phase 1 update · December 14, 2026: the free Neon database is connected to Development and Preview. The protected Quran reader now serves the unchanged Tanzil Uthmani v1.1 source witness (114 surahs / 6,236 verse records), explicitly pending named human canonical verification. See [Phase 1 content](PHASE-1-CONTENT.md). Earlier delivery records below remain historical.

# Server-backed milestone v0.2.0 — December 14, 2026

The source-only repository is public at https://github.com/MahdiRazaX/sirat-al-mustaqim. MIT license, issues, contribution instructions and the initial CI run are active. Original archives, design sources, credentials and private data are excluded.

The protected interface is deployed at https://sirat-al-mustaqim.vercel.app. Its first deployment was assigned Vercel's production alias while retaining development-preview content and Vercel authentication. This is not scholarly publication.

The app has 19 authored pages and dynamic auth/editorial APIs. A real native local PostgreSQL database, dedicated auth/API roles, immutable revisions, edit supersession, verified-email accounts and persistent private submissions are implemented. Actual checks passed: strict type/lint/build, 16 unit tests, 13 PostgreSQL role/integrity results without skips, 7 reading/mobile/accessibility browser tests, and 1 full local account/persistence/isolation browser test. Test messages stayed in the loopback-only mailbox; no external email was sent.

Neon is approved but not provisioned: its flow requires owner Vercel login and terms acceptance. Automatic Git deployment is approved but Vercel reports that a GitHub Login Connection is required. Earlier automatic-review rejections were not bypassed; specific owner approvals resolved their scope questions, and these current blockers are provider account requirements. No paid plan was chosen. Hosted backend credentials, real mail and remote verification remain pending.

Public scholarly collections remain empty and publication disabled. See [LOCAL-BACKEND.md](LOCAL-BACKEND.md), [PAGE-READINESS.md](PAGE-READINESS.md) and [EXECUTION-PLAN.md](EXECUTION-PLAN.md).

---

The following v0.1.0 record is historical. Its former hosting/repository state is superseded above.

# Interface release v0.1.0 — delivery record

Date: December 13, 2026 · America/Toronto.

## Delivered behavior

The three uploaded originals are preserved unchanged at the project root, and the starter is extracted into that same folder. The Next.js App Router application is in `apps/web`; the ready-built static preview is in `apps/web/out`.

The app includes the emerald home page; Quran, Mizan and Turath; an institutional article with Encyclopedia/Research/Book reading modes; a keyboard-operable source dialog and edition records; shared timeline/calendar date assertions; source-aware demonstration search; methodology, About and license pages; and a contribution-to-review demonstration with SHA-256 revisions.

The original canonical tokens are integrated. Times New Roman uses the system font. Unmodified official Amiri 1.003 and Aref Ruqaa 1.008 fonts are bundled with their SIL Open Font Licenses; exact hashes and upstream provenance are recorded in `FONT-PROVENANCE.json`. No font was extracted from a PDF.

All demonstration scholarship is visibly marked “Synthetic fixture — not historical evidence.” Approved collections are empty. The repeated Arabic word fixtures have distinct occurrence IDs; one has no root or lemma. The date alternatives share `evt_demo` and preserve 10 and 11 Muharram with unknown year. No Gregorian mapping, historical quotation, canonical Quran import or scholarly finding is invented.

Contribution text stays in the current tab's React memory. It is not uploaded, persisted in browser storage, sent to a model or exposed to other visitors. A reload clears it. The role chooser is a demonstration, not authentication. Approval is visibly a demo decision, and publication is unavailable.

## Application checks

- `npm run typecheck` — passed, strict TypeScript.
- `npm run lint` — passed.
- `npm test` — 16 tests passed: release denial, independent review, exact revision/evidence/methodology binding, private reads, public projection filtering, AI abstention, shared dates, bounded worker jobs, and import corruption/rights/identity checks.
- `npm run build` — passed; all 16 authored routes and framework fallback pages exported.
- `npm run test:e2e` — 7 browser tests passed in local Google Chrome, covering home/article/source, dialog focus restoration, word/root navigation, evidence filters, variants, shared dates, search exclusions, review hashing, self-review rejection, invalidated approvals, and draft clearing.
- Automated WCAG A/AA scans — zero violations on 12 representative routes. Actual Arabic fonts loaded. No page hydration errors were observed in the final scan.
- Reflow — no page-level horizontal overflow at 320, 390, 768, 1024, 1280, 1440 and 1920px for the home, article, calendar and contribution pages.
- Manual visual inspection — desktop home/article and mobile home screenshots inspected; keyboard menu Escape, reduced motion and theme switching verified by browser checks.

Screenshots, accessibility results and browser test evidence are in local `outputs/`. Automated scans do not establish full WCAG conformance or native Arabic linguistic approval. Screen-reader review, full zoom/fallback-font evaluation and qualified Arabic review remain future acceptance work.

## Document and release checks

The package tools now distinguish app font binaries from textual source and exclude dependencies, build caches, private data and test output. The assembled master and SHA-256 file manifest are regenerated from editable source. `npm run release` checks the document package, creates the app ZIP including the static export, extracts it into a temporary directory, verifies every file hash, and runs the package verifier on the fresh extraction. Actual output is retained in `outputs/APP-RELEASE-MANIFEST.json` and `outputs/APP-SHA256SUMS.txt`.

The package verifier checks document structure, synthetic DTO contracts, source/license-register relationships, brand mirrors, original visual reference hashes and the file inventory. It does not execute the PostgreSQL reference or certify a scholarly source. Full Draft 2020-12 schema validation is not run because the optional Python `jsonschema` package is unavailable.

## Preview and Vercel state

The local preview is served at `http://127.0.0.1:3000`. Restart with `npm run preview` from the project root if needed; the release ZIP includes its ready-built files.

The owner requested a local release and a hosted preview, preferably connected to Vercel. Read-only Vercel checks confirmed the connected account `mahdi-7611` and the single available team `mahdi-7611s-projects`. No existing Sirat project was found. Automatic approval review rejected the request to create `sirat-al-mustaqim` because the current `AGENTS.md` explicitly limits delivery to local files/ZIP and prohibits live services/deployment, and the external destination/billing scope was not confirmed. The rejection was not bypassed. No Vercel project, remote repository, domain or deployment was created.

The concrete next hosting action is to create a preview project under that existing team, upload only app source and required licensed assets, build `npm run build`, and serve `apps/web/out`. This requires explicit owner approval resolving the current scope conflict and confirming any hosting usage. Reference documents, original archives, research registers and private data must remain outside that deployment.

## Boundaries before a scholarly launch

The PostgreSQL design is still a logical reference, not an executed production migration. Real authentication, RLS, private storage, transactional publication, queue/provider operation, backup/restore and direct database permission tests are not implemented or claimed. The local domain tests cannot prove database authorization. There is no publication endpoint to bypass in this static preview.

No approved source corpus is bundled. Resource permissions, canonical-text verification, qualified independent reviewers, methodology ratification, a human publisher and operational readiness remain necessary. The January 1, 2027 launch target stays conditional on those gates. The immediate next engineering milestone is a separately reviewed local PostgreSQL/auth boundary with real role-negative integration tests, while the source and review teams prepare one rights-cleared pilot dossier.
