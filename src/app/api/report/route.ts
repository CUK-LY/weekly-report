import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { generateReport } from "@/lib/minimax";
import { saveReport } from "@/lib/kv";
import type { Commit } from "@/lib/github";

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { commits }: { commits: Commit[] } = await req.json();
  if (!Array.isArray(commits) || commits.length === 0) {
    return NextResponse.json({ error: "No commits provided" }, { status: 400 });
  }

  const reportText = await generateReport(commits);
  console.log("[report] MiniMax returned:", JSON.stringify(reportText).slice(0, 200));

  const id = crypto.randomUUID();
  await saveReport(id, reportText);

  const saved = await (await import("@/lib/kv")).getReport(id);
  console.log("[report] Redis get after save:", JSON.stringify(saved)?.slice(0, 200));

  return NextResponse.json({ id, url: `/report/${id}` });
}
