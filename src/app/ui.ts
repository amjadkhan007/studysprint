// Shared Tailwind class strings, so each control is styled in one place.

const buttonBase =
  "inline-flex min-h-11 items-center justify-center rounded-md px-5 font-semibold transition-colors disabled:cursor-not-allowed";

export const ui = {
  page: "mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 pb-16 pt-6",
  primaryButton: `${buttonBase} bg-accent text-white hover:bg-accent-strong disabled:bg-rule disabled:text-pencil`,
  secondaryButton: `${buttonBase} border border-ink/25 bg-card text-ink hover:border-ink/50`,
  input:
    "w-full rounded-md border border-ink/20 bg-card px-3 py-2.5 text-base text-ink placeholder:text-pencil/70 aria-[invalid=true]:border-margin",
  label: "text-sm font-semibold text-ink",
  error: "text-sm font-medium text-margin",
  backLink: "self-start text-sm text-pencil underline-offset-4 hover:text-ink hover:underline",
  muted: "text-pencil",
};
