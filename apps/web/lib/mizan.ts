const outcomes = {
  pending_review: "Pending scholarly review",
  supports_shia_position: "Favours the Shia position",
  supports_sunni_position: "Favours the Sunni position",
  common_ground: "Common ground",
  inconclusive: "Inconclusive",
  insufficient_evidence: "Insufficient evidence"
} as const;

const definitions: Record<keyof typeof outcomes,string> = {
  pending_review: "The review is open. No finding has been issued.",
  supports_shia_position: "The reviewed evidence favours the named Shia interpretation of this proposition.",
  supports_sunni_position: "The reviewed evidence favours the named Sunni interpretation of this proposition.",
  common_ground: "The named positions agree on the specific claim. Their reasons can still differ.",
  inconclusive: "Reviewers examined competing interpretations and could not determine which is better supported.",
  insufficient_evidence: "The available evidence leaves a gap that prevents a responsible assessment."
};

// Vocabulary only. This legend never supplies a study finding.
export const scaleLegend = (Object.keys(outcomes) as (keyof typeof outcomes)[]).map(key => ({
  label: outcomes[key], meaning: definitions[key]
}));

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
