import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeckWithCards, type Card } from "@/lib/cards";
import { cardCountLabel } from "@/lib/format";
import { BoxMeter } from "../../box-meter";
import { ui } from "../../ui";
import { deleteCardAction } from "./actions";
import { AddCardForm } from "./add-card-form";

export default function DeckPage({ params }: PageProps<"/decks/[deckId]">) {
  return (
    <main className={ui.page}>
      <Link href="/" className={ui.backLink}>
        Back to all decks
      </Link>
      {/* Route params are request-time data under Cache Components, so read them inside Suspense. */}
      <Suspense fallback={<p className={ui.muted}>Loading deck…</p>}>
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
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="break-words text-4xl font-bold tracking-tight">{deck.name}</h1>
          <p className={`mt-1 ${ui.muted}`}>{cardCountLabel(count)}</p>
        </div>
        <StudyButton deckId={deck.id} hasCards={count > 0} />
      </header>

      <AddCardForm deckId={deck.id} />

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-bold">Cards</h2>
        {count === 0 ? (
          <p className={ui.muted}>No cards yet. Add a question and its answer above.</p>
        ) : (
          <ul className="flex flex-col border-t border-rule">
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
  if (!hasCards) {
    return (
      <div className="flex flex-col items-start gap-1 sm:items-end">
        <button type="button" disabled className={ui.primaryButton}>
          Study
        </button>
        <span className="text-xs text-pencil">Add a card to start studying</span>
      </div>
    );
  }
  return (
    <Link href={`/decks/${deckId}/study`} className={ui.primaryButton}>
      Study
    </Link>
  );
}

function CardItem({ deckId, card }: { deckId: string; card: Card }) {
  return (
    <li className="flex items-start justify-between gap-4 border-b border-rule py-4">
      <div className="min-w-0 flex-1">
        <p className="break-words font-semibold">{card.front}</p>
        <p className={`break-words ${ui.muted}`}>{card.back}</p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-2">
        <BoxMeter box={card.box} />
        <form action={deleteCardAction.bind(null, deckId, card.id)}>
          <button
            type="submit"
            className="text-sm text-pencil underline-offset-4 hover:text-margin hover:underline"
            aria-label={`Delete card: ${card.front}`}
          >
            Delete
          </button>
        </form>
      </div>
    </li>
  );
}
