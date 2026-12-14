# Ṣirāṭ al-Mustaqīm

**The Islamic Encyclopedia · الصراط المستقيم**  
“Guide us to the Straight Path.” · Al-Fātiḥah · 1:6

An open-source Islamic research platform built around three permanent pillars: **Quran**, **Mizan**, and **Turath**. The project presents a disclosed Twelver Shia editorial perspective, with serious Sunni comparison, traceable sources, and room for scholarly challenge.

The current development preview contains 19 authored routes, real authentication/editorial APIs and a database-backed Quran source reader. The protected reader now uses the unchanged official Tanzil Uthmani v1.1 export: 114 surahs and 6,236 verse records in the approved free Neon development database. It is explicitly pending named human canonical verification and remains separate from approved scholarly knowledge. Other research examples remain labeled **“Synthetic fixture — not historical evidence.”** No corpus is bundled in this public repository. See [Phase 1: use the real reader](docs/PHASE-1-CONTENT.md).

## Run locally

Use Node.js 24 and npm. The package pins Node.js 24; CI uses Node.js 24.14.0. Run these commands from the repository root:

```sh
git clone https://github.com/MahdiRazaX/sirat-al-mustaqim.git
cd sirat-al-mustaqim
npm ci
npm run dev
```

Open [the local development app](http://127.0.0.1:3000). No account or database is required to browse public pages. Private contributions require [local backend setup](docs/LOCAL-BACKEND.md).

To build and serve the application:

```sh
npm run build
npm run preview
```

The public source repository does not include a prebuilt export. Build it before running the preview command. Stop either server with Control-C.

## Explore the preview

- **Quran:** in the configured protected preview, select a surah, jump directly to a reference such as `2:255`, read/copy the verbatim Arabic and inspect Tanzil attribution, license, checksum and pending verification status. A public clone without source configuration shows an unavailable state; it does not invent substitute text.
- **Mizan:** inspect a proposition-scoped evidence matrix and its pending scholarly review state. No sect-wide score or approved finding is produced.
- **Turath:** switch between a fictional narrative, source evidence, and variants.
- **Timeline and Calendar:** inspect the same two fictional date assertions: 10 and 11 Muharram, year unknown. Neither a weekday nor a Gregorian date is invented.
- **Article and Library:** open a citation, inspect its edition and exact locator, and change the reading layout.
- **Contribute and Studio:** verified-account, PostgreSQL-backed private workspaces are implemented and tested locally. The separate `/demo/contribute` and `/demo/studio` routes retain the synthetic walkthrough. Publication stays disabled.

## Development status

| Area | Current state |
|---|---|
| Web app | Next.js App Router, strict TypeScript, responsive institutional reading layouts |
| Domain rules | Revision/evidence binding, independent-review checks, public-projection filtering, and source-import validation with unit tests |
| Demonstration data | Explicitly synthetic; excluded from approved retrieval |
| Research worker | Bounded draft-job foundation; no external research provider connected |
| Authentication and persistence | Verified locally with Better Auth and account-isolated submissions; Neon database and restricted source reader are connected; hosted email/account activation remains pending |
| Scholarly publication | Disabled; requires a complete publication transaction, qualified human review and a human publisher |
| Source text | Tanzil Uthmani v1.1 source witness stored in protected Neon preview; canonical verification remains pending; no translations or tafsir imported |

The software can be developed in public without treating a code merge or a preview deployment as scholarly approval. January 1, 2027 remains a conditional launch target, not a promise of a complete corpus.

## Check a change

```sh
npm run check
```

This runs strict type checking, ESLint, unit tests, and a production build. CI runs the same command for pushes to `main` and pull requests. Run browser checks separately:

```sh
npx playwright install chromium
npm run build
npm run test:e2e
```

Playwright starts the production preview when needed. It uses a local Google Chrome installation when available, otherwise its installed Chromium browser. `PLAYWRIGHT_CHROMIUM_EXECUTABLE` can select another compatible executable. Test output stays in ignored local directories. Automated accessibility checks supplement human keyboard, screen-reader, and Arabic-language review.

## Repository map

| Path | Purpose |
|---|---|
| `apps/web` | Web application and licensed Arabic fonts |
| `apps/worker` | Draft/research worker foundation |
| `packages/domain` | Typed records, synthetic fixtures, and editorial rules |
| `packages/importers` | Source manifest and integrity validation |
| `tests/unit`, `tests/e2e` | Domain and browser checks |
| `docs`, `research`, `schema` | Architecture, research plans, source registers, and logical data model |
| `CONSTITUTION.md`, `AGENTS.md` | Mission, source-integrity requirements, and project instructions |

The original starter specifications are retained as design and engineering context. Their future-tense plans do not establish that a provider, corpus, reviewer board, or database policy is already operating. In particular, `schema/relational-model.sql` is a logical reference, not a production migration.

## Contribute

Read [CONTRIBUTING.md](CONTRIBUTING.md), [the constitution](CONSTITUTION.md), and [the code of conduct](CODE-OF-CONDUCT.md). Small code improvements, reproducible bug reports, accessibility work, documentation, and carefully sourced research leads are welcome. Research proposals remain drafts until the independent editorial process is complete.

## Source and licensing boundaries

Original project code and original starter documentation use [MIT](LICENSE). Bundled Amiri and Aref Ruqaa fonts use their included SIL Open Font Licenses; version and hash records are in [docs/FONT-PROVENANCE.json](docs/FONT-PROVENANCE.json). Times New Roman is referenced as a system font and is not distributed.

The public repository excludes the owner’s original handoff archives, generated standalone master, imported design library, reference PDF/PPTX files, private research, credentials, build output, and local test evidence. Those files remain in the owner’s local workspace. The MIT license does not relicense a scholarly edition, translation, dataset, imported brand source, or future contribution. See [the public source inventory](docs/PUBLIC-SOURCE-INVENTORY.md) and [third-party notices](THIRD-PARTY-NOTICES.md).

Legacy handoff packaging commands depend on excluded original reference files and are intended for the owner’s complete local handoff. Use `npm run check` and the browser commands above to verify a public clone.

## Current links and account setup

- [Public contribution repository](https://github.com/MahdiRazaX/sirat-al-mustaqim)
- [Protected Quran source reader](https://sirat-al-mustaqim-9hb2nosvo-mahdi-7611s-projects.vercel.app/quran/)
- [Page readiness](docs/PAGE-READINESS.md) and [execution plan](docs/EXECUTION-PLAN.md)

The free Neon database is connected to Development and Preview. The source reader is available in the protected preview; hosted private registration still needs real email delivery. Automatic deployment is approved but still needs the owner’s GitHub Login Connection in Vercel.
