import Link from "next/link";
import { ui } from "../../ui";

export default function DeckNotFound() {
  return (
    <main className={ui.page}>
      <h1 className="text-3xl font-bold tracking-tight">Deck not found</h1>
      <p className={`max-w-prose ${ui.muted}`}>
        There&apos;s no deck at this address. The link may be wrong, or the deck may have been removed.
      </p>
      <Link href="/" className={`self-start ${ui.primaryButton}`}>
        Go to your decks
      </Link>
    </main>
  );
}
