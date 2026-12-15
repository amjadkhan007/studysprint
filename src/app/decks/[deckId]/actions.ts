"use server";

import { revalidatePath } from "next/cache";
import { createCard, deleteCard } from "@/lib/cards";
import { isUuid } from "@/lib/format";
import { validateCardInput, type CardInput, type FieldErrors } from "@/lib/validation";

export type AddCardState = {
  /** What to show in the inputs after the action: what was typed on error, empty on success. */
  front: string;
  back: string;
  errors?: FieldErrors<CardInput>;
  formError?: string;
};

function refreshDeck(deckId: string) {
  revalidatePath(`/decks/${deckId}`);
  revalidatePath("/"); // card counts on the home page
}

export async function addCardAction(
  deckId: string,
  _prev: AddCardState,
  formData: FormData,
): Promise<AddCardState> {
  const submittedFront = formData.get("front");
  const submittedBack = formData.get("back");
  const asTyped = {
    front: typeof submittedFront === "string" ? submittedFront : "",
    back: typeof submittedBack === "string" ? submittedBack : "",
  };

  const result = validateCardInput({ front: submittedFront, back: submittedBack });
  if (!result.ok) return { ...asTyped, errors: result.errors };
  if (!isUuid(deckId)) return { ...asTyped, formError: "This deck doesn't exist." };

  try {
    await createCard(deckId, result.value);
  } catch (err) {
    console.error(err);
    return { ...asTyped, formError: "Could not save the card. Please try again." };
  }

  refreshDeck(deckId);
  return { front: "", back: "" };
}

export async function deleteCardAction(deckId: string, cardId: string): Promise<void> {
  // Server actions are public endpoints: ignore malformed ids rather than erroring.
  if (!isUuid(deckId) || !isUuid(cardId)) return;
  await deleteCard(deckId, cardId);
  refreshDeck(deckId);
}
