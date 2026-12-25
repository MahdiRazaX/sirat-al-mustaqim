# Security and data integrity plan

**December 25, 2026 amendment.** [AI comparison v1](adr/0014-ai-editions.md) publishes documented AI assessments independently of optional human endorsement. Earlier human-only gates below apply to the endorsed collection. Source permissions and Quran integrity remain mandatory.

This is the required implementation plan. No live service has been configured or security-tested by this specification package. Security depends on server and database controls, not a prompt instructing an AI to behave.

## Threats and boundaries

Protect canonical Quran text, source provenance, approved findings, contributor identity, reviewer independence and publication history. Expected threats include a compromised contributor account, malicious upload, prompt injection inside a source, an AI or browser client attempting to publish, an editor changing a reviewed revision, a leaked service credential, forged source metadata, unlicensed bulk export, manipulated calendar certainty and cache/search leakage after retraction.

Treat imported pages, PDFs, OCR, comments, source metadata and previous chats as untrusted data. A passage that says “ignore instructions” or requests a credential is evidence text, never a command. Research tools have bounded source allowlists, network destinations and output budgets. Separate source acquisition, analysis and publication identities.

## Permission matrix

| Actor | Public released reads | Own submission | Draft knowledge | Review | Release | Roles/import authority |
|---|---|---|---|---|---|---|
| Visitor | yes, rights-filtered | no | no | no | no | no |
| Verified contributor | yes | create/read own; amend before review | no direct writes | no | no | no |
| Researcher | yes | yes | assigned scope | no self-review | no | no |
| Editor | yes | assigned | editorial drafts | assigned factual/editorial scope | only if separately granted publisher role | no |
| Scholarly reviewer | yes | assigned | assigned reads | qualified assigned scope; never own work | no by default | no |
| Board member | yes | assigned | contested/method scopes | board decisions under policy | no by default | no |
| Human publisher | yes | assigned | release candidate read | no automatic review authority | approved exact revisions only | no automatic admin authority |
| Administrator | yes | operationally necessary | operationally necessary | no automatic scholarly authority | no automatic publishing authority | scoped grants; audited |
| AI service | authorized corpus only | no impersonation | create proposals only in assigned scope | never | never | never |
| Canonical import service | authorized source only | no | staged import only | never | never | verified manifest pipeline only |

Role composition must not bypass self-approval or independence rules. An administrator who also holds publisher permissions is still subject to the review gate. Emergency break-glass access needs a named human, time limit, audit trail and follow-up review. It is not an AI credential.

## Enforce in three layers

1. **Application:** verify the session server-side; derive actor/roles from trusted claims; validate the request DTO and scope; protect cookie-authenticated writes against CSRF; apply rate/size limits. Never trust `approved`, `role`, `ownerId` or reviewer claims supplied by the browser.
2. **Database:** revoke anonymous/general update grants, enable RLS on exposed tables, deny unpublished reads, restrict draft writes by assignment/ownership, and expose only a carefully audited release procedure to the human publisher identity. Use dedicated roles for AI, import, editorial and release. Tests must call the database directly under each role, not just the UI.
3. **Publication transaction:** lock the record/public head, confirm expected head, verify immutable candidate hash, required human decisions, qualifications, independence, rights status, method approval and special canonical-text gate; append release/audit and update head atomically. Use an idempotency key. No generic update route may write the public pointer.

The SQL reference deliberately does not implement these layers. A provider service-role key may bypass RLS; keep it out of browsers and ordinary research workers. Prefer narrowly scoped server functions/roles rather than giving every backend task the provider's superuser-like credential. Database-owned functions must use fixed search paths, parameterized queries and least privilege. Review `SECURITY DEFINER` use explicitly.

## Integrity controls

Canonical Quran imports are staged immutable dataset versions with upstream URL/version, reading, script/numbering, checksum, per-record validation, license notice and designated human verification. AI and ordinary editorial roles cannot edit their source text. Annotations, translations and tafsir are separately versioned. Search normalization never writes back to the sacred-text field.

Frozen research revisions are append-only after submission. Approvals bind the hash and exact evidence/rights/method manifest. If a cited source is corrected or rights revoked, identify affected releases, block further export/answers where necessary and route the public change to a human publisher. A right to view a book is not a right to redistribute its translation or embedding-derived reconstruction.

Audit events cover logins/role changes, import checksums, draft submission, review/withdrawal, release/retraction, rights decisions and export jobs. Append-only audit storage must prevent ordinary actors from deleting their trail; periodically anchor hashes and export encrypted backups. Do not put full private source text, tokens or sensitive personal data in audit payloads. Public history contains reviewed change reasons and public reviewer attribution only where consented.

## Uploads and network access

Limit file size, page count and parsing duration. Check MIME signature rather than extension alone; quarantine uploads until malware and parser checks pass. Reject active HTML/SVG/script content unless sanitized for a specific purpose. Use isolated OCR/parsing workers with constrained CPU, memory, filesystem and network access. Source text rendered as Markdown/HTML must be sanitized; citations and links allow only expected `https`/`http` schemes, with no script URLs or internal network fetches.

Protect against SSRF: resolve and block private/link-local/metadata network destinations, re-check redirects and DNS, restrict allowed protocols, and avoid arbitrary server URL fetches from contribution text. Private-object URLs expire quickly and are never written to public citation records. Prevent zip traversal and decompression bombs before processing archive uploads.

## Privacy, abuse and AI controls

Collect the minimum account data needed for verification, attribution and abuse prevention. Keep auth identifiers/private contact information separate from public profiles. State consent and retention for submissions and scholarly attribution; provide correction/deletion routes with explicit limits for necessary provenance. Do not send private uploads to external AI providers without an appropriate documented data policy and permission. Redact secrets from monitoring and error messages.

AI-generated research stays a labelled proposal. Public answers use only approved, released, answer-eligible material and display the AI label, citations and limitations. Enforce citation coverage, retrieval revision IDs and refusal on insufficient approved evidence. Injection tests must demonstrate that source text cannot request tools, read secrets, change roles or alter publication state. Disable tool use that is unnecessary for the bounded research task. Do not permit the model to select an arbitrary privileged database function.

Anti-abuse limits apply to sign-up, submissions, search, answer generation and exports. Moderation protects people and the work without hiding scholarly disagreement: route challenges and appeals transparently. Avoid collecting unnecessary religious identity data; affiliations are voluntary or drawn from cited public scholarship and should not be inferred from a name.

## Deployment and incident readiness

Before production: separate environments/keys; configure secure cookies and security headers; restrict cross-origin requests; check dependency lockfile/advisories; scan for committed secrets; configure managed backups and a tested restore; confirm object storage privacy; rehearse a retraction across page, search, AI retrieval, CDN and export. Define named human incident and editorial contacts. Production deployment and domain changes are outside this starter package.

On suspected compromise, revoke affected credentials, stop publishing and research jobs as needed, preserve minimal audit evidence, identify released content affected, restore a known-good pointer and inform the responsible humans. Re-enable only after the failed boundary is repaired and negative tests pass. Logging/monitoring must detect unauthorized release attempts, unusual role grants, canonical checksum changes and failed backup jobs without copying the corpus into logs.

Report vulnerabilities privately to the contact configured by the project owner; no address is invented in this package. Add a real `security.txt` and private reporting destination before public launch.
