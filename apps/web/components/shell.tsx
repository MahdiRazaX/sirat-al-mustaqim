"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BookmarkButton, OpeningVerse } from "./bookmarks";
import { readerURL } from "../lib/quran-reference";

const navigation = [["Read Quran", "/quran"], ["Compare arguments", "/mizan"], ["Find sources", "/turath"]] as const;
const browse = [
  ["Read", [["Guided readings","/research/"],["My path & bookmarks","/research/?view=path"],["Advanced verse search","/search/"],["Stories","/turath/stories/"],["History and people","/timeline/"],["The Prophet’s household","/timeline/household/"]]],
  ["Research", [["Compare evidence","/research/?view=compare"],["Mīzān · Cumulative review","/mizan/review/"],["Dalālah · Word studies","/dalalah/"],["Research index","/explore/"],["Hadith library","/turath/hadith/"],["Twelver report index","/turath/library/"]]],
  ["Turath", [["Books","/turath/books/"],["Duas","/turath/duas/"],["Ziyarat","/turath/ziyarat/"],["Evidence dossiers","/turath/dossiers/"]]],
  ["Project", [["Methodology","/methodology/"],["Independent review","/scholarship/"],["Contribute","/contribute/"],["Review desk","/review/"]]]
] as const;
const shortcuts=[
  ["Home","/","M3 11 12 3l9 8M5 10v11h5v-7h4v7h5V10"],
  ["Quran","/quran/","M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14"],
  ["Studies","/mizan/","M3 4h13v10H8l-4 4v-4H3zM19 9h2v9h-1v3l-4-3h-5"],
  ["Sources","/turath/","M3 4h4v16H3zM7 4h4v16H7zM13 5l4-1 4 15-4 1z"],
  ["My path","/research/?view=path","M6 3h12v18l-6-4-6 4z"]
] as const;
function PhoneLinks({section}:{section:string}){
  return <nav className="phone-links" aria-label="Quick access">
    {shortcuts.map(([name,href,icon])=><Link prefetch={false} key={href} href={href}
      aria-current={(href==="/"?section==="":section===href.slice(0,-1)||section.startsWith(href))?"page":undefined}>
      <svg width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" viewBox="0 0 24 24" aria-hidden="true"><path d={icon}/></svg>{name}
    </Link>)}
  </nav>;
}
const stories:Record<string,string>={
  "/turath/stories": "Turath stories",
  "/turath/stories/mubahilah": "Mubāhalah",
  "/turath/stories/karbala": "Karbala",
  "/turath/stories/prophet": "The life of the Prophet"
};

