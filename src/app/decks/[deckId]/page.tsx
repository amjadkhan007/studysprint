import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeckWithCards, type Card } from "@/lib/cards";
import { cardCountLabel } from "@/lib/format";
import { deleteCardAction } from "./actions";
import { AddCardForm } from "./add-card-form";

export default function DeckPage({ params }: PageProps<"/decks/[deckId]">) {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-10">
      <Link href="/" className="text-sm text-zinc-600 hover:underline">
        ← All decks
      </Link>
      {/* Route params are request-time data under Cache Components, so read them inside Suspense. */}
      <Suspense fallback={<p className="text-zinc-500">Loading deck…</p>}>
        {params.then(({ deckId }) => (
          <DeckContent deckId={deckId} />
        ))}
      </Suspense>
    </main>
  );
}

async function DeckContent({ deckId }: { deckId: string }) {
  const deck = await getDeckWithCards(deckId);
  if (!deck) notFound();

  const count = deck.cards.length;
  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="break-words text-2xl font-semibold">{deck.name}</h1>
          <p className="text-sm text-zinc-500">{cardCountLabel(count)}</p>
        </div>
        <StudyButton deckId={deck.id} hasCards={count > 0} />
      </header>

      <AddCardForm deckId={deck.id} />

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Cards</h2>
        {count === 0 ? (
          <p className="text-zinc-500">No cards yet. Add your first one above.</p>
        ) : (
          <ul className="flex flex-col divide-y divide-zinc-200 rounded border border-zinc-200">
            {deck.cards.map((card) => (
              <CardItem key={card.id} deckId={deck.id} card={card} />
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

function StudyButton({ deckId, hasCards }: { deckId: string; hasCards: boolean }) {
  const className = "rounded bg-zinc-900 px-4 py-2 text-white";
  if (!hasCards) {
    return (
      <button type="button" disabled title="Add a card to start studying" className={`${className} opacity-50`}>
        Study
      </button>
    );
  }
  return (
    <Link href={`/decks/${deckId}/study`} className={className}>
      Study
    </Link>
  );
}

function CardItem({ deckId, card }: { deckId: string; card: Card }) {
  return (
    <li className="flex items-start justify-between gap-4 px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="break-words font-medium">{card.front}</p>
        <p className="break-words text-zinc-600">{card.back}</p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-2">
        <span className="text-xs text-zinc-500">Box {card.box}</span>
        <form action={deleteCardAction.bind(null, deckId, card.id)}>
          <button type="submit" className="text-sm text-red-700 hover:underline" aria-label={`Delete card: ${card.front}`}>
            Delete
          </button>
        </form>
      </div>
    </li>
  );
}
