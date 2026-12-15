"use server";

import { recordAnswer } from "@/lib/cards";
import { isUuid } from "@/lib/format";

export type AnswerResult = { ok: true; box: number } | { ok: false; error: string };

/**
 * Saves one answer straight away. Deliberately doesn't revalidate the study
 * page: a refresh mid-session would rebuild (and reorder) the session. The deck
 * page reads fresh data on every visit, so it shows the new boxes anyway.
 */
export async function recordAnswerAction(
  deckId: string,
  cardId: string,
  correct: boolean,
): Promise<AnswerResult> {
  // Server actions are public endpoints: check what the client sent.
  if (!isUuid(deckId) || !isUuid(cardId) || typeof correct !== "boolean") {
    return { ok: false, error: "This card no longer exists." };
  }

  try {
    const box = await recordAnswer(deckId, cardId, correct);
    if (box === null) return { ok: false, error: "This card no longer exists." };
    return { ok: true, box };
  } catch (err) {
    console.error(err);
    return { ok: false, error: "Could not save your answer. Please try again." };
  }
}
