# 0038 · Private AI research desk

Accepted 27 December 2026 under the owner’s Phase 2 request. [Decision 0024](0024-owner-review-and-library.md) continues to govern human release of submissions. This new queue is separate from the pre-existing, documented corrections feed for the 100 Mizan editions.

## Review and release

The publisher opens /review/ with the existing passkey. The queue distinguishes community entries from AI research and reports pending counts by origin. Within AI research, filter for new sources, study proposals, conflicting reports, historical accounts or corrections. A category identifies the research task. It does not settle a claim.

Each proposal records one named source edition, an exact locator and URL, a claim or question, an objection, the producer, a study and private evidence notes. The review desk displays the prospective public text separately from those notes, screening reports and the decision history. Review the linked edition, assumptions, transmission, permissions and contrary evidence. The proposing and screening models may be the same. They have no authority to authenticate material or publish it.

The sole publisher can reject, request revision, approve and publish, or withdraw. A request for revision closes that version. The private instruction is retained for the publisher and is never sent to a model. A corrected proposal must be ingested as a new record. A completed AI screen is mandatory before a release. Stories need both editorial and historical checks. If screening fails, retry from the desk. The publisher must be independent of the proposal and verify all facts and rights before release.

Approval adds a labelled AI research note on the existing study with attribution, an objection and source. Suggested corrections stay separate from the original study and its verdict. Publishing a study question never increments the number of completed Mizan editions. Withdrawal leaves the public reason and strips the text and attribution fields. The private notes, original drafts, checker output, decision history, internal IDs of contributors and unpublished revisions never appear in the release projection.

## Boundaries

The disabled research identity cannot authenticate and has no session. Only the scheduler or a trusted operator creates a research submission. The public submission endpoint rejects proposed research metadata. Research submissions use method research-1. The existing evidence digest includes the research category, producing model and private evidence notes. The decision digest additionally binds the screening results. The database locks the exact revision before publication and records the publisher's decision atomically.

The application, scheduler and operator script use the limited intake database role. Neither an AI response nor an untrusted document is executable. Only the two model-generated fields of the scheduled proposal may vary. The server selects the study, existing bibliographic link, original reading question, producer identity and workflow. AI checks use the existing privacy, free-credit and price limits. All generation and screening calls count against the same 35-call daily ceiling. A story uses two screening calls. A generated study question uses one writing and one screening call. A failed call can consume a reservation.

## Automation

The production scheduler sends a GET to /api/community/research-cron/ on the canonical site with a bearer credential matching the server-only CRON_SECRET. Set that value separately for the scheduler and the production runtime. Use a high-entropy credential of at least 32 characters. It grants no right to read drafts, choose a payload or approve work. The response contains only an operational state. Tracking uses the shared database to reserve at most one run per UTC day. A failed run cannot be replayed for extra spend that day.

Each run proposes a focused question and a counterreading from one unused Turath guide and related study, using the institution’s original public reading prompts and bibliographic context. No third-party source pages, raw editions, hidden working notes or contributor records are sent to the generator. A question is a research lead requiring the owner to consult the cited edition. New external source discoveries and grade comparisons can be entered through the operator path. The daily producer stops when all eligible source and study combinations have been used. The deterministic pair key covers study, source URL and locator. Repeat uploads with identical evidence are idempotent and the database rejects concurrent duplicate active proposals for a pair.

## Operator procedure

Run `node scripts/community/configure.mjs local migrate` against the isolated disposable database. For an authorized release use `production migrate` instead. Both fresh installation and migration apply owner-review.sql and research.sql in one transaction. Keep all credentials outside Git and the staging tree. Deploy the reader before ingesting proposals. Never use disposable local credentials or synthetic material on the public site.

Prepare a private JSON array of 1–10 original AI drafts outside version control. For each entry supply precisely the following fields.

| Field | Requirement |
|---|---|
| study | Existing study or reading ID |
| category | source, study, conflict, history or correction |
| kind | story for history, source for the other categories |
| model | Identity of the producing model or tool, up to 80 characters |
| title, author, edition, locator | Each required, up to 240 characters |
| url | Public HTTPS reference, up to 1,024 characters |
| claim | Original proposed public text, 12–5,000 characters |
| objection | Original uncertainty or counterreading, up to 2,000 characters |
| excerpt | Private evidence notes, 12–6,000 characters |

Running the operator import confirms authorization for AI checking of the writing and evidence notes, and for release of the original writing under CC BY 4.0 if approved. Do not paste copyrighted source text, private reviews, personal details, secrets or attachments. Review citations, factual support and rights before importing. Use the existing installation’s short-lived Gateway credential and limited intake role. For example, from the repository root on an authorized operator machine, the following command targets the isolated local database.

```sh
node --import tsx --env-file=.env.community.verify.local scripts/community/propose.ts local outputs/private-batch.json
```

For a real approved production intake, replace local with production. Output is limited to counts. An unscreened item remains private and can be retried in the desk. An identical reimport cannot trigger another screening. To test, run the dedicated research-desk.spec.ts browser flow on the disposable localhost service with its own publisher invitation and local scheduler secret. Never copy the production scheduler secret into tests.

An operator can repeat the same batch command with `--retry-failed`. This mode never inserts or approves records. A conditional update exchanges a lease only for an identical, pending research proposal whose first screening failed and which has no publisher decision. A failure still consumes the free daily allowance. Successful findings, contributor uploads and decisions remain untouched.
