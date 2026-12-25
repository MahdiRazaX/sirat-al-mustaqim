# System architecture

**December 25, 2026 amendment.** [AI comparison v1](adr/0014-ai-editions.md) publishes documented AI assessments independently of optional human endorsement. Earlier human-only gates below apply to the endorsed collection. Source permissions and Quran integrity remain mandatory.

Status: implementation baseline proposed in this package, 13 December 2026. Product and editorial decisions come from the approved conversation; engineering details below are reviewable defaults. No hosted project, repository, database or deployment has been created.

## Shape of the application

Begin with a modular monolith: one TypeScript application, one PostgreSQL knowledge database, one independently running background worker, and object storage for permitted originals. Next.js is the proposed web framework; Supabase is the proposed managed PostgreSQL/auth/storage provider; Vercel is the proposed web host. Keep database SQL, authentication interfaces, storage adapters and research-provider interfaces portable. These providers are an architecture choice, not a completed procurement or provisioning step. Pin supported versions and commit a lockfile during implementation after checking current official documentation; this specification does not assert current package versions.

```mermaid
flowchart LR
  V[Visitor] --> W[Server-rendered public web]
  C[Verified contributor] --> S[Submission API]
  H[Human reviewers and publisher] --> E[Editorial workspace]
  W --> P[Released public read model]
  S --> D[Draft knowledge store]
  E --> D
  D --> R[Research queue and worker]
  R --> A[Authorized source retrieval]
  R --> D
  E --> G[Publication gate]
  G --> P
  G --> L[Append-only audit and releases]
```

The public site never reads an arbitrary latest draft. It reads an explicit released revision. The AI worker has no publisher credentials and cannot call the release operation. Private editorial research may use access-authorized candidate sources that are not yet published; those candidates remain private and unapproved. Public AI answers retrieve only approved, currently published, rights-eligible material. PostgreSQL stores typed source and knowledge relationships; an immutable revision captures the exact content and provenance that reviewers approved. Public rendering and search use only the released snapshot and its permitted assets. A draft edit does not change a public page or an already approved revision.

## Design integration

`design/brand/BRAND-MASTER.md` and `DESIGN-TOKENS.json` are the visual reference. The design library changes theme/layout defaults, not domain publication semantics. `MIZAN-DISPLAY-CONTRACT.md` maps presentation labels to current machine findings; reserved strong tiers remain disabled. Build UI from canonical tokens and keep supplied previews/source PDF/PPTX outside public application asset directories.

## Repository target

This ZIP is a specification repository. The following is the implementation layout to create during week one, not a claim that these applications already exist:

```text
apps/web/                 # public reading and authenticated editorial UI
apps/worker/              # ingestion, research, OCR and indexing jobs
packages/domain/          # plain typed records and editorial rules
packages/db/              # migrations, RLS policies, typed query boundary
packages/ui/              # Times New Roman/Arabic design system
packages/search/          # exact references, normalized search, later embeddings
packages/importers/       # one adapter and rights manifest per source
packages/ai/              # source-grounded draft/answer interface
tests/{unit,integration,e2e,fixtures}/
docs/adr/                 # accepted engineering decisions
```

Use dependency boundaries rather than microservices. The Quran, Mizan, Turath, encyclopedia, library, timeline and calendar modules use stable shared IDs. They must not keep separate copies of event dates or scholarly judgements. Atlas is a later view of sourced relationships, not a separate authority. Logical analysis is part of claims/arguments across modules, not a fourth top-level research pillar.

## Module contracts

| Module | Owns | Consumes |
|---|---|---|
| Provenance/library | works, editions, passages, rights and import manifests | reviewer metadata, permitted objects |
| Quran | named canonical datasets, surahs, ayahs, token occurrences, segments, roots, lemmas | permitted translations and tafsir; stable passage references |
| Knowledge | entities, aliases, relationships, atomic claims, positions, argument premises | cited source passages and Quran references |
| Comparison/Mizan | R01–R04 classifications, evidence families, method versions, qualitative findings | independently reviewed evidence and counterarguments |
| Turath | historical accounts, report variants, attributed authenticity assessments, C01–C07 coverage | library, people/events, search-scope metadata |
| Time | event date assertions, alternative chronologies, recurrences, conversions | the same approved historical accounts used by Turath |
| Editorial | submissions, immutable revisions, review tasks/decisions, release/retraction | all knowledge modules |
| Research | bounded jobs, citations, draft proposals, approved-publication answers | released and access-authorized corpus only |
| Open | permitted API/export snapshots and attribution manifests | released revisions and rights decisions |

## Request and publication paths

