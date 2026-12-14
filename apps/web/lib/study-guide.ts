interface Reading {
  heading: string;
  body: string;
  sources: string[];
}
export interface StudyGuide {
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
  return { digest, grammar: reference(guide.grammar), compare: readings(guide.compare),
    transmission: readings(guide.transmission), words: guide.words.map(item => {
      const word = record(item);
      return { meaning: label(word.meaning), root: word.root == null ? undefined : label(word.root) };
    }) };
}
