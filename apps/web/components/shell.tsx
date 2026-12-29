"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BookmarkButton, OpeningVerse } from "./bookmarks";
import { CollectionRail, Breadcrumbs, Primary, LocalLinks, locationFor, type Subject } from "./collection-nav";
import { readerURL } from "../lib/quran-reference";

const navigation = [["Read Quran", "/quran"], ["Compare arguments", "/mizan"], ["Find sources", "/turath"]] as const;
const browse = [
  ["Read", [["Illustrated book","/book/"],["Islamic calendar","/calendar/"],["Lives of the Prophets","/prophets/"],["Guided readings","/research/"],["My path & bookmarks","/research/?view=path"],["Advanced verse search","/search/"],["Quran stories","/quran/stories/"],["Stories","/turath/stories/"],["History and people","/timeline/"],["The Prophet’s household","/timeline/household/"]]],
  ["Research", [["Compare evidence","/research/?view=compare"],["Mīzān · Cumulative review","/mizan/review/"],["Dalālah · Word studies","/dalalah/"],["Research index","/explore/"],["Hadith library","/turath/hadith/"],["Twelver report index","/turath/library/"]]],
  ["Turath", [["Books","/turath/books/"],["Duas","/turath/duas/"],["Ziyarat","/turath/ziyarat/"],["Evidence dossiers","/turath/dossiers/"]]],
  ["Project", [["Methodology","/methodology/"],["Independent review","/scholarship/"],["Contribute","/contribute/"],["Review desk","/review/"]]]
] as const;
const stories:Record<string,string>={
  "/turath/stories": "Turath stories",
  "/turath/stories/mubahilah": "Mubāhalah",
  "/turath/stories/karbala": "Karbala",
  "/turath/stories/prophet": "The life of the Prophet"
};

