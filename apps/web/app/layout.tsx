import type { Metadata, Viewport } from "next";
import { Shell } from "../components/shell";
import { DemoEditorialProvider } from "../components/editorial";
import "./globals.css";

export const viewport: Viewport = { colorScheme: "only light", themeColor: "#F8F4E9" };

export const metadata: Metadata = {
  title: { default: "Ṣirāṭ al-Mustaqīm — The Islamic Encyclopedia", template: "%s · Ṣirāṭ al-Mustaqīm" },
  description: "Quran, evidence and the historical record. A source-led Islamic encyclopedia from a disclosed Twelver Shia perspective. Development preview; scholarly collection in preparation.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><DemoEditorialProvider><Shell>{children}</Shell></DemoEditorialProvider></body></html>;
}
