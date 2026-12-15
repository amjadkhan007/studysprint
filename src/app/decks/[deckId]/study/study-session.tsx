"use client";

import { startTransition, useState, useTransition } from "react";
import Link from "next/link";
import { BoxMeter } from "../../../box-meter";
import { ui } from "../../../ui";
import { recordAnswerAction } from "./actions";
import { FlipCard } from "./flip-card";

export type SessionCard = { id: string; front: string; back: string; box: number };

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
    <section className="flex flex-col gap-5" aria-label="Study session">
      <div className="flex items-center justify-between">
        <span aria-live="polite" className="text-sm font-semibold text-pencil">
          {index + 1} / {session.length}
        </span>
        <BoxMeter box={card.box} />
      </div>

      <FlipCard key={card.id} front={card.front} back={card.back} revealed={revealed} />

      {error && (
        <p role="alert" className={ui.error}>
          {error}
        </p>
      )}

      {revealed ? (
        <div className="grid grid-cols-2 gap-3">
          <button type="button" disabled={saving} onClick={() => answer(false)} className={`${ui.secondaryButton} min-h-12`}>
            Missed it
          </button>
          <button type="button" disabled={saving} onClick={() => answer(true)} className={`${ui.primaryButton} min-h-12`}>
            Got it
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => setRevealed(true)} className={`${ui.primaryButton} min-h-12`}>
          Show answer
        </button>
      )}
    </section>
  );
}

function Summary({ deckId, correct, wrong }: { deckId: string; correct: number; wrong: number }) {
  return (
    <section className="flex flex-col items-start gap-5" aria-live="polite">
      <h2 className="text-3xl font-bold tracking-tight">Session done</h2>
      <p className="text-lg">
        {correct} right, {wrong} missed.{" "}
        <span className={ui.muted}>
          {wrong > 0 ? "The ones you missed are back in box 1 and come first next time." : "Every card moved up a box."}
        </span>
      </p>
      <div className="flex flex-wrap gap-3">
        {/* A full reload builds a fresh session from the updated boxes. */}
        <button type="button" onClick={() => window.location.reload()} className={ui.primaryButton}>
          Study again
        </button>
        <Link href={`/decks/${deckId}`} className={ui.secondaryButton}>
          Back to deck
        </Link>
      </div>
    </section>
  );
}
