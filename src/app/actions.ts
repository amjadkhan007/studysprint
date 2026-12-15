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
  const raw = formData.get("name");
  const typed = typeof raw === "string" ? raw : "";

  const result = validateDeckInput({ name: raw });
  if (!result.ok) return { name: typed, error: result.errors.name };

  try {
    await createDeck(result.value.name);
  } catch (err) {
    console.error(err);
    return { name: typed, error: "Could not save the deck. Please try again." };
  }

  revalidatePath("/");
  return { name: "" };
}
