# Spec: StudySprint MVP

Status: ready-for-agent

## Problem and Users

StudySprint is for students and self-learners who are revising for exams or memorising facts (vocabulary, definitions, formulas), usually in short bursts on a laptop or phone. They need to memorise question/answer pairs, but going through every card every time wastes effort on cards they already know, and most flashcard tools make them sign up first. They need a tiny, no-login app where they can group cards into decks and study them so that the cards they keep getting wrong come up first and most often.

## Solution

StudySprint is a no-login web app. Anyone opening it sees a shared list of **decks**. Each deck holds **cards** with a **front** (the question) and a **back** (the answer). Studying a deck starts a **session** of up to 10 cards chosen with Leitner **boxes**:

- every card starts in box 1
- "Got it" moves the card up one box, to a maximum of 5
- "Missed it" sends it back to box 1
- a session takes the cards in the lowest boxes first

Cards in high boxes therefore come up less often. Progress is saved after every answer. The exact rules are in the Leitner Rules section below.

## Leitner Rules

These rules are the source of truth for the study module and its tests.

1. **Boxes:** every card is in exactly one box, numbered 1 to 5. Box 1 means "least known" and box 5 means "best known".
2. **New cards** start in box 1 and are marked as never studied.
3. **Right answer ("Got it"):** the card moves up one box, so the new box is `min(box + 1, 5)`. A card in box 5 stays in box 5.
4. **Wrong answer ("Missed it"):** the card goes back to box 1, whatever box it was in.
5. **After every answer,** the new box and the time of the answer (`last_reviewed_at`) are saved straight away.
6. **Session order:** the deck's cards are sorted by:
   1. box, lowest first
   2. within the same box, never-studied cards first
   3. then studied cards, the one studied longest ago (oldest `last_reviewed_at`) first
7. **Session size:** a session is the first 10 cards in that order. A deck with 10 or fewer cards is studied in full, and an empty deck cannot be studied.
8. **No time-based scheduling:** there are no due dates. A card's box only decides whether it is picked and in what order.
9. **Worked examples:**
   - A card in box 2 answered right moves to box 3.
   - A card in box 5 answered right stays in box 5.
   - A card in box 4 answered wrong moves to box 1.
   - Given cards in boxes 3, 1 and 2, the session order is box 1, then box 2, then box 3.

## User Stories

1. As a student, I want to see a list of all decks on the home page, so that I can pick what to study.
2. As a student, I want to see how many cards each deck has, so that I know how big it is before opening it.
3. As a student, I want to create a deck by typing a name, so that I can group related cards.
4. As a student, I want an error if I submit an empty or whitespace-only deck name, so that I don't create unnamed decks.
5. As a student, I want an error if a deck name is longer than 100 characters, so that names stay readable.
6. As a student, I want my new deck to appear in the list immediately, so that I know it was created.
7. As a student, I want to open a deck and see all its cards, so that I can review what's in it.
8. As a student, I want each card in the list to show its front, back, and current box, so that I can see my progress per card.
9. As a student, I want to add a card with a front and a back, so that I can build up the deck.
10. As a student, I want an error if the front or back is empty or whitespace-only, so that every card has a question and an answer.
11. As a student, I want an error if the front or back is longer than 200 characters, so that cards stay short enough to study.
12. As a student, I want my form input kept when validation fails, so that I don't have to retype it.
13. As a student, I want new cards to start in box 1, so that they are studied soon.
14. As a student, I want to delete a card, so that I can remove mistakes or cards I no longer need.
15. As a student, I want the Study button disabled on an empty deck, so that I can't start a session with nothing in it.
16. As a student, I want to start a study session from a deck page, so that I can practise that deck.
17. As a student, I want a session to contain at most 10 cards, so that sessions are short and focused.
18. As a student, I want a deck with fewer than 10 cards to be studied in full, so that small decks still work.
19. As a student, I want cards in lower boxes to be chosen first, so that I practise what I know least.
20. As a student, I want never-studied cards to come before already-studied cards in the same box, so that new cards get seen.
21. As a student, I want the card I studied longest ago to come first within a box, so that cards rotate fairly.
22. As a student, I want to see only the front of a card first, so that I can try to recall the answer.
23. As a student, I want to click "Show answer" to see the back, so that I can check myself.
24. As a student, I want to mark "Got it" or "Missed it" after seeing the answer, so that I grade myself honestly.
25. As a student, I want "Got it" to move the card up one box, so that known cards come up less often.
26. As a student, I want a card already in box 5 to stay in box 5 on "Got it", so that boxes have a clear maximum.
27. As a student, I want "Missed it" to send the card back to box 1, so that forgotten cards come back quickly.
28. As a student, I want each answer saved right away, so that closing the tab mid-session doesn't lose progress.
29. As a student, I want to see progress such as "3 / 10" during a session, so that I know how far along I am.
30. As a student, I want a summary of correct and wrong answers at the end of a session, so that I know how I did.
31. As a student, I want a "Study again" button on the summary, so that I can start a new session using my updated boxes.
32. As a student, I want to get back to the deck page from a session, so that I can add or fix cards.
33. As a student on a phone, I want the pages to be usable on a small screen, so that I can study anywhere.

