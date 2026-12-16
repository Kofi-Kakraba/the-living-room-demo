/** Splits a display name into a normal first part and an italic last part.
 *  Multi-word names split at the last word ("The Living" / "Room"). */
function nameParts(name: string): { first: string; second: string; spaced: boolean } {
  const trimmed = name.trim();
  const lastSpace = trimmed.lastIndexOf(" ");
  if (lastSpace > 0) return { first: trimmed.slice(0, lastSpace), second: trimmed.slice(lastSpace + 1), spaced: true };
  const mid = Math.ceil(trimmed.length / 2);
  return { first: trimmed.slice(0, mid), second: trimmed.slice(mid), spaced: false };
}

/** The name set in a warm serif: roman first part, italic accent last part. */
export function Wordmark({ name, className = "" }: { name: string; className?: string }) {
  const { first, second, spaced } = nameParts(name);
  return (
    <span className={`font-display inline-block tracking-[-0.01em] ${className}`}>
      <span className="font-normal">{first}</span>
      {spaced ? " " : null}
      <span className="font-semibold italic text-accent">{second}</span>
    </span>
  );
}

/** Full-bleed wordmark that always spans its container exactly. */
export function WordmarkBanner({ name, className = "" }: { name: string; className?: string }) {
  const { first, second, spaced } = nameParts(name);
  return (
    <svg viewBox="0 0 1000 132" className={`block w-full ${className}`} role="img" aria-label={name}>
      <text
        x="0"
        y="118"
        textLength="1000"
        lengthAdjust="spacingAndGlyphs"
        fill="currentColor"
        style={{ fontFamily: '"Fraunces Variable", Georgia, serif', fontSize: 150, letterSpacing: "-0.02em" }}
      >
        <tspan fontWeight={400}>{first}{spaced ? " " : ""}</tspan>
        <tspan fontWeight={600} fontStyle="italic">{second}</tspan>
      </text>
    </svg>
  );
}
