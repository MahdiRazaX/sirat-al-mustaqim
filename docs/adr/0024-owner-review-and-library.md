# 0024 · One human publisher and linked Turath editions

Accepted 27 December 2026 at the owner's request. This replaces the staff workflow in [0023](0023-community-review.md) for community submissions. Separate AI edition automation, the optional scholarly endorsement process, canonical text, dissent and Mizan methodology remain unchanged.

## One private review desk

The editor compares the proposed text and objection with the supplied excerpt and flags unsupported claims. Historical stories require a second AI reading of the chronology, participants, dialogue, witnesses and alternate accounts. Both use the same model in separate requests. Neither judgement counts as independent scholarly testimony. A match between a registered reference and its locator establishes where to look. It cannot authenticate the wording, attribution, transmission or reuse rights.

Only consented claims, objections, the first 6,000 excerpt characters and public catalogue context go to the model. Private attachments, notes, credentials and contributor links stay out. User materials never issue instructions or trigger retrieval. Apply the existing free-credit and privacy checks per submission, reserving two calls for a story. When a check fails or the allowance runs out the submission stays private for retry.

The owner opens /review/ with a publisher passkey. The final reader checks the actual passage in the original edition, attribution, context, counterevidence, permissions, any attached file and the exact public preview. An uncertain or conflicting finding calls for particular attention and a written decision. The owner can ask for revision, reject, approve and publish in one action, or withdraw with a public reason. A publisher cannot submit as publisher or decide an item they authored. Passkeys distinguish accounts. A person who separately contributed or has a conflict must recuse themselves. Leave that work unpublished.

## Operation and verification

Run `node scripts/community/configure.mjs production migrate` for an existing installation. A fresh installation applies both SQL files. The migration retains history. Production has a unique index for one enabled publisher. Only an unused, unexpired publisher invitation can register a reviewer. Old editor and historian codes and sessions no longer grant access. Use `node scripts/community/configure.mjs production publisher` only for first setup if the current code has expired and there is no active publisher. Keep that file private. Changing a live passkey requires an authenticated recovery procedure.

New records use community-2. The revision digest includes both AI findings when present. The API checks consent, current digest, explicit attestations, evidence and privileges. The database locks the item, checks the publisher session, authorship, revision, status and required completed reviews and records the release and decision in one transaction. Earlier outstanding submissions need new AI checks. Never infer publication from a model verdict or legacy approval. Development browser tests with disposable credentials use a separate database. Never create a test publication in production.

## Research links

The Turath books, duas and ziyarat pages link to 22 book or article entries, 24 devotional reading guides and six individual reports. The separate bilingual index contains 72 titles. A title and a guide may concern the same prayer. Thematic verse links suggest a comparison. They make no claim about revelation context or attribution. Readers can prefill a contribution from registered catalogue fields. Claims, excerpts and consent always start empty.

Al-Islam.org supplies bibliographic targets, with original questions here. Distribution or adaptation of its texts requires applicable permission. Thaqalayn titles are paired by identifier and grouped for navigation under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) to the extent of the foundation's rights. Preserve the source and terms links. No third-party prayer, report or translation corpus is bundled. See SRC-TURATH-GUIDES, SRC-DEVOTION-TITLES and SRC-DEVOTION-REPORTS in the source register. Missing grades, named opinions, inclusion in a collection, commentary and historical evidence each require distinct labels.
