import type { Metadata, Viewport } from "next";
import { Shell } from "../components/shell";
import "./globals.css";
import "./reader.css";
import "./experience.css";
import "./guides.css";

export const viewport: Viewport = { colorScheme: "light dark", themeColor: "#F8F4E9" };

export const metadata: Metadata = {
  metadataBase:new URL(process.env.SIRAT_SITE_URL || "https://sirat-al-mustaqim.vercel.app"),
  title: { default: "Ṣirāṭ al-Mustaqīm — Quran, debates and sources", template: "%s · Ṣirāṭ al-Mustaqīm" },
  description: "Read all 114 surahs in Arabic and English. Compare arguments against the Quran, Sunni and Twelver Shia reports, and commentary.",
  robots: process.env.VERCEL_ENV === "preview" ? { index: false, follow: false } : { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><head>
    <script dangerouslySetInnerHTML={{__html:`try{var mode=JSON.parse(localStorage.getItem('sirat.reader.v1')||'{}').theme;if(mode==='Dark'||mode==='Sepia')document.documentElement.dataset.appearance=mode}catch{}`}}/>
  </head><body><Shell>{children}</Shell></body></html>;
}
