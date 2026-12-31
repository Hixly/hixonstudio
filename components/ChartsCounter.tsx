// Visit counter drawn like the charts: 1 square = PER visits, newest square yellow.
const PER = 50;
const COLS = 50;

export default function ChartsCounter({ count }: { count: number }) {
  const filled = Math.max(1, Math.ceil(count / PER));
  const total = Math.max(COLS, Math.ceil(filled / COLS) * COLS);
  return (
    <div className="mb-14">
      <div
        className="grid gap-[3px] mb-3"
        style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
        aria-hidden="true"
      >
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className="aspect-square rounded-[1px]"
            style={{
              background:
                i === filled - 1 ? "#facc15" : i < filled ? "#8b5cf6" : "rgba(255,255,255,0.06)",
            }}
          />
        ))}
      </div>
      <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
        <span className="text-white/85 tabular-nums">{count.toLocaleString("en-US")}</span> visits to
        this page <span className="text-white/25">·</span> 1 square = {PER} visits
      </p>
    </div>
  );
}
