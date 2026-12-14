# 0006 · Optional reading guides in the protected preview

Accepted for development on December 14, 2026.

The 5:55 study needs word notes, a comparison and separate transmission notes. Migration 0007 adds one optional JSON object to the existing private study row. The existing preview function returns it with the same visibility, edition and verse filters. No publication path or new role is added.

The administrator may include a guide in the ignored study notes file described in [ADR 0005](0005-reading-edition.md). The staging script and reader share a validator. Each paragraph cites records from its own study. The reader pairs original glosses with the existing Arabic words only when the stored verse digest and word count match. It preserves the complete verse for reading and copying. The public seed contains bibliographic metadata and questions only.

Replay preserves populated guides and withdrawal decisions. To withhold a guide pending correction, hide its parent study. Revised research still requires independent review. The online grading attribution requires comparison with the printed volume. No external commentary, hadith translation or morphology dataset is imported.
