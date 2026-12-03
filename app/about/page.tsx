import type { Metadata } from "next";
import AboutClient from "@/components/AboutClient";

const title = "About";
const description =
  "I'm Hix, founder of Hackyard. I build and ship AI products end to end: web apps, Chrome extensions, AI agents, payments, and growth.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `${title} | Hixon.Studio`,
    description,
    url: "/about",
    type: "profile",
  },
  twitter: { title: `${title} | Hixon.Studio`, description },
};

export default function AboutPage() {
  return <AboutClient />;
}