export function Shell({children,subjects}:{children:React.ReactNode;subjects:Subject[]}) {
  const pathname=usePathname();
  const section=pathname.replace(/\/$/,"");
  const here=locationFor(section,subjects);
  const home=section==="";
  const narrative=section==="/turath/stories" || section.startsWith("/turath/stories/");
  const [back,setBack]=useState<{to:string;href:string;label:string}|null>(null);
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
    <CollectionRail here={here} subjects={subjects}/>
    <header className="site-header sirat-header collection-header" onBlur={e=>{
      if(e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))closeMenu();
    }} onKeyDown={event=>{
      if(menuOpen && event.key==="Escape"){closeMenu();menuButton.current?.focus();}
    }}>
      <div className="collection-bar">
        <Link href="/" className="sirat-wordmark" aria-label="Ṣirāṭ al-Mustaqīm home" onClick={closeMenu}>
          <strong>Ṣirāṭ al-Mustaqīm</strong>
          <span lang="ar" dir="rtl">الصراط المستقيم</span>
        </Link>
        <Breadcrumbs here={here}/>
        <div className="sirat-actions">
          {back?.to===pathname && <Link className="collection-return" href={back.href} aria-label={back.label} onClick={()=>setBack(null)}>
            <span className="return-full">← {back.label}</span><span className="return-short">← Back</span>
          </Link>}
          <Link href="/explore/" aria-label="Search the Quran research index" onClick={closeMenu}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>
            </svg>
            <span className="collection-search-label">Search</span>
          </Link>
          {here.root==="mizan"&&here.study&&<BookmarkButton href={"/mizan/"+here.study.id+"/"} label={here.study.name}/>}
          {home&&<BookmarkButton href={readerURL(1,ayah)} label={"Al-Fātiḥah · 1:"+ayah}/>}
          {narrative&&<BookmarkButton href={section+"/"} label={stories[section]??"Turath · "+section.split("/").pop()?.replaceAll("-"," ")}/>}
          {toggle}
        </div>
      </div>
      {menuOpen&&<nav id="mobile-navigation" className="sirat-panel" aria-label="Explore the site">
        <div>{links}</div>
        {!home&&<div className="collection-drawer">
          <LocalLinks here={here} subjects={subjects} close={closeMenu}/>
        </div>}
        {browse.map(([label,items])=><section className="dl-menu" key={label}>
          <p className="eyebrow">{label}</p>
          {items.map(([name,href])=><Link key={href} href={href} onClick={closeMenu}>{name}</Link>)}
        </section>)}
      </nav>}
    </header>
    <OpeningVerse.Provider value={{ayah,select}}>
      <main id="main-content" className="site-main" tabIndex={-1} onClickCapture={event=>{
        // A single return link in memory, scoped to a public reading. Never store a search or a form.
        if (event.button!==0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        const link=event.target instanceof Element?event.target.closest("a"):null;
        if(!link || link.target || link.hasAttribute("download") || link.origin!==location.origin || link.pathname===pathname)return;
        if(!/^\/(?:calendar|book(?:\/[a-z0-9-]+)?|prophets\/[a-z0-9-]+|quran\/\d+(?:\/\d+)?|mizan\/[a-z0-9-]+|dalalah\/[a-z0-9-]+|turath\/dossiers\/[a-z0-9-]+)\/$/.test(pathname)){
          setBack(null);
          return;
        }
        const url=new URL(pathname,location.origin);
        const params=new URLSearchParams(location.search);
        for(const key of (here.root==="calendar"?["year","month","day","zone","event","view"]:["pane","position","path"])){
          const value=params.get(key);
          if(value&&(key==="zone"?/^[A-Za-z_]{1,25}\/[A-Za-z_]{1,25}$|^UTC$/:/^[a-z0-9-]{1,60}$/).test(value))url.searchParams.set(key,value);
        }
        if(/^#[a-z0-9-]+$/.test(location.hash))url.hash=location.hash;
        if(here.root==="quran"&&here.chapter){
          const key=link.closest(".quran-source-verse")?.id;
          if(key&&/^verse-\d+-\d+$/.test(key))url.hash=key;
        }
        if(here.root==="prophets"){
          const chapter=link.closest(".prophet-chapter")?.id;
          if(chapter&&/^chapter-\d+$/.test(chapter))url.hash=chapter;
        }
        const label=here.root==="book"?"book":here.root==="calendar"?"Calendar":here.root==="prophets"?here.crumbs.at(-1)?.[0]:here.chapter?here.crumbs.at(-1)?.[0]:here.root==="dalalah"?"Word study":here.root==="turath"?"Dossier":"Study";
        setBack({to:link.pathname,href:url.pathname+url.search+url.hash,label:"Back to "+label});
      }}>{children}</main>
    </OpeningVerse.Provider>
    <footer className="site-footer"><div className="page-container">
      <div className="footer-top">
        <div className="footer-brand">
          <Link href="/">Ṣirāṭ al-Mustaqīm</Link>
          <p lang="ar" dir="rtl">الصراط المستقيم</p>
          <p className="muted"><i>Guide us to the Straight Path.</i><br/><Link href={readerURL(1,6)}>Al-Fātiḥah · 1:6</Link></p>
        </div>
        <div className="footer-links">
          <div><span className="eyebrow">The collection</span><Link href="/quran/">Quran</Link>{indexLink("Debates · Mizan","/mizan")}{indexLink("Sources · Turath","/turath")}<Link href="/research/">Research</Link><Link href="/calendar/">Calendar</Link><Link href="/prophets/">Prophets</Link><Link href="/book/">Illustrated book</Link><Link href="/explore/">Verse index</Link><Link href="/dalalah/">Dalālah</Link><Link href="/quran/stories/">Quran stories</Link></div>
          <div><span className="eyebrow">About</span><Link href="/about/">About the project</Link><Link href="/methodology/">Methodology</Link><Link href="/scholarship/">Independent review</Link><Link href="/licenses/">Licenses &amp; sources</Link><Link href="/#bookmarks">Bookmarks</Link></div>
        </div>
      </div>
      <div className="footer-bottom"><span>Free public access · Twelver Shia perspective</span><span>Reading edition · 2026</span></div>
    </div></footer>
    <Primary here={here} phone/>
  </>;
}