## Acceptance Criteria

Each criterion can be checked by a test or by hand. Error messages must match exactly.

**Decks**
- AC1: Submitting a deck with an empty or whitespace-only name shows `Name is required`, and no deck is created.
- AC2: Submitting a deck name of 101 characters (after trimming) shows `Name must be 100 characters or less`, and no deck is created. A 100-character name is accepted.
- AC3: Submitting a valid name adds the deck to the home page list, with a card count of 0, without a manual page refresh.
- AC4: The deck name is saved trimmed: `"  Spanish  "` is saved as `"Spanish"`.

**Cards**
- AC5: Saving a card with an empty or whitespace-only front shows `Front is required` next to the front field, and no card is saved.
- AC6: Saving a card with an empty or whitespace-only back shows `Back is required` next to the back field, and no card is saved.
- AC7: Saving a card whose front is 201 characters shows `Front must be 200 characters or less`. A 200-character front is accepted.
- AC8: Saving a card whose back is 201 characters shows `Back must be 200 characters or less`. A 200-character back is accepted.
- AC9: When validation fails, the typed front and back stay in the form.
- AC10: A valid card appears in the deck's card list in box 1, and the deck's card count on the home page goes up by 1.
- AC11: Deleting a card removes it from the deck's card list.

**Study (Leitner rules)**
- AC12: A card in box 2 answered "Got it" moves to box 3.
- AC13: A card in box 5 answered "Got it" stays in box 5.
- AC14: A card in box 4 answered "Missed it" moves to box 1.
- AC15: Given cards in boxes 3, 1 and 2, the first card in the session is the box-1 card, then box 2, then box 3.
- AC16: Within the same box, a never-studied card comes before a studied one, and among studied cards the one studied longest ago comes first.
- AC17: A deck with 15 cards gives a session of exactly 10 cards, taken from the lowest boxes. A deck with 4 cards gives a session of all 4.
- AC18: On a deck with no cards, the Study button is disabled.
- AC19: In a session, only the front is visible until "Show answer" is clicked. "Got it" and "Missed it" appear only after the answer is shown.
- AC20: After each answer, the card's new box is saved: reloading the deck page shows the updated box.
- AC21: Progress is shown as `n / N` (for example `3 / 10`). After the last card, a summary shows the number correct and wrong, plus a "Study again" button that starts a new session.
- AC22: Every page is usable at 375px width without horizontal scrolling.

## Implementation Decisions

**Data and access**
- One shared dataset for everyone. No users, accounts, or per-browser identifiers.
- All database access happens in server code (server components and server actions) using the Supabase secret key from the environment. The browser never gets a Supabase client or key.
- Row Level Security is enabled on all tables with no policies, so the public anon key cannot read or write anything.

**Schema**, one SQL file kept in the repo and applied by hand in the Supabase SQL editor:
| Table | Column | Type and constraints |
|---|---|---|
| `decks` | `id` | uuid, primary key, default `gen_random_uuid()` |
| | `name` | text, not null, CHECK `char_length(name) between 1 and 100` |
| | `created_at` | timestamptz, not null, default `now()` |
| `cards` | `id` | uuid, primary key, default `gen_random_uuid()` |
| | `deck_id` | uuid, not null, FK to `decks(id)` `on delete cascade` |
| | `front` | text, not null, CHECK `char_length(front) between 1 and 200` |
| | `back` | text, not null, CHECK `char_length(back) between 1 and 200` |
| | `box` | int, not null, default 1, CHECK `box between 1 and 5` |
| | `last_reviewed_at` | timestamptz, nullable (null means never studied) |
| | `created_at` | timestamptz, not null, default `now()` |

- An index on `cards(deck_id)` speeds up loading a deck's cards and the per-deck card counts.
- No review-history table.
- The database CHECKs repeat the server validation as a safety net. The app's validation module is still the source of the user-facing error messages.

**Study module** (pure, no I/O):
- `nextBox(box, correct)` returns the new box: `min(box + 1, 5)` when correct, `1` when wrong.
- `buildSession(cards)` returns the cards for one session:
  - sort by box ascending
  - within a box, put cards with no `last_reviewed_at` first, then oldest `last_reviewed_at` first
  - take the first `SESSION_SIZE` cards (constant, 10)
  - the input is not mutated
- There are no due dates or time-based scheduling. The box affects only selection and order.

