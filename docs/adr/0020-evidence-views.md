# 0020 · Evidence views for 100 published studies

Accepted · 26 December 2026

## Scope

The public reader combines the 50 existing research editions with 50 original comparisons in `apps/web/lib/expanded-studies.json`. Their five groups cover Ahlul Bayt and succession, the Companions and early history, jurisprudence, Karbala and the Umayyads, and Imam Mahdi and the end times. Each has ten questions. The licensed Quran snapshot, earlier releases, private review history and source permissions remain separate. External texts stay at the linked editions.

## Test one proposition at a time

The full assessment ranks two stated arguments using Quranic context, transmission, independence, history and logical fit. Each of four narrower assessments has its own written reason. The original positions stay in the same order. The scale can favour the first, favour the second or remain level. Only the full comparison has a confidence rating. There is no numerical vote, total for a tradition, or inference from a missing source.

- Quran only uses the cited passages. Readers can open their context in the Quran reader.
- The Sunni and Twelver views select records by the tradition of the work. Shared narrators, prior writings and dissenting voices within a work limit what the attribution means.
- Authenticated reports includes selected entries in the two Sunni Ṣaḥīḥ collections and records with an individually identified ṣaḥīḥ assessment in the linked edition. The attribution is visible beside each record. Grading practice differs. A positive assessment by one critic can coexist with another grade. Inclusion is a test of that selection. It does not certify a chain, settle what an expression means, or imply that other records have been rejected.
- For the original 34 verse comparisons only the two direct commentaries qualify as tradition-specific evidence. Parent-debate sources are contextual. The authenticated view remains open when no qualifying direct report is documented.

The cumulative succession question separates authority during the Prophet’s lifetime, a future duty of allegiance and the first transfer of political office. The requirement to establish timing and scope applies to both candidates. The account of Saqifah is evidence about conduct. It does not by itself decide whether the parties followed an obligation. The study gives a limited judgement, its strongest challenge and a test for reversal. Its ten links are steps in an argument. They are not ten independent attestations.

## Publication and verification

The additional baseline uses SHA-256 of the UTF-8 JSON serialization of each complete study without the evidence and digest fields, in stored key order. The evidence field hashes the citation array. `expanded.ts` maps this material into the same public catalogue format as the first fifty. The snapshot preparation script preserves the link-only extension. The cloud feed still accepts only an assessment against an exact baseline and its documented sources. Both direct identifiers are required for studies with a direct commentary pair.

A changed edition or absent cited record withholds the affected comparison until it has been reassessed. The source view remains available. Earlier studies have a separate set of digest-bound readings in `evidence-views.json`. All analysis is AI-written and self-reviewed. Independent scholarly review remains pending.

Unit tests compare the new rows with the catalogue, verify digests, check references to Quran passages, exercise all five selections and reject stale versions. Phone tests cover group filters, open and reversed outcomes, source isolation, touch controls, keyboard focus, accessibility and related historical accounts.
