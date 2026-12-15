import type { ReactNode } from "react";

/**
 * A study card that flips over (rotateY) to show the answer. The back's text is
 * only rendered once `revealed` is true, so the answer is never on the page
 * before "Show answer". With reduced motion, globals.css makes the flip instant.
 */
export function FlipCard({ front, back, revealed }: { front: string; back: string; revealed: boolean }) {
  return (
    <div className="perspective-distant">
      <div
        className={`grid transition-transform duration-500 ease-out transform-3d ${revealed ? "rotate-y-180" : ""}`}
      >
        <Face hidden={revealed}>
          <p className="text-2xl font-semibold leading-snug sm:text-3xl">{front}</p>
        </Face>
        <Face hidden={!revealed} flipped>
          {revealed && (
            <>
              {/* Keep the question in view while grading yourself. */}
              <p className="text-base text-pencil">{front}</p>
              <p className="text-2xl leading-snug sm:text-3xl">{back}</p>
            </>
          )}
        </Face>
      </div>
    </div>
  );
}

function Face(props: { hidden: boolean; flipped?: boolean; children: ReactNode }) {
  return (
    <div
      aria-hidden={props.hidden}
      className={`ruled col-start-1 row-start-1 flex min-h-72 flex-col overflow-hidden rounded-xl border border-rule shadow-[0_1px_0_var(--color-rule),0_12px_28px_-18px_rgb(31_34_51/0.35)] backface-hidden ${props.flipped ? "rotate-y-180" : ""}`}
    >
      {/* The blue header rule of an index card. */}
      <div className="h-2 shrink-0 bg-accent" />
      {/* min-w-0 + wrap-anywhere: a long unbroken word wraps instead of being clipped. */}
      <div className="flex min-w-0 flex-1 flex-col items-center justify-center gap-3 wrap-anywhere px-6 py-10 text-center">
        {props.children}
      </div>
    </div>
  );
}
