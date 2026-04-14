"use client";

import { useState } from "react";

export default function CopyButton() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      onClick={handleCopy}
      className="px-4 py-2 text-sm font-medium bg-white text-gray-800 rounded-lg shadow hover:bg-gray-50 transition-colors"
    >
      {copied ? "✓ 已复制" : "复制分享链接"}
    </button>
  );
}
