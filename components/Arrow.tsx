// Thin line arrow in the site's style, used in place of text arrows (→ ↗ ←) so it renders the same on every phone.
type Dir = "right" | "up-right" | "left";

const PATHS: Record<Dir, string> = {
  right: "M3 8h10M9 4l4 4-4 4",
  "up-right": "M4.5 11.5l7-7M5.5 4.5h6v6",
  left: "M13 8H3M7 4L3 8l4 4",
};

export default function Arrow({ dir = "right", size = "0.85em" }: { dir?: Dir; size?: string | number }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="square"
      aria-hidden="true"
      style={{ display: "inline-block", verticalAlign: "-0.1em", flexShrink: 0 }}
    >
      <path d={PATHS[dir]} />
    </svg>
  );
}
