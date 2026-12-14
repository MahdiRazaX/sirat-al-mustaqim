# Schema contracts

`relational-model.sql` is a PostgreSQL logical reference, not a production migration. It creates tables and ordinary constraints in a dedicated `sirat_reference` schema; it does not implement authentication, RLS, immutable revisions, protected Quran imports, review independence, storage policies, publication functions or retention. Do not run it against a live service and assume publication is secure. Build provider-specific migrations and the negative tests in `../docs/TEST-PLAN.md` first.

`knowledge.schema.json` uses JSON Schema draft 2020-12. Its top-level `oneOf` accepts a revision, citation, comparison, date assertion, Mizan assessment, publication request or AI-answer DTO. These are interchange contracts. The database additionally checks cross-record references, permissions, rights, review qualifications and release eligibility. Use a validator with the 2020-12 vocabulary and explicit format assertions for `date-time` and `uri`.

All example IDs/hashes are fictitious. No Quran corpus, hadith collection, translations or historical chronology is bundled. Rights-pending material is bibliographic metadata only. Field names are an implementation proposal; modify them through an architecture decision and update docs, contracts and tests together.

IDs are case-sensitive; both lowercase runtime IDs and uppercase register IDs are valid. Do not normalize identifier case. Date precision records known components rather than certainty: a day/month can be recorded without a year, while relative dates require a target event and explicit relation. Full calendar validity and cross-record consistency remain server/importer checks. Workflow state/history is distinct from frozen content and is not an authorization mechanism.

Suggested implementation verification on a disposable PostgreSQL instance:

```sh
psql "$LOCAL_TEST_DATABASE_URL" -v ON_ERROR_STOP=1 -f schema/relational-model.sql
```

This command is for later local implementation and is not evidence that a database was provisioned or tested as part of the specification package. Never put a production URL in this variable. The schema uses PostgreSQL core features and text IDs, so extension installation is unnecessary for the reference model. Add search/vector extensions only after their tests and licenses are reviewed.
