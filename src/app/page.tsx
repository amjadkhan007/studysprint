import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/lib/decks";
import { cardCountLabel } from "@/lib/format";
import { CreateDeckForm } from "./create-deck-form";
import { ui } from "./ui";

export default function Home() {
  return (
    <main className={ui.page}>
      <header className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight">Your decks</h1>
        <p className={`max-w-prose ${ui.muted}`}>
          Make a deck, add cards, then study. Cards you get right come back less often; cards you miss
          come back first.
        </p>
      </header>

      <CreateDeckForm />

      <Suspense fallback={<p className={ui.muted}>Loading decks…</p>}>
        <DeckList />
      </Suspense>
    </main>
  );
}

async function DeckList() {
  // Render per request: the deck list must never be frozen at build time.
  await connection();
  const decks = await listDecks();

  if (decks.length === 0) {
    return <p className={ui.muted}>No decks yet. Name your first one above to get started.</p>;
  }

  return (
    <ul className="flex flex-col border-t border-rule">
      {decks.map((deck) => (
        <li key={deck.id} className="border-b border-rule">
          <Link
            href={`/decks/${deck.id}`}
            className="flex items-baseline justify-between gap-4 py-4 hover:text-accent"
          >
            <span className="min-w-0 break-words text-lg font-semibold">{deck.name}</span>
            <span className={`shrink-0 text-sm ${ui.muted}`}>{cardCountLabel(deck.cardCount)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
