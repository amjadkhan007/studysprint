"use server";

import { revalidatePath } from "next/cache";
import { createDeck } from "@/lib/decks";
import { validateDeckInput } from "@/lib/validation";

export type CreateDeckState = {
  /** What to show in the input after the action: the typed value on error, empty on success. */
  name: string;
  error?: string;
};

export async function createDeckAction(
  _prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const submittedName = formData.get("name");
  // Echo back exactly what the user typed (untrimmed) so the form keeps it on error.
  const nameAsTyped = typeof submittedName === "string" ? submittedName : "";

  const result = validateDeckInput({ name: submittedName });
  if (!result.ok) return { name: nameAsTyped, error: result.errors.name };

  try {
    await createDeck(result.value.name);
  } catch (err) {
    console.error(err);
    return { name: nameAsTyped, error: "Could not save the deck. Please try again." };
  }

  revalidatePath("/");
  return { name: "" };
}
