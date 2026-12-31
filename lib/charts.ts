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
    slug: "coding-agents-2026",
    title: "What developers actually code with",
    date: "2026-12-30",
    image: "/charts/coding-agents-2026.webp",
    width: 1600,
    height: 2000,
    source: "Stack Overflow 2026, 12,255 people",
  },
];

export const X_HANDLE = "HixonStudio";
export const X_URL = `https://x.com/${X_HANDLE}`;
