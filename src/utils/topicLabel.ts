const SPECIAL: Record<string, string> = {
  ai: "AI",
  api: "API",
  b2b: "B2B",
  devops: "DevOps",
  diy: "DIY",
  edc: "EDC",
  flux: "FLUX",
  led: "LED",
  pkm: "PKM",
  rag: "RAG",
  saas: "SaaS",
  seo: "SEO",
  spf: "SPF",
  vpn: "VPN",
  youtube: "YouTube",
};

/** Tag to readable name: "ai-coding" → "AI coding". */
export function topicLabel(tag: string): string {
  const label = tag
    .split(/[-\s]+/)
    .map(word => SPECIAL[word.toLowerCase()] ?? word)
    .join(" ");
  return label.charAt(0).toUpperCase() + label.slice(1);
}
