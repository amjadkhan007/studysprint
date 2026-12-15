# StudySprint

A small flashcard app. Create decks, add cards (question on the front, answer on the back), and study them with Leitner boxes. A right answer moves a card up one box (max 5), and a wrong answer sends it back to box 1. Lower boxes are studied first.

**Live:** https://studysprint-henna.vercel.app

## Docs

- PRD: [`.scratch/studysprint/spec.md`](.scratch/studysprint/spec.md)
- Tickets: [`.scratch/studysprint/issues/`](.scratch/studysprint/issues/)
- Project rules for Claude Code: [`CLAUDE.md`](CLAUDE.md)

## Stack

Next.js 16 (App Router, TypeScript), Tailwind CSS, Supabase Postgres, and Vitest. Deployed on Vercel.

All database access runs in server code using the Supabase secret key. RLS is on with no policies, so the browser can't reach the database directly.

## Run locally

1. Create the tables: paste [`supabase/schema.sql`](supabase/schema.sql) into the Supabase SQL Editor and run it.
2. Create `.env.local` in the project root. It is git-ignored, so never commit it.
   ```
   SUPABASE_URL=https://<project-id>.supabase.co
   SUPABASE_SECRET_KEY=sb_secret_...
   ```
3. Install and run:
   ```
   npm install
   npm run dev        # http://localhost:3000
   npm test           # Vitest
   npm run lint
   npm run build      # production build (Turbopack; what Vercel runs)
   ```

`npm run dev` uses Webpack. On older Linux (glibc < 2.29), Turbopack's native bindings don't load, so use `npm run build:local` (Webpack) instead of `npm run build` there.

## Deploy

Vercel builds every push to `main`. In production, `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set only in Vercel → Project → Settings → Environment Variables.
