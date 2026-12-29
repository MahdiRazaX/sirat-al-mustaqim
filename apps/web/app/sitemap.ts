import {book,chapterPath} from "../lib/book";
import {prophetRecords} from "../lib/prophet-records";
import {researchGuides,guidePath} from "../lib/turath-paths";
import {allVersePaths} from "../lib/verse-connections";
import {released} from "../lib/public-reader";
import {household} from "../lib/household";
import type { MetadataRoute } from "next";
import {notesById} from "../lib/words";
import {stories} from "../lib/stories";
import {studies} from "../lib/theme-studies";
import {people} from "../lib/history";
import { chapters } from "../lib/chapters";
import { topics } from "../lib/topics";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "", "book/", "book/imams/", "book/prophets/", "book/stories/", ...book.map(c=>chapterPath(c).slice(1)), "calendar/", "prophets/", "prophets/husayn/", ...prophetRecords.map(p=>"prophets/"+p.id+"/"), "dalalah/", ...Array.from(notesById.keys(),id=>"dalalah/"+id+"/"), "turath/reports/", "turath/dossiers/", "explore/", "timeline/household/", ...household.map(p=>p.href.slice(1)),
    ...researchGuides.map(e=>guidePath(e).slice(1)),
    ...(released?allVersePaths().map(p=>p.slice(1)):[]), "turath/library/", "turath/books/", "turath/duas/", "turath/ziyarat/", "turath/stories/", ...stories.map(s=>"turath/stories/"+s.id+"/"),
    ...studies.map(s=>"explore/"+s.id+"/"), "timeline/", "turath/readings/", "turath/history/", "turath/hadith/", ...people.map(p=>"people/"+p.id+"/"), "quran/", "mizan/", "mizan/verdicts/", "turath/", "methodology/", "about/", "licenses/",
    ...chapters.map(c => "quran/" + c.number + "/"),
    ...topics.map(t => "mizan/" + t.id + "/"),
  ].map(path => ({ url: new URL("/"+path, process.env.SIRAT_SITE_URL || "https://sirat-al-mustaqim.vercel.app").href }));
}
