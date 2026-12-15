# 01: App skeleton + create and list decks

**What to build:** A student opens the app and sees the home page with a list of all decks. Each deck shows its name and card count. A form on the same page lets them type a deck name and create it. The new deck appears in the list straight away and is saved in Supabase. Invalid names show a clear error next to the field.

This ticket also sets up the foundations every later ticket uses:
- The Next.js (App Router, TypeScript) + Tailwind + Vitest project, with `npm test`, `npm run lint` and `npm run build` all working.
- The schema SQL file in the repo, matching the PRD's data model for **both** `decks` and `cards`, with RLS enabled and no policies. You run it once by hand in the Supabase SQL editor.
- Server-only database access: one place that creates the Supabase client from `SUPABASE_URL` and `SUPABASE_SECRET_KEY`, used only by server components and server actions. No Supabase client or key ever reaches the browser.
- The deck validation module (pure function `validateDeckInput`), written test-first.

**Blocked by:** None (can start immediately)

**Status:** done

Spec: `.scratch/studysprint/spec.md` (AC1–AC4, Data model, Validation module)

- [x] `npm test` runs Vitest. Deck validation tests are written first (red), then pass (green).
- [x] AC1: an empty or whitespace-only name shows `Name is required`, and no deck is created.
- [x] AC2: a 101-character name shows `Name must be 100 characters or less`. A 100-character name is accepted.
- [x] AC3: a valid name adds the deck to the home page list with a card count of 0, without a manual refresh.
- [x] AC4: names are saved trimmed (`"  Spanish  "` is saved as `"Spanish"`).
- [x] The schema SQL file creates `decks` and `cards` exactly as in the PRD's data model, including the CHECK constraints, `on delete cascade` and RLS.
- [x] No client component imports the Supabase client, and `SUPABASE_SECRET_KEY` is read only in server code.
- [x] `npm run build` and `npm run lint` pass.
- [x] `.env.local` does not appear in `git status`.

## Comments

- Done on branch `ticket-1`. 7 deck validation tests pass. Lint, typecheck and build pass.
- Checked by hand at localhost:3000: empty name, 101-character name (input kept), and `"  Spanish Verbs  "` saved trimmed and listed with 0 cards without a reload.
- Local dev and build use Webpack (`npm run dev`, `npm run build:local`), because this machine's glibc 2.28 can't load Turbopack's native bindings. Vercel uses `npm run build` (Turbopack). Tailwind is configured through PostCSS so both bundlers work.
- `supabase/schema.sql` includes `grant ... to service_role`, because newer Supabase projects don't auto-grant table access.
