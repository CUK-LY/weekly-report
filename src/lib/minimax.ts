export async function generateReport(commits: { message: string; repo: string; date: string }[]) {
  if (commits.length === 0) return "本周暂无提交记录。";

  // 按仓库分组
  const groups: Record<string, typeof commits> = {};
  for (const c of commits) {
    const name = c.repo.split("/")[1] ?? c.repo;
    if (!groups[name]) groups[name] = [];
    groups[name].push(c);
  }

  const dateStr = new Date().toLocaleDateString("zh-CN", {
    year: "numeric", month: "long", day: "numeric",
  });

  const lines: string[] = [`# 本周工作周报（${dateStr}）\n`];

  for (const [repo, items] of Object.entries(groups)) {
    lines.push(`## ${repo}\n`);
    for (const c of items) {
      const date = new Date(c.date).toLocaleDateString("zh-CN", { month: "numeric", day: "numeric" });
      lines.push(`- [${date}] ${c.message}`);
    }
    lines.push("");
  }

  lines.push(`---\n共完成 ${commits.length} 次提交，涉及 ${Object.keys(groups).length} 个项目。`);

  return lines.join("\n");
}
