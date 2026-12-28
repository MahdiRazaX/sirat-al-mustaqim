# Contributing

Code, documentation, accessibility improvements, source leads, and scholarly challenges are welcome. Start with [AGENTS.md](AGENTS.md), [CONSTITUTION.md](CONSTITUTION.md), and the specification relevant to your change. Keep discussion consistent with [CODE-OF-CONDUCT.md](CODE-OF-CONDUCT.md).

The current app is an interface milestone with synthetic demonstrations. Approved research collections are empty. Authentication, persistent editorial work, and scholarly publication are not active in the preview. A merged pull request changes software; it does not approve a religious claim or release source material.

## Code and documentation

1. Open an issue for a substantial change, or use a focused pull request for a small fix. Describe the concrete behavior or problem.
2. Create a branch and keep the change small enough to review. Preserve unrelated work and update affected documentation.
3. Install the pinned dependencies with `npm ci`, then run `npm run dev` from the repository root.
4. Run `npm run check` before submitting. For a change to a reader interaction, run `npx playwright install chromium`, `npm run build`, and `npm run test:e2e` as well. Describe any check you could not run and the reason.
5. In the pull request, explain the resulting behavior, relevant validation, and any remaining limitation.

Use strict TypeScript, explicit input validation, semantic HTML, keyboard-operable controls, visible focus, and correct Arabic `lang`/`dir` handling. Preserve reduced-motion support and the project’s typographic identity. Never let a UI role selector stand in for real server authorization.

Add tests when they protect an actual behavior or permission boundary. Do not add a production-looking dataset to make an empty state look complete. Any new demonstration record must carry **“Synthetic fixture — not historical evidence.”** and remain outside approved search, AI retrieval, and export projections.

## Research and source proposals

Provide the work and edition, exact locator, original language, translation provenance if relevant, and the proposed use with its permission context. A URL alone may be a research lead. Distinguish source presence, authenticity, interpretation, historical likelihood, and theological inference. Preserve contrary evidence, alternate dates, and uncertainty.

Submit bibliographic metadata and source links when redistribution rights are unclear. Do not upload copyrighted source text, scans, translations, corpus dumps, personal information, or private submissions without the specific rights and authorization needed for that material. Accessibility of a website or API is not permission to ingest or republish its contents.

### Suggest a source, story or correction

Open [Contribute](https://sirat-al-mustaqim.vercel.app/contribute/) or start from the relevant study. Identify one claim, name the edition and give a stable URL with a page, chapter or report number. For a historical account, distinguish the sequence in the source from the chronology you infer. Explain the strongest alternative reading and disclose conflicts or AI assistance. Check every citation against the actual edition.

Draft locally until you are ready to submit. Review the consent notice before sending your evidence for AI screening. Use the passkey of the submitting account to follow the submission. Never send confidential evidence through a GitHub issue.

AI screening can flag missing or conflicting information. The independent owner decides which community contributions and research proposals to publish. A contributor cannot approve their own submission. A code pull request cannot bypass review of numerical Mizan methods, imports or canonical text. [Owner review](docs/adr/0024-owner-review-and-library.md) and the [research desk](docs/adr/0038-private-research-desk.md) explain the process. The [AI edition policy](docs/adr/0014-ai-editions.md) separately governs corrections to eligible published studies.

## Credentials and private material

Keep secrets, local `.env` files, raw research, source archives, backups, generated exports, and test artifacts out of Git. `.env.example` contains placeholders only. Before adding a new asset or dataset, record its origin, version, license, required notices, and permitted use. Do not force-add ignored owner reference files.

The public checkout omits the imported `design/` library and original handoff packages. App checks do not depend on them. Legacy handoff verification and packaging commands require the owner’s complete local reference set; they are not required public contribution checks. [docs/PUBLIC-SOURCE-INVENTORY.md](docs/PUBLIC-SOURCE-INVENTORY.md) explains the boundary.

## Licensing

Original project code and original starter documentation use [MIT](LICENSE). Third-party assets retain their own terms; the bundled Arabic fonts include SIL Open Font License notices. The code license is not a blanket permission to redistribute source editions, translations, datasets, brand references, or future scholarly articles. Any such contribution needs its own recorded rights decision before public reuse. See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
