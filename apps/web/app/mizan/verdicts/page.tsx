import { connection } from "next/server";
import { SourceStudies } from "../../../components/source-studies";
import { publicResearch, released } from "../../../lib/public-reader";
import { originals } from "../../../lib/debates";

export const metadata = {
  title:"Original debates · Mizan",
  description:"Compare Sunni and Twelver Shia evidence in the first collection of Mizan debates. See current findings and open questions.",
  alternates:{canonical:"/mizan/verdicts/"}
};

export default async function Page() {
  await connection();
  const data = released ? await publicResearch() : null;
  const initial = data && {
    studies:data.studies.filter(s=>originals.has(s.id)),
    editions:data.editions.filter(e=>originals.has(e.id))
  };
  return <SourceStudies module="Mizan" originalsOnly initial={initial}/>;
}