**Validation module** (pure, no I/O):
- `validateDeckInput(raw)`: trims the name. It is required and at most 100 characters.
- `validateCardInput(raw)`: trims the front and back. Both are required and at most 200 characters each.
- Both return either a cleaned value or field-level error messages, so the form can show them next to the right input.
- The exact error messages are the ones in AC1, AC2 and AC5–AC8.
- Length is checked after trimming.

**Server actions** (thin adapters, no business logic of their own):
- Create deck: validate, insert, revalidate the deck list.
- Add card: validate, insert into the given deck, revalidate the deck page.
- Delete card: delete by id, revalidate the deck page.
- Record answer: given a card id and correct/wrong, load the card's current box, compute `nextBox`, save the new box and `last_reviewed_at = now()`.
- Invalid input never reaches the database. Errors come back to the form.

**Pages**:
- Home: the deck list with names and card counts, plus a create-deck form.
- Deck page: the card list (front, back, box, delete), an add-card form, and a Study button that is disabled when the deck has no cards.
- Study page:
  - loads the deck's cards on the server and runs `buildSession`
  - a client component then steps through the session (front, then "Show answer", then "Got it" / "Missed it")
  - it calls the record-answer action on each answer and shows "n / N" progress
  - it ends with a correct/wrong summary and a "Study again" button that reloads the page, so a fresh session is built from the updated boxes
- Styling is plain Tailwind and responsive. No component library.

**Packages**: the `create-next-app` scaffold (Next.js App Router, TypeScript, Tailwind, ESLint), plus `@supabase/supabase-js` and `vitest`. No other packages without asking first.

**Deployment**: Vercel. The Supabase URL and secret key are set by hand as Vercel environment variables. No `.env` files are committed.

## Testing Decisions

- Tests check external behaviour through each module's public functions: given these inputs, expect this output. They never check internal helpers or how the work is done.
- Tests are written first (red, then green) with Vitest.
- **Required minimum (from the assignment brief).** Each of these must exist as its own named test:
  1. Correct answer: a card in box 2 answered correctly moves to box 3 (AC12).
  2. Top box: a card in box 5 answered correctly stays in box 5 (AC13).
  3. Wrong answer: a card in box 4 answered wrong goes to box 1 (AC14).
  4. Study order: given cards in boxes 3, 1, 2, the first session card is the box-1 card (AC15).
  5. Validation: a card with an empty front is rejected with `Front is required` (AC5).
  6. Validation: a card with a 201-character back is rejected with `Back must be 200 characters or less` (AC8).
- **Study module tests:**
  - `nextBox`: 1→2, 4→5, 5 stays 5 when correct, any box→1 when wrong.
  - `buildSession`:
    - an empty deck gives an empty session
    - fewer than 10 cards returns them all
    - more than 10 returns exactly 10, chosen from the lowest boxes
    - box ascending order
    - never-reviewed cards before reviewed ones in the same box
    - oldest `last_reviewed_at` first
    - the input array is not mutated
- **Validation module tests:**
  - missing, empty and whitespace-only values are rejected
  - exactly 100 (deck) or 200 (card) characters is accepted, one more is rejected
  - surrounding whitespace is trimmed before the length check and in the returned value
  - each error is attached to the right field
- **Not tested:** server actions, Supabase queries, React components, and end-to-end flows. Server actions are kept trivial so that review covers them.
- **Prior art:** none, because this is the first code in the repo. These tests set the pattern.

## Out of Scope

- Login, accounts, per-user or per-browser data, private decks, and sharing decks between users. (Everyone sees the same decks only because there are no users, not as a sharing feature.)
- Editing cards, renaming decks, and deleting decks. (Deleting a deck is a stretch goal. Deleting a card stays in scope, and is the first thing to cut if time runs short.)
- Due-date or interval scheduling, a reset-progress button, and review history.
- Statistics pages, charts, streaks, and reminders. (The end-of-session "correct / wrong" summary is a message on the study page, not a statistics page.)
- Typed answers or answer matching.
- Search, tags, import/export, images or rich text on cards.
- Dark mode and keyboard shortcuts. (A simple CSS flip to reveal the answer is in scope for the UI polish ticket. Anything fancier is not.)
- Database integration tests, component tests, and E2E tests.
- The Supabase CLI and migration tooling.
- AI features, and any paid service or API key other than Supabase.

## Further Notes

- This is a 2-hour assignment. Keep files under ~200 lines and prefer the simplest working version.
- Because the dataset is shared, two people studying the same deck overwrite each other's box progress. This is accepted for the MVP.
- Deleting a card and adding it again resets it to box 1. This is accepted because editing is out of scope.
- Changed from the first draft: studying every card in every session would make boxes affect only order, not frequency. That defeats the point of Leitner, so sessions are capped at 10 cards taken from the lowest boxes first.
