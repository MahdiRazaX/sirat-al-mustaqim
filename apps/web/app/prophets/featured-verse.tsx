import Link from "next/link";
import { publicChapter, released } from "../../lib/public-reader";
import { versePath } from "../../lib/quran-reference";
import { passageBounds } from "./references";

// Use the same released display edition as the Quran reader. A missing edition
// leaves the source links usable without supplying any alternative wording.
export function FeaturedVerse({ passage }: { passage: string }) {
  if (!released) return null;
  const { surah, first } = passageBounds(passage);
  const data = publicChapter(surah, first);
  if (!data) return null;
  const source = data.source as Record<string, unknown>;
  const english: Record<string, unknown> = data.english;
  const verse = data.verses[0];
  const translation = data.english.verses[0];
  if (source.id !== "SRC-TANZIL" || source.version !== "1.1" || source.script !== "Uthmani"
    || source.humanVerification !== "pending" || source.canonicalApproved !== false
    || typeof source.copyrightNotice !== "string" || !source.copyrightNotice
    || verse?.surah !== surah || verse.ayah !== first || !verse.text) return null;
  const aligned = english.status === "staged" && english.language === "en"
    && english.translator === "Talal Itani" && english.title === "ClearQuran · Allah Edition"
    && translation?.surah === surah && translation.ayah === first && translation.text;
  return <details className="prophet-feature">
    <summary>Read Quran {surah}:{first} here</summary>
    <div>
      <p className="prophet-arabic" lang="ar" dir="rtl" translate="no">{verse.text}</p>
      {aligned && <p className="prophet-english" lang="en" translate="no">{translation.text}</p>}
      <p className="prophet-credit">
        <a href="https://tanzil.net/">Tanzil · Uthmani 1.1</a>
        {aligned && <> · <a href="https://clearquran.com/">Translation by Talal Itani, ClearQuran.com</a> · Allah Edition · <a href="https://creativecommons.org/licenses/by-nd/4.0/">CC BY-ND 4.0</a></>}
      </p>
      <details className="prophet-credit">
        <summary>Arabic edition and copyright</summary>
        <p>Named human verification is pending. <a href="https://tanzil.net/docs/Text_License">Tanzil terms</a> · <a href="https://tanzil.net/updates/">Updates</a></p>
        <pre>{source.copyrightNotice}</pre>
      </details>
      <Link className="prophet-study" href={versePath(surah, first)} prefetch={false}>Study this verse →</Link>
    </div>
  </details>;
}

