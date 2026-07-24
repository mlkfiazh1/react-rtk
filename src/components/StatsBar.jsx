import { useSelector } from "react-redux";
import { selectStatusCounts } from "../store/applicationsSlice";

function StatsBar() {
  const counts = useSelector(selectStatusCounts);
  const chips = Object.entries(counts);

  return (
    <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
      {chips.map(([status, count]) => (
        <div
          key={status}
          className="rounded-lg border border-slate-200 bg-card px-3 py-3 text-center dark:border-slate-700 dark:bg-slate-900"
        >
          <p className="text-2xl font-semibold text-brand-600">{count}</p>
          <p className="text-xs font-medium uppercase tracking-wide text-muted dark:text-slate-400">
            {status}
          </p>
        </div>
      ))}
    </div>
  );
}

export default StatsBar;
