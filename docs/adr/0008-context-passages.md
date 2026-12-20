# ADR 0008 · Context passages in search and the reader

The sixteen draft studies each have one primary passage with a verse digest and word annotations. A guide can also cite other passages. Returning that guide as a primary study for each citation would associate its word annotations with the wrong verse.

Migration 0009 adds a separate projection for secondary citations. Both English search and the Quran reader query it under the existing preview boundary. The curated locator list specifies the study, chapter, verse range and target paragraph or source record. A link requires the matching import, a visible study, an available guide and the locator in the intended field. Changing a citation or withdrawing a study removes the corresponding link on the next request. Adding a new locator requires a reviewed mapping change. The check verifies the citation string only. A human reviewer still needs to assess its interpretation.

The search filter includes matches with either kind of link and counts each verse once. Only primary studies supply word annotations. The reader labels secondary passages as context and links to the relevant Mizan discussion and Turath records. Search indexes translation text only. The migration leaves the imported Arabic and English witnesses unchanged.

The initial inventory has 15 secondary links across 15 verses. Two of those verses, 5:55 and 5:67, also anchor primary studies. This gives 29 distinct verses with research links. Other verses retain their full reading and translation search functionality.
