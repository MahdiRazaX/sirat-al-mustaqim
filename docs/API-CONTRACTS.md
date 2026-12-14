# API contracts and errors

These are implementation contracts, not running endpoints. The public API is versioned `/api/v1`; first release supports read-only released knowledge. Private studio endpoints are separately authenticated and authorized. JSON uses UTF-8, stable case-sensitive string IDs, UTC RFC3339 timestamps and BCP47 language tags. Uppercase register IDs and lowercase runtime IDs are valid; do not normalize ID case. Historical dates use structured assertions rather than a JavaScript `Date`. A day/month may be known without a year; precision is distinct from certainty. Relative dates require a target event and `before`, `after`, `during` or `contemporaneous`. Validate actual calendar dates and supported conversions on the server.

## Public reads

| Endpoint | Returns | Rules |
|---|---|---|
| `GET /api/v1/search?q=&cursor=&limit=` | typed hits with exact-match reason, released revision and citation preview | limit 1–50; opaque cursor tied to filters; no drafts; exact refs first |
| `GET /api/v1/quran/{surah}/{ayah}?dataset=` | verbatim ayah, occurrence IDs, annotations and dataset manifest | missing dataset explicitly selects documented default; no AI alteration |
| `GET /api/v1/quran/words/{id}` | word occurrence, segments, optional lemma/root analyses | no root inferred for unmapped words |
| `GET /api/v1/roots/{key}` | normalized root key and occurrence links | show the annotation source and version |
| `GET /api/v1/records/{id}?revision=` | released snapshot and permitted evidence manifest | absent revision means current released head; unpublished IDs return 404 |
| `GET /api/v1/sources/{id}` | bibliography, editions, permissions summary and permitted passages | metadata-only when text rights are pending |
| `GET /api/v1/events?from=&to=&calendar=&cursor=` | event IDs, all permitted date assertions and uncertainty | ambiguous overlaps returned with range/unknown markers; do not silently pick a date |
| `GET /api/v1/calendar?year=&month=&authority=&timezone=` | observances with original date, calculated range and conversion method | missing authority produces clearly labelled calculated dates; no claim of actual sighting |
| `GET /api/v1/releases/{id}` | release timestamp, revision manifest and public change reason | never private reviewer notes/account data |

Public body envelope:

```json
{
  "data": {"id": "clm_example", "revisionId": "rev_example", "kind": "claim"},
  "meta": {
    "apiVersion": "v1",
    "requestId": "req_example",
    "servedAt": "2026-12-13T18:00:00Z",
    "releaseId": "rel_example",
    "nextCursor": null
  }
}
```

The values above are schema illustrations, not published claims. `ETag` includes released revision, language and permitted projection; private routes use `Cache-Control: no-store`. Public cache entries must be invalidated on retraction and rights changes. Do not leak a private record's existence through different unauthorized responses.

## Private operations

| Endpoint | Actor | Required behavior |
|---|---|---|
| `POST /studio/api/submissions` | verified contributor | reference/text/attachment IDs and consent; 201 draft submission only |
| `POST /studio/api/records/{id}/revisions` | researcher/editor or draft-only AI service | `baseRevisionId`, content, evidence manifest, reason; 409 on stale base |
| `POST /studio/api/revisions/{id}/submit-review` | authorized human researcher/editor | freeze hash and create required review tasks |
| `POST /studio/api/reviews` | assigned qualified human reviewer | exact revision ID/hash, decision, scope, rationale, limitations, conflicts declaration |
| `POST /studio/api/releases` | human publisher | idempotency key, exact revision/hash, expected public head, change reason; server rechecks all gates transactionally |
| `POST /studio/api/retractions` | human publisher under policy | affected record/revision, reason, removal scope and audit; queues de-indexing |
| `POST /studio/api/appeals` | contributor or qualified challenger | target decision, reason and evidence; assigned independent review |
| `POST /studio/api/research-jobs` | researcher/editor | bounded question, allowed source/revision IDs, purpose, budget, draft output type |

Review and release requests never accept a client-provided `reviewerRole` or `isApproved` as authority. The server derives identity and roles from the verified session. Review decisions cannot be authored by the revision author, AI actor or a disqualified/conflicted reviewer. Multi-review independence is checked against actual persons/qualifications, not merely account count.

Review decisions use `approve`, `reject`, `changes_required`, `abstain`, `withdraw`. An accepted/qualified review maps to `approve` with its explicit limitations; a condition that still blocks publication maps to `changes_required`. Workflow state changes are recorded separately from frozen revision content and never authorize publication by themselves.

Release example:

```json
{
  "kind": "publication_request",
  "idempotencyKey": "release-request-example-001",
  "recordId": "clm_example",
  "revisionId": "rev_example",
  "contentHash": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "expectedPublicRevisionId": null,
  "changeReason": "Initial release after the required human review."
}
```

The all-`a` hash is illustrative. The publisher endpoint must independently recompute/compare the stored hash. A draft-only token receives 403 even if every field is otherwise valid. Invalidated or withdrawn approvals fail closed.

## Optional approved-knowledge answer API

Disabled until retrieval and refusal tests pass. `POST /api/v1/answers` takes a bounded question and language, retrieves only released and answer-eligible passages, and returns:

```json
{
  "kind": "ai_answer",
  "aiGenerated": true,
  "label": "AI-generated answer from approved published knowledge",
  "status": "insufficient_approved_sources",
  "answer": "The approved published material does not support an answer to this question.",
  "citations": [],
  "retrievalRevisionIds": [],
  "limitations": ["No sufficient approved source was retrieved for this question."],
  "claimCitationMap": [],
  "generatedAt": "2026-12-13T18:00:00Z"
}
```

Supported answers cite claim-level passages with exact released revision IDs. Each `claimCitationMap` item supplies `statementId`, the supported `text`, and `citationIds` resolving to entries in `citations`; a supported answer has at least one map entry. A refusal/error has an empty map. The server verifies citation IDs, retrieved revision eligibility and support for every substantive answer statement; JSON syntax validation alone cannot do this. `aiGenerated` is always true and `limitations` is always an array, which can be empty when no additional limitation applies. Draft research may use other authorized candidate sources in the private workspace, but these must not enter the public answer corpus. An AI answer is not an approved scholarly finding. Answer generation cannot create or amend knowledge records. Show disagreements and uncertainty present in the corpus; refuse unsupported attributions, personal rulings and fabricated quotations.

## Error contract

```json
{
  "error": {
    "code": "REVIEW_REQUIRED",
    "message": "This revision still requires a qualified human review.",
    "requestId": "req_example",
    "details": {"revisionId": "rev_example"}
  }
}
```

Use 400 `INVALID_INPUT`, 401 `AUTH_REQUIRED`, 403 `FORBIDDEN`, 404 `NOT_FOUND`, 409 `STALE_REVISION`/`REVIEW_REQUIRED`/`RIGHTS_BLOCKED`, 413 `UPLOAD_TOO_LARGE`, 422 `UNSUPPORTED_DATE` and 429 `RATE_LIMITED` with `Retry-After`. Logs may contain an internal cause ID, but public responses never contain secrets, SQL, private object URLs or full upload text. Validate size, language, identifiers, array lengths and URL schemes before any expensive operation. Reject unknown authority-changing fields rather than silently trusting them.
