import { BrainCircuit, CheckCircle2, Loader2, RefreshCcw } from "lucide-react";
import { AgentInsight } from "@/lib/types";

interface AgentConsoleProps {
  insight: AgentInsight | null;
  isLoading: boolean;
  lastUpdated: string | null;
  error: string | null;
}

export function AgentConsole({
  insight,
  isLoading,
  lastUpdated,
  error,
}: AgentConsoleProps) {
  return (
    <section className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-lg dark:border-slate-700">
      <header className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <BrainCircuit className="h-8 w-8 text-emerald-400" />
          <div>
            <h2 className="text-lg font-semibold">Agent reasoning</h2>
            <p className="text-xs text-slate-200/80">
              Live synthesis across Remotive, RemoteOK, Arbeitnow.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-slate-700/60 px-3 py-1 text-xs font-medium">
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-emerald-400" />
              Sweeping…
            </>
          ) : (
            <>
              <RefreshCcw className="h-4 w-4 text-emerald-400" />
              {lastUpdated
                ? `Synced ${new Date(lastUpdated).toLocaleTimeString()}`
                : "Awaiting first sync"}
            </>
          )}
        </div>
      </header>

      {error ? (
        <div className="rounded-2xl border border-red-400/60 bg-red-900/40 px-4 py-3 text-sm text-red-100">
          {error}
        </div>
      ) : insight ? (
        <>
          <p className="text-base font-semibold">{insight.headline}</p>
          <ul className="flex flex-col gap-3 text-sm text-slate-100">
            {insight.reasoning.map((item, index) => (
              <li key={index} className="flex gap-2">
                <span className="mt-0.5 text-emerald-400">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="rounded-2xl bg-slate-800/60 p-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-emerald-400">
              Recommended actions
            </p>
            <ul className="flex flex-col gap-2 text-sm text-slate-100">
              {insight.suggestedActions.map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <p className="text-sm text-slate-200/80">
          Configure your preferences on the left and trigger the first sweep to
          start collecting live job leads.
        </p>
      )}
    </section>
  );
}
