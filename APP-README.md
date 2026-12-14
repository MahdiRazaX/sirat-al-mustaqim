# Ṣirāṭ al-Mustaqīm — interface release v0.1.0

The working web app is in `apps/web`. The original three supplied files are preserved unchanged at the project root. The ZIP has been extracted directly into this folder, without a second nested project.

This is a runnable interface release, not a completed scholarly encyclopedia. Quran text, source quotations, historical findings, real accounts, private server storage and public publication are not activated. Every demonstration record is labeled “Synthetic fixture — not historical evidence.”

## Open the ready-built preview

Install Node.js 24, open a terminal in this folder, and run:

```sh
npm run preview
```

Open [the local preview](http://127.0.0.1:3000). The release ZIP includes `apps/web/out`, so this command does not require installing dependencies. Keep that terminal running while viewing the app. Stop it with Control-C. Set `PORT=3001` before the command if port 3000 is already occupied.

## Develop and rebuild

```sh
npm ci
npm run dev
```

The development server uses the same local address. To rebuild and serve the production export:

```sh
npm run build
npm run preview
```

All package versions are pinned in `package-lock.json`. Next.js App Router uses a static export for this release. The future PostgreSQL, authentication, storage, worker-provider and publication adapters remain disconnected.

## Try the full demonstration

1. From Home, open “The meaning of the name.” Inspect the citation, close it with Escape, and switch between Encyclopedia, Research and Book layouts.
2. Open Quran and choose “Explore the word demonstration.” Select the two identical display words. Each has a distinct occurrence ID; the second has no root or lemma assigned. These words are language-interface examples, not a Quranic verse.
3. Open Mizan. Inspect the evidence, then filter to Supports. No supporting evidence exists in the specimen; no finding is inferred from that absence.
4. Open Turath and select Variants. Timeline and Calendar expose the same two fictional assertions: 10 and 11 Muharram, year unknown. No Gregorian date or weekday is invented.
5. Search `src_demo`. Approved results are empty. Opt into demonstration records to inspect the fictional source. Also try `wrd_demo_2` and `1:6`; the latter leads to the approved-text unavailable state.
6. Open Contribute, load the example and save a private demo draft. Submit it in Studio. A SHA-256 snapshot is created. Self-review fails. Select the independent reviewer simulation to record a demo decision. Editing creates a fresh revision and removes approval. Publication always stays disabled.
7. Reload Studio. The tab-only draft disappears. No contribution is sent to a server or shared with other visitors.

## Checks

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e
```

Browser checks use local Google Chrome when available. On other machines, run `npx playwright install chromium`, or set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to a compatible browser. The test runner starts the production preview when it is not already running. Browser and accessibility evidence is written to `outputs/`.

Regenerate the assembled reference and file manifest after source changes:

```sh
python3 scripts/build_master.py
python3 scripts/verify_package.py
npm run release
```

The package verifier is a document and file-integrity check. It does not replace app, database, scholarly or operational checks. See [the delivery record](docs/DELIVERY.md) and [the engineering decision](docs/adr/0001-implementation.md).

## Hosting

The owner requested a Vercel preview. Read-only checks confirmed the connected account and its single available team. Automatic approval review rejected creating the project because the current project instructions prohibit external services and deployment. No Vercel project or deployment was created. Further hosting work requires explicit approval resolving that conflict and confirming the destination and possible hosting usage. The local preview remains available.

Source and deployed assets must stay separate from the reference PDFs, PPTX, original ZIPs, private notes and raw research. No remote Git repository or domain has been created.
