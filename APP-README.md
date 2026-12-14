> Phase 1 update · December 14, 2026: a real Neon-backed Tanzil source reader is now available in the protected preview. See [Phase 1 content](docs/PHASE-1-CONTENT.md) for current use and verification; the earlier milestone details below are retained for context.

# Ṣirāṭ al-Mustaqīm — development release v0.2.0

The project includes a working server-backed editorial foundation alongside the research-interface preview. The public source repository is [MahdiRazaX/sirat-al-mustaqim](https://github.com/MahdiRazaX/sirat-al-mustaqim), with an MIT software license, issues, contribution instructions and CI.

The original three supplied files and design library remain unchanged in the owner's local folder. They are excluded from public source where redistribution terms are not established. Arabic fonts retain OFL notices; no proprietary font binary is served.

## Run the application

Use Node.js 24:

```sh
npm ci
npm run build
npm run preview
```

Open [the local app](http://127.0.0.1:3000). For live development use `npm run dev`. Public pages render without credentials; private operations fail closed when services are not configured. The v0.2.0 source ZIP needs installation/build after extraction; the old v0.1.0 ZIP contains the historical static preview.

The configured local backend also runs on [port 3001](http://127.0.0.1:3001). Follow [LOCAL-BACKEND.md](docs/LOCAL-BACKEND.md) to reproduce native PostgreSQL and loopback-only verification mail. Real external email delivery is not configured.

## Working engineering slice

- Verified-email account registration, sign-in and sign-out through Better Auth with a dedicated PostgreSQL auth role.
- Account-isolated persistent private submissions, database-hashed immutable revisions and exact-hash review submission.
- Protected database roles, forced RLS, assigned independent review, same-person self-review rejection and prior-revision supersession.
- Strict server validation, same-origin writes, bounded JSON requests, no-store private responses and database-backed limits.
- Separate synthetic walkthroughs at `/demo/contribute` and `/demo/studio`; their selected roles do not control the real workspace.

The real local account flow passed: registration, captured-email verification, sign-in, save/reload, revision submission, stale-hash rejection, forged-role rejection, cross-site rejection, anonymous denial and account isolation. PostgreSQL checks passed 13 test results with actual separate non-superuser connections and no skips. Type/lint/build, 16 unit tests and 7 reading/mobile/accessibility browser tests also passed.

## Research and publication

There is no approved Quran corpus, scholarly quotation library, chronology or reviewed Mizan finding. Research examples remain labeled “Synthetic fixture — not historical evidence.” Approved search is empty. Public AI abstains and no model is called. A code merge or an email-verified account does not approve scholarship. Publication remains disabled.

See [PAGE-READINESS.md](docs/PAGE-READINESS.md) and [EXECUTION-PLAN.md](docs/EXECUTION-PLAN.md).

## Hosting and account steps

The protected interface preview is at [sirat-al-mustaqim.vercel.app](https://sirat-al-mustaqim.vercel.app). Its first deployment received Vercel's production alias while retaining explicit development-preview content and authentication; no scholarly knowledge was published.

The owner approved free Neon and automatic Git deployment. Neon still needs Vercel login and terms acceptance. Vercel also requires a GitHub Login Connection before repository linking. No paid upgrade was selected. Hosted backend credentials, real verification mail and remote end-to-end validation remain pending.

## Checks and packaging

```sh
npm run check
npm run test:db
npm run test:e2e -- tests/e2e/site.spec.ts
```

The live account check is opt-in and fixed to local port 3001:

```sh
SIRAT_LIVE_E2E=1 npm run test:e2e -- tests/e2e/live-workspace.spec.ts --workers=1
```

It requires the local services from the setup guide. No fixture account is created on a public deployment. Owner-local packaging requires the preserved original design references:

```sh
npm run release
```

It rebuilds the master/manifest, verifies the package and hashes a fresh ZIP extraction. Those checks do not certify scholarly sources or native Arabic review.
