import Link from "next/link";
export default function NotFound() { return <div className="page-container empty-state"><p className="eyebrow">Page unavailable</p><h1>This path is still being prepared.</h1><p>Browse the three foundations or return to the encyclopedia.</p><Link href="/" className="button primary">Return home</Link></div>; }
