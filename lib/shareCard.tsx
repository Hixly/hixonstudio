import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const shareCardSize = { width: 1200, height: 630 };
export const shareCardAlt =
  "Hixon.Studio. Founder of Hackyard. I build and ship AI products.";

const W = 1200;
const H = 630;
const CX = W / 2;
const CY = 250;

const PRODUCTS = [
  { name: "Hackyard", file: "hackyard.png", mime: "image/png" },
  { name: "AgentPlug", file: "agentplug.png", mime: "image/png" },
  { name: "Reroll", file: "reroll.png", mime: "image/png" },
  { name: "KindlyTap", file: "kindlytap.svg", mime: "image/svg+xml" },
  { name: "Ephpha", file: "ephpha.png", mime: "image/png" },
  { name: "WhatColor", file: "whatcolor.png", mime: "image/png" },
];

// Deterministic noise so every render is identical.
const rnd = (i: number, n: number) => {
  const v = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

// Warp streaks radiating from behind the wordmark, like the homepage.
const STREAKS = Array.from({ length: 64 }, (_, i) => {
  const angle = (i / 64) * 360 + rnd(i, 1) * 5;
  const start = 260 + rnd(i, 2) * 260;
  const len = 30 + rnd(i, 3) * 120;
  const rad = (angle * Math.PI) / 180;
  return {
    x: CX + Math.cos(rad) * start,
    y: CY + Math.sin(rad) * start * 0.62,
    angle,
    len,
    o: 0.04 + rnd(i, 4) * 0.12,
  };
});

const STARS = Array.from({ length: 60 }, (_, i) => ({
  x: rnd(i, 5) * W,
  y: rnd(i, 6) * H,
  s: rnd(i, 7) > 0.9 ? 2.2 : 1.2,
  o: 0.1 + rnd(i, 8) * 0.35,
}));

const pub = (...p: string[]) => join(process.cwd(), "public", ...p);

export async function renderShareCard() {
  const [monowire, serifItalic, serif, ...logos] = await Promise.all([
    readFile(pub("fonts", "MONOWIRE.otf")),
    readFile(pub("fonts", "fraunces-latin-400-italic.woff")),
    readFile(pub("fonts", "fraunces-latin-400-normal.woff")),
    ...PRODUCTS.map((p) => readFile(pub("logos", p.file))),
  ]);
  const logoSrc = logos.map(
    (buf, i) => `data:${PRODUCTS[i].mime};base64,${buf.toString("base64")}`
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: "#060608",
          position: "relative",
          fontFamily: "Fraunces",
        }}
      >
        {STARS.map((s, i) => (
          <div
            key={`s${i}`}
            style={{
              position: "absolute",
              left: s.x,
              top: s.y,
              width: s.s,
              height: s.s,
              borderRadius: 99,
              background: "#fff",
              opacity: s.o,
              display: "flex",
            }}
          />
        ))}
        {STREAKS.map((s, i) => (
          <div
            key={`w${i}`}
            style={{
              position: "absolute",
              left: s.x,
              top: s.y,
              width: s.len,
              height: 1.5,
              transformOrigin: "0 50%",
              transform: `rotate(${s.angle}deg)`,
              background: `linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,${s.o}) 100%)`,
              display: "flex",
            }}
          />
        ))}

        {/* glow behind the wordmark */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: W,
            height: H,
            background: `radial-gradient(ellipse 420px 170px at ${CX}px ${CY}px, rgba(255,255,255,0.09) 0%, rgba(6,6,8,0) 100%)`,
            display: "flex",
          }}
        />

        {/* inset frame */}
        <div
          style={{
            position: "absolute",
            left: 28,
            top: 28,
            width: W - 56,
            height: H - 56,
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 18,
            display: "flex",
          }}
        />

        {/* top labels */}
        <div
          style={{
            position: "absolute",
            left: 64,
            right: 64,
            top: 58,
            display: "flex",
            justifyContent: "space-between",
            fontSize: 15,
            letterSpacing: "0.3em",
            color: "rgba(255,255,255,0.38)",
          }}
        >
          <div style={{ display: "flex" }}>MATTHEW HIXON</div>
          <div style={{ display: "flex" }}>HIXON.STUDIO</div>
        </div>

        {/* wordmark */}
        <div
          style={{
            marginTop: CY - 34,
            fontFamily: "Monowire",
            fontSize: 66,
            lineHeight: 1,
            letterSpacing: "0.08em",
            color: "#fff",
            textShadow:
              "0 0 18px rgba(255,255,255,0.45), 0 0 60px rgba(255,255,255,0.18)",
            display: "flex",
          }}
        >
          HIXON<span style={{ color: "rgba(255,255,255,0.35)" }}>.</span>STUDIO
        </div>

        {/* line */}
        <div
          style={{
            marginTop: 30,
            fontStyle: "italic",
            fontSize: 36,
            color: "rgba(255,255,255,0.72)",
            display: "flex",
          }}
        >
          Founder of Hackyard. I build and ship AI products.
        </div>

        {/* shipped logos */}
        <div style={{ position: "absolute", bottom: 66, display: "flex", alignItems: "center" }}>
          {logoSrc.map((src, i) => (
            <div
              key={PRODUCTS[i].name}
              style={{
                display: "flex",
                alignItems: "center",
                marginLeft: i === 0 ? 0 : 14,
                padding: "10px 18px 10px 10px",
                borderRadius: 14,
                border: "1px solid rgba(255,255,255,0.09)",
                background: "rgba(255,255,255,0.035)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} width={34} height={34} style={{ borderRadius: 8 }} alt="" />
              <div style={{ marginLeft: 12, fontSize: 20, color: "rgba(255,255,255,0.82)", display: "flex" }}>
                {PRODUCTS[i].name}
              </div>
            </div>
          ))}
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
