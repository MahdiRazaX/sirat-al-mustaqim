const outcomes = {
  pending_review: "Pending scholarly review",
  supports_shia_position: "Favours the Shia position",
  supports_sunni_position: "Favours the Sunni position",
  common_ground: "Common ground",
  inconclusive: "Inconclusive",
  insufficient_evidence: "Insufficient evidence"
} as const;

// Only a released projection may supply a directional finding.
// The source preview has no such field and always uses pending_review.
export function scaleState(review: string, finding: string) {
  const key = review === "released" && Object.hasOwn(outcomes, finding)
    ? finding as keyof typeof outcomes : "pending_review";
  return { label: outcomes[key], direction: key === "supports_shia_position" ? "left"
    : key === "supports_sunni_position" ? "right" : "level" };
}
export const comparisonRules = [
  "Same conclusion, same evidence", "Same conclusion, different evidence",
  "Different conclusions, same evidence", "Different conclusions, different evidence"
];
export const coverageRules = [
  "Extensively documented in both traditions", "Predominantly preserved in Shia sources",
  "Predominantly preserved in Sunni sources", "Currently located only in the Shia sources searched",
  "Currently located only in the Sunni sources searched", "External or independent historical witnesses",
  "Insufficiently researched"
];
