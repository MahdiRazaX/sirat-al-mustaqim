"use client";

import Link from "next/link";
import { useState } from "react";
import { passageBounds } from "../app/prophets/references";
import type { ProphetRecord } from "../lib/prophet-records";
import { verseReference, westernDigits } from "../lib/quran-reference";

type Life = Omit<ProphetRecord, "chapters" | "intro"> & {
  chapters: Pick<ProphetRecord["chapters"][number], "title" | "passages">[];
};

function key(value: string) {
  return westernDigits(value).normalize("NFD").toLowerCase()
    .replace(/[\p{M}\p{P}\sʾʿـ]/gu, "").replaceAll("ى", "ي");
}

export function ProphetTimeline({ lives }: { lives: Life[] }) {
  const [search, setSearch] = useState("");
  const [group, setGroup] = useState("");
  const groups = Array.from(new Set(lives.map(p => p.era)));
  const ref = verseReference(search);
  const term = key(search.trim().replace(/^(?:prophet|النبي)\s+/iu, ""));
  const rows = lives.flatMap(p => {
    if (group && group !== p.era) return [];
    if (!ref && ![p.id, p.name, p.arabic, p.aliases].some(name => key(name).includes(term))) return [];
    const index = ref ? p.chapters.findIndex(c => c.passages.some(value => {
      const { surah, first, last } = passageBounds(value);
      return surah === ref.surah && ref.ayah >= first && ref.ayah <= last;
    })) : 0;
    return index < 0 ? [] : [{ p, index }];
  });

  return <section aria-label="Prophetic timeline">
    <div className="prophet-filters" role="search" aria-label="Find a prophet">
      <label htmlFor="prophet-search">Name or Quran verse
        <input id="prophet-search" type="search" dir="auto" placeholder="Moses, 2:30, موسى…"
          value={search} maxLength={100} aria-controls="prophet-results" onChange={e => setSearch(e.target.value)}/>
      </label>
      <label htmlFor="prophet-era">Reading group
        <select id="prophet-era" value={group} aria-controls="prophet-results" onChange={e => setGroup(e.target.value)}>
          <option value="">All groups</option>
          {groups.map(era => <option key={era}>{era}</option>)}
        </select>
      </label>
      <button type="button" onClick={() => { setSearch(""); setGroup(""); }}>Show all</button>
    </div>
    <div className="prophet-key">
      <span role="status">{rows.length} of {lives.length} lives</span>
      <span>The order is thematic. Some lives overlap and many dates remain uncertain.</span>
    </div>
    <div id="prophet-results">
      {!rows.length && <p className="prophet-empty">No matching life in these chapters. Try another name or <Link href={"/explore/?q=" + encodeURIComponent(search.trim())}>search the Quran research index</Link>.</p>}
      {groups.map((era, i) => {
        const members = rows.filter(({ p }) => p.era === era);
        if (!members.length) return null;
        return <section key={era} className="prophet-group" aria-labelledby={"prophet-part-" + i}>
          <header>
            <p className="prophet-label">Part {["I", "II", "III", "IV", "V"][i] ?? i + 1}</p>
            <h2 id={"prophet-part-" + i}>{era}</h2>
          </header>
          <ol className="prophet-list">
            {members.map(({ p, index }) => {
              const chapter = p.chapters[index];
              const locator = ref ? ref.surah + ":" + ref.ayah : passageBounds(chapter.passages[0]).label;
              return <li id={"life-" + p.id} key={p.id}>
                <Link className="prophet-row" prefetch={false} href={"/prophets/" + p.id + "/" + (ref ? "#chapter-" + (index + 1) : "")}>
                  <span className="prophet-name">{p.name}</span>
                  <span className="prophet-script" lang="ar" dir="rtl">{p.arabic}</span>
                  <span className="prophet-scene">{chapter.title}
                    <small>Quran {locator} · {ref ? "Chapter " + (index + 1) : p.chapters.length + (p.chapters.length === 1 ? " chapter" : " chapters")}</small>
                  </span>
                  <span aria-hidden="true" className="prophet-arrow">→</span>
                </Link>
              </li>;
            })}
          </ol>
        </section>;
      })}
    </div>
  </section>;
}
