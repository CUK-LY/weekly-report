import { signIn } from "@/lib/auth";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold text-gray-900">Weekly Report</h1>
        <p className="text-gray-500 text-lg">
          Connect your GitHub account to generate your weekly work summary.
        </p>
        <form
          action={async () => {
            "use server";
            await signIn("github", { redirectTo: "/dashboard" });
          }}
        >
          <button
            type="submit"
            className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Login with GitHub
          </button>
        </form>
      </div>
    </main>
  );
}
