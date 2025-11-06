import { AlertCircle, Loader2, Rows4 } from "lucide-react";
import { JobListing } from "@/lib/types";
import { JobCard } from "./job-card";

interface ResultsPanelProps {
  jobs: JobListing[];
  isLoading: boolean;
  error: string | null;
}

export function ResultsPanel({ jobs, isLoading, error }: ResultsPanelProps) {
  if (error) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 rounded-3xl border border-red-300 bg-red-50 p-6 text-red-700 dark:border-red-700 dark:bg-red-900/40 dark:text-red-100">
        <AlertCircle className="h-8 w-8" />
        <p className="text-sm font-medium">{error}</p>
        <p className="text-xs text-red-500 dark:text-red-200/80">
          The job sources might be throttled. Wait a minute and try again.
        </p>
      </div>
    );
  }

  if (isLoading && jobs.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 rounded-3xl border border-slate-200 bg-white p-6 text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
        <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
        <p className="text-sm">Sweeping job boards in real-time…</p>
      </div>
    );
  }

  if (!jobs.length) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 rounded-3xl border border-slate-200 bg-white p-6 text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
        <Rows4 className="h-8 w-8" />
        <p className="text-sm font-medium">
          No matches yet. Adjust the filters or wait for the next sweep.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}
