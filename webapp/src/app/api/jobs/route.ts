import { NextResponse } from "next/server";
import { z } from "zod";
import { buildAgentInsight } from "@/lib/agent";
import { fetchJobs } from "@/lib/jobSources";

const requestSchema = z.object({
  query: z.string().default(""),
  location: z.string().default(""),
  remoteOnly: z.boolean().default(true),
  experienceLevel: z
    .enum(["any", "junior", "mid", "senior"])
    .default("any"),
  salaryMinimum: z.number().nullable().default(null),
  jobType: z.enum(["any", "full_time", "contract", "part_time", "internship"]),
  refreshIntervalMs: z.number().min(30000).max(600000).default(120000),
  skills: z.array(z.string().min(1)).max(12).default([]),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const prefs = requestSchema.parse(body);

    const jobs = await fetchJobs(prefs);
    const insight = buildAgentInsight(jobs, prefs);

    return NextResponse.json({
      jobs,
      insight,
      generatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Job search failure", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request payload", details: error.flatten() },
        { status: 400 },
      );
    }

    return NextResponse.json(
      {
        error: "Unable to reach live job sources.",
        message:
          error instanceof Error ? error.message : "Unknown error occurred",
      },
      { status: 502 },
    );
  }
}
