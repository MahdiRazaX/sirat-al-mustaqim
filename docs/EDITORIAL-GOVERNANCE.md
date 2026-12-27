# Editorial governance and release workflow

## Community contributions · 27 December 2026

[Decision 0024](adr/0024-owner-review-and-library.md) governs private community submissions. AI prepares an editorial check for each entry and a historical check for each story. The owner verifies all evidence, rights and any files and records the final decision as the sole independent publisher. No community post is released automatically. A community decision grants no authority to change the Quran, Mizan verdicts or scholarly endorsements.

## Authority

AI comparison v1 is the default publication process for documented research on the 50 studies and their linked historical and biographical entries. AI researches the question, compares the named readings, tests its reasoning against an objection and publishes a versioned edition. Review by a human is optional. The same model can perform the critique and must disclose that limitation. Follow [AI editions](adr/0014-ai-editions.md) for documentation, withdrawal and renewal.

The roles and approval workflow below describe the separate human endorsement track. A missing endorsement does not prevent an AI edition from appearing. An AI cannot sign for a person, change a canonical witness, claim neutrality or convert reference access into redistribution rights.

## Optional human endorsement roles

| Role | Allowed | Excluded |
|---|---|---|
| Visitor | Read published, rights-permitted material | Private drafts or account data |
| Verified contributor | Submit evidence, corrections and challenges; see own status | Direct edits to public knowledge or approval of own work |
| Researcher | Organize claims and draft analyses | Release authority from researcher role alone |
| Editor | Check citations, language, rights and factual review | Unqualified theological adjudication |
| Scholarly reviewer | Assess assigned historical/theological claims within expertise | Self-review or silent deletion of dissent |
| Board member | Ratify methodology and resolve contested procedure | Rewrite source text to fit conclusions |
| Publisher | Release exactly the approved revision bundle | Bypass missing reviews or change content during release |
| Administrator | Operate infrastructure and permissions | Implicit scholarly approval; admin access must be audited |
| AI service | Scoped reads and writes to draft/research queues | Public publication, reviewer identity or service-role bypass |

A person may hold several roles, but cannot approve a revision they authored or satisfy multiple required independent reviews for it. Use server-side identity claims backed by protected role assignments. Public reviewer biographies describe expertise, affiliation and conflicts; private contact details remain private.

## Human endorsement state machine

`draft → submitted → triage → sourcing → editorial_review → scholarly_review → approved → scheduled → published`.

`needs_changes`, `rejected`, `appealed`, `withdrawn`, `superseded` and `quarantined` are explicit branch states, with reason and responsible actor. Submission state is separate from article publication state. A revised draft receives a new immutable revision ID; approval does not carry forward across changed content or evidence.

1. Contributor submits text, references and reuse permission acknowledgment. Store private originals and a redacted working copy.
2. Triage deduplicates, checks relevance, flags sensitive/private content and assigns a change category. It does not discard a challenge because its conclusion is inconvenient.
3. Research identifies claim units, source edition, quotation span, translation provenance, contrary evidence and dependent evidence families.
4. Editor verifies citations and rights. A bibliographic link alone does not establish quotation rights or authenticity.
5. Qualified reviewers inspect the precise snapshot and methodology version. Each records `approve`, `reject`, `changes_required`, `abstain` or `withdraw`, with reasons and conflicts. A qualified approval uses `approve` plus explicit limitations; it cannot hide an unresolved blocking objection.
6. Approved bundle contains revision hashes, claims, exact evidence revisions, source-rights snapshot, reviewer decisions and any dissent. Editing any dependency invalidates approval.
7. A distinct human publisher executes a transactional release into public projections, updates caches/search and records a release ID. Publication fails closed on stale or missing approvals.
8. Correction and withdrawal create new releases or tombstones. Public history explains the reason without exposing private submissions. Rollback releases a previously approved snapshot only if rights and current policy remain valid.

## Initial approval policy — ratify before use

| Change | Minimum human review |
|---|---|
| Spelling/format without semantic change | Independent editor, plus release by human publisher |
| Source metadata or new citation | Independent editor with locator and rights check |
| Historical claim | Qualified historical reviewer plus editor |
| Theological conclusion, religious practice attribution or Mizan change | Two independent qualified scholarly reviewers plus editor |
| Contested assessment | Board procedure with recorded dissent and relevant-tradition representation sought |
| Methodology change | Board ratification; new immutable methodology version |
| Canonical Quran import | Designated text verifier and independent integrity reviewer; protected import release |

These minimums are a specification default, not a claim that any reviewers have been appointed. Invite Sunni review of comparative claims. If relevant participation is unavailable, label the review's actual scope; never imply inter-tradition endorsement.

## Article structure

Question; definitions and scope; source record; Quranic and linguistic evidence; named positions; best counterarguments; logical premises and inference; evidence matrix; qualified conclusion; uncertainty and open questions; revision/reviewer/methodology metadata; citations and correction link.

Distinguish an event's occurrence, date, reported wording, attribution, interpretation and theological implication as separate claims. Each conclusion says what evidence establishes and what it does not establish. A narration's collection membership is not a platform authenticity verdict.

## Names, honorifics and translations

Use full honorifics on the first prose mention in each standalone article, then academic names. Example editorial default: “Prophet Muhammad (peace and blessings be upon him and his family),” “Imam Ali ibn Abi Talib (peace be upon him),” “Lady Fatimah al-Zahra (peace be upon her).” Have reviewers approve Arabic/English conventions for the house style. Names in citations remain faithful to the edition. Do not insert honorifics into quotations, canonical text or search keys. Search aliases support variants independently.

Store original Arabic alongside a clearly attributed translation. Human or AI-assisted working translations must be labelled and reviewed; do not attribute them to a named translator. Avoid long copyrighted quotations unless the rights record permits them.

## Corrections, challenges and appeals

Every public article has a revision-specific correction link. An appeal goes to a reviewer not involved in the initial decision. Proposed service targets: acknowledge within 3 working days, triage within 7, substantive review according to complexity; these are staffing goals, not a promise before staffing exists. Track reasons for delay. Accept evidence supporting or challenging institutional conclusions on identical procedural terms.

Record conflicts involving authorship, funding, affiliation and prior disputes. Recuse reviewers with material conflicts. Funding and community votes do not alter the evidence matrix. Provide a public methodology and correction history, and a private audit trail for contact information and moderation decisions.

## Responsible withdrawal

A rights issue, misquotation or approval failure can require immediate restricted access by a designated human incident lead. The incident trail records what was hidden, why, who acted and what review is required to restore it. AI may flag the issue but cannot remove public knowledge. Remove withdrawn content from retrieval, exports, vectors and caches; preserve a minimal public correction notice when appropriate.
