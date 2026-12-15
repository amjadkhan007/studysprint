"use client";

// Route error boundary. `retry` re-fetches and re-renders the page (see
// node_modules/next/dist/docs/app/api-reference/file-conventions/error.md),
// so "Try again" recovers from a transient Supabase failure.
export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-10">
      <h1 className="text-xl font-semibold">Something went wrong</h1>
      <p className="text-zinc-600">We couldn&apos;t load this page. Please try again.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="self-start rounded bg-zinc-900 px-4 py-2 text-white"
      >
        Try again
      </button>
    </main>
  );
}
