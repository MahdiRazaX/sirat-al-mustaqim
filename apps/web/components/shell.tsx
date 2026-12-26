"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navigation = [["Quran", "/quran"], ["Debates", "/mizan"], ["Sources", "/turath"]] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  // Native fragments notify the archive and legacy debate reader on same-page navigation.
  function indexLink(label:string, href:string) {
    const section = pathname.replace(/\/$/,"");
    const active = section === href || section.startsWith(href + "/");
    if (section === href && (href === "/mizan" || href === "/turath"))
      return <a key={href} href="#directory" aria-current="page" onClick={() => setMenuOpen(false)}>{label}</a>;
    return <Link key={href} href={href} aria-current={active ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</Link>;
  }
  useEffect(()=>{
    if(!menuOpen)return;
    const close=(e:PointerEvent)=>{
      if(e.target instanceof Node && !menuButton.current?.closest("header")?.contains(e.target))setMenuOpen(false);
    };
    document.addEventListener("pointerdown",close);
    return ()=>document.removeEventListener("pointerdown",close);
  },[menuOpen]);
  const links = navigation.map(([label,href]) => indexLink(label,href));
  return <>
    <a className="skip-link" href="#main-content" onClick={event=>{
      event.preventDefault();
      const main = document.getElementById("main-content");
      main?.focus({preventScroll:true});
      main?.scrollIntoView({block:"start"});
    }}>Skip to content</a>
    <header className="site-header" onBlur={e=>{
      if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenuOpen(false);
    }} onKeyDown={event=>{
      if (menuOpen && event.key === "Escape") { setMenuOpen(false); menuButton.current?.focus(); }
    }}>
      <div className="header-inner">
        <Link className="brand-link" href="/" aria-label="Ṣirāṭ al-Mustaqīm home"><strong>Ṣirāṭ al-Mustaqīm</strong><span lang="ar" dir="rtl">الصراط المستقيم</span></Link>
        <nav className="desktop-nav" aria-label="Primary">{links}</nav>
        <div className="header-actions"><Link href="/search" className="header-search" aria-label="Search Quran and sources"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><span>Search</span></Link><button className="menu-toggle" ref={menuButton} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "Close" : "Menu"}</button></div>
      </div>
      {menuOpen ? <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile primary">{links}<Link href="/turath/hadith/" onClick={()=>setMenuOpen(false)}>Hadith library</Link><Link href="/timeline/" onClick={()=>setMenuOpen(false)}>History and people</Link><Link href="/methodology" onClick={() => setMenuOpen(false)}>Methodology</Link></nav> : null}
    </header>
    <main id="main-content" className="site-main" tabIndex={-1}>{children}</main>
    <footer className="site-footer"><div className="page-container"><div className="footer-top"><div className="footer-brand"><Link href="/">Ṣirāṭ al-Mustaqīm</Link><p lang="ar" dir="rtl">الصراط المستقيم</p><p className="muted">Quran, debates and sources</p></div><div className="footer-links"><div><span className="eyebrow">The collection</span><Link href="/quran">Quran</Link>{indexLink("Debates · Mizan","/mizan")}{indexLink("Sources · Turath","/turath")}</div><div><span className="eyebrow">About</span><Link href="/about">About the project</Link><Link href="/methodology">Methodology</Link><Link href="/licenses">Licenses & sources</Link></div></div></div><div className="footer-bottom"><span>Free public access · Twelver Shia perspective</span><span>Reading edition · 2026</span></div></div></footer>
  </>;
}
