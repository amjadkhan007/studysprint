"use client";

import { ui } from "@/app/ui";

// Route error boundary. `retry` re-fetches and re-renders the page (see
// node_modules/next/dist/docs/app/api-reference/file-conventions/error.md),
// so "Try again" recovers from a transient Supabase failure.
export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className={ui.page}>
      <h1 className={ui.title}>This page didn&apos;t load</h1>
      <p className={`max-w-prose ${ui.muted}`}>
        Something went wrong while loading this page. Try again, and if it keeps happening, reload the page.
      </p>
      <button type="button" onClick={() => retry()} className={`self-start ${ui.primaryButton}`}>
        Try again
      </button>
    </main>
  );
}
