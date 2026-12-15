const BOXES = [1, 2, 3, 4, 5];

/** Five segments showing which Leitner box a card is in, e.g. box 3 = three filled. */
export function BoxMeter({ box }: { box: number }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs text-pencil">
      <span aria-hidden="true" className="flex gap-0.5">
        {BOXES.map((n) => (
          <span key={n} className={`h-2.5 w-1.5 rounded-sm ${n <= box ? "bg-accent" : "bg-rule"}`} />
        ))}
      </span>
      <span>
        Box {box}
        <span className="sr-only"> of 5</span>
      </span>
    </span>
  );
}
