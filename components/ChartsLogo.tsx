// Stair-step stat mark used on the charts and on @HixonStudio graphics.
export default function ChartsLogo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" aria-hidden="true">
      <rect x="0" y="22" width="7" height="7" fill="#8b5cf6" />
      <rect x="11" y="22" width="7" height="7" fill="#8b5cf6" />
      <rect x="22" y="22" width="7" height="7" fill="#8b5cf6" />
      <rect x="11" y="11" width="7" height="7" fill="#8b5cf6" />
      <rect x="22" y="11" width="7" height="7" fill="#8b5cf6" />
      <rect x="22" y="0" width="7" height="7" fill="#facc15" />
    </svg>
  );
}
