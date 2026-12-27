import type {totals} from "../lib/study-projection";

export function CollectionCount({count}:{count:ReturnType<typeof totals>}){
  return <p className="collection-count" aria-label="Research status">
    <span><b>{count.studies}</b> studies</span>
    <span><b>{count.active}</b> current verdicts</span>
    <span><b>{count.pending}</b> pending</span>
  </p>;
}
