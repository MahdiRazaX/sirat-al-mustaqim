# 0019 · Reading the evidence and the historical accounts

26 December 2026. This reader release adds a qualitative explanation of confidence to Mizan, reopens Fadak and connects five historical comparisons in Turath to the timeline and biographies.

## Scope of a finding

The 16 cumulative comparisons and the 34 verse readings each have one entry in assessments.json. Its ID and digest must match the edition and comparison. The criteria explain the public reasoning on the exact question. A new edition still withholds the old decision until reviewed. The five criteria cover the Quranic passage, the authenticity and relevance of reports, independent corroboration, historical consistency and logical strength. A missing report is neutral where the issue turns on wording. Each verse study continues to require both direct commentary locators. Claims about a particular narration need a separate check of its route, wording and scope.

High confidence means the narrow preference survives the loss of a disputed premise. Moderate confidence indicates a credible rival reading. Limited confidence identifies a dependency that could reverse or displace the result. These are qualitative AI judgments about arguments. They confer no human review status or new hadith grade. The scale has no numerical weight.

## Fadak

Only the Fadak entry changes in the public updates feed. Its challenge concerns a possible circular inference from Ibn Kathīr at 27:16. The commentary itself invokes the reported rule. The two collections also transmit an overlapping account through ʿĀʾishah. The inference from administration to pre-existing ownership needs separate evidence.

The supplementary bibliography in comparison-sources.json records links for the lifetime claim. Al-Balādhurī, Futūḥ al-buldān, ed. al-Munajjid, vol. 1, pp. 35–36, nos. 113, 114 and 116, preserves different witnesses and an account of refusal. Compare al-Kāfī 1:4:130:5 and the grade at Mirʾāt 6/267, Nahj al-balāghah letter 45 and the two readings of 17:26. A later application of a command is possible. A completed transfer requires evidence of ownership during the Prophet’s lifetime. The conditional finding on inheritance cannot adjudicate the gift.

## Turath and history

The five comparisons distinguish reported speech, the later compiler, modern chronology and AI analysis. Links identify each edition and locator. The original Arabic remains at its publisher. Check the text of each letter or sermon separately from modern notes. An event and a debate can share people without being evidence for the same claim.

Existing numeric event fragments remain stable. Jamal and Fadak use named fragments. The 644 entry and the profiles of ʿUmar and ʿUthmān use Iranica’s separate entries on Abū Loʾloʾa (I, 333–334) and Hormozān (XII, 460–461) with Bukhārī 3700. The general chronology conflates the attacker and the man killed after being accused. For Jamal use the TDV entry on Cemel Vakʿası, section 1, for 36/656.

## Verification

Run npm run check and the Playwright site and verdict suites. Check the 320-pixel directory, the five criteria for each study, the stale-edition fallback, Fadak’s two questions, links to each event and the timeline round trip. Verify the staged source list against the prior licensed snapshot. After release run scripts/check-public.mjs and compare the public edition digests with the reviewed assessments. The existing cloud maintenance process remains confined to the documented updates feed.
