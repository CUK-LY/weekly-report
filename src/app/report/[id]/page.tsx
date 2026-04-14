import { notFound } from "next/navigation";
import { getReport } from "@/lib/kv";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ReportPage({ params }: Props) {
  const { id } = await params;
  const report = await getReport(id);

  if (!report) notFound();

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto space-y-4">
        <h1 className="text-2xl font-bold text-gray-900">Weekly Report</h1>
        <article className="bg-white rounded-lg shadow p-6 text-gray-800 whitespace-pre-wrap leading-relaxed">
          {report}
        </article>
      </div>
    </main>
  );
}
