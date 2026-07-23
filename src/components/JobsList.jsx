import { useGetJobsQuery } from "../apis/jobsApi";
import JobCard from "./JobCard";

function JobsList() {
  const { data: jobs, isLoading, isError, error, refetch } = useGetJobsQuery();

  if (isLoading) {
    return (
      <p className="text-muted dark:text-slate-400" role="status">
        Loading open roles from JSONFakery…
      </p>
    );
  }

  if (isError) {
    return (
      <div className="rounded-md bg-red-50 p-4 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
        <p>
          Could not load jobs: {error?.error || error?.data || "Unknown error"}
        </p>
        <button
          type="button"
          onClick={refetch}
          className="mt-2 font-medium underline"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <section>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Open roles</h2>
          <p className="text-sm text-muted dark:text-slate-400">
            {jobs.length} positions · GET /jobs (live API)
          </p>
        </div>
        <button
          type="button"
          onClick={refetch}
          className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800"
        >
          Refresh
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {jobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </section>
  );
}

export default JobsList;