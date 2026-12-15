import "server-only";
import { isUuid } from "./format";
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
