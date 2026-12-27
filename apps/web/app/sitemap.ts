import type { MetadataRoute } from "next";
import {people} from "../lib/history";
import { chapters } from "../lib/chapters";
import { topics } from "../lib/topics";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "", "journeys/", "appointment/", "timeline/", "turath/history/", "turath/hadith/", ...people.map(p=>"people/"+p.id+"/"), "quran/", "mizan/", "mizan/verdicts/", "turath/", "methodology/", "about/", "licenses/",
    ...chapters.map(c => "quran/" + c.number + "/"),
    ...topics.map(t => "mizan/" + t.id + "/"),
  ].map(path => ({ url: new URL("/"+path, process.env.SIRAT_SITE_URL || "https://sirat-al-mustaqim.vercel.app").href }));
}
