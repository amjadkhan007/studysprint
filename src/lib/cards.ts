import "server-only";
import { isUuid } from "./format";
import { nextBox } from "./leitner";
import { getSupabase } from "./supabase";
import type { CardInput } from "./validation";

export type Card = {
  id: string;
  front: string;
  back: string;
  box: number;
  /** ISO timestamp, or null if the card has never been studied. */
  lastReviewedAt: string | null;
};

export type DeckWithCards = { id: string; name: string; cards: Card[] };

type CardRow = { id: string; front: string; back: string; box: number; last_reviewed_at: string | null };
type DeckRow = { id: string; name: string; cards: CardRow[] };

/** A deck and its cards (newest first), or null if no such deck exists. */
export async function getDeckWithCards(deckId: string): Promise<DeckWithCards | null> {
  if (!isUuid(deckId)) return null;

  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, cards(id, front, back, box, last_reviewed_at)")
    .eq("id", deckId)
    .order("created_at", { referencedTable: "cards", ascending: false })
    .maybeSingle<DeckRow>();

  if (error) throw new Error(`Could not load deck: ${error.message}`);
  if (!data) return null;

  return {
    id: data.id,
    name: data.name,
    cards: data.cards.map((c) => ({
      id: c.id,
      front: c.front,
      back: c.back,
      box: c.box,
      lastReviewedAt: c.last_reviewed_at,
    })),
  };
}

/** Inserts a validated card. The database default puts it in box 1. */
export async function createCard(deckId: string, card: CardInput): Promise<void> {
  const { error } = await getSupabase()
    .from("cards")
    .insert({ deck_id: deckId, front: card.front, back: card.back });
  if (error) throw new Error(`Could not create card: ${error.message}`);
}

/** Deletes one card, only if it belongs to the given deck. */
export async function deleteCard(deckId: string, cardId: string): Promise<void> {
  const { error } = await getSupabase().from("cards").delete().eq("id", cardId).eq("deck_id", deckId);
  if (error) throw new Error(`Could not delete card: ${error.message}`);
}

/**
 * Applies one answer to a card: moves it with the Leitner rules and stamps
 * last_reviewed_at. Returns the new box, or null if the card isn't in that deck (or changed meanwhile).
 */
export async function recordAnswer(deckId: string, cardId: string, correct: boolean): Promise<number | null> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from("cards")
    .select("box")
    .eq("id", cardId)
    .eq("deck_id", deckId)
    .maybeSingle<{ box: number }>();
  if (error) throw new Error(`Could not load card: ${error.message}`);
  if (!data) return null;

  const box = nextBox(data.box, correct);
  // Only update if the box is still what we read, so two answers in flight at
  // once can't both apply on top of the same starting box. 0 rows updated means
  // the card changed or was deleted in between.
  const update = await supabase
    .from("cards")
    .update({ box, last_reviewed_at: new Date().toISOString() })
    .eq("id", cardId)
    .eq("deck_id", deckId)
    .eq("box", data.box)
    .select("id");
  if (update.error) throw new Error(`Could not save answer: ${update.error.message}`);
  if (update.data.length === 0) return null;
  return box;
}
