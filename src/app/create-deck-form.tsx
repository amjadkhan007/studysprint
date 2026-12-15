"use client";

import { useActionState } from "react";
import { createDeckAction, type CreateDeckState } from "./actions";
import { ui } from "@/app/ui";

const initialState: CreateDeckState = { name: "" };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeckAction, initialState);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-2">
      <label htmlFor="deck-name" className={ui.label}>
        New deck
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="deck-name"
          name="name"
          placeholder="e.g. Spanish verbs"
          defaultValue={state.name}
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "deck-name-error" : undefined}
          className={`${ui.input} sm:flex-1`}
        />
        <button type="submit" disabled={pending} className={ui.primaryButton}>
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {state.error && (
        <p id="deck-name-error" role="alert" className={ui.error}>
          {state.error}
        </p>
      )}
    </form>
  );
}
