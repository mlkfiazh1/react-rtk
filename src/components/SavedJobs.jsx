import { useSelector } from "react-redux";
import JobCard from "./JobCard";
import StatsBar from "./StatsBar";
import { selectSavedEntries } from "../store/applicationsSlice";

function SavedJobs() {
  const items = useSelector(selectSavedEntries);
  const entries = Object.values(items);

  if (entries.length === 0) {
    return (
      <section>
        <h2 className="mb-2 text-2xl font-semibold">Saved applications</h2>
        <p className="text-muted dark:text-slate-400">
          No saved jobs yet. Open <span className="font-medium">Jobs</span> and
          click Save job.
        </p>
      </section>
    );
  }

  return (
    <section>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold">Saved applications</h2>
        <p className="text-sm text-muted dark:text-slate-400">
          {entries.length} saved · update status as you progress
        </p>
      </div>

      <StatsBar />

      <div className="grid gap-4 sm:grid-cols-2">
        {entries.map(({ job }) => (
          <JobCard key={job.id} job={job} showStatus />
        ))}
      </div>
    </section>
  );
}

export default SavedJobs;
