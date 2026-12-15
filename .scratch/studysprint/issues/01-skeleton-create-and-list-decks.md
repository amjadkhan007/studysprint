# 01: App skeleton + create and list decks

**What to build:** A student opens the app and sees the home page with a list of all decks. Each deck shows its name and card count. A form on the same page lets them type a deck name and create it. The new deck appears in the list straight away and is saved in Supabase. Invalid names show a clear error next to the field.

This ticket also sets up the foundations every later ticket uses:
- The Next.js (App Router, TypeScript) + Tailwind + Vitest project, with `npm test`, `npm run lint` and `npm run build` all working.
- The schema SQL file in the repo, matching the PRD's data model for **both** `decks` and `cards`, with RLS enabled and no policies. You run it once by hand in the Supabase SQL editor.
- Server-only database access: one place that creates the Supabase client from `SUPABASE_URL` and `SUPABASE_SECRET_KEY`, used only by server components and server actions. No Supabase client or key ever reaches the browser.
- The deck validation module (pure function `validateDeckInput`), written test-first.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

Spec: `.scratch/studysprint/spec.md` (AC1–AC4, Data model, Validation module)

- [ ] `npm test` runs Vitest. Deck validation tests are written first (red), then pass (green).
- [ ] AC1: an empty or whitespace-only name shows `Name is required`, and no deck is created.
- [ ] AC2: a 101-character name shows `Name must be 100 characters or less`. A 100-character name is accepted.
- [ ] AC3: a valid name adds the deck to the home page list with a card count of 0, without a manual refresh.
- [ ] AC4: names are saved trimmed (`"  Spanish  "` is saved as `"Spanish"`).
- [ ] The schema SQL file creates `decks` and `cards` exactly as in the PRD's data model, including the CHECK constraints, `on delete cascade` and RLS.
- [ ] No client component imports the Supabase client, and `SUPABASE_SECRET_KEY` is read only in server code.
- [ ] `npm run build` and `npm run lint` pass.
- [ ] `.env.local` does not appear in `git status`.
