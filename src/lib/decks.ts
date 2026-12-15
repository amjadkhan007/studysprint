import "server-only";
import { getSupabase } from "./supabase";

export type DeckSummary = { id: string; name: string; cardCount: number };

type DeckRow = { id: string; name: string; cards: { count: number }[] };

/** All decks, newest first, each with its number of cards. */
export async function listDecks(): Promise<DeckSummary[]> {
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, cards(count)")
    .order("created_at", { ascending: false })
    .returns<DeckRow[]>();

  if (error) throw new Error(`Could not load decks: ${error.message}`);

  return data.map((deck) => ({
    id: deck.id,
    name: deck.name,
    cardCount: deck.cards[0]?.count ?? 0,
  }));
}

/** Inserts a deck. `name` must already be validated. */
export async function createDeck(name: string): Promise<void> {
  const { error } = await getSupabase().from("decks").insert({ name });
  if (error) throw new Error(`Could not create deck: ${error.message}`);
}
