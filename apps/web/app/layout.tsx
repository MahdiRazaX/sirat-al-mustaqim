import type { Metadata, Viewport } from "next";
import { Shell } from "../components/shell";
import { areas, reassessments } from "../lib/reassessment";
import { topics } from "../lib/topics";
import "./globals.css";
import "./reader.css";
import "./entrance.css";
import "./dalalah.css";
import "./reading-layout.css";
import "./collection.css";
import "./verse-layout.css";
import "./home-collection.css";

// Pass the public index only. The full reviews stay out of the shared client bundle.
const subjects = areas.map(area => ({
  area, items: topics.filter(t => reassessments.get(t.id)?.area === area)
    .map(({id,name}) => ({id,name:id==="mubahilah"?"Mubāhalah":name}))
}));

export const viewport: Viewport = { colorScheme: "only light", themeColor: "#F8F4E9" };

export const metadata: Metadata = {
  ...(process.env.GOOGLE_SITE_VERIFICATION?{verification:{google:process.env.GOOGLE_SITE_VERIFICATION}}:{}),
  metadataBase:new URL(process.env.SIRAT_SITE_URL || "https://sirat-al-mustaqim.vercel.app"),
  title: { default: "Ṣirāṭ al-Mustaqīm — Quran, debates and sources", template: "%s · Ṣirāṭ al-Mustaqīm" },
  description: "Read all 114 surahs in Arabic and English. Compare arguments against the Quran, Sunni and Twelver Shia reports, and commentary.",
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Shell subjects={subjects}>{children}</Shell></body></html>;
}
