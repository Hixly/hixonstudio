import type { Metadata } from "next";
import BlogClient from "@/components/BlogClient";

const title = "Writing";
const description =
  "Articles by Hix on Hackyard, Reroll, local AI agents, and the products I'm shipping.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `${title} | Hixon.Studio`,
    description,
    url: "/blog",
    type: "website",
  },
  twitter: { title: `${title} | Hixon.Studio`, description },
};

export default function BlogPage() {
  return <BlogClient />;
}
