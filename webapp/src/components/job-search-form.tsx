import { useState } from "react";
import { Sparkles, Timer } from "lucide-react";
import { JobSearchPreferences } from "@/lib/types";

const defaultSkills = ["react", "typescript", "ai", "next.js"];

interface JobSearchFormProps {
  value: JobSearchPreferences;
  onChange: (value: JobSearchPreferences) => void;
  onSubmit: () => void;
  isLoading: boolean;
  lastUpdated: string | null;
}

export function JobSearchForm({
  value,
  onChange,
  onSubmit,
  isLoading,
  lastUpdated,
}: JobSearchFormProps) {
  const [skillsInput, setSkillsInput] = useState(
    () => value.skills.join(", "),
  );

  function update<K extends keyof JobSearchPreferences>(
    key: K,
    updater: JobSearchPreferences[K],
  ) {
    onChange({ ...value, [key]: updater });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onSubmit();
  }

  function handleSkillsBlur() {
    const nextSkills = skillsInput
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);
    setSkillsInput(nextSkills.join(", "));
    onChange({ ...value, skills: nextSkills });
  }

  function loadStarterSkills() {
    const preset = defaultSkills.join(", ");
    setSkillsInput(preset);
    onChange({ ...value, skills: defaultSkills });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-6 rounded-3xl border border-slate-200 bg-white/80 p-6 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/80"
    >
      <div>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
          Job search brief
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Describe the ideal role and let the agent sweep multiple job boards in
          real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          Target role or keywords
          <input
            name="query"
            value={value.query}
            onChange={(event) => update("query", event.target.value)}
            placeholder="e.g. AI engineer, staff front-end"
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-white dark:focus:ring-slate-700"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          Preferred location
          <input
            name="location"
            value={value.location}
            onChange={(event) => update("location", event.target.value)}
            placeholder="City, timezone, or leave blank"
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-white dark:focus:ring-slate-700"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          Experience level
          <select
            value={value.experienceLevel}
            onChange={(event) =>
              update("experienceLevel", event.target.value as JobSearchPreferences["experienceLevel"])
            }
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-white dark:focus:ring-slate-700"
          >
            <option value="any">Any</option>
            <option value="junior">Junior</option>
            <option value="mid">Mid-level</option>
            <option value="senior">Senior / Lead</option>
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          Job format
          <select
            value={value.jobType}
            onChange={(event) =>
              update(
                "jobType",
                event.target.value as JobSearchPreferences["jobType"],
              )
            }
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-white dark:focus:ring-slate-700"
          >
            <option value="any">Any</option>
            <option value="full_time">Full-time</option>
            <option value="contract">Contract / Freelance</option>
            <option value="part_time">Part-time</option>
            <option value="internship">Internship</option>
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 md:col-span-2">
          Skills to boost in ranking (comma separated)
          <div className="flex gap-2">
            <input
              value={skillsInput}
              onChange={(event) => setSkillsInput(event.target.value)}
              onBlur={handleSkillsBlur}
              placeholder="react, python, llm orchestration"
              className="flex-grow rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-white dark:focus:ring-slate-700"
            />
            <button
              type="button"
              onClick={loadStarterSkills}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-900 hover:text-slate-900 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-300 dark:hover:text-white"
            >
              <Sparkles className="h-4 w-4" />
              Boost
            </button>
          </div>
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
          Minimum salary (USD)
          <input
            type="number"
            min={0}
            step={1000}
            value={value.salaryMinimum ?? ""}
            onChange={(event) =>
              update(
                "salaryMinimum",
                event.target.value ? Number(event.target.value) : null,
              )
            }
            placeholder="e.g. 150000"
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-white dark:focus:ring-slate-700"
          />
        </label>

        <label className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
          Remote only
          <input
            type="checkbox"
            checked={value.remoteOnly}
            onChange={(event) => update("remoteOnly", event.target.checked)}
            className="h-5 w-5 rounded border border-slate-300 text-slate-900 focus:ring-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-white dark:focus:ring-white"
          />
        </label>

        <label className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
          Refresh cadence
          <select
            value={value.refreshIntervalMs}
            onChange={(event) =>
              update("refreshIntervalMs", Number(event.target.value))
            }
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-200 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-white dark:focus:ring-slate-700"
          >
            <option value={60000}>Every 60 seconds</option>
            <option value={120000}>Every 2 minutes</option>
            <option value={180000}>Every 3 minutes</option>
            <option value={300000}>Every 5 minutes</option>
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-400">
        <span className="inline-flex items-center gap-2 font-medium uppercase tracking-wide text-slate-600 dark:text-slate-200">
          <Timer className="h-4 w-4" />
          Last sweep
        </span>
        <span>
          {lastUpdated
            ? `${new Date(lastUpdated).toLocaleTimeString()}`
            : "Waiting for first run"}
        </span>
        <span className="text-right">
          Agent automatically refreshes every{" "}
          {Math.round(value.refreshIntervalMs / 1000)} seconds.
        </span>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
      >
        {isLoading ? "Sweeping job boards…" : "Run search now"}
      </button>
    </form>
  );
}
