"use client";

import { useActionState } from "react";
import { addCardAction, type AddCardState } from "./actions";

const initialState: AddCardState = { front: "", back: "" };

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    addCardAction.bind(null, deckId),
    initialState,
  );

  return (
    <form action={formAction} noValidate className="flex flex-col gap-3 rounded border border-zinc-200 p-4">
      <h2 className="font-semibold">Add a card</h2>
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
        <p role="alert" className="text-sm text-red-700">
          {state.formError}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="self-start rounded bg-zinc-900 px-4 py-2 text-white disabled:opacity-50"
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
      <label htmlFor={props.id} className="text-sm font-medium">
        {props.label}
      </label>
      <textarea
        id={props.id}
        name={props.name}
        rows={2}
        defaultValue={props.defaultValue}
        aria-invalid={props.error ? true : undefined}
        aria-describedby={props.error ? errorId : undefined}
        className="rounded border border-zinc-300 px-3 py-2"
      />
      {props.error && (
        <p id={errorId} role="alert" className="text-sm text-red-700">
          {props.error}
        </p>
      )}
    </div>
  );
}
