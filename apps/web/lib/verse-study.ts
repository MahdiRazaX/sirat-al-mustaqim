import { readGuide, type StudyGuide } from "./study-guide";
import type { VerseReference } from "./quran-reference";

interface ReportReference {
  id: string;
  work: string;
  tradition: string;
  edition: string;
  locator: string;
  url: string;
  checked: string;
  question: string;
  note?: string;
}
export interface VerseStudy extends VerseReference {
  draftHash?:string;
  id: string;
  title: string;
  scope: string;
  guide?: StudyGuide;
  comparison?: string;
  method: string;
  contexts: (VerseReference & {target: string})[];
  references: ReportReference[];
}

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("The source index is unavailable.");
  return value as Record<string, unknown>;
}
function field(obj: Record<string, unknown>, key: string, format?: RegExp): string {
  const val = obj[key];
  if (typeof val !== "string" || !val || (format && !format.test(val))) throw new Error("A source reference is incomplete.");
  return val;
}
const slug = /^[a-z0-9-]+$/u;

export function readStudies(payload: unknown): VerseStudy[] {
  if (!Array.isArray(payload)) throw new Error("The source index is unavailable.");
  return payload.map(raw => {
    const s = object(raw);
    if (s.review !== "pending" || !Array.isArray(s.references) || !s.references.length
      || !Number.isInteger(s.surah) || Number(s.surah) < 1 || Number(s.surah) > 114
      || !Number.isInteger(s.ayah) || Number(s.ayah) < 1) throw new Error("The study’s references could not be verified.");
    const guide = s.guide == null ? undefined : readGuide(s.guide, s.references.map(r => field(object(r), "id", slug)));
    const contexts = Array.isArray(s.contexts) ? s.contexts.map(rawContext => {
      const c = object(rawContext);
      const target = field(c,"target",slug);
      if (c.study !== s.id || !Number.isInteger(c.surah) || Number(c.surah)<1 || Number(c.surah)>114
          || !Number.isInteger(c.ayah) || Number(c.ayah)<1 || Number(c.ayah)>286
          || !(target === "chronology" || guide?.compare.some((_, i) => target === "comparison-"+(i+1))
            || (s.references as unknown[]).some(ref => object(ref).id === target))) {
        throw new Error("Invalid context passage.");
      }
      return { surah:Number(c.surah), ayah:Number(c.ayah), target };
    }) : [];
    return { guide, contexts, draftHash:s.draftHash==null?undefined:field(s,"draftHash",/^[a-f0-9]{64}$/), id: field(s, "id", slug), title: field(s, "title"), scope: field(s, "scope"), comparison: s.comparison == null ? undefined : field(s, "comparison"), method: field(s, "method"),
      surah: Number(s.surah), ayah: Number(s.ayah), references: s.references.map(raw => {
        const r = object(raw);
        const url = new URL(field(r, "url"));
        if (url.protocol !== "https:") throw new Error("The edition link is unavailable.");
        return { id: field(r, "id", slug), work: field(r, "work"), tradition: field(r, "tradition"),
          edition: field(r, "edition"), locator: field(r, "locator"), url: url.href,
          checked: field(r, "checked", /^\d{4}-\d\d-\d\d$/u), question: field(r, "question"), note: r.note == null ? undefined : field(r, "note") };
      }) };
  });
}

export interface Heritage {
  draftHash?:string;
  id:string; collection:string; title:string; edition:string; locator:string; url:string;
  checked:string; narrative:string; limits:string; related:string|null;
}

export function readHeritage(payload:unknown): Heritage[] {
  if (!Array.isArray(payload)) return [];
  return payload.map(raw => {
    const row=object(raw);
    const url=new URL(field(row,"url"));
    if (row.review!=="pending" || url.protocol!=="https:" || url.username || url.password
      || !["al-islam.org","www.birmingham.ac.uk"].includes(url.host)) throw new Error("Invalid heritage source");
    return {draftHash:row.draftHash==null?undefined:field(row,"draftHash",/^[a-f0-9]{64}$/),id:field(row,"id",slug), collection:field(row,"collection"), title:field(row,"title"),
      edition:field(row,"edition"), locator:field(row,"locator"), url:url.href,
      checked:field(row,"checked",/^\d{4}-\d\d-\d\d$/u), narrative:field(row,"narrative"), limits:field(row,"limits"),
      related:row.related==null ? null : field(row,"related",slug)};
  });
}
