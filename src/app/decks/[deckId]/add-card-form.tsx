"use client";

import { useActionState } from "react";
import { ui } from "@/app/ui";
import { addCardAction, type AddCardState } from "./actions";

const initialState: AddCardState = { front: "", back: "" };

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    addCardAction.bind(null, deckId),
    initialState,
  );

  return (
    <form action={formAction} noValidate className="flex flex-col gap-4 rounded-lg border border-rule bg-card p-5">
      <h2 className="text-xl font-bold">Add a card</h2>
      <Field
        id="card-front"
        name="front"
        label="Front (question)"
        defaultValue={state.front}
        error={state.errors?.front}
      />
      <Field
        id="card-back"
        name="back"
        label="Back (answer)"
        defaultValue={state.back}
        error={state.errors?.back}
      />
      {state.formError && (
        <p role="alert" className={ui.error}>
          {state.formError}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className={`self-start ${ui.primaryButton}`}
      >
        {pending ? "Saving…" : "Save card"}
      </button>
    </form>
  );
}

function Field(props: { id: string; name: string; label: string; defaultValue: string; error?: string }) {
  const errorId = `${props.id}-error`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={props.id} className={ui.label}>
        {props.label}
      </label>
      <textarea
        id={props.id}
        name={props.name}
        rows={2}
        defaultValue={props.defaultValue}
        aria-invalid={props.error ? true : undefined}
        aria-describedby={props.error ? errorId : undefined}
        className={`${ui.input} resize-y`}
      />
      {props.error && (
        <p id={errorId} role="alert" className={ui.error}>
          {props.error}
        </p>
      )}
    </div>
  );
}
