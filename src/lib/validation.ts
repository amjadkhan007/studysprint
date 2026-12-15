/** One error message per invalid field. */
export type FieldErrors<T> = Partial<Record<keyof T, string>>;

export type ValidationResult<T> = { ok: true; value: T } | { ok: false; errors: FieldErrors<T> };

export const DECK_NAME_MAX = 100;
export const CARD_SIDE_MAX = 200;

export type DeckInput = { name: string };
export type CardInput = { front: string; back: string };

/** Trims a required text field. Returns the cleaned value or the error message. */
function checkText(raw: unknown, label: string, max: number) {
  const value = typeof raw === "string" ? raw.trim() : "";
  if (value === "") return { value, error: `${label} is required` };
  if (value.length > max) return { value, error: `${label} must be ${max} characters or less` };
  return { value };
}

export function validateDeckInput(raw: { name?: unknown }): ValidationResult<DeckInput> {
  const name = checkText(raw.name, "Name", DECK_NAME_MAX);
  if (name.error) return { ok: false, errors: { name: name.error } };
  return { ok: true, value: { name: name.value } };
}

export function validateCardInput(raw: { front?: unknown; back?: unknown }): ValidationResult<CardInput> {
  const front = checkText(raw.front, "Front", CARD_SIDE_MAX);
  const back = checkText(raw.back, "Back", CARD_SIDE_MAX);

  if (front.error || back.error) {
    const errors: FieldErrors<CardInput> = {};
    if (front.error) errors.front = front.error;
    if (back.error) errors.back = back.error;
    return { ok: false, errors };
  }
  return { ok: true, value: { front: front.value, back: back.value } };
}
