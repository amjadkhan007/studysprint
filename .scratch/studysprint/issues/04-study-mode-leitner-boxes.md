# 04: Study mode with Leitner boxes

**What to build:** From a deck page, a student clicks Study and gets a session of up to 10 cards, chosen and ordered by the PRD's Leitner Rules.
- For each card they see only the front, click "Show answer" to see the back, then mark "Got it" or "Missed it".
- Each answer moves the card to its new box and is saved straight away.
- A progress counter shows `n / N`.
- After the last card, a summary shows how many were right and wrong, with a "Study again" button (which builds a fresh session from the updated boxes) and a way back to the deck.

The study module (pure functions `nextBox` and `buildSession`, no I/O) is written test-first and is the only place the Leitner rules live. The record-answer server action loads the card's current box, calls `nextBox`, and saves the new box and `last_reviewed_at`.

**Blocked by:** 03 (Deck page: add and delete cards, with validation)

**Status:** ready-for-agent

Spec: `.scratch/studysprint/spec.md` (Leitner Rules, AC12–AC17, AC19–AC21, Study module)

- [ ] Study module tests are written first (red), then pass (green). They include the brief's required tests:
  - [ ] a card in box 2 answered correctly moves to box 3 (AC12)
  - [ ] a card in box 5 answered correctly stays in box 5 (AC13)
  - [ ] a card in box 4 answered wrong goes to box 1 (AC14)
  - [ ] given cards in boxes 3, 1, 2, the first session card is the box-1 card (AC15)
- [ ] AC16: within a box, never-studied cards come first, then the one studied longest ago.
- [ ] AC17: a 15-card deck gives exactly 10 cards from the lowest boxes. A 4-card deck gives all 4. An empty deck gives an empty session.
- [ ] `buildSession` does not change the array it is given.
- [ ] AC19: only the front shows until "Show answer". "Got it" and "Missed it" appear only after that.
- [ ] AC20: after each answer the new box is saved, and reloading the deck page shows it.
- [ ] AC21: progress shows as `n / N`. The end summary shows the right and wrong counts, and "Study again" starts a new session.
- [ ] The Study button from ticket 03 now opens this page when the deck has cards.
- [ ] All database access stays in server code. The client component only calls the server action.
