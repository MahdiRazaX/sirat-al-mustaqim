# Page readiness — December 14, 2026

This release is a **working interactive prototype**, not the completed production encyclopedia. All 16 application pages render. A working page does not imply its underlying research, corpus or production service exists.

| Area | Working now | Still missing or demonstrated only |
| --- | --- | --- |
| Home, About, Methodology, Licenses | Branded content, navigation, mobile menu, theme, rights notices | No established scholarly collection or appointed board |
| Article and source library | Reading modes, print, citation dialog, edition and exact-locator views | Article and source records are specimens; no reviewed research publication |
| Quran | RTL word selection, occurrence-specific IDs, annotation tabs, copy and provenance UI | Two synthetic word examples; no canonical Quran corpus, translation or tafsir import |
| Mizan and Turath | Evidence filters, source inspection, narrative and variant tabs | Fictional evidence/accounts; no independently reviewed findings |
| Timeline and Calendar | Shared event/date records, alternative dates and list/day controls | One fictional event; no recovered chronology, conversion or observance engine |
| Search | Exact-ID and normalized lookup of opt-in demonstration records | No populated database index; approved collection is empty |
| Contribution and Studio | Form, tab-memory draft, SHA-256 snapshot, review/change demonstration | Simulated roles, no login, no persistent storage, no authenticated service |
| AI, import and worker boundaries | Deterministic abstention, staging validation and bounded draft job contracts | No live model, running research service or activated corpus |
| Publication | Always disabled | Production PostgreSQL/RLS, trusted roles, independent human review and transactional release service |

The 16 pages are Home, Quran, Mizan, Turath, Timeline, Calendar, the article specimen, Library, two source specimens, Search, Methodology, About, Licenses, Contribute and Studio. The framework also provides a not-found page.

All examples display “Synthetic fixture — not historical evidence.” Passing browser and pure domain-rule tests proves the demonstrated behavior. It does not prove database authorization, scholarly accuracy, source permissions or production readiness.

## GitHub status

The connected GitHub profile is Mahdi Raza (`MahdiRazaX`). Read-only account checks found no Sirat/Mustaqim project repository under that account. This folder has no `.git` repository or remote. The local MIT license and contribution guide do not make the project publicly available on GitHub. A public contribution workflow still requires a deliberately published repository with an appropriate public-source inventory.

## Next milestones

1. Publish a reviewed source-only GitHub repository if the owner requests it, keeping original reference archives and any uncleared material outside the public repository.
2. Build trusted authentication and a durable PostgreSQL draft/review boundary, then run actual database-role negative tests.
3. Import one identified, rights-cleared and independently verified source release; preserve canonical text and annotation versions separately.
4. Complete and independently review a pilot dossier before enabling a human-controlled publication service.
