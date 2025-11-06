'use client';

import { useCallback, useEffect, useRef, useState } from "react";
import { AgentConsole } from "@/components/agent-console";
import { JobSearchForm } from "@/components/job-search-form";
import { ResultsPanel } from "@/components/results-panel";
import type {
  AgentInsight,
  JobListing,
  JobSearchPreferences,
} from "@/lib/types";

const INITIAL_PREFS: JobSearchPreferences = {
  query: "senior ai engineer",
  location: "",
  remoteOnly: true,
  experienceLevel: "senior",
  salaryMinimum: 180000,
  jobType: "full_time",
  refreshIntervalMs: 120000,
  skills: ["python", "llm", "mlops"],
};

export default function Home() {
  const [preferences, setPreferences] =
    useState<JobSearchPreferences>(INITIAL_PREFS);
  const [jobs, setJobs] = useState<JobListing[]>([]);
  const [insight, setInsight] = useState<AgentInsight | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const prefsRef = useRef<JobSearchPreferences>(preferences);

  useEffect(() => {
    prefsRef.current = preferences;
  }, [preferences]);

  const runSweep = useCallback(
    async (opts?: { signal?: AbortSignal }) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/jobs", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(prefsRef.current),
          signal: opts?.signal ?? controller.signal,
          cache: "no-store",
        });

        if (!response.ok) {
          const payload = await response.json().catch(() => null);
          throw new Error(payload?.message ?? "Request failed");
        }

        const payload = await response.json();
        setJobs(payload.jobs ?? []);
        setInsight(payload.insight ?? null);
        setLastUpdated(payload.generatedAt ?? new Date().toISOString());
      } catch (err) {
        if ((err as Error).name === "AbortError") {
          return;
        }
        setError(
          err instanceof Error
            ? err.message
            : "Unexpected error while sweeping job sources.",
        );
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    runSweep();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      runSweep();
    }, preferences.refreshIntervalMs);

    return () => clearInterval(interval);
  }, [preferences.refreshIntervalMs, runSweep]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 pb-20 pt-16 text-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:text-white">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6">
        <header className="flex flex-col gap-4 text-center md:gap-5">
          <span className="mx-auto inline-flex items-center rounded-full bg-slate-900 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white dark:bg-white dark:text-slate-900">
            Realtime Job Intelligence
          </span>
          <h1 className="text-balance text-4xl font-bold tracking-tight text-slate-900 dark:text-white md:text-6xl">
            Autonomous agent sweeping the hiring web for you.
          </h1>
          <p className="mx-auto max-w-3xl text-balance text-base text-slate-600 dark:text-slate-300 md:text-lg">
            Stream the freshest career opportunities across trusted job boards,
            scored against your preferences with agentic heuristics and
            proactive suggestions.
          </p>
        </header>

        <section className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <JobSearchForm
            value={preferences}
            onChange={setPreferences}
            onSubmit={() => runSweep()}
            isLoading={isLoading}
            lastUpdated={lastUpdated}
          />
          <AgentConsole
            insight={insight}
            isLoading={isLoading}
            lastUpdated={lastUpdated}
            error={error}
          />
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-lg backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/80">
          <div className="flex items-center justify-between gap-4 pb-6">
            <div>
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                Live opportunities
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Sorted by the agent&apos;s custom scoring model.
              </p>
            </div>
            <button
              onClick={() => runSweep()}
              disabled={isLoading}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-slate-900 hover:text-slate-900 disabled:cursor-not-allowed disabled:border-slate-300 disabled:text-slate-400 dark:border-slate-700 dark:text-slate-200 dark:hover:border-white dark:hover:text-white"
            >
              {isLoading ? "Synchronizing…" : "Force refresh"}
            </button>
          </div>

          <ResultsPanel jobs={jobs} isLoading={isLoading} error={error} />
        </section>
      </main>
    </div>
  );
}
