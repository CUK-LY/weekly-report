import { notFound } from "next/navigation";
import { getReport } from "@/lib/kv";
import ReactMarkdown from "react-markdown";
import type { Components } from "react-markdown";
import CopyButton from "@/components/CopyButton";

type Props = {
  params: Promise<{ id: string }>;
};

const components: Components = {
  h1: ({ children }) => (
    <div className="px-12 py-10 bg-gray-950">
      <h1 className="text-3xl font-bold text-white tracking-tight">{children}</h1>
    </div>
  ),
  h2: ({ children }) => (
    <div className="px-12 pt-8 pb-3 bg-gray-700">
      <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-widest">{children}</h2>
    </div>
  ),
  ul: ({ children }) => (
    <ul className="px-12 pb-8 bg-gray-700 space-y-3 flex-1">{children}</ul>
  ),
  li: ({ children }) => (
    <li className="flex items-start gap-3 text-gray-200 text-base leading-relaxed">
      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0" />
      <span>{children}</span>
    </li>
  ),
  hr: () => <div className="h-px bg-gradient-to-r from-gray-500 via-gray-300 to-gray-100" />,
  p: ({ children }) => (
    <div className="px-12 py-8 bg-gray-100 mt-auto">
      <p className="text-base font-bold text-gray-800">{children}</p>
    </div>
  ),
};

export default async function ReportPage({ params }: Props) {
  const { id } = await params;
  const report = await getReport(id);

  if (!report) notFound();

  const leftPets  = ["🐱", "🐶", "🐹", "🐰", "🦊"];
  const rightPets = ["🐼", "🐨", "🐸", "🦝", "🐻"];

  return (
    <main className="min-h-screen bg-gray-300 flex items-stretch justify-center relative overflow-x-hidden">

      {/* 左侧宠物 */}
      <div className="hidden lg:flex flex-col justify-around absolute left-0 top-0 bottom-0 w-[calc((100%-56rem)/2)] items-end pr-4 pointer-events-none select-none">
        {leftPets.map((pet, i) => (
          <span
            key={i}
            className="text-4xl drop-shadow-md"
            style={{ transform: `translateX(50%) rotate(${i % 2 === 0 ? -8 : 8}deg)` }}
          >
            {pet}
          </span>
        ))}
      </div>

      {/* 中央卡片 */}
      <div className="w-full max-w-4xl flex flex-col shadow-2xl">
        <ReactMarkdown components={components}>{report}</ReactMarkdown>
        <div className="px-12 py-4 bg-gray-100 flex justify-end border-t border-gray-200">
          <CopyButton />
        </div>
      </div>

      {/* 右侧宠物 */}
      <div className="hidden lg:flex flex-col justify-around absolute right-0 top-0 bottom-0 w-[calc((100%-56rem)/2)] items-start pl-4 pointer-events-none select-none">
        {rightPets.map((pet, i) => (
          <span
            key={i}
            className="text-4xl drop-shadow-md"
            style={{ transform: `translateX(-50%) rotate(${i % 2 === 0 ? 8 : -8}deg)` }}
          >
            {pet}
          </span>
        ))}
      </div>

    </main>
  );
}
