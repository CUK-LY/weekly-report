# Weekly Report Tool — Product Spec

## Overview

A personal weekly report generator that connects to GitHub, fetches this week's commits, uses AI to summarize them into a readable report, and generates a public shareable link for colleagues.

---

## Target User

Individual developer with a personal GitHub account, working on personal practice projects.

---

## User Stories

1. **As a developer**, I want to log in with my GitHub account so the tool can access my commit history securely.
2. **As a developer**, I want to see all my commits from the current week, across all my personal repositories.
3. **As a developer**, I want to click one button and get an AI-generated, human-readable weekly summary of my work.
4. **As a developer**, I want to get a public link I can share with colleagues, who can view the report in their browser without logging in.

---

## Core Features

| Feature | Description |
|---|---|
| GitHub OAuth Login | Authenticate via GitHub to access commit history |
| Weekly Commit Fetch | Pull all commits from the current week across personal repos |
| AI Summarization | Use MiniMax API to generate a readable Chinese weekly report |
| Public Share Link | Generate a unique URL; anyone with the link can view the report |

---

## Out of Scope (v1)

- Team / organization repositories
- Multiple language support (report is in Chinese)
- Email / Slack / Feishu delivery
- Editing the AI-generated report
- Historical reports beyond the current week

---

## Technical Decisions

| Concern | Decision | Reason |
|---|---|---|
| Framework | Next.js 14 (App Router) | Full-stack in one project, easy Vercel deployment |
| Auth | NextAuth.js with GitHub provider | Simple OAuth, returns access token for GitHub API calls |
| Commit source | GitHub REST API (`/repos`, `/commits`) | Official API, works with personal token |
| AI provider | MiniMax API | User already has an API key with a coding plan |
| Report storage | Vercel KV (Redis) | Free tier sufficient, native Next.js integration, enables shareable URLs |
| Deployment | Vercel | Free tier, auto HTTPS, native Next.js support |
| Styling | Tailwind CSS | Bundled with Next.js setup, fast to build clean UI |

---

## Data Flow

```
User
 │
 ▼
GitHub OAuth Login (NextAuth)
 │  returns: access_token
 ▼
GitHub API → fetch all repos → fetch commits this week
 │  returns: commit list (message, repo, date, url)
 ▼
MiniMax API → summarize commits into weekly report (Chinese)
 │  returns: formatted report text
 ▼
Vercel KV → store report with unique ID
 │  returns: share URL  e.g. https://yourapp.vercel.app/report/abc123
 ▼
Public Report Page → anyone with link can view
```

---

## Environment Variables Required

```
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
NEXTAUTH_SECRET=
NEXTAUTH_URL=

MINIMAX_API_KEY=
MINIMAX_GROUP_ID=

KV_REST_API_URL=
KV_REST_API_TOKEN=
```

---

## Pages

| Route | Access | Description |
|---|---|---|
| `/` | Public | Landing page with "Login with GitHub" button |
| `/dashboard` | Auth required | Shows this week's commits, "Generate Report" button |
| `/report/[id]` | Public | Shareable read-only report page |

---

## Open Questions / Future Considerations

- Should the share link expire after some time (e.g., 30 days)?
- Should the user be able to regenerate the report for the same week?
- Add a copy-to-clipboard button on the share URL?
