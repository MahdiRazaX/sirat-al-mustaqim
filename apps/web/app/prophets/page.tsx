import Link from "next/link";
import { ProphetTimeline } from "../../components/prophet-timeline";
import { prophetRecords } from "../../lib/prophet-records";
import "./prophets.css";

export const metadata = {
  title: "Lives of the Prophets · Quran timeline",
  description: "Explore the lives of the prophets through their Quran passages. Search by name in Arabic or English, or find a verse in the timeline.",
  alternates: { canonical: "/prophets/" }
};

export default function Prophets() {
  const lives = prophetRecords.map(({ id, name, arabic, aliases, era, chapters }) => ({
    id, name, arabic, aliases, era,
    chapters: chapters.map(({ title, passages }) => ({ title, passages }))
  }));
  const count = lives.reduce((total, p) => total + p.chapters.length, 0);
  return <div className="prophet-page prophet-index">
    <header className="prophet-mast">
      <div>
        <p className="prophet-label">Quran · Narrative timeline</p>
        <h1>Lives of the Prophets</h1>
      </div>
      <span className="prophet-calligraphy" lang="ar" dir="rtl">سير الأنبياء</span>
      <p className="prophet-lead">Explore {lives.length} lives in {count} story chapters, each linked to the Quran.</p>
    </header>
    <nav className="prophet-links" aria-label="Related timelines">
      <Link href="/book/">Read the illustrated book →</Link>
      <Link href="/prophets/husayn/">The Prophets and Imam Ḥusayn →</Link>
      <Link href="/calendar/">Islamic calendar →</Link>
      <Link href="/timeline/">Early Islamic history →</Link>
    </nav>
    <ProphetTimeline lives={lives}/>
    <footer className="prophet-note">
      <p><Link href="/timeline/household/">Continue to the Prophet’s household →</Link></p>
      <p>Some prophets appear in a single short passage. Others recur across several surahs. Each reading follows the available verses and leaves gaps in the account open.</p>
      <p>Original AI reading guide · 28 December 2026 · <Link href="/methodology/">Methodology</Link></p>
    </footer>
  </div>;
}
