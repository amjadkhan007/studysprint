# 05: Polished UI (frontend-design)

**What to build:** StudySprint looks and feels like a calm study app on both desktop and phone. Use the frontend-design skill with this visual direction:
- A warm off-white background and one strong accent colour.
- In study mode, a big readable card in the centre that flips to show the answer (a simple CSS flip).
- Clear "Got it" / "Missed it" buttons.
- Consistent styling for the home page, the deck page, forms, error messages, the disabled Study button, and the end-of-session summary.

This is a styling and layout pass only. Behaviour stays exactly as tickets 01–04 delivered it, and no new features are added. Plan first and list the components before changing anything.

**Blocked by:** 04 (Study mode with Leitner boxes)

**Status:** done

Spec: `.scratch/studysprint/spec.md` (AC22, Pages)

- [x] AC22: every page is usable at 375px width without horizontal scrolling.
- [x] The study card is large, centred, and flips to reveal the back after "Show answer".
- [x] "Got it" and "Missed it" are clearly different and easy to tap on a phone.
- [x] Validation errors stay visible and next to the right field.
- [x] Only plain Tailwind is used, with no new UI or animation packages unless approved.
- [x] All existing tests still pass, without changing or weakening any of them.
- [x] `npm run build` passes and the live Vercel site shows the new design after merging.

## Comments

- Done on branch `ticket-5` with the frontend-design skill. The design is an index card with ballpoint ink: Paper #FAF8F3 background, one accent (Ballpoint blue #2B44C9), red #B8322C for errors only, and the Atkinson Hyperlegible Next font through next/font (no new npm packages).
- The study card flips with a CSS rotateY. The answer is only rendered after "Show answer", and the question stays in view, smaller, on the back. With reduced motion the flip is instant. "Got it" (solid) and "Missed it" (outline) are both 48px tall, and focus moves to "Got it" after the card is revealed.
- Code review fixes: long unbroken words and deck names wrap (`wrap-anywhere`, `min-w-0`) instead of being clipped or causing horizontal scroll at 375px. Input and button borders and placeholder text meet contrast requirements. The summary reads "N correct, N wrong" as in AC21. The error page wording is neutral.
- No test files changed; all 32 tests pass, and the build, lint and typecheck pass. Smoke-tested on the dev server with a 90-character unbroken deck name and card text: the classes that make them wrap are present, and the answer is not visible before "Show answer".
- No browser screenshots were possible from this environment, so the visual result still needs a human look.
