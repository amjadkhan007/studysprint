# 02: Deploy to Vercel

**What to build:** Anyone can open StudySprint on a public Vercel URL, create a deck, and see it saved, using the same Supabase database. From now on, every push to `main` redeploys the live site automatically, so tickets 03–05 go live as soon as they're merged.

Steps (mostly done by hand in the dashboards):
- Push the repo to a public GitHub repository.
- Import it into Vercel with the Next.js preset.
- Add `SUPABASE_URL` and `SUPABASE_SECRET_KEY` as Vercel environment variables. They are set only in Vercel's settings and never committed.
- Make sure the deck list is rendered per request (not frozen at build time), so decks created on the live site show up.

**Blocked by:** 01 (App skeleton + create and list decks)

**Status:** done

Spec: `.scratch/studysprint/spec.md` (Deployment)

- [x] `npm run build` passes locally before deploying.
- [x] The Vercel deployment succeeds, and the live URL loads the home page.
- [x] Creating a deck on the live site saves it, and it's still there after a page reload.
- [x] Both environment variables are set in Vercel, and no `.env` file or key exists anywhere in the GitHub repo or its history.
- [x] Pushing a commit to `main` triggers a new deployment automatically.
- [x] The live URL is recorded in the repo (e.g. in the README) for submission.

## Comments

- Live at https://studysprint-henna.vercel.app (Vercel Hobby, imported from `amjadkhan007/studysprint`, Next.js preset).
- `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set in Vercel environment variables. The live page reads existing decks, and a deck created on the live site ("Live test") was saved to Supabase and is still there after a reload.
- No `.env` file is tracked. The repo history has no secret-like strings, and the served JS bundles have no `sb_secret_` or `SUPABASE_SECRET_KEY`.
- Local build check is `npm run build:local` (Webpack), because this machine can't run Turbopack. Vercel runs `npm run build` (Turbopack) successfully.
- Auto-deploy verified: pushing merge commit `4216ec7` to `main` triggered a Vercel deployment. GitHub commit status showed `Vercel=success` about 45s later.
