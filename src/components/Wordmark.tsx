/** Splits a display name into a hairline first part and a settled last part.
 *  Multi-word names split at the last word ("THE LIVING" / "ROOM"). */
function nameParts(name: string): { first: string; second: string; spaced: boolean } {
  const display = name.toUpperCase();
  const lastSpace = display.lastIndexOf(" ");
  if (lastSpace > 0) return { first: display.slice(0, lastSpace), second: display.slice(lastSpace + 1), spaced: true };
  const mid = Math.ceil(display.length / 2);
  return { first: display.slice(0, mid), second: display.slice(mid), spaced: false };
}

/** The name set in two weights: a hairline first part, a settled last part. */
export function Wordmark({ name, className = "" }: { name: string; className?: string }) {
  const { first, second, spaced } = nameParts(name);
  return (
    <span className={`type-wide inline-block tracking-[0.34em] ${className}`}>
      <span className="font-extralight">{first}</span>
      {spaced ? " " : null}
      <span className="font-medium">{second}</span>
    </span>
  );
}

/** Full-bleed wordmark that always spans its container exactly. */
export function WordmarkBanner({ name, className = "" }: { name: string; className?: string }) {
  const { first, second, spaced } = nameParts(name);
  return (
    <svg viewBox="0 0 1000 132" className={`block w-full ${className}`} role="img" aria-label={name}>
      <text x="0" y="118" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="currentColor" style={{ fontSize: 158, fontStretch: "125%", letterSpacing: "-0.01em" }}>
        <tspan fontWeight={200}>{first}{spaced ? " " : ""}</tspan>
        <tspan fontWeight={500}>{second}</tspan>
      </text>
    </svg>
  );
}
