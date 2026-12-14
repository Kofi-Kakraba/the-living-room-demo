/**
 * The Living Room brand mark: a doorway with a floor sweep.
 * Vector recreation of the supplied logo; uses `currentColor` so it themes with text.
 */
export function BrandMark({ className = "", title = "The Living Room" }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 100 130"
      className={className}
      role="img"
      aria-label={title}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Doorway frame: left post, top bar, right post, open base with an angled left foot. */}
      <path d="M0 0h100v126H86.4V11.7H13.6V120L0 126Z" />
      {/* Floor sweep: a slab running from the right post toward the lower-left. */}
      <path d="M100 92 44 112 60 124 100 108Z" />
    </svg>
  );
}
