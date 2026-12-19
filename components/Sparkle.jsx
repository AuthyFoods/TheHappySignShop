// Three little "burst" strokes used as a playful accent next to headings / CTAs.
export default function Sparkle({ className = "" }) {
  return (
    <svg viewBox="0 0 34 34" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="sparkle-grad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#ffc61a" />
          <stop offset="1" stopColor="#ff9d2e" />
        </linearGradient>
      </defs>
      <g stroke="url(#sparkle-grad)" strokeWidth="3.2" strokeLinecap="round">
        <path d="M8.3 22.2 L6.6 12.4" />
        <path d="M15 23.3 L20 14.6" />
        <path d="M19.4 28.6 L28.8 25.2" />
      </g>
    </svg>
  );
}
