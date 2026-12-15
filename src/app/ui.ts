// Shared Tailwind class strings, so each control is styled in one place.

const buttonBase =
  "inline-flex min-h-11 items-center justify-center rounded-md px-5 font-semibold transition-colors disabled:cursor-not-allowed";

// Small text links still get a 44px-tall tap target.
const quietLink = "inline-flex min-h-11 items-center text-sm text-pencil underline-offset-4 hover:underline";

export const ui = {
  page: "mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 pb-16 pt-6",
  pageTitle: "wrap-anywhere text-4xl font-bold tracking-tight",
  title: "wrap-anywhere text-3xl font-bold tracking-tight",
  primaryButton: `${buttonBase} bg-accent text-white hover:bg-accent-strong disabled:bg-rule disabled:text-pencil`,
  secondaryButton: `${buttonBase} border border-pencil bg-card text-ink hover:border-ink`,
  bigButton: "min-h-12",
  input:
    "w-full rounded-md border border-pencil bg-card px-3 py-2.5 text-base text-ink placeholder:text-pencil aria-[invalid=true]:border-error",
  label: "text-sm font-semibold text-ink",
  error: "text-sm font-medium text-error",
  backLink: `${quietLink} wrap-anywhere self-start hover:text-ink`,
  deleteButton: `${quietLink} hover:text-accent`,
  list: "flex flex-col border-t border-rule",
  listItem: "border-b border-rule",
  muted: "text-pencil",
};
