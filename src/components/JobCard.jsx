function JobCard({ job }) {
  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700 dark:bg-slate-900">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-ink dark:text-white">
            {job.title}
          </h3>
          <p className="text-sm text-brand-600">{job.company}</p>
        </div>
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium capitalize text-brand-700 dark:bg-brand-900/40 dark:text-brand-100">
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
            className="rounded-md bg-slate-100 px-2 py-1 text-xs capitalize text-slate-600 dark:bg-slate-800 dark:text-slate-300"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-sm dark:border-slate-800">
        <span className="text-muted dark:text-slate-400">{job.location}</span>
        <span className="font-medium text-ink dark:text-white">
          {job.salary}
        </span>
      </div>
    </article>
  );
}

export default JobCard;
