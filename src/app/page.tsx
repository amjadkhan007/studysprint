import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/lib/decks";
import { CreateDeckForm } from "./create-deck-form";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 py-10">
      <header>
        <h1 className="text-3xl font-semibold">StudySprint</h1>
        <p className="text-zinc-600">Flashcards with Leitner boxes.</p>
      </header>

      <CreateDeckForm />

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Decks</h2>
        <Suspense fallback={<p className="text-zinc-500">Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}

async function DeckList() {
  // Render per request: the deck list must never be frozen at build time.
  await connection();
  const decks = await listDecks();

  if (decks.length === 0) {
    return <p className="text-zinc-500">No decks yet. Create your first one above.</p>;
  }

  return (
    <ul className="flex flex-col divide-y divide-zinc-200 rounded border border-zinc-200">
      {decks.map((deck) => (
        <li key={deck.id} className="flex items-center justify-between gap-4 px-4 py-3">
          <Link href={`/decks/${deck.id}`} className="break-words font-medium hover:underline">
            {deck.name}
          </Link>
          <span className="shrink-0 text-sm text-zinc-500">
            {deck.cardCount} {deck.cardCount === 1 ? "card" : "cards"}
          </span>
        </li>
      ))}
    </ul>
  );
}
