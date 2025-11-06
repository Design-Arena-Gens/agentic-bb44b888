import { CalendarClock, ExternalLink, MapPin, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { JobListing } from "@/lib/types";

interface JobCardProps {
  job: JobListing;
}

export function JobCard({ job }: JobCardProps) {
  return (
    <article className="group flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm transition hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900/80 dark:hover:border-slate-500">
      <header className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white dark:bg-slate-100 dark:text-slate-900">
            {job.source}
          </span>
          {job.score > 0 && (
            <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              Score {job.score}
            </span>
          )}
        </div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          {job.title}
        </h3>
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
          {job.company}
        </p>
      </header>

      <dl className="flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
          <MapPin className="h-4 w-4" />
          <dt className="sr-only">Location</dt>
          <dd>{job.location || "Remote"}</dd>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
          <ShieldCheck className="h-4 w-4" />
          <dt className="sr-only">Job Type</dt>
          <dd>{job.jobType}</dd>
        </div>
        {job.publicationDate && (
          <div className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
            <CalendarClock className="h-4 w-4" />
            <dt className="sr-only">Published</dt>
            <dd>{new Date(job.publicationDate).toLocaleDateString()}</dd>
          </div>
        )}
        {job.salary && (
          <div className="flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-semibold text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-200">
            <dt className="sr-only">Salary</dt>
            <dd>{job.salary}</dd>
          </div>
        )}
      </dl>

      {job.tags.length > 0 && (
        <ul className="flex flex-wrap gap-2 text-xs text-slate-400">
          {job.tags.slice(0, 6).map((tag) => (
            <li
              key={`${job.id}-${tag}`}
              className="rounded-full border border-slate-200 px-3 py-1 dark:border-slate-700"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}

      <p className="line-clamp-4 text-sm text-slate-600 dark:text-slate-300">
        {job.description
          .replace(/<[^>]+>/g, " ")
          .replace(/\s+/g, " ")
          .trim()}
      </p>

      <footer className="mt-auto flex items-center justify-between">
        <span
          className={`text-xs font-medium ${
            job.remote
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-slate-500"
          }`}
        >
          {job.remote ? "Remote friendly" : "On-site / Hybrid"}
        </span>
        <Link
          href={job.url}
          target="_blank"
          className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition group-hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:group-hover:bg-slate-200"
        >
          View role
          <ExternalLink className="h-4 w-4" />
        </Link>
      </footer>
    </article>
  );
}
