import type { Metadata } from "next";
import Arrow from "@/components/Arrow";
import XLogo from "@/components/XLogo";
import ChartsLogo from "@/components/ChartsLogo";
import ChartsCounterLive from "@/components/ChartsCounterLive";
import { charts, X_HANDLE, X_URL } from "@/lib/charts";

const title = "Charts";
const description =
  "Charts on AI, coding, and building. Some are real stats, some are just my opinion. New ones go up on X first at @HixonStudio.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/charts" },
  openGraph: { title: `${title} | Hixon.Studio`, description, url: "/charts", type: "website" },
  twitter: { title: `${title} | Hixon.Studio`, description },
};

function formatDate(d: string) {
  return new Date(d + "T12:00:00Z").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function ChartsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 sm:py-16">
      <div className="flex items-center gap-3 mb-2">
        <ChartsLogo size={30} />
        <h1
          style={{
            fontFamily: "Fraunces, Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(2rem, 7vw, 3rem)",
            color: "#fff",
            lineHeight: 1.1,
          }}
        >
          Charts
        </h1>
      </div>
      <p className="mb-16 text-sm" style={{ color: "rgba(255,255,255,0.4)" }}>
        Charts on AI, coding, and building. Some are real stats, some are just my opinion. New ones go up on <XLogo /> first at{" "}
        <a
          href={X_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-white transition-colors"
          style={{ color: "rgba(255,255,255,0.75)" }}
        >
          @{X_HANDLE}
        </a>
        .
      </p>

      <ChartsCounterLive />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
        {charts.map((c) => (
          <figure
            key={c.slug}
            id={c.slug}
            className="group rounded-xl overflow-hidden border border-white/10 bg-white/[0.02] transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:bg-white/[0.04] hover:shadow-[0_12px_40px_-12px_rgba(139,92,246,0.45)]"
          >
            <a href={c.image} target="_blank" rel="noopener noreferrer" className="block overflow-hidden" aria-label={`Open full size: ${c.title}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.image}
                alt={`Chart: ${c.title}${c.source ? `. Source: ${c.source}` : ""}`}
                width={c.width}
                height={c.height}
                loading="lazy"
                className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </a>
            <figcaption className="flex flex-col items-start gap-3 px-3 py-3 sm:px-4 sm:py-4">
              <div>
                <p className="text-xs sm:text-sm leading-snug" style={{ color: "rgba(255,255,255,0.85)" }}>
                  {c.title}
                </p>
                <p className="text-[11px] sm:text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
                  {formatDate(c.date)}
                  {c.source ? ` · ${c.source}` : ""}
                </p>
              </div>
              <a
                href={c.xUrl ?? X_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 whitespace-nowrap rounded-full border border-white/15 px-3 py-1.5 text-[10px] sm:text-xs tracking-widest uppercase text-white/60 transition-colors duration-200 hover:border-violet-400 hover:bg-violet-500/15 hover:text-white"
              >
                {c.xUrl ? <>View on <XLogo /></> : "Follow"} <Arrow />
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
