import Link from "next/link";
export default function NotFound() { return <div className="page-container empty-state"><p className="eyebrow">Page unavailable</p><h1>We couldn’t find that page.</h1><p>Try the Quran, debates or sources from the menu.</p><Link href="/" className="button primary">Return home</Link></div>; }
