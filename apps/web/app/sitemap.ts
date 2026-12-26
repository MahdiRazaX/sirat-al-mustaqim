import type { MetadataRoute } from "next";
import { chapters } from "../lib/chapters";
import { topics } from "../lib/topics";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "", "quran/", "mizan/", "turath/", "methodology/", "about/", "licenses/",
    ...chapters.map(c => "quran/" + c.number + "/"),
    ...topics.map(t => "mizan/" + t.id + "/"),
  ].map(path => ({ url: "https://sirat-al-mustaqim.vercel.app/" + path }));
}
