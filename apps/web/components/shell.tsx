"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

const navigation = [["Quran", "/quran"], ["Mizan", "/mizan"], ["Turath", "/turath"], ["Timeline", "/timeline"], ["Calendar", "/calendar"]] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("system");
  const menuButton = useRef<HTMLButtonElement>(null);
  function toggleTheme() {
    const dark = theme === "system" ? window.matchMedia("(prefers-color-scheme: dark)").matches : theme === "dark";
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setTheme(next);
  }
  const links = navigation.map(([label, href]) => <Link key={href} href={href} aria-current={pathname.startsWith(href) ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</Link>);
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <div className="preview-banner">Development preview <span>·</span> Scholarly collection in preparation</div>
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand-link" href="/" aria-label="Ṣirāṭ al-Mustaqīm home"><strong>Ṣirāṭ al-Mustaqīm</strong><span lang="ar" dir="rtl">الصراط المستقيم</span></Link>
        <nav className="desktop-nav" aria-label="Primary">{links}</nav>
        <div className="header-actions"><Link href="/account" className="header-account">Account</Link><Link href="/search" className="header-search" aria-label="Search the encyclopedia"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><span>Search</span></Link><button className="theme-toggle" onClick={toggleTheme} aria-label="Switch color theme" title="Switch color theme"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4v16"/><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor"/></svg></button><button className="menu-toggle" ref={menuButton} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "Close" : "Menu"}</button></div>
      </div>
      {menuOpen ? <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile primary" onKeyDown={(event) => { if (event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); } }}>{links}<Link href="/account" onClick={() => setMenuOpen(false)}>Account</Link><Link href="/library" onClick={() => setMenuOpen(false)}>Library</Link><Link href="/methodology" onClick={() => setMenuOpen(false)}>Methodology</Link></nav> : null}
    </header>
    <main id="main-content" className="site-main" tabIndex={-1}>{children}</main>
    <footer className="site-footer"><div className="page-container"><div className="footer-top"><div className="footer-brand"><Link href="/">Ṣirāṭ al-Mustaqīm</Link><p lang="ar" dir="rtl">الصراط المستقيم</p><p className="muted">The Islamic Encyclopedia</p></div><div className="footer-links"><div><span className="eyebrow">The collection</span><Link href="/quran">Quran</Link><Link href="/mizan">Mizan</Link><Link href="/turath">Turath</Link><Link href="/library">Source library</Link></div><div><span className="eyebrow">The institution</span><Link href="/about">About the project</Link><Link href="/methodology">Methodology</Link><Link href="/contribute">Contribute</Link><Link href="/licenses">Licenses & sources</Link></div></div></div><div className="footer-bottom"><span>Free access. Careful research. Accountable scholarship.</span><span>Development edition · 2026</span></div></div></footer>
  </>;
}
