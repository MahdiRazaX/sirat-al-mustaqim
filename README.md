# Ṣirāṭ al-Mustaqīm

**The Islamic Encyclopedia · الصراط المستقيم**  
“Guide us to the Straight Path.” · Al-Fātiḥah · 1:6

[Open the public edition](https://sirat-al-mustaqim.vercel.app/) · [Cloud research workflow](research/editions/CLOUD.md)

An open-source Islamic research platform built around three permanent pillars: **Quran**, **Mizan**, and **Turath**. The project presents a disclosed Twelver Shia editorial perspective, with serious Sunni comparison, traceable sources, and room for scholarly challenge.

[Search the English Quran](https://sirat-al-mustaqim.vercel.app/search/?q=slumber) across 6,236 Arabic and English verse pairs. Follow linked verses to [Mizan](https://sirat-al-mustaqim.vercel.app/mizan/) for the competing readings and [Turath](https://sirat-al-mustaqim.vercel.app/turath/) for source records. The [100 AI studies](research/editions/catalogue.json) include 16 original debates, 34 direct verse comparisons and 50 further studies in five areas. [Test the succession assessment](https://sirat-al-mustaqim.vercel.app/mizan/prophetic-choice/) against five selections of evidence. [Read the method](docs/adr/0020-evidence-views.md). Human endorsement is optional. Explore [history and people](https://sirat-al-mustaqim.vercel.app/timeline/) or [search Sunni and Twelver Shia reports](https://sirat-al-mustaqim.vercel.app/turath/hadith/). [Publication method](docs/adr/0014-ai-editions.md) · [Reading edition](docs/adr/0005-reading-edition.md).

Find a passage in the [Quran story index](https://sirat-al-mustaqim.vercel.app/quran/stories/) or follow a date from the [Shia calendar](https://sirat-al-mustaqim.vercel.app/calendar/) to its sources, people and readings. The [timeline](https://sirat-al-mustaqim.vercel.app/timeline/) separates prophetic narratives, early history and periods of Imamate. See the [calendar notes](scripts/calendar/README.md) for calculation and source checks.

## Run locally

Use Node.js 24 and npm. The package pins Node.js 24; CI uses Node.js 24.14.0. Run these commands from the repository root:

```sh
git clone https://github.com/MahdiRazaX/sirat-al-mustaqim.git
cd sirat-al-mustaqim
npm ci
npm run dev
```

Open [the local development app](http://127.0.0.1:3000). The source reader requires a configured PostgreSQL connection, private acquisitions and the preview flag. [Source setup](docs/PHASE-1-CONTENT.md).

To build and serve the application:

```sh
npm run build
npm run preview
```

The public source repository does not include a prebuilt export. Build it before running the preview command. Stop either server with Control-C.

## Explore the preview

- **Quran** opens a numbered reference, Ayat al-Kursi by name, or an exact pasted Arabic verse. Search all 6,236 English verses by words or phrase, with optional surah and linked-study filters. Read Tanzil Uthmani v1.1 with Talal Itani’s ClearQuran Allah Edition, hide English, or copy the original Arabic.
- **Mizan** lets readers compare the citations of any two arguments or transmission notes within a study. It presents one hundred comparisons with qualitative scales, objections, shared chains, source links and reading guides.
- **Turath** lists 80 records. These include 76 study sources and four independent heritage readings. Browse the catalogue by collection, tradition and attributed assessment. Compare two records from one study and share a link to that pair. Full report and tafsir texts stay with their respective editions.
- The directory accepts numeric verse references and English or Arabic topic names. The older article and library links lead into the new reader.
- The app omits sign-in, the editorial workspace, AI answers and demonstration screens. Earlier development components and database tests remain in the repository. Scholarly publication stays disabled.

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

## Current links

- [Public contribution repository](https://github.com/MahdiRazaX/sirat-al-mustaqim)
- [Quran 2:255 in Arabic and English](https://sirat-al-mustaqim-3dmbdaunh-mahdi-7611s-projects.vercel.app/quran/?surah=2&ayah=255) · [Mizan](https://sirat-al-mustaqim-3dmbdaunh-mahdi-7611s-projects.vercel.app/mizan/) · [Turath](https://sirat-al-mustaqim-3dmbdaunh-mahdi-7611s-projects.vercel.app/turath/)
- [English verse search](https://sirat-al-mustaqim-3dmbdaunh-mahdi-7611s-projects.vercel.app/search/?q=slumber) · [Mizan evidence matrix](https://sirat-al-mustaqim-3dmbdaunh-mahdi-7611s-projects.vercel.app/mizan/#wilayah-matrix) · [Turath source catalogue](https://sirat-al-mustaqim-3dmbdaunh-mahdi-7611s-projects.vercel.app/turath/#archive)
- [Page readiness](docs/PAGE-READINESS.md) and [execution plan](docs/EXECUTION-PLAN.md)

The free Neon database is connected to Development and Preview. The reading edition is deployed manually using the source-only Vercel preparation script.
