import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { fetchWeeklyCommits, type Commit } from "@/lib/github";
import GenerateReportButton from "@/components/GenerateReportButton";

function groupByRepo(commits: Commit[]): Record<string, Commit[]> {
  return commits.reduce<Record<string, Commit[]>>((acc, c) => {
    if (!acc[c.repo]) acc[c.repo] = [];
    acc[c.repo].push(c);
    return acc;
  }, {});
}

export default async function Dashboard() {
  const session = await auth();
  if (!session?.accessToken) redirect("/");

  const commits = await fetchWeeklyCommits(session.accessToken);
  const grouped = groupByRepo(commits);

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">This Week&apos;s Commits</h1>
          <GenerateReportButton commits={commits} />
        </div>

        {commits.length === 0 ? (
          <p className="text-gray-400 text-sm">No commits found for this week.</p>
        ) : (
          Object.entries(grouped).map(([repo, repoCommits]) => (
            <section key={repo} className="bg-white rounded-lg shadow p-6 space-y-3">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{repo}</h2>
              <ul className="space-y-2">
                {repoCommits.map((c) => (
                  <li key={c.url} className="flex items-start gap-3">
                    <span className="text-gray-300 mt-1">—</span>
                    <div>
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-gray-800 hover:underline"
                      >
                        {c.message}
                      </a>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {new Date(c.date).toLocaleDateString()}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </div>
    </main>
  );
}
