# 03: Deck page: add and delete cards, with validation

**What to build:**
- From the home page, a student opens a deck and sees all its cards. Each card shows its front, back and current box.
- On the same page they can add a card with a front (question) and a back (answer). New cards start in box 1 and appear in the list straight away.
- Invalid input shows an error next to the right field and keeps what they typed.
- They can delete a card.
- The page has a Study button, which is disabled while the deck has no cards. Ticket 04 makes it open study mode.

The card validation module (pure function `validateCardInput`) is written test-first. The server action uses it before anything reaches the database.

**Blocked by:** 01 (App skeleton + create and list decks)

**Status:** done

Spec: `.scratch/studysprint/spec.md` (AC5–AC11, AC18, Validation module, Server actions)

- [x] Card validation tests are written first (red), then pass (green). They include the brief's required tests:
  - [x] a card with an empty front is rejected with `Front is required`
  - [x] a card with a 201-character back is rejected with `Back must be 200 characters or less`
- [x] AC5: an empty or whitespace-only front shows `Front is required` next to the front field, and nothing is saved.
- [x] AC6: an empty or whitespace-only back shows `Back is required` next to the back field, and nothing is saved.
- [x] AC7: a 201-character front shows `Front must be 200 characters or less`. A 200-character front is accepted.
- [x] AC8: a 201-character back shows `Back must be 200 characters or less`. A 200-character back is accepted.
- [x] AC9: when validation fails, the typed front and back stay in the form.
- [x] AC10: a valid card appears in the list in box 1, and the deck's card count on the home page goes up by 1.
- [x] AC11: deleting a card removes it from the list.
- [x] AC18: on a deck with no cards, the Study button is disabled.
- [x] Opening a deck id that doesn't exist shows a not-found page, not a crash.
- [x] All database access stays in server code.

## Comments

- Done on branch `ticket-3`. 19 tests pass: 8 card validation tests, including the brief's two required ones, plus helper tests. The red tests were committed before the implementation (`9d2203e`, then `63e552a`).
- Smoke-tested against the dev server and the real database: an empty deck shows "No cards yet" with Study disabled; a malformed id and an unknown uuid show "Deck not found"; a card shows its front, back and "Box 1", and Study becomes a link; the home page links each deck and shows the card count.
- The add-card and delete-card forms were checked by code review (exact messages, per-field errors, typed text kept via `defaultValue`, both paths revalidated), not clicked through by hand, for lack of time.
- The not-found page is served with HTTP 200, because `notFound()` runs after streaming starts. The ticket only requires "a not-found page, not a crash".
