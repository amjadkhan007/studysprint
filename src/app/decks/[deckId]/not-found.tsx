import Link from "next/link";

export default function DeckNotFound() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-10">
      <h1 className="text-xl font-semibold">Deck not found</h1>
      <p className="text-zinc-600">This deck doesn&apos;t exist. It may have been removed, or the link is wrong.</p>
      <Link href="/" className="self-start text-zinc-900 underline">
        Back to all decks
      </Link>
    </main>
  );
}
