# 02: Deploy to Vercel

**What to build:** Anyone can open StudySprint on a public Vercel URL, create a deck, and see it saved, using the same Supabase database. From now on, every push to `main` redeploys the live site automatically, so tickets 03–05 go live as soon as they're merged.

Steps (mostly done by hand in the dashboards):
- Push the repo to a public GitHub repository.
- Import it into Vercel with the Next.js preset.
- Add `SUPABASE_URL` and `SUPABASE_SECRET_KEY` as Vercel environment variables. They are set only in Vercel's settings and never committed.
- Make sure the deck list is rendered per request (not frozen at build time), so decks created on the live site show up.

**Blocked by:** 01 (App skeleton + create and list decks)

**Status:** ready-for-human

Spec: `.scratch/studysprint/spec.md` (Deployment)

- [ ] `npm run build` passes locally before deploying.
- [ ] The Vercel deployment succeeds, and the live URL loads the home page.
- [ ] Creating a deck on the live site saves it, and it's still there after a page reload.
- [ ] Both environment variables are set in Vercel, and no `.env` file or key exists anywhere in the GitHub repo or its history.
- [ ] Pushing a commit to `main` triggers a new deployment automatically.
- [ ] The live URL is recorded in the repo (e.g. in the README) for submission.
