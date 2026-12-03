import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const shareCardSize = { width: 1200, height: 630 };
export const shareCardAlt =
  "Hixon.Studio. Founder of Hackyard. I build and ship AI products.";

const SHIPPED = ["Hackyard", "AgentPlug", "Reroll", "KindlyTap", "Ephpha", "WhatColor"];

// Fixed, hand-spread starfield so every render is identical.
const STARS = Array.from({ length: 46 }, (_, i) => {
  const r = (n: number) => {
    const v = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return v - Math.floor(v);
  };
  const big = r(3) > 0.88;
  return { x: r(1) * 100, y: r(2) * 100, s: big ? 2.4 : 1.4, o: big ? 0.55 : 0.12 + r(4) * 0.22 };
});

const font = (file: string) => readFile(join(process.cwd(), "public/fonts", file));

export async function renderShareCard() {
  const [monowire, serifItalic, serif] = await Promise.all([
    font("MONOWIRE.otf"),
    font("fraunces-latin-400-italic.woff"),
    font("fraunces-latin-400-normal.woff"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          background: "#060608",
          position: "relative",
          fontFamily: "Fraunces",
        }}
      >
        {STARS.map((s, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.s,
              height: s.s,
              borderRadius: 99,
              background: "#fff",
              opacity: s.o,
              display: "flex",
            }}
          />
        ))}

        {/* soft light from the upper right */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 60% 70% at 88% 0%, rgba(255,255,255,0.07) 0%, rgba(6,6,8,0) 70%)",
            display: "flex",
          }}
        />

        {/* top row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              fontFamily: "Monowire",
              fontSize: 30,
              color: "#fff",
              letterSpacing: "0.1em",
              display: "flex",
            }}
          >
            HIXON<span style={{ color: "rgba(255,255,255,0.35)" }}>.</span>STUDIO
          </div>
          <div style={{ fontSize: 22, color: "rgba(255,255,255,0.4)", display: "flex" }}>
            hixon.studio
          </div>
        </div>

        {/* headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontStyle: "italic",
              fontSize: 80,
              lineHeight: 1.08,
              color: "#fff",
              letterSpacing: "-0.015em",
              display: "flex",
            }}
          >
            Founder of Hackyard.
          </div>
          <div
            style={{
              fontStyle: "italic",
              fontSize: 80,
              lineHeight: 1.08,
              color: "rgba(255,255,255,0.42)",
              letterSpacing: "-0.015em",
              display: "flex",
            }}
          >
            I build and ship AI products.
          </div>
        </div>

        {/* shipped row */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ height: 1, background: "rgba(255,255,255,0.12)", display: "flex" }} />
          <div style={{ display: "flex", alignItems: "baseline", marginTop: 26 }}>
            <div
              style={{
                fontSize: 15,
                letterSpacing: "0.28em",
                color: "rgba(255,255,255,0.35)",
                marginRight: 40,
                display: "flex",
              }}
            >
              SHIPPED
            </div>
            {SHIPPED.map((name) => (
              <div
                key={name}
                style={{ fontSize: 25, color: "rgba(255,255,255,0.78)", marginRight: 34, display: "flex" }}
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...shareCardSize,
      fonts: [
        { name: "Monowire", data: monowire, style: "normal", weight: 400 },
        { name: "Fraunces", data: serif, style: "normal", weight: 400 },
        { name: "Fraunces", data: serifItalic, style: "italic", weight: 400 },
      ],
    }
  );
}
