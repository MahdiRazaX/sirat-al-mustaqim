import { chapters } from "../../lib/chapters";

// A narrative chapter can cite several passages. Each range stays within one surah.
export function passageBounds(ref: string) {
  const match = /^(\d+):(\d+)(?:[-–](\d+))?$/.exec(ref);
  const surah = Number(match?.[1]);
  const first = Number(match?.[2]);
  const last = Number(match?.[3] ?? first);
  const chapter = chapters[surah - 1];
  if (!chapter || first < 1 || last < first || last > chapter.ayahCount) {
    throw new Error("Invalid prophet passage " + ref);
  }
  return { surah, first, last, name: chapter.name, label: ref.replace("-", "–") };
}
