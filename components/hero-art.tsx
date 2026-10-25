export function HeroArt() {
  return (
    <svg viewBox="0 0 640 520" role="img" aria-label="A ferry at a timber pier, with a path of seven stops along the bank." className="h-auto w-full">
      <rect width="640" height="520" rx="36" fill="oklch(0.9 0.03 200)" />
      <path d="M0 300c80-40 140-20 220-50s150-40 220-10 140 20 200 0v280H0Z" fill="oklch(0.78 0.05 210)" />
      <path d="M0 340c90-30 160 10 250-20s170-30 250 10 90 20 140-10v200H0Z" fill="oklch(0.62 0.07 215)" />
      <circle cx="520" cy="92" r="46" fill="oklch(0.9 0.08 85)" />
      <path d="M70 250h150v18H70z" fill="oklch(0.45 0.06 70)" />
      <path d="M88 268h16v70H88zM128 268h16v70h-16zM168 268h16v70h-16z" fill="oklch(0.38 0.05 60)" />
      <path d="M60 338h180v14H60z" fill="oklch(0.55 0.07 75)" />
      <path d="M250 300c40-18 70-8 100 6 28 14 50 8 78-6l18 28c-36 18-62 24-96 8-34-16-62-22-100-4z" fill="oklch(0.96 0.02 95)" />
      <rect x="286" y="246" width="92" height="36" rx="8" fill="oklch(0.4 0.07 168)" />
      <rect x="300" y="226" width="28" height="24" rx="4" fill="oklch(0.95 0.02 95)" />
      <path d="M40 390c40 0 40 28 80 28s40-28 80-28 40 28 80 28 40-28 80-28 40 28 80 28 40-28 80-28 40 28 80 28" fill="none" stroke="oklch(0.96 0.02 95)" strokeWidth="6" strokeLinecap="round" />
      {[
        [70, 390],
        [150, 418],
        [230, 390],
        [310, 418],
        [390, 390],
        [470, 418],
        [550, 390],
      ].map(([cx, cy], index) => (
        <g key={cx}>
          <circle cx={cx} cy={cy} r="16" fill="oklch(0.98 0.01 95)" />
          <text x={cx} y={cy + 5} textAnchor="middle" fontSize="14" fontFamily="Georgia, serif" fill="oklch(0.3 0.04 168)">
            {index + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}
