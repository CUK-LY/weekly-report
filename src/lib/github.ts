export type Commit = {
  message: string;
  repo: string;
  date: string;
  url: string;
};

export function getWeekRange() {
  const now = new Date();
  const day = now.getDay();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - day);
  startOfWeek.setHours(0, 0, 0, 0);
  return { since: startOfWeek.toISOString(), until: now.toISOString() };
}

export async function fetchWeeklyCommits(accessToken: string): Promise<Commit[]> {
  const { since } = getWeekRange();

  const reposRes = await fetch("https://api.github.com/user/repos?per_page=100&type=owner", {
    headers: { Authorization: `Bearer ${accessToken}` },
    next: { revalidate: 0 },
  });
  const repos: { full_name: string }[] = await reposRes.json();

  const commitPromises = repos.map(async (repo) => {
    const res = await fetch(
      `https://api.github.com/repos/${repo.full_name}/commits?since=${since}&per_page=100`,
      { headers: { Authorization: `Bearer ${accessToken}` }, next: { revalidate: 0 } }
    );
    const raw = await res.json();
    if (!Array.isArray(raw)) return [];
    return raw.map((c: {
      commit: { message: string; author: { date: string } };
      html_url: string;
    }): Commit => ({
      message: c.commit.message.split("\n")[0],
      repo: repo.full_name,
      date: c.commit.author.date,
      url: c.html_url,
    }));
  });

  return (await Promise.all(commitPromises)).flat();
}
