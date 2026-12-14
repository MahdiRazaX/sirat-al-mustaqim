import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage, LibraryPage, SearchPage, MethodologyPage, AboutPage, LicensesPage } from "../../components/research";
import { QuranPage, MizanPage, TurathPage, TimelinePage, CalendarPage } from "../../components/modules";
import { ContributePage, StudioPage } from "../../components/editorial";
import { LiveContributePage, LiveStudioPage } from "../../components/workspace";
import { SourceStudies } from "../../components/source-studies";
import { AccountPage } from "../../components/account";

const routes: Record<string, string> = {
  quran: "Quran", mizan: "Mizan", turath: "Turath", timeline: "Timeline", calendar: "Calendar",
  "wiki/straight-path": "The meaning of Ṣirāṭ al-Mustaqīm", library: "Source library",
  "library/src_demo": "Demonstration source A", "library/src_demo_b": "Demonstration source B",
  search: "Search", methodology: "Methodology", about: "About the project", licenses: "Licenses & sources",
  contribute: "Contribute", studio: "Editorial workspace", account: "Your account",
  "demo/mizan": "Mizan demonstration", "demo/turath": "Turath demonstration",
  "demo/contribute": "Contribution demonstration", "demo/studio": "Review demonstration",
};
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(routes).map(route => ({ segments: route.split("/") })); }
export async function generateMetadata({ params }: { params: Promise<{ segments: string[] }> }): Promise<Metadata> { const { segments } = await params; return { title: routes[segments.join("/")] || "Page unavailable" }; }
export default async function Page({ params }: { params: Promise<{ segments: string[] }> }) {
  const { segments } = await params;
  const route = segments.join("/");
  switch (route) {
    case "quran": return <Suspense fallback={<p className="page-container">Opening the Quran reader…</p>}><QuranPage/></Suspense>;
    case "mizan": return <SourceStudies module="Mizan"/>;
    case "demo/mizan": return <MizanPage/>;
    case "turath": return <SourceStudies module="Turath"/>;
    case "demo/turath": return <TurathPage/>;
    case "timeline": return <TimelinePage/>;
    case "calendar": return <CalendarPage/>;
    case "wiki/straight-path": return <ArticlePage/>;
    case "library": return <LibraryPage/>;
    case "library/src_demo": return <LibraryPage sourceId="src_demo"/>;
    case "library/src_demo_b": return <LibraryPage sourceId="src_demo_b"/>;
    case "search": return <Suspense fallback={<p className="page-container">Preparing the search index…</p>}><SearchPage/></Suspense>;
    case "methodology": return <MethodologyPage/>;
    case "about": return <AboutPage/>;
    case "licenses": return <LicensesPage/>;
    case "contribute": return <LiveContributePage/>;
    case "studio": return <LiveStudioPage/>;
    case "account": return <AccountPage/>;
    case "demo/contribute": return <ContributePage/>;
    case "demo/studio": return <StudioPage/>;
    default: notFound();
  }
}