export function Shell({children}:{children:React.ReactNode}) {
  const pathname=usePathname();
  const section=pathname.replace(/\/$/,"");
  const home=section==="";
  const narrative=section==="/turath/stories" || section.startsWith("/turath/stories/");
  const [menuOpen,setMenuOpen]=useState(false);
  const [ayah,select]=useState(6);
  const menuButton=useRef<HTMLButtonElement>(null);
  const closeMenu=()=>setMenuOpen(false);
  function indexLink(label:string,href:string) {
    const active=section===href || section.startsWith(href+"/");
    // The study directory and the archive listen for same-page fragment changes.
    if (section===href && (href==="/mizan" || href==="/turath"))
      return <a key={href} href="#directory" aria-current="page" onClick={closeMenu}>{label}</a>;
    return <Link key={href} href={href+"/"} aria-current={active?"page":undefined} onClick={closeMenu}>{label}</Link>;
  }
  useEffect(()=>{
    if(!menuOpen)return;
    function outside(e:PointerEvent){
      if(e.target instanceof Node && !menuButton.current?.closest("header")?.contains(e.target))setMenuOpen(false);
    }
    document.addEventListener("pointerdown",outside);
    window.addEventListener("popstate",closeMenu);
    return ()=>{
      document.removeEventListener("pointerdown",outside);
      window.removeEventListener("popstate",closeMenu);
    };
  },[menuOpen]);

  const links=navigation.map(([label,href])=>indexLink(label,href));
  const toggle=<button type="button" className="sirat-menu" ref={menuButton}
    aria-label={menuOpen?"Close":"Menu"} aria-expanded={menuOpen}
    aria-controls={menuOpen?"mobile-navigation":undefined} onClick={()=>setMenuOpen(!menuOpen)}>
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <path d={menuOpen?"M5 5l14 14M5 19 19 5":"M2 7.5h20M2 15.5h20"}/>
    </svg>
  </button>;
  return <>
    <a className="skip-link" href="#main-content" onClick={event=>{
      event.preventDefault();
      const main=document.getElementById("main-content");
      main?.focus({preventScroll:true});
      main?.scrollIntoView({block:"start"});
    }}>Skip to content</a>
    <header className={"site-header sirat-header"+(home?" home-masthead":"")} onBlur={e=>{
      if(e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))closeMenu();
    }} onKeyDown={event=>{
      if(menuOpen && event.key==="Escape"){closeMenu();menuButton.current?.focus();}
    }}>
      <div className="sirat-bar">
        <Link href="/" className="sirat-wordmark" aria-label="Ṣirāṭ al-Mustaqīm home" onClick={closeMenu}>
          <strong>Ṣirāṭ al-Mustaqīm</strong>
          <span lang="ar" dir="rtl">الصراط المستقيم</span>
        </Link>
        <nav className="sirat-primary" aria-label="Primary">{links}
          <Link className="full-nav" href="/research/" aria-current={section==="/research"?"page":undefined}>Research</Link>
        </nav>
        <div className="sirat-actions">
          <Link className="full-nav saved-path" aria-label="My path and saved readings" href="/research/?view=path" onClick={closeMenu}>My path</Link>
          {<Link href="/explore/" aria-label="Search the Quran research index" onClick={closeMenu}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>
            </svg>
          </Link>}
          {home&&<BookmarkButton href={readerURL(1,ayah)} label={"Al-Fātiḥah · 1:"+ayah}/>}
          {narrative&&<BookmarkButton href={section+"/"} label={stories[section]??"Turath · "+section.split("/").pop()?.replaceAll("-"," ")}/>}
          {toggle}
        </div>
      </div>
      {menuOpen&&<nav id="mobile-navigation" className="sirat-panel" aria-label="Explore the site">
        <div>{links}</div>
        {browse.map(([label,items])=><section className="dl-menu" key={label}>
          <p className="eyebrow">{label}</p>
          {items.map(([name,href])=><Link key={href} href={href} onClick={closeMenu}>{name}</Link>)}
        </section>)}
      </nav>}
    </header>
    <OpeningVerse.Provider value={{ayah,select}}>
      <main id="main-content" className="site-main" tabIndex={-1}>{children}</main>
    </OpeningVerse.Provider>
    <footer className="site-footer"><div className="page-container">
      <div className="footer-top">
        <div className="footer-brand">
          <Link href="/">Ṣirāṭ al-Mustaqīm</Link>
          <p lang="ar" dir="rtl">الصراط المستقيم</p>
          <p className="muted"><i>Guide us to the Straight Path.</i><br/><Link href={readerURL(1,6)}>Al-Fātiḥah · 1:6</Link></p>
        </div>
        <div className="footer-links">
          <div><span className="eyebrow">The collection</span><Link href="/quran/">Quran</Link>{indexLink("Debates · Mizan","/mizan")}{indexLink("Sources · Turath","/turath")}<Link href="/research/">Research</Link><Link href="/explore/">Verse index</Link><Link href="/dalalah/">Dalālah</Link></div>
          <div><span className="eyebrow">About</span><Link href="/about/">About the project</Link><Link href="/methodology/">Methodology</Link><Link href="/scholarship/">Independent review</Link><Link href="/licenses/">Licenses &amp; sources</Link><Link href="/#bookmarks">Bookmarks</Link></div>
        </div>
      </div>
      <div className="footer-bottom"><span>Free public access · Twelver Shia perspective</span><span>Reading edition · 2026</span></div>
    </div></footer>
    <PhoneLinks section={section}/>
  </>;
}
