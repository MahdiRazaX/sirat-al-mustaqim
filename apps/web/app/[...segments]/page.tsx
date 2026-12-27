import {ReleaseStatus} from "../../components/release-status";
import { Suspense } from "react";
import { ChapterIndex } from "../../components/chapter-index";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { SearchPage, MethodologyPage, AboutPage, LicensesPage } from "../../components/research";
import { QuranSourceReader as QuranPage } from "../../components/quran-reader";
import { SourceStudies } from "../../components/source-studies";

const routes: Record<string, string> = {
  quran: "Quran", mizan: "Debates · Mizan", turath: "Sources · Turath",
  "wiki/straight-path": "The meaning of Ṣirāṭ al-Mustaqīm", library: "Source library",
  search: "Search", methodology: "Methodology", about: "About the project", licenses: "Licenses & sources",
};
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(routes).map(route => ({ segments: route.split("/") })); }
export async function generateMetadata({ params }: { params: Promise<{ segments: string[] }> }): Promise<Metadata> { const { segments } = await params; return { title: routes[segments.join("/")] || "Page unavailable",
    alternates:{canonical:"/"+segments.join("/")+"/"},
    description:({quran:"Browse 114 surahs in Arabic and English, search a translation or open a verse by number.",mizan:"Compare Twelver Shia and Sunni arguments, read objections and inspect the sources for each assessment.",turath:"Explore reports, narrators and editions alongside an Arabic and English hadith search."} as Record<string,string>)[segments[0]], ...(segments[0] === "search" ? { robots: {index:false} } : {}) }; }
export default async function Page({ params }: { params: Promise<{ segments: string[] }> }) {
  const { segments } = await params;
  const route = segments.join("/");
  switch (route) {
    case "quran": return <Suspense fallback={<ChapterIndex/>}><QuranPage/></Suspense>;
    case "mizan": return <SourceStudies module="Mizan"/>;
    case "turath": return <SourceStudies module="Turath"/>;
    case "wiki/straight-path": redirect("/mizan/straight-path/");
    case "library": redirect("/turath/");
    case "search": return <Suspense fallback={<p className="page-container">Preparing the search index…</p>}><SearchPage/></Suspense>;
    case "methodology": return <MethodologyPage/>;
    case "about": return <AboutPage/>;
    case "licenses": return <LicensesPage status={<Suspense fallback={null}><ReleaseStatus/></Suspense>}/>;
    default: notFound();
  }
}
