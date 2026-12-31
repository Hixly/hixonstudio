"use client";

import Arrow from "@/components/Arrow";
import XLogo from "@/components/XLogo";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BlogCanvas from "@/components/BlogCanvas";
import { prefersReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type PlatformId = "x" | "substack" | "hackernoon";

function PlatformLogo({
  platform,
  size = 20,
}: {
  platform: PlatformId;
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true,
    style: { display: "block" },
  } as const;

  if (platform === "x") {
    return (
      <svg {...common} role="img" aria-label="X">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }

  if (platform === "substack") {
    return (
      <svg {...common} role="img" aria-label="Substack">
        <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
      </svg>
    );
  }

  // hackernoon — stylized lowercase "h"
  return (
    <svg {...common} role="img" aria-label="HackerNoon">
      <path d="M4.5 3.2h2.7v7.5c.7-1.2 2-1.9 3.6-1.9 2.7 0 4.5 1.7 4.5 4.4V20.8h-2.7v-6.4c0-1.6-.9-2.6-2.4-2.6-1.6 0-3 1.1-3 3v6h-2.7V3.2z" />
    </svg>
  );
}

type WritingLink = {
  platform: PlatformId;
  date?: string;
  title: string;
  excerpt: string;
  href: string;
  cta: string;
};

const recent: WritingLink[] = [
  {
    platform: "x",
    date: "December 28, 2026",
    title: "I Rebuilt Hackyard for 2027. Here's What Changed",
    excerpt:
      "I spent the holiday break going through Hackyard page by page and rebuilding most of it. The old version next to the new one, why I changed things, and a walk through Hackyard Plus.",
    href: "https://x.com/HixonStudio/status/2137579135375405187",
    cta: "Read on X",
  },
  {
    platform: "x",
    date: "November 23, 2026",
    title: "20 Years Using YouTube. Never Paid to Skip an Ad. So I Built a Reroll Button.",
    excerpt:
      "I spent the last couple of months building a Chrome extension that rerolls YouTube ads instead of blocking them. Here's the whole story, dead ends included.",
    href: "https://x.com/HixonStudio/status/2125000654536024182",
    cta: "Read on X",
  },
  {
    platform: "x",
    date: "October 28, 2026",
    title: "How a Yard Gets Won Is Changing",
    excerpt:
      "Yard #5 taught me a lot about how voting should work on Hackyard. Starting with Yard #6, the builders crown the Champion and the members get an award of their own.",
    href: "https://x.com/HixonStudio/status/2115588228791333136",
    cta: "Read on X",
  },
  {
    platform: "substack",
    date: "July 17, 2026",
    title:
      "I'm Building Hackyard: Small AI Hackathons Where Every Project Actually Gets Seen",
    excerpt:
      "I've watched too many hackathons turn into lottery tickets. So I'm building the opposite: small, community-driven AI hackathons where every single project gets eyes on it.",
    href: "https://hixly.substack.com/p/im-building-hackyard-small-ai-hackathons",
    cta: "Read on Substack",
  },
  {
    platform: "x",
    date: "June 16, 2026",
    title: "I Named My Local AI Agent. Now It Runs My Morning Research.",
    excerpt:
      "A follow-up on the local AI agent loop I built for myself, and how it now does my research every morning before I'm up.",
    href: "https://x.com/HixonStudio/status/2066674527468224812",
    cta: "Read on X",
  },
  {
    platform: "substack",
    date: "June 13, 2026",
    title: "Local AI Can Do Real Work Now. I Built One To Prove It To Myself.",
    excerpt:
      "The first time it worked, I wasn't impressed by what it built. I was impressed that it ran entirely on my own machine.",
    href: "https://hixly.substack.com/p/local-ai-can-do-real-work-now-i-built",
    cta: "Read on Substack",
  },
  {
    platform: "x",
    date: "April 1, 2026",
    title: "I Built a Free AI Tool That Writes Your Emails in Seconds",
    excerpt:
      "I used to spend 10 minutes staring at a blank email. So I built Ephpha, an AI assistant that drafts the email, writes the subject line, and tells you when to send it.",
    href: "https://x.com/HixonStudio/status/2039489868691128691",
    cta: "Read on X",
  },
];

type Platform = {
  id: PlatformId;
  title: string;
  description: string;
  href: string;
  cta: string;
};

const platforms: Platform[] = [
  {
    id: "substack",
    title: "Longer write-ups on what I'm building.",
    description:
      "The full stories behind Hackyard and my other products. Free, and only when I have something worth saying.",
    href: "https://substack.com/@hunchohix",
    cta: "Subscribe on Substack",
  },
  {
    id: "hackernoon",
    title: "Technical write-ups.",
    description:
      "How each project was built: the stack, the decisions, and the mistakes.",
    href: "https://hackernoon.com/u/hixon",
    cta: "Read on HackerNoon",
  },
];

export default function BlogClient() {
  const headerRef = useRef<HTMLDivElement>(null);
  const recentRef = useRef<HTMLElement>(null);
  const substackRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set(
        [headerRef.current, recentRef.current, substackRef.current, footerRef.current],
        { opacity: 1, y: 0 }
      );
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", delay: 0.1 }
      );

      [recentRef, substackRef, footerRef].forEach((ref, i) => {
        gsap.fromTo(
          ref.current,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            delay: 0.3 + i * 0.12,
            scrollTrigger: { trigger: ref.current, start: "top 88%" },
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-8 py-10 sm:py-16">
      <BlogCanvas />

      {/* Header */}
      <div ref={headerRef} style={{ opacity: 0 }}>
        <h1
          className="mb-3"
          style={{
            fontFamily: "Fraunces, Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(2rem, 7vw, 3rem)",
            color: "#fff",
            lineHeight: 1.1,
          }}
        >
          Writing
        </h1>
        <p
          className="mb-12 sm:mb-20"
          style={{
            fontFamily: "Fraunces, Georgia, serif",
            fontStyle: "italic",
            color: "rgba(255,255,255,0.55)",
            fontSize: "clamp(1rem, 2.6vw, 1.2rem)",
            lineHeight: 1.6,
            maxWidth: "32rem",
          }}
        >
          Articles on Hackyard, Reroll, local AI agents, and the other
          products I&apos;ve shipped. What worked, what didn&apos;t, and why.
        </p>
      </div>

      {/* Recent */}
      <section ref={recentRef} className="mb-14 sm:mb-20" style={{ opacity: 0 }}>
        <div className="flex items-center justify-between mb-5">
          <p
            className="text-xs tracking-widest uppercase"
            style={{ color: "rgba(255,255,255,0.25)" }}
          >
            Recent
          </p>
          <p
            className="text-xs tracking-widest uppercase"
            style={{ color: "rgba(255,255,255,0.18)" }}
          >
            {String(recent.length).padStart(2, "0")} /{" "}
            {String(recent.length).padStart(2, "0")}
          </p>
        </div>
        <div
          className="w-full h-px mb-8"
          style={{ background: "rgba(255,255,255,0.08)" }}
        />

        <div className="flex flex-col gap-8">
          {recent.map((post) => (
            <a
              key={post.href}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 sm:p-8 rounded-xl transition-all"
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <div className="flex items-center justify-between mb-5">
                <span
                  style={{ color: "rgba(255,255,255,0.78)", display: "block" }}
                >
                  <PlatformLogo platform={post.platform} size={22} />
                </span>
                {post.date && (
                  <span
                    className="text-xs"
                    style={{ color: "rgba(255,255,255,0.3)" }}
                  >
                    {post.date}
                  </span>
                )}
              </div>

              <h2
                className="mb-4 transition-colors"
                style={{
                  fontFamily: "Fraunces, Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "clamp(1.3rem, 4vw, 1.75rem)",
                  color: "rgba(255,255,255,0.92)",
                  lineHeight: 1.25,
                }}
              >
                {post.title}
              </h2>

              <p
                className="mb-6 text-sm sm:text-base"
                style={{
                  color: "rgba(255,255,255,0.55)",
                  lineHeight: 1.75,
                }}
              >
                {post.excerpt}
              </p>

              <div className="flex items-center justify-between">
                <span
                  className="text-xs tracking-widest uppercase transition-opacity group-hover:opacity-100"
                  style={{
                    color: "rgba(255,255,255,0.7)",
                    opacity: 0.85,
                  }}
                >
                  {post.cta.endsWith(" on X") ? <>{post.cta.slice(0, -1)}<XLogo /></> : post.cta}
                </span>
                <span
                  className="transition-transform group-hover:translate-x-1"
                  style={{ color: "rgba(255,255,255,0.5)", fontSize: "1rem" }}
                >
                  <Arrow />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Subscribe / Follow */}
      <section
        ref={substackRef}
        className="mb-14 sm:mb-20"
        style={{ opacity: 0 }}
      >
        <div className="flex items-center justify-between mb-5">
          <p
            className="text-xs tracking-widest uppercase"
            style={{ color: "rgba(255,255,255,0.25)" }}
          >
            Follow along
          </p>
          <p
            className="text-xs tracking-widest uppercase"
            style={{ color: "rgba(255,255,255,0.18)" }}
          >
            02 / 02
          </p>
        </div>
        <div
          className="w-full h-px mb-8"
          style={{ background: "rgba(255,255,255,0.08)" }}
        />

        <div className="flex flex-col gap-5">
          {platforms.map((p) => (
            <a
              key={p.href}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 sm:p-8 rounded-xl transition-all"
              style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <span
                className="block mb-4"
                style={{ color: "rgba(255,255,255,0.78)" }}
              >
                <PlatformLogo platform={p.id} size={22} />
              </span>

              <h2
                className="mb-4"
                style={{
                  fontFamily: "Fraunces, Georgia, serif",
                  fontStyle: "italic",
                  fontSize: "clamp(1.2rem, 3.6vw, 1.5rem)",
                  color: "rgba(255,255,255,0.93)",
                  lineHeight: 1.25,
                  maxWidth: "28rem",
                }}
              >
                {p.title}
              </h2>

              <p
                className="mb-6 text-sm"
                style={{
                  color: "rgba(255,255,255,0.52)",
                  lineHeight: 1.7,
                  maxWidth: "34rem",
                }}
              >
                {p.description}
              </p>

              <div className="flex items-center gap-3">
                <span
                  className="text-xs tracking-widest uppercase px-4 py-2 rounded-full transition-opacity group-hover:opacity-80"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.14)",
                    color: "rgba(255,255,255,0.95)",
                  }}
                >
                  {p.cta.endsWith(" on X") ? <>{p.cta.slice(0, -1)}<XLogo /></> : p.cta}
                </span>
                <span
                  className="transition-transform group-hover:translate-x-1"
                  style={{ color: "rgba(255,255,255,0.45)" }}
                >
                  <Arrow />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Footer note */}
      <div
        ref={footerRef}
        className="pb-16 text-center"
        style={{ opacity: 0 }}
      >
        <div
          className="w-12 h-px mx-auto mb-6"
          style={{ background: "rgba(255,255,255,0.15)" }}
        />
        <p
          style={{
            fontFamily: "Fraunces, Georgia, serif",
            fontStyle: "italic",
            color: "rgba(255,255,255,0.4)",
            fontSize: "0.95rem",
            lineHeight: 1.7,
          }}
        >
          More on the way.
        </p>
      </div>
    </div>
  );
}
