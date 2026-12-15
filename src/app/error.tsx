"use client";

import { ui } from "./ui";

// Route error boundary. `retry` re-fetches and re-renders the page (see
// node_modules/next/dist/docs/app/api-reference/file-conventions/error.md),
// so "Try again" recovers from a transient Supabase failure.
export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className={ui.page}>
      <h1 className="text-3xl font-bold tracking-tight">This page didn&apos;t load</h1>
      <p className={`max-w-prose ${ui.muted}`}>
        StudySprint couldn&apos;t reach its database. Check your connection, then try again.
      </p>
      <button type="button" onClick={() => retry()} className={`self-start ${ui.primaryButton}`}>
        Try again
      </button>
    </main>
  );
}
