"use client";

import { startTransition, useState, useTransition } from "react";
import Link from "next/link";
import { recordAnswerAction } from "./actions";

export type SessionCard = { id: string; front: string; back: string; box: number };

const button = "rounded px-4 py-3 font-medium disabled:opacity-50";

export function StudySession({ deckId, cards }: { deckId: string; cards: SessionCard[] }) {
  // Freeze the session when it starts, so a re-render can't reorder it mid-way.
  const [session] = useState(cards);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState({ correct: 0, wrong: 0 });
  const [error, setError] = useState<string | null>(null);
  const [saving, startSaving] = useTransition();

  if (index >= session.length) {
    return <Summary deckId={deckId} correct={score.correct} wrong={score.wrong} />;
  }

  const card = session[index];

  function answer(correct: boolean) {
    setError(null);
    startSaving(async () => {
      // Save before moving on, so closing the tab never loses an answer.
      const result = await recordAnswerAction(deckId, card.id, correct);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      // Updates after an await need their own transition (React 19).
      startTransition(() => {
        setScore((s) => (correct ? { ...s, correct: s.correct + 1 } : { ...s, wrong: s.wrong + 1 }));
        setRevealed(false);
        setIndex((i) => i + 1);
      });
    });
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between text-sm text-zinc-500">
        <span aria-live="polite">
          {index + 1} / {session.length}
        </span>
        <span>Box {card.box}</span>
      </div>

      <div className="flex min-h-48 flex-col justify-center gap-4 rounded border border-zinc-200 p-6 text-center">
        <p className="break-words text-xl font-medium">{card.front}</p>
        {revealed && <p className="break-words border-t border-zinc-200 pt-4 text-lg text-zinc-700">{card.back}</p>}
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}

      {revealed ? (
        <div className="grid grid-cols-2 gap-3">
          <button type="button" disabled={saving} onClick={() => answer(false)} className={`${button} border border-zinc-300`}>
            Missed it
          </button>
          <button type="button" disabled={saving} onClick={() => answer(true)} className={`${button} bg-zinc-900 text-white`}>
            Got it
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => setRevealed(true)} className={`${button} bg-zinc-900 text-white`}>
          Show answer
        </button>
      )}
    </section>
  );
}

function Summary({ deckId, correct, wrong }: { deckId: string; correct: number; wrong: number }) {
  return (
    <section className="flex flex-col items-start gap-4">
      <h2 className="text-xl font-semibold">Session complete</h2>
      <p className="text-zinc-700">
        {correct} correct, {wrong} wrong
      </p>
      <div className="flex gap-3">
        {/* A full reload builds a fresh session from the updated boxes. */}
        <button type="button" onClick={() => window.location.reload()} className={`${button} bg-zinc-900 text-white`}>
          Study again
        </button>
        <Link href={`/decks/${deckId}`} className={`${button} border border-zinc-300`}>
          Back to deck
        </Link>
      </div>
    </section>
  );
}
