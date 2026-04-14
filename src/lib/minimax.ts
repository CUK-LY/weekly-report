// MiniMax API helper for generating Chinese weekly report summaries

export async function generateReport(commits: { message: string; repo: string; date: string }[]) {
  const commitText = commits
    .map((c) => `[${c.repo}] ${c.date}: ${c.message}`)
    .join("\n");

  const res = await fetch("https://api.minimax.chat/v1/text/chatcompletion_v2", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.MINIMAX_API_KEY}`,
    },
    body: JSON.stringify({
      model: "abab6.5s-chat",
      messages: [
        {
          role: "user",
          content: `请根据以下 GitHub 提交记录，生成一份简洁的中文周报，按项目分类汇总工作内容：\n\n${commitText}`,
        },
      ],
    }),
  });

  const data = await res.json();
  return data?.choices?.[0]?.message?.content ?? "";
}
