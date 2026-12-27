import { connection } from "next/server";
import { SourceStudies } from "../../../components/source-studies";
import { publicResearch, released } from "../../../lib/public-reader";
import { originals } from "../../../lib/debates";

export const metadata = {
  title:"The 16 cumulative verdicts · Mizan",
  description:"Compare Sunni and Twelver Shia evidence in the original 16 debates, with a winner, loser and strongest objection for each.",
  alternates:{canonical:"/mizan/verdicts/"}
};

export default async function Page() {
  await connection();
  const data = released ? await publicResearch() : null;
  const initial = data?.feedAvailable ? {
    studies:data.studies.filter(s=>originals.has(s.id)),
    editions:data.editions.filter(e=>originals.has(e.id))
  } : null;
  return <SourceStudies module="Mizan" originalsOnly initial={initial}/>;
}
