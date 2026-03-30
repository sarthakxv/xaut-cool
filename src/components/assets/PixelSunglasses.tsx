export default function PixelSunglasses() {
  return (
    <svg
      viewBox="0 0 32 14"
      className="h-9 w-auto sm:h-10 text-[var(--color-text-primary)]"
      fill="currentColor"
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {/* Left arm */}
      <rect x="0" y="2" width="2" height="2" />
      <rect x="2" y="4" width="2" height="2" />

      {/* Left frame */}
      <rect x="4" y="2" width="10" height="2" />
      <rect x="4" y="4" width="2" height="8" />
      <rect x="12" y="4" width="2" height="8" />
      <rect x="4" y="12" width="10" height="2" />

      {/* Left lens (checkered 2×2 blocks) */}
      <rect x="6" y="4" width="2" height="2" opacity="0.4" />
      <rect x="10" y="4" width="2" height="2" opacity="0.4" />
      <rect x="8" y="6" width="2" height="2" opacity="0.4" />
      <rect x="6" y="8" width="2" height="2" opacity="0.4" />
      <rect x="10" y="8" width="2" height="2" opacity="0.4" />
      <rect x="8" y="10" width="2" height="2" opacity="0.4" />

      {/* Bridge */}
      <rect x="14" y="6" width="4" height="2" />

      {/* Right frame */}
      <rect x="18" y="2" width="10" height="2" />
      <rect x="18" y="4" width="2" height="8" />
      <rect x="26" y="4" width="2" height="8" />
      <rect x="18" y="12" width="10" height="2" />

      {/* Right lens (checkered 2×2 blocks) */}
      <rect x="20" y="4" width="2" height="2" opacity="0.4" />
      <rect x="24" y="4" width="2" height="2" opacity="0.4" />
      <rect x="22" y="6" width="2" height="2" opacity="0.4" />
      <rect x="20" y="8" width="2" height="2" opacity="0.4" />
      <rect x="24" y="8" width="2" height="2" opacity="0.4" />
      <rect x="22" y="10" width="2" height="2" opacity="0.4" />

      {/* Right arm */}
      <rect x="28" y="4" width="2" height="2" />
      <rect x="30" y="2" width="2" height="2" />
    </svg>
  );
}
