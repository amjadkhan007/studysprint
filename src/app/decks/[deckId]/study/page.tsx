import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeckWithCards } from "@/lib/cards";
import { buildSession } from "@/lib/leitner";
import { ui } from "../../../ui";
import { StudySession, type SessionCard } from "./study-session";

export default function StudyPage({ params }: PageProps<"/decks/[deckId]/study">) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-6 px-4 pb-16 pt-6">
      {/* Route params are request-time data under Cache Components, so read them inside Suspense. */}
      <Suspense fallback={<p className={ui.muted}>Loading session…</p>}>
        {params.then(({ deckId }) => (
          <Session deckId={deckId} />
        ))}
      </Suspense>
    </main>
  );
}

async function Session({ deckId }: { deckId: string }) {
  const deck = await getDeckWithCards(deckId);
  if (!deck) notFound();

  // Only what the browser needs for this session.
  const cards: SessionCard[] = buildSession(deck.cards).map(({ id, front, back, box }) => ({ id, front, back, box }));

  return (
    <>
      <header className="flex flex-col gap-1">
        <Link href={`/decks/${deck.id}`} className={ui.backLink}>
          Back to {deck.name}
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">Studying {deck.name}</h1>
      </header>
      {cards.length === 0 ? (
        <p className={ui.muted}>This deck has no cards yet. Add some on the deck page, then come back to study.</p>
      ) : (
        <StudySession deckId={deck.id} cards={cards} />
      )}
    </>
  );
}
