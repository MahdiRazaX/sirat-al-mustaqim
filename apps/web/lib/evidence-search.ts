import {authorOf} from "./authors";
import { westernDigits } from "./quran-reference";
import { topics } from "./topics";
import type { Heritage, VerseStudy } from "./verse-study";

export function evidenceKey(input: string) {
  return westernDigits(input).normalize("NFD").toLowerCase()
    .replace(/[\p{M}ʿʾ’'ʻ]/gu, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

export function readingId(study: string, comparison: boolean, index: number) {
  return study + (comparison ? "-comparison-" : "-transmission-") + (index + 1);
}

interface Hit {
  title: string;
  href: string;
  category: string;
  topic: string;
  excerpt: string;
  score: number;
}

export function findEvidence(studies: VerseStudy[], query: string, heritage: Heritage[] = []): Hit[] {
  const key = evidenceKey(query);
  if (!key) return [];
  const terms = key.split(" ");
  const hits: Hit[] = [];
  for (const study of studies) {
    const topic = topics.find(t => t.id === study.id && t.verse === study.surah + ":" + study.ayah);
    if (!topic) continue;
    const topicName = topic.name;
    function add(category: string, title: string, body: string, href: string, extra = "") {
      const heading = evidenceKey(title);
      const content = evidenceKey(body);
      const metadata = evidenceKey(extra);
      const full = [heading, content, metadata].join(" ");
      const matches = (text: string) => terms.every(term => (" " + text).includes(" " + term));
      if (!matches(full)) return;
      const score = matches(heading) ? 0 : matches(metadata) ? 1 : heading.includes(terms[0]) ? 2 : 3;
      const offset = Math.max(0, (" " + content).indexOf(" " + terms[0]) - 55);
      const start = offset ? body.lastIndexOf(" ", offset) + 1 : 0;
      const end = body.indexOf(" ", start + 165);
      const excerpt = (start ? "…" : "") + body.slice(start, end < 0 ? undefined : end).trim() + (end < 0 ? "" : "…");
      hits.push({ category, title, href, topic: topicName, score, excerpt });
    }
    for (const ref of study.references) {
      add("Turath · Source", ref.work + " · " + ref.locator, ref.note ?? ref.question,
        "/turath/#" + study.id + "-" + ref.id, [ref.id, authorOf(ref.work), ref.edition, ref.tradition, ref.transmission?.routes.flat().join(" ")].join(" "));
    }
    add("Mizan · Overview", study.title, study.comparison ?? study.scope, "/mizan/#" + study.id);
    const dossier = study.guide?.dossier;
    if (dossier) {
      add("Mizan · Evidence matrix", dossier.proposition,
        [dossier.objection, dossier.test, ...dossier.witnesses.map(w => w.reason)].join(" "), "/mizan/#" + study.id + "-matrix");
      add("Turath · Account", dossier.setting, dossier.chronology + " " + dossier.dependence, "/turath/#" + study.id + "-account");
    }
    for (const comparison of [true, false]) {
      const entries = comparison ? study.guide?.compare : study.guide?.transmission;
      entries?.forEach((entry, i) => add(comparison ? "Mizan · Comparison" : "Turath · Transmission",
        entry.heading, entry.body, (comparison ? "/mizan/#" : "/turath/#") + readingId(study.id, comparison, i)));
    }
  }
  for (const h of heritage) {
    const text=evidenceKey([h.collection,h.title,h.edition,h.locator,h.narrative,h.limits].join(" "));
    if (terms.every(t=>text.includes(t))) hits.push({title:h.title,topic:h.collection,category:"Turath",
      href:"/turath/#heritage-"+h.id,excerpt:h.narrative,score:evidenceKey(h.title).includes(key)?0:2});
  }
  return hits.sort((a, b) => a.score - b.score);
}
