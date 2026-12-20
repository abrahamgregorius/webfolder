// Spearhead logo lockup, per spearhead-logo.md | mark + wordmark,
// wordmark sized at 15/22 of the mark to keep the spec's proportions.
export default function SpearheadLogo({ size = 22, wordmark = "spearhead" }) {
  return (
    <span className="pf-spearhead-logo">
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path d="M12 2 21 21l-9-5-9 5L12 2z" fill="#A3E635" />
        <path d="M12 2 21 21l-9-5V2z" fill="#84CC16" />
      </svg>
      {wordmark !== null && (
        <span
          className="pf-spearhead-wordmark"
          style={{ fontSize: `${Math.round(size * (15 / 22))}px`, color: "#ffffff" }}
        >
          {wordmark}
        </span>
      )}
    </span>
  );
}
