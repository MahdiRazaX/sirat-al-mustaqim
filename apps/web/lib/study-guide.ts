interface Reading {
  heading: string;
  body: string;
  sources: string[];
}
export const relations = ["supports", "challenges", "context", "mentions"] as const;
export interface Dossier {
  proposition: string;
  objection: string;
  test: string;
  dependence: string;
  chronology: string;
  setting: string;
  collections: string[];
  witnesses: { id: string; relation: typeof relations[number]; reason: string; assessment?: string }[];
}
export interface StudyGuide {
  dossier?: Dossier;
  compare: Reading[];
  transmission: Reading[];
  digest: string;
  words: { meaning: string; root?: string }[];
  grammar: string;
}

function invalid(): never { throw new Error("Incomplete study guide."); }
function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) invalid();
  return value as Record<string, unknown>;
}
function label(value: unknown) {
  return typeof value === "string" && value.trim() ? value : invalid();
}
export function readGuide(value: unknown, ids: string[]): StudyGuide {
  const guide = record(value);
  function reference(id: unknown) {
    return ids.includes(label(id)) ? label(id) : invalid();
  }
  function readings(items: unknown): Reading[] {
    if (!Array.isArray(items) || !items.length) invalid();
    return items.map(item => {
      const row = record(item);
      if (!Array.isArray(row.sources) || !row.sources.length) invalid();
      return { heading: label(row.heading), body: label(row.body), sources: row.sources.map(reference) };
    });
  }
  const digest = label(guide.digest);
  if (!/^[a-f0-9]{64}$/u.test(digest) || !Array.isArray(guide.words) || !guide.words.length) invalid();
  let dossier: Dossier | undefined;
  if (guide.dossier != null) {
    const d = record(guide.dossier);
    if (!Array.isArray(d.collections) || !d.collections.length || !Array.isArray(d.witnesses)) invalid();
    const witnesses = d.witnesses.map(item => {
      const w = record(item);
      const relation = relations.find(r => r === w.relation);
      if (!relation) invalid();
      return { id: reference(w.id), relation, reason: label(w.reason),
        assessment: w.assessment == null ? undefined : label(w.assessment) };
    });
    if (witnesses.length !== ids.length || new Set(witnesses.map(w => w.id)).size !== ids.length) invalid();
    dossier = { proposition: label(d.proposition), objection: label(d.objection), test: label(d.test),
      dependence: label(d.dependence), chronology: label(d.chronology), setting: label(d.setting),
      collections: d.collections.map(label), witnesses };
  }
  return { dossier, digest, grammar: reference(guide.grammar), compare: readings(guide.compare),
    transmission: readings(guide.transmission), words: guide.words.map(item => {
      const word = record(item);
      return { meaning: label(word.meaning), root: word.root == null ? undefined : label(word.root) };
    }) };
}
