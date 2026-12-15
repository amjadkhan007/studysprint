"use server";

import { recordAnswer } from "@/lib/cards";
import { isUuid } from "@/lib/format";

export type AnswerResult = { ok: true; box: number } | { ok: false; error: string };

const CARD_GONE = "This card no longer exists, or was just updated elsewhere. Reload to continue.";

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
  if (typeof correct !== "boolean") return { ok: false, error: "Invalid answer." };
  if (!isUuid(deckId) || !isUuid(cardId)) return { ok: false, error: CARD_GONE };

  try {
    const box = await recordAnswer(deckId, cardId, correct);
    if (box === null) return { ok: false, error: CARD_GONE };
    return { ok: true, box };
  } catch (err) {
    console.error(err);
    return { ok: false, error: "Could not save your answer. Please try again." };
  }
}
