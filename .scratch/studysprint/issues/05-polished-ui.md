# 05: Polished UI (frontend-design)

**What to build:** StudySprint looks and feels like a calm study app on both desktop and phone. Use the frontend-design skill with this visual direction:
- A warm off-white background and one strong accent colour.
- In study mode, a big readable card in the centre that flips to show the answer (a simple CSS flip).
- Clear "Got it" / "Missed it" buttons.
- Consistent styling for the home page, the deck page, forms, error messages, the disabled Study button, and the end-of-session summary.

This is a styling and layout pass only. Behaviour stays exactly as tickets 01–04 delivered it, and no new features are added. Plan first and list the components before changing anything.

**Blocked by:** 04 (Study mode with Leitner boxes)

**Status:** ready-for-agent

Spec: `.scratch/studysprint/spec.md` (AC22, Pages)

- [ ] AC22: every page is usable at 375px width without horizontal scrolling.
- [ ] The study card is large, centred, and flips to reveal the back after "Show answer".
- [ ] "Got it" and "Missed it" are clearly different and easy to tap on a phone.
- [ ] Validation errors stay visible and next to the right field.
- [ ] Only plain Tailwind is used, with no new UI or animation packages unless approved.
- [ ] All existing tests still pass, without changing or weakening any of them.
- [ ] `npm run build` passes and the live Vercel site shows the new design after merging.