1. A visitor requests a stable route. The server resolves its released revision ID, language and rights-filtered citation/asset projection. Server rendering includes useful text, canonical URLs, revision date, provenance and semantic headings.
2. A contributor submits a correction or source. Authentication and email verification are checked by the server. The submission remains private; attachments enter quarantine. Submission creation does not create an approved claim.
3. A researcher or AI drafts a revision with a content hash, evidence manifest and method/dataset versions. Freeze a revision after submission for review. Further editing creates a new revision and invalidates old approvals for the new revision.
4. Editors and qualified reviewers approve the exact revision/hash and explicitly record limitations or dissent. Machine decisions are `approve`, `reject`, `changes_required`, `abstain` or `withdraw`; an approval with limitations remains `approve`, while an unmet blocking condition requires `changes_required`. A reviewer cannot approve their own contribution. Mizan changes require two independent qualified reviewers under the governance proposal; methodology changes require the board's recorded approval. Workflow state/history is separate operational metadata and cannot substitute for these review records.
5. A human publisher requests release. A server-side transaction verifies authorization, exact approved revision/hash, required independent reviews, no blocking decision, valid rights clearance, intact canonical-Quran manifest where relevant, and expected current public revision. The database enforces the boundary through restricted grants, policies and the dedicated release procedure.
6. Commit an immutable release and audit event; update the public pointer; enqueue idempotent search/cache invalidation. If indexing fails, the public page still points to the correct release. Retrying cannot create a second release for the same idempotency key.
7. Retraction is a human release action with reasons and audit history. It removes public text and search/export visibility as required; private evidence retention follows rights/privacy policy. The system does not silently overwrite historical approvals.

## Search and Arabic text

Exact verse, book and hadith references take priority. Then search aliases/transliterations, normalized Arabic fields, full text and root/lemma links. Store original text and searchable normalized derivatives separately. Normalization can remove diacritics/tatweel and map selected search variants only in derived fields; document the mapping and preserve the display source unchanged. Never rewrite the canonical Quran for search convenience. Root spacing such as `غ ي ب` should resolve to a normalized root key, while tokens remain occurrence-specific.

PostgreSQL full-text indexes plus `pg_trgm` are adequate for an initial corpus after Arabic evaluation. Embeddings/pgvector are optional later; source filtering, permissions and approved-publication state must be applied before retrieval and again before rendering. Search results should display why they match, edition, revision, source status and limitations. Do not index unpublished drafts or quarantine uploads in public search. Do not equate semantic similarity with evidence.

## Background work and ingestion

Use a durable queue with job ID, deterministic import key, attempts, lease, timeout and dead-letter state. A PostgreSQL-backed queue or managed queue may be chosen by ADR; no provider is assumed to have been provisioned. Jobs include source acquisition, OCR, language segmentation, canonical alignment, duplicate detection, bibliographic verification, research drafting and released-snapshot indexing. Never run long ingestion in a public web request.

Each import manifest records source URL, retrieval date, immutable upstream version/commit where available, SHA-256, encoding, record counts, import adapter version, rights decision and validation outcomes. Download only when authorized and permitted. Rights-pending items can have bibliographic metadata and a source link; no bulk text ingestion is implied by an accessible web page. OCR is a derived witness requiring comparison to the original page, not an authoritative replacement. Keep originals isolated from any LLM-generated text.

## Data and operational boundaries

Use UTC ISO-8601 instants for machine timestamps. Display planning and launch dates in America/Toronto; historical dates preserve their original calendar and uncertainty. Encrypt transport and managed storage, use short-lived signed private-object access, and redact secrets/personal submissions from telemetry. Separate local development, test, preview and production credentials/data. Backups and restore drills must cover the database, permitted object store, manifests and release pointers together.

Public API v1 is read-only. Authenticated submission/review/release routes are private application endpoints with CSRF/session protections, server authorization and rate limits. No service-role database key enters a browser bundle. Feature flags default AI answers, bulk export, numeric Mizan, and publication writes to off until their gates pass. A local fixture build can run without paid APIs or hosted credentials.

## Deployment preparation and decisions

Before implementation, record ADRs for framework/runtime support, package manager, authentication, RLS transaction design, queues, Arabic search evaluation, object storage, observability and backup region. Check the official [Next.js documentation](https://nextjs.org/docs), [Supabase RLS guide](https://supabase.com/docs/guides/database/postgres/row-level-security), and [PostgreSQL documentation](https://www.postgresql.org/docs/) at implementation time. These links are implementation references, not assertions that every planned control is already implemented.

Local migrations must be repeatable on a disposable database. The logical SQL in this package is deliberately not a production migration. Required checks are in `TEST-PLAN.md`; the human deployment decision, domain clearance, production credentials, source permissions and operational ownership remain later launch tasks.
