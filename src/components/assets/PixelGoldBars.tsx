export default function PixelGoldBars() {
  return (
    <svg
      viewBox="0 0 28 16"
      className="h-9 w-auto sm:h-10"
      aria-hidden="true"
      shapeRendering="crispEdges"
      style={{ animation: 'wiggle 0.6s ease-in-out', transformOrigin: 'center center' }}
    >
      {/* ── Back bar (upper-right) ── */}
      {/* Top narrow edge */}
      <rect x="14" y="0" width="10" height="2" fill="#FFF3A0" />
      {/* Top face */}
      <rect x="12" y="2" width="14" height="2" fill="#FFD700" />
      {/* Shine highlight */}
      <rect x="14" y="2" width="2" height="2" fill="#FFFDE7" />
      {/* Front face */}
      <rect x="12" y="4" width="14" height="2" fill="#DAA520" />
      {/* Bottom edge */}
      <rect x="12" y="6" width="14" height="2" fill="#B8860B" />

      {/* ── Front bar (lower-left) ── */}
      {/* Top narrow edge */}
      <rect x="4" y="8" width="10" height="2" fill="#FFF3A0" />
      {/* Top face */}
      <rect x="2" y="10" width="14" height="2" fill="#FFD700" />
      {/* Shine highlight */}
      <rect x="4" y="10" width="2" height="2" fill="#FFFDE7" />
      {/* Front face */}
      <rect x="2" y="12" width="14" height="2" fill="#DAA520" />
      {/* Bottom edge */}
      <rect x="2" y="14" width="14" height="2" fill="#B8860B" />
    </svg>
  );
}
