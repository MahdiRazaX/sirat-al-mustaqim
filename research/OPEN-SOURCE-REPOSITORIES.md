# Open-source foundations

All entries are candidates, checked on 13 December 2026. No repository was cloned, adopted or bundled. The selected package version, transitive dependencies, security advisories and exact file notices must be recorded during implementation. Hosted services have separate terms and costs.

| ID | Project | Intended use | Observed license evidence |
|---|---|---|---|
| OSS-NEXT | [Next.js](https://github.com/vercel/next.js) | Core web framework candidate | [MIT](https://github.com/vercel/next.js/blob/canary/license.md); Recheck chosen stable tag; preserve notices |
| OSS-SUPABASE | [Supabase](https://github.com/supabase/supabase) | Auth/Postgres/storage provider candidate | [Apache-2.0 repository](https://github.com/supabase/supabase/blob/master/LICENSE); Individual components/SDKs and hosted service terms separate |
| OSS-POSTGRES | [PostgreSQL](https://github.com/postgres/postgres) | Relational store | [PostgreSQL](https://www.postgresql.org/about/licence/); Select supported release; preserve notices |
| OSS-PGVECTOR | [pgvector](https://github.com/pgvector/pgvector) | Optional later semantic retrieval | [PostgreSQL-style license](https://github.com/pgvector/pgvector/blob/master/LICENSE); Do not add before exact and lexical search work |
| OSS-AISDK | [Vercel AI SDK](https://github.com/vercel/ai) | Optional draft-only AI adapter | [Apache-2.0](https://github.com/vercel/ai/blob/main/LICENSE); Model/provider terms separate; no publication authority |
| OSS-SHADCN | [shadcn/ui](https://github.com/shadcn-ui/ui) | Optional accessible component starting point | [MIT](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md); Audit copied dependencies and restyle to brand |
| OSS-PLAYWRIGHT | [Playwright](https://github.com/microsoft/playwright) | Browser acceptance tests | [Apache-2.0](https://github.com/microsoft/playwright/blob/main/LICENSE); Browser binaries and third-party notices separate |
| OSS-CAMEL | [CAMeL Tools](https://github.com/CAMeL-Lab/camel_tools) | Optional research NLP worker | [MIT code](https://github.com/CAMeL-Lab/camel_tools/blob/master/LICENSE); Models and data packages need independent review |
| OSS-WIKIBASE | [Wikibase](https://github.com/wikimedia/mediawiki-extensions-Wikibase) | Architectural reference; not a dependency | [GPLv2 text with per-directory exceptions](https://github.com/wikimedia/mediawiki-extensions-Wikibase/blob/master/COPYING); Do not copy implementation into differently licensed code without review |

QUL (`SRC-QUL`) offers a useful data-management reference, with [MIT platform code](https://github.com/TarteelAI/quranic-universal-library/blob/main/LICENSE). Each resource remains a separate acquisition decision. `SRC-WBW`, `SRC-MORPH`, `SRC-QNLP` and `SRC-MAQAM` are research candidates in the CSV; repository code licenses do not erase upstream data restrictions.

Prefer an application we understand over combining whole repositories. Keep original application code, specification prose, source texts, translations, fonts and research datasets in distinct license scopes. Original starter files use MIT; future original software defaults to MIT under the decision register. Future articles and imported materials need separate license decisions.

For any adopted dependency, add name/version/integrity/license/direct-or-transitive/source URL/notice path to the eventual dependency inventory. Check the exact selected tag, even when the branch license observed here is permissive.
