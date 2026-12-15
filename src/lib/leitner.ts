// Leitner rules from the PRD (.scratch/studysprint/spec.md, "Leitner Rules").
// Pure functions with no I/O: the only place these rules live.

export const MIN_BOX = 1;
export const MAX_BOX = 5;
export const SESSION_SIZE = 10;

/** Right answer: up one box, capped at 5. Wrong answer: back to box 1. */
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, MAX_BOX) : MIN_BOX;
}

type Studyable = { box: number; lastReviewedAt: string | null };

/**
 * The cards for one session, in study order:
 * lowest box first; within a box, never-studied cards first, then the card
 * studied longest ago. Takes at most SESSION_SIZE cards. Does not mutate `cards`.
 */
export function buildSession<T extends Studyable>(cards: readonly T[]): T[] {
  return [...cards].sort(studyOrder).slice(0, SESSION_SIZE);
}

function studyOrder(a: Studyable, b: Studyable): number {
  if (a.box !== b.box) return a.box - b.box;
  if (a.lastReviewedAt === b.lastReviewedAt) return 0;
  if (a.lastReviewedAt === null) return -1;
  if (b.lastReviewedAt === null) return 1;
  return Date.parse(a.lastReviewedAt) - Date.parse(b.lastReviewedAt);
}
