# Phase 1: connected database and usable source text

> The [seven-study reading edition](adr/0005-reading-edition.md) supersedes the account, AI and single-study scope below. Earlier milestones describe the development history.

December 14, 2026 · Owner priority: start using real content before expanding the platform.

The free Neon resource `sirat-development` is connected to the existing Vercel project for **Development and Preview only**. Its protected source reader contains the actual official Tanzil Uthmani v1.1 export: 114 surahs and 6,236 verse records. This is a source-verification preview, with named human canonical verification still pending. It is separate from approved scholarly knowledge.

## Use the reader

Open [the protected Quran source reader](https://sirat-al-mustaqim-lj2w58nb2-mahdi-7611s-projects.vercel.app/quran/). Vercel may require the owner's account sign-in. Select a numbered surah, enter a direct reference such as `2:255`, move between verses, or copy the Arabic text verbatim. Source, edition, license, full upstream notice and checksums are available in the reader. English appears beneath the Arabic by default. Choose “Show English translation” to toggle it. Open 2:255 from the home search or paste its full Arabic, then follow the links to Mizan and Turath. Tafsir and morphology remain pending.

The cloud-connected local reader also runs at `http://127.0.0.1:3002/quran/` while the development process is active. Closing that process does not remove the Neon data.

## What was verified

- The unchanged official download is 1,396,087 bytes; SHA-256 `6933e133dd56db778c801bf738848454e43648105a151e8d84d86a7cae39ec5f`.
- Import checks compare every stored verse and hash against the downloaded original, including marks and introductory basmalah fields. Original raw bytes and the saved license evidence are retained privately.
- Actual Neon API-role checks returned the complete catalogue and denied raw-artifact reads, text updates and owner-role assumption with PostgreSQL permission errors. The approved scholarly projection remains empty.
- Database integrity tests exercise all 114 chapter projections, corruption rejection, immutable storage, idempotent import and source permissions using real PostgreSQL.
- Browser checks exercise actual cloud-backed Arabic display, verbatim clipboard copy, chapter/verse navigation, invalid references, attribution, source notice, automated accessibility and mobile reflow. They do not stand in for a named human Quran verifier.

## Configuration and recovery

Private configuration is ignored by Git and excluded from release/deployment sources. `.env.neon.local` holds provider administration credentials; `.env.cloud.local` holds separate restricted service credentials. Never paste their values into issues, chat, source or logs.

The existing authorized Neon installation can be inspected with `vercel integration list`. Do not create another database merely to repeat setup. Pull Development credentials to a separate ignored file, preserving the local PostgreSQL configuration:

```sh
vercel env pull .env.neon.local --environment development --scope mahdi-7611s-projects
chmod 600 .env.neon.local
node scripts/configure-neon-services.mjs
node scripts/configure-vercel-preview.mjs
```

The configuration helper applies checksum-tracked migrations and creates restricted API/authentication roles. Its explicit PostgreSQL SET membership is for the migration administrator; the app never receives owner membership. The Vercel helper sends secrets on stdin, configures only Development and Preview, and removes provider administration aliases and unused AI/S3 secrets from the Preview runtime. Recheck that boundary if the integration later refreshes its injected environment variables. Production is not connected.

Source acquisition and import are administrator operations, never browser or AI publication tools. Preserve the approved download options and all notices in [the acquisition record](TANZIL-ACQUISITION.md). To replay an existing acquired source, use an administrator `DATABASE_URL` in a private environment and run `node scripts/db-import-quran.mjs`; replay verifies the existing import rather than duplicating it. The importer never activates canonical approval.

Run the local integrity suite only with the acquired manifest and disposable local PostgreSQL administration:

```sh
node --env-file=.env.database.local --import tsx --test tests/integration/db-quran-source.test.ts
SIRAT_QURAN_E2E=1 npx playwright test tests/e2e/quran-source.spec.ts --workers=1
```

The browser command requires the explicitly enabled real source reader on port 3002. A public clone without the private acquisition skips its source-integrity checks explicitly; it must not report those as passed. No downloaded Quran corpus or terms snapshot is bundled in Git, the app source deployment or the downloadable source package.

## English and comparative references

The protected database aligns all 6,236 English verses from Talal Itani’s ClearQuran Allah Edition with the Arabic edition by surah and ayah. The reader credits the translator and links to the publisher and license. The report index contains three bibliographic locators and the working question on 2:255. [Edition, source links and storage design](adr/0004-connected-verse-studies.md).

To reproduce the English acquisition on a local development machine with Node.js 24 and `unzip`, run the following after importing the Arabic edition. The acquisition verifies the publisher’s archive, text and saved terms against pinned hashes. A changed upstream release needs a new edition review.

```sh
node scripts/acquire-english.mjs
node --env-file=.env.database.local scripts/db-import-english.mjs
node --env-file=.env.database.local scripts/db-stage-study.mjs
```

The hosted browser check opened 2:255 from the home field using Arabic-Indic digits, compared the displayed Arabic and English with the original files, followed Mizan to the exact Ṣaḥīḥ Muslim record in Turath and returned to the verse. The three pages had zero automated accessibility violations in that flow. A separate restricted-role query compared all 6,236 English verses from Neon with the publisher and confirmed that direct reads of the underlying private tables were denied.

## Next boundary

The next content milestone is a named human verification decision tied to this exact artifact and convention record, and independent review of the linked pilot dossier. Real hosted email/accounts, GitHub automatic deployment account connection, canonical activation and human scholarly publication are separate unfinished milestones. They do not prevent using this protected source reader now.
