# ADR 0001: Local interface release and static preview

Date: December 13, 2026 · America/Toronto  
Status: Accepted for the first interface milestone; scholarly publication remains disabled.

## Context

The v1.1 starter supplies architecture, governance and design requirements but no approved canonical Quran dataset, rights-cleared scholarly collection, appointed review board or production database. The first deliverable must demonstrate navigation and research workflows without presenting fixtures as published knowledge. The owner subsequently authorized both a local downloadable ZIP and a Vercel preview.

## Decision

Use Node.js 24, Next.js 16.5.1 App Router, React 19.3.1 and TypeScript 5.9.3 in strict mode. Pin dependencies and retain the npm lockfile. Implement the web app in `apps/web` with `output: "export"` and trailing-slash routes. This milestone needs no live database, account provider, paid model or server credentials. The Vercel preview serves the static export.

Keep browser-safe contracts and explicitly synthetic fixtures in `packages/domain/src/index.ts`. The Node-only editorial module hashes immutable revision/evidence snapshots with SHA-256 and demonstrates independent review checks. The importer validates version, source rights, encoding, checksum, counts and stable identities in staging only. A separate draft-only worker boundary validates bounded jobs but has no configured provider, queue, database or publishing access.

Public retrieval excludes synthetic records, drafts, rights-blocked citations and records without the matching released revision. The default approved collection is empty. Exact-reference demonstration search is opt-in and cannot supply actual Quran text. AI answers abstain using the specified disclosure. All release attempts fail closed, including requests made by an identity labeled publisher.

Use the canonical brand tokens, typography-only identity, Times New Roman English stack, square geometry and explicit Arabic direction. Arabic specimen words are language-interface fixtures, not canonical Quran or reviewed annotation. External font files are not copied from reference PDF subsets.

## Consequences

The preview demonstrates the interface and local state transitions. Browser state and typed actors do not constitute authentication or server/database authorization. Pure domain tests prove local rule behavior only. No production RLS policies, transactional release procedure, canonical import activation, scholarly approval, durable private submission storage, backup restoration or live AI retrieval is claimed.

Before any knowledge publication, implement the separately reviewed PostgreSQL boundary with trusted identity, immutable snapshots, role grants, independent review and rights checks; run direct permission-negative tests against real database roles. Appoint reviewers and a human publisher, obtain rights-cleared source releases, verify canonical text and complete the launch checklist. Publication stays unavailable until those gates pass.

## Validation

Run strict type checks, lint, unit tests and the production export. Unit checks cover unauthorized release, private draft reads, self-review, exact snapshot matching, altered evidence, synthetic/public separation, absent scripture, alternative dates and importer corruption/rights failures. Browser checks cover actual module journeys, keyboard access, mobile layout and Arabic rendering; their observed results belong in the delivery report. The starter package verifier remains a distinct document check.

Use `node --import tsx --test tests/unit/*.test.ts` for the unit runner; this avoids the CLI IPC socket that is unavailable in the restricted local execution sandbox.
