"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Commit = {
  message: string;
  repo: string;
  date: string;
  url: string;
};

export default function GenerateReportButton({ commits }: { commits: Commit[] }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleClick() {
    setLoading(true);
    try {
      const res = await fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ commits }),
      });
      if (!res.ok) throw new Error("Failed to generate report");
      const { id } = await res.json();
      router.push(`/report/${id}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading || commits.length === 0}
      className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {loading ? "Generating…" : "Generate Report"}
    </button>
  );
}
