# 04: Study mode with Leitner boxes

**What to build:** From a deck page, a student clicks Study and gets a session of up to 10 cards, chosen and ordered by the PRD's Leitner Rules.
- For each card they see only the front, click "Show answer" to see the back, then mark "Got it" or "Missed it".
- Each answer moves the card to its new box and is saved straight away.
- A progress counter shows `n / N`.
- After the last card, a summary shows how many were right and wrong, with a "Study again" button (which builds a fresh session from the updated boxes) and a way back to the deck.

The study module (pure functions `nextBox` and `buildSession`, no I/O) is written test-first and is the only place the Leitner rules live. The record-answer server action loads the card's current box, calls `nextBox`, and saves the new box and `last_reviewed_at`.

**Blocked by:** 03 (Deck page: add and delete cards, with validation)

**Status:** done

Spec: `.scratch/studysprint/spec.md` (Leitner Rules, AC12–AC17, AC19–AC21, Study module)

- [x] Study module tests are written first (red), then pass (green). They include the brief's required tests:
  - [x] a card in box 2 answered correctly moves to box 3 (AC12)
  - [x] a card in box 5 answered correctly stays in box 5 (AC13)
  - [x] a card in box 4 answered wrong goes to box 1 (AC14)
  - [x] given cards in boxes 3, 1, 2, the first session card is the box-1 card (AC15)
- [x] AC16: within a box, never-studied cards come first, then the one studied longest ago.
- [x] AC17: a 15-card deck gives exactly 10 cards from the lowest boxes. A 4-card deck gives all 4. An empty deck gives an empty session.
- [x] `buildSession` does not change the array it is given.
- [x] AC19: only the front shows until "Show answer". "Got it" and "Missed it" appear only after that.
- [x] AC20: after each answer the new box is saved, and reloading the deck page shows it.
- [x] AC21: progress shows as `n / N`. The end summary shows the right and wrong counts, and "Study again" starts a new session.
- [x] The Study button from ticket 03 now opens this page when the deck has cards.
- [x] All database access stays in server code. The client component only calls the server action.

## Comments

- Done on branch `ticket-4`. 32 tests pass in total; the 13 Leitner tests include the brief's four required ones. The red tests were committed before the implementation (`e9104f7`, then `cf797ce`).
- `recordAnswer` was checked against the real database with a throwaway integration test (not committed): box 1→2, 5 stays 5, 3→1, `last_reviewed_at` stamped, a card from another deck is rejected, and the next session puts the just-missed card first.
- Saving an answer is race-safe: the update only applies if the box is unchanged since it was read, and 0 rows updated means the card was changed or deleted in between.
- Smoke-tested on the dev server: with cards in boxes 3, 1 and 2, the first card shown is the box-1 card; the back is hidden before "Show answer"; progress shows `1 / 3`; an empty deck shows a message.
- The full click-through (reveal, answer, summary, "Study again") was checked by code review, not by hand in a browser, for lack of time.
