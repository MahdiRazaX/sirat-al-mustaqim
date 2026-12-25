# Release checklist

**December 25, 2026 amendment.** [AI comparison v1](adr/0014-ai-editions.md) publishes documented AI assessments independently of optional human endorsement. Earlier human-only gates below apply to the endorsed collection. Source permissions and Quran integrity remain mandatory.

This is a future launch gate, not authorization to provision, deploy or publish now. Proposed release: January 1, 2027. A human owner records the final scope and decision.

## Knowledge and rights

- [ ] Public inventory lists exact article/claim/date/practice revisions and hashes.
- [ ] Every excerpt, translation, data resource, font and image has a permitted-use decision and required attribution.
- [ ] Canonical Quran version, numbering, checksum, token alignment and human integrity approvals are recorded.
- [ ] Mizan methodology is ratified; qualifying reviewers approved each finding; no aggregate sect score.
- [ ] Alternative dates, source-coverage search limits, dissent and uncertainty display correctly.
- [ ] All fixture records, draft labels and unverified About quotations are excluded from public release.
- [ ] AI answer citations resolve to approved currently published revisions; insufficient evidence yields abstention.

## Product and access

- [ ] Core journeys pass on mobile/desktop, keyboard and RTL; no Arabic marks clipped.
- [ ] Accessibility review covers WCAG 2.2 AA targets, focus, contrast, reflow and screen-reader labels.
- [ ] Anonymous, contributor, reviewer, AI and admin boundaries tested at server and database layers.
- [ ] Drafts/private uploads never enter public storage, search, vectors, metadata, exports or caches.
- [ ] Self-review, stale approval, changed evidence and unauthorized release attempts fail closed.
- [ ] Rate limits, upload quarantine, URL-fetch constraints and session protection work.
- [ ] Privacy notices, correction/appeal path and role/qualification disclosures are accurate.

## Operations and authorization

- [ ] Owner separately authorized domain, infrastructure and publication actions.
- [ ] Accounts, billing and credential ownership are known; secrets are stored outside Git.
- [ ] Dependency lockfile and software/data notices reviewed; build and security checks pass.
- [ ] Backup/restore rehearsal, release rollback and cache/search withdrawal tested.
- [ ] Monitoring distinguishes operational errors from private content; no sensitive text in logs.
- [ ] Incident lead and human publisher are available for launch and first corrections.
- [ ] Release record states actual scope, remaining limitations, responsible humans, test evidence and decision.

A failed knowledge-integrity, privacy or publication-control gate blocks the affected feature. A missing review blocks the content. Apply the roadmap's smaller release option where possible; do not waive controls to meet the date.
