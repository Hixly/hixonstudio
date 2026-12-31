"use client";

import Arrow from "@/components/Arrow";
import XLogo from "@/components/XLogo";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const buildingTools = ["Claude Code", "Cursor", "ChatGPT 5.6", "Next.js", "React", "TypeScript", "Tailwind", "Supabase", "Postgres", "Stripe", "Vercel", "Railway", "Electron", "Chrome Extensions", "Python", "GSAP"];

export default function AboutClient() {
  const heroRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLElement>(null);
  const elsewhereRef = useRef<HTMLElement>(null);
  const closingRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = [storyRef, stackRef, elsewhereRef, closingRef];

    // Sections start at opacity 0 for the reveal. If the user asked for reduced
    // motion, skip straight to the visible state rather than animating into it.
    if (prefersReducedMotion()) {
      gsap.set([heroRef.current, ...sections.map((r) => r.current)], {
        opacity: 1,
        y: 0,
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", delay: 0.1 }
      );

      sections.forEach((ref) => {
        gsap.fromTo(
          ref.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: { trigger: ref.current, start: "top 85%" },
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-8 py-10 sm:py-16">
      {/* Hero */}
      <div ref={heroRef} className="mb-16 sm:mb-28" style={{ opacity: 0 }}>
        <h1
          className="mb-6"
          style={{
            fontFamily: "Fraunces, Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(2.25rem, 8vw, 3.5rem)",
            color: "#fff",
            lineHeight: 1.05,
          }}
        >
          I&apos;m Hix.
        </h1>
        <p
          style={{
            fontFamily: "Fraunces, Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(1.1rem, 3.5vw, 1.4rem)",
            color: "rgba(255,255,255,0.58)",
            lineHeight: 1.7,
          }}
        >
          Founder of Hackyard. I build AI products from the first idea to
          paying customers, and I do the whole thing myself.
        </p>
      </div>

      {/* The story */}
      <section ref={storyRef} className="mb-14 sm:mb-24" style={{ opacity: 0 }}>
        <p
          className="text-xs tracking-widest uppercase mb-5"
          style={{ color: "rgba(255,255,255,0.22)" }}
        >
          What I do
        </p>
        <div
          className="w-8 h-px mb-8"
          style={{ background: "rgba(255,255,255,0.18)" }}
        />
        <div
          className="flex flex-col gap-5 text-base"
          style={{ color: "rgba(255,255,255,0.62)", lineHeight: 1.85 }}
        >
          <p>
            I run Hackyard, a platform for small, capped AI hackathons where
            the builders rank and vote on every build. I handle all of it: the
            product, the code, the community, sponsors, voting, and payouts to
            the winners.
          </p>
          <p>
            Alongside Hackyard I launch my own products. Reroll is a Chrome
            extension that rerolls YouTube ads instead of blocking them.
            KindlyTap sells NFC review stands to local businesses, with live
            payments and orders. AgentPlug is a free checker for AI agents, so
            you can see how an agent holds up on real tests before you trust it
            with your work. Each one went from an idea to a working product in
            production.
          </p>
          <p>
            I&apos;m also growing my <XLogo /> account, @HixonStudio, every single day.
            I post what I&apos;m building, make my own stat charts, and reply to
            other builders. Some days it moves and some days it doesn&apos;t,
            but I show up either way.
          </p>
          <p>
            Before this I spent over six years managing software production,
            keeping releases moving, product data clean, and launches on
            schedule. That habit of actually finishing things carries into
            everything I build now.
          </p>
          <p>
            My experience covers full-stack web apps, Chrome extensions,
            Electron desktop apps, AI agents and LLM integrations, Stripe
            payments, email systems, SEO, deploys on Vercel and Railway, and
            growing a product from zero users to a real community.
          </p>
          <p
            style={{
              fontFamily: "Fraunces, Georgia, serif",
              fontStyle: "italic",
              color: "rgba(255,255,255,0.85)",
              fontSize: "1.15em",
            }}
          >
            I like the whole job, not just the code. Picking what to build,
            making it feel right, and getting it in front of people.
          </p>
        </div>
      </section>

      {/* Stack */}
      <section ref={stackRef} className="mb-14 sm:mb-24" style={{ opacity: 0 }}>
        <p
          className="text-xs tracking-widest uppercase mb-5"
          style={{ color: "rgba(255,255,255,0.22)" }}
        >
          What I build with
        </p>
        <div
          className="w-8 h-px mb-8"
          style={{ background: "rgba(255,255,255,0.18)" }}
        />
        <div className="flex flex-wrap gap-2">
          {buildingTools.map((item) => (
            <span
              key={item}
              className="text-xs px-3 py-1 rounded-full"
              style={{
                fontFamily: "Courier New, monospace",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.09)",
                color: "rgba(255,255,255,0.5)",
              }}
            >
              {item}
            </span>
          ))}
        </div>
        <p
          className="text-sm mt-6"
          style={{ color: "rgba(255,255,255,0.4)", lineHeight: 1.75 }}
        >
          Claude Code and Cursor daily for building: writing code, navigating
          codebases, and mapping out projects. ChatGPT 5.6 for visual direction,
          layouts, coloring, and shaping how things feel.
        </p>
      </section>

      {/* Elsewhere */}
      <section
        ref={elsewhereRef}
        className="mb-14 sm:mb-24"
        style={{ opacity: 0 }}
      >
        <p
          className="text-xs tracking-widest uppercase mb-5"
          style={{ color: "rgba(255,255,255,0.22)" }}
        >
          Elsewhere
        </p>
        <div
          className="w-8 h-px mb-8"
          style={{ background: "rgba(255,255,255,0.18)" }}
        />
        <div className="flex flex-col">
          {[
            { label: "X", handle: "@HixonStudio", href: "https://x.com/HixonStudio" },
            { label: "Substack", handle: "@hunchohix", href: "https://substack.com/@hunchohix" },
            { label: "GitHub", handle: "@Hixly", href: "https://github.com/Hixly" },
          ].map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-4 transition-colors"
              style={{
                borderTop: i === 0 ? "1px solid rgba(255,255,255,0.06)" : undefined,
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="flex items-baseline gap-4">
                <span
                  className="text-xs tracking-widest uppercase"
                  style={{ color: "rgba(255,255,255,0.32)", width: "5rem" }}
                >
                  {link.label === "X" ? <XLogo /> : link.label}
                </span>
                <span
                  style={{
                    fontFamily: "Fraunces, Georgia, serif",
                    fontStyle: "italic",
                    fontSize: "1.15rem",
                    color: "rgba(255,255,255,0.82)",
                  }}
                >
                  {link.handle}
                </span>
              </div>
              <span
                className="transition-transform group-hover:translate-x-1"
                style={{ color: "rgba(255,255,255,0.45)" }}
              >
                <Arrow />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section ref={closingRef} className="pb-16" style={{ opacity: 0 }}>
        <div
          className="p-8 sm:p-10 rounded-xl"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <p
            className="text-xs tracking-widest uppercase mb-5"
            style={{ color: "rgba(255,255,255,0.22)" }}
          >
            Where I&apos;m headed
          </p>
          <div
            className="flex flex-col gap-5"
            style={{
              fontFamily: "Fraunces, Georgia, serif",
              fontStyle: "italic",
              fontSize: "1.2rem",
              color: "rgba(255,255,255,0.78)",
              lineHeight: 1.75,
            }}
          >
            <p>
              Hackyard comes first, and I&apos;m working to take it to the next
              level. I&apos;m building a platform that thrives on its own, where
              people have fun building, learn new things, meet other builders,
              and leave with a portfolio of real builds they can call their own.
            </p>
            <p>
              Next is growing it into a real business, with more sponsors and
              more builders every round, while I keep launching smaller products
              next to it and growing my audience on <XLogo /> one day at a time.
            </p>
            <p>
              Some of them will take off and some won&apos;t. Either way I
              finish it, learn from it, and start the next one.
            </p>
          </div>
          <p
            className="mt-8 text-sm"
            style={{
              color: "rgba(255,255,255,0.35)",
              letterSpacing: "0.04em",
            }}
          >
            Hix
          </p>
        </div>
      </section>
    </div>
  );
}
