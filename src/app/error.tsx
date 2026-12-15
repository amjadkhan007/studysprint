"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-10">
      <h1 className="text-xl font-semibold">Something went wrong</h1>
      <p className="text-zinc-600">We couldn&apos;t load this page. Please try again.</p>
      <button
        type="button"
        onClick={reset}
        className="self-start rounded bg-zinc-900 px-4 py-2 text-white"
      >
        Try again
      </button>
    </main>
  );
}
