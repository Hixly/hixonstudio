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
    slug: "domain-endings-ranked",
    title: "Domain endings, ranked by how much I trust them",
    date: "2027-01-01",
    image: "/charts/domain-endings-ranked.webp",
    width: 1600,
    height: 2000,
    source: "Just my opinion",
    xUrl: "https://x.com/HixonStudio/status/2139136601758519551",
  },
  {
    slug: "claude-code-most-used-agent",
    title: "Developers use Claude Code more than any other agent",
    date: "2027-01-01",
    image: "/charts/claude-code-most-used-agent.webp",
    width: 1600,
    height: 2000,
    source: "Stack Overflow 2026, 12,255 people",
    xUrl: "https://x.com/HixonStudio/status/2139130076360810696",
  },
  {
    slug: "hackyard-chore-games",
    title: "Hackyard builders turned chores into 16 real games",
    date: "2027-01-01",
    image: "/charts/hackyard-chore-games.png",
    width: 960,
    height: 1200,
    source: "Built in one week on hackyard.tech",
    xUrl: "https://x.com/HixonStudio/status/2139111571250991241",
  },
  {
    slug: "hn-launches-5x",
    title: "Hacker News had 5x as many launches in 2026 as in 2022",
    date: "2027-01-01",
    image: "/charts/hn-launches-5x.png",
    width: 960,
    height: 1200,
    source: "Hacker News search, counted Jan 1, 2027",
    xUrl: "https://x.com/HixonStudio/status/2139090595977249197",
  },
  {
    slug: "hackathon-excuses-ranked",
    title: "Hackathon excuses, ranked by how much I buy them",
    date: "2027-01-01",
    image: "/charts/hackathon-excuses-ranked.png",
    width: 1638,
    height: 2048,
    source: "Just my opinion",
    xUrl: "https://x.com/HixonStudio/status/2139025062334460337",
  },
  {
    slug: "hackyard-builders-2026",
    title: "These builders made 129 projects on Hackyard in 2026",
    date: "2027-01-01",
    image: "/charts/hackyard-builders-2026.png",
    width: 960,
    height: 1200,
    source: "8 free solo AI hackathons, hackyard.tech",
    xUrl: "https://x.com/HixonStudio/status/2139008539167212004",
  },
  {
    slug: "build-in-2027-money-won",
    title: "15 people told me what they'd build in 2027. Money won",
    date: "2027-01-01",
    image: "/charts/build-in-2027-money-won.png",
    width: 1638,
    height: 2048,
    source: "Answers to my post on X",
    xUrl: "https://x.com/HixonStudio/status/2138985724217307563",
  },
  {
    slug: "sixteen-hackathon-people",
    title: "Every hackathon has these 16 people",
    date: "2026-12-31",
    image: "/charts/sixteen-hackathon-people.webp",
    width: 1600,
    height: 2000,
    source: "Just my opinion",
    xUrl: "https://x.com/HixonStudio/status/2138787062643847599",
  },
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
