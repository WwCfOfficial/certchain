import VerifyPanel from "@/components/VerifyPanel";

export default function VerifyPage() {
  return (
    <div className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            Verify Certificate
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Verify the authenticity of a certificate by looking up its
            blockchain record and running AI analysis.
          </p>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <VerifyPanel />
        </div>
      </div>
    </div>
  );
}
