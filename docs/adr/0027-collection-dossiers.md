# 0027 · Evidence dossiers across the collection

Preview · 27 December 2026

The 16 foundational debates, 34 verse-context questions and 50 additional studies use one subject index. A dossier is a view of an existing study. A search for a verse matches the focal verse. Text search includes the Arabic form and root. A link to a companion study poses a comparison. It carries no evidence weight.

## Scope and revision handling

The 84 additional notes in dossier-notes.json pose a separate test of the inference for each question. Their revision pins are tied to rereadings.json. Reconsider the argument, objection and audit before changing a pin. A missing edition, unmatched digest or changed review withholds the dossier. The 34 context studies and the 27 additional studies with a direct commentary pair also require the matching Ibn Kathīr and Nūr al-Qurʾān identifiers, verse, traditions and edition links. The other 23 additional studies retain their own source sets. A commentary’s quotation of a report does not automatically add a hadith witness.

The context dossier lists direct and supplementary material separately from its parent’s bibliography. The central Mīzān comparison retains its original scope. An additional reading never changes the outcome or enters a graded view automatically. Missing-report messages describe the indexed sources for the question. Historical accounts and links for further reading retain their own status.

## Individual source checks

- Read both direct commentaries at 2:30, 16:44, 4:59, 8:41 and 2:187 in the linked digital editions. On 16:44 compare Bukhārī 631 with the prayer example in al-Kāfī 1/4/64/1. The latter is a reused witness. For 4:59 compare that same report with Ibn ʿAbbās’s attribution of occasion in Bukhārī 4584.
- For khums, distinguish the Arabic noun in Bukhārī 53 from the expression in al-Kāfī 1/4/130/12. For dawn, distinguish ʿAdī’s explanation in Bukhārī 1916 from Abū Baṣīr’s question in al-Kāfī 4/2/18/5. The latter’s displayed Mirʾāt pagination requires confirmation. Compare the conditions in al-Kāfī 6/2/28/5 and 7/7/16/8 with 65:1 and 5:89 respectively.
- Muslim 2916a and ʿUyūn akhbār al-Riḍā 12/1/1/270 (31–270) differ in the grammatical person used for ʿAmmār. The latter points back to earlier documentation. Its displayed last attribution is only a fragment of the route. No claim of independence follows.
- On the blockade of water, the Al-Aʿlamī links at 4:311–312 could not be reopened. Retain the original locators with a warning. The alternative Arabic witness in al-Ṭabarī, Dār al-Maʿārif 5:412, is a second edition of the same work. Compare al-Mufīd, al-Irshād 2:86. Literary dependence remains unresolved.

These are digital checks. Other dossier citations use the existing study records. Full print collation, individual narrator criticism and an exhaustive audit of every external link remain outside this pass. No source licence, Quran witness, human approval, catalogue or edition-feed change.

## Checks

Regenerate the dated report register with node --import tsx scripts/report-register.mjs. Run the foundations, report-directory and evidence-views tests. Confirm the seven group sizes, all 100 rendered detail pages, the 500 scoped evidence views, contextual exclusions, edition guards, Arabic search, expanded sections and the current production edition digests before release.
