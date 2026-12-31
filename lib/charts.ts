// Charts from @HixonStudio posts on X. To update: check the X profile for new chart posts.
// To add a chart: drop the image in public/charts/ and add an entry at the TOP of this list.
export type Chart = {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  image: string; // path in /public
  width: number;
  height: number;
  source?: string;
  xUrl?: string; // link to the post on X
};

export const charts: Chart[] = [
  {
    slug: "builder-resolutions-ranked",
    title: "Builder resolutions, ranked by how long they last",
    date: "2026-12-31",
    image: "/charts/builder-resolutions-ranked.webp",
    width: 1600,
    height: 2000,
    source: "Just my opinion",
    xUrl: "https://x.com/HixonStudio/status/2138608646582157431",
  },
  {
    slug: "coding-tool-says-about-you",
    title: "What your coding tool says about you",
    date: "2026-12-31",
    image: "/charts/coding-tool-exposes-you.png",
    width: 1638,
    height: 2048,
    source: "Just my opinion",
    xUrl: "https://x.com/HixonStudio/status/2138699306898993235",
  },
  {
    slug: "devs-going-solo",
    title: "Way more developers are working for themselves",
    date: "2026-12-31",
    image: "/charts/devs-going-solo.png",
    width: 960,
    height: 1200,
    source: "Stack Overflow, 28,488 people in 2025 and 21,115 in 2026",
    xUrl: "https://x.com/HixonStudio/status/2138645703790588089",
  },
  {
    slug: "builder-resolutions-ranked",
    title: "Builder resolutions, ranked by how long they last",
    date: "2026-12-31",
    image: "/charts/new-year-resolutions-ranked.png",
    width: 1638,
    height: 2048,
    source: "Just my opinion",
    xUrl: "https://x.com/HixonStudio/status/2138608646582157431",
  },
  {
    slug: "ai-trust-at-work",
    title: "Only 7 in 100 developers trust AI with big decisions",
    date: "2026-12-30",
    image: "/charts/ai-trust-at-work.png",
    width: 960,
    height: 1200,
    source: "Stack Overflow 2026, 14,304 people",
    xUrl: "https://x.com/HixonStudio/status/2138473782650044657",
  },
  {
    slug: "side-projects-ranked",
    title: "Side projects, ranked by if you'll ever finish them",
    date: "2026-12-30",
    image: "/charts/side-projects-ranked.webp",
    width: 1600,
    height: 2000,
    source: "Just my opinion",
    xUrl: "https://x.com/HixonStudio/status/2138451445783691418",
  },
];

export const X_HANDLE = "HixonStudio";
export const X_URL = `https://x.com/${X_HANDLE}`;
