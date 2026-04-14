import { NextResponse } from "next/server";

// GET /api/commits — fetch this week's commits for the authenticated user
export async function GET() {
  // TODO: verify session, call GitHub API
  return NextResponse.json({ commits: [] });
}
