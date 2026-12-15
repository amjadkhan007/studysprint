/** "1 card", "0 cards", "12 cards". */
export function cardCountLabel(count: number): string {
  return `${count} ${count === 1 ? "card" : "cards"}`;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Deck and card ids are uuids. Checking the shape first turns a malformed id
 * (e.g. from a hand-edited URL) into "not found" instead of a Postgres
 * "invalid input syntax for type uuid" error.
 */
export function isUuid(value: string): boolean {
  return UUID.test(value);
}
