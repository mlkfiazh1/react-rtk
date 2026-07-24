import { useDispatch, useSelector } from "react-redux";
import { saveJob, unsaveJob, setStatus } from "../store/applicationsSlice";

const STATUSES = ["saved", "applied", "interviewing", "offer", "rejected"];

function JobCard({ job, showStatus = false }) {
  console.log(job.id);
  const dispatch = useDispatch();
  const entry = useSelector((state) => state.applications.items[job.id]);
  const isSaved = Boolean(entry);

  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700 dark:bg-slate-900">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-ink dark:text-white">
            {job.title}
          </h3>
          <p className="text-sm text-brand-600">{job.company}</p>
        </div>
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700 dark:bg-brand-900/40 dark:text-brand-100">
          {job.type}
        </span>
      </div>

      <p className="mb-4 flex-1 text-sm text-muted dark:text-slate-400">
        {job.description}
      </p>

      <div className="mb-4 flex flex-wrap gap-2">
        {job.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mb-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm dark:border-slate-800">
        <span className="text-muted dark:text-slate-400">{job.location}</span>
        <span className="font-medium text-ink dark:text-white">
          {job.salary}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {isSaved ? (
          <button
            type="button"
            onClick={() => dispatch(unsaveJob(job.id))}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800"
          >
            Unsave
          </button>
        ) : (
          <button
            type="button"
            onClick={() => dispatch(saveJob(job))}
            className="rounded-md bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Save job
          </button>
        )}

        {showStatus && isSaved && (
          <select
            value={entry.status}
            onChange={(e) =>
              dispatch(setStatus({ id: job.id, status: e.target.value }))
            }
            className="rounded-md border border-slate-300 bg-white px-2 py-2 text-sm dark:border-slate-600 dark:bg-slate-950"
          >
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        )}
      </div>
    </article>
  );
}

export default JobCard;
