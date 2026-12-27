/** Per-site wording and layout for the home page and post covers. */
export const brand = {
  short: "tech",
  homeTitle: "AI tools and software, compared head to head",
  headline: "Two tools, one budget. Which one do you keep?",
  intro:
    "AI tools, software and developer platforms side by side, with the trade-offs spelled out.",
  searchHint: "Try “Cursor”",
  latestHeading: "Latest comparisons",
  footerText: "AI tools, software and developer platforms, compared.",
  /** "stage": object on a coloured stage. "duel": two names head to head. */
  coverStyle: "duel" as "stage" | "duel",
  /** Illustrations floating around the ring; each links to its review. */
  scene: ["chat", "code", "shield", "cloud", "video"],
  topics: [
    { label: "Productivity", tag: "productivity" },
    { label: "Design tools", tag: "design-tools" },
    { label: "AI coding", tag: "ai-coding" },
    { label: "Privacy and VPN", tag: "vpn" },
    { label: "Cloud hosting", tag: "cloud-hosting" },
  ],
  network: [
    { label: "OkeyReview", href: "https://okeyreview.com/" },
    { label: "OkeyReview Goods", href: "https://goods.okeyreview.com/" },
  ],
};
