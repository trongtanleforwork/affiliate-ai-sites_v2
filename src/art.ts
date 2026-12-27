import type { ImageMetadata } from "astro";

/**
 * Generic 3D illustrations for covers. They show the kind of product,
 * never the reviewed model, so pages label them as illustrations.
 *
 * To add one: put `name.webp` (480 px, ring 640) and `name-sm.webp` (half that) in
 * `src/assets/art/`, then map a post tag to it below.
 */
const files = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/art/*.webp",
  { eager: true }
);

type Stage = "mint" | "sky" | "lilac" | "peach" | "lemon";

export type Art = {
  name: string;
  label: string;
  stage: Stage;
  large: ImageMetadata;
  small: ImageMetadata;
};

// First match wins, so specific tags come before broad ones.
const byTag: [tag: string, name: string, label: string, stage: Stage][] = [
  ["ai-coding", "code", "AI coding", "mint"],
  ["ai-chatbots", "chat", "AI chatbots", "sky"],
  ["cloud-hosting", "cloud", "Cloud hosting", "peach"],
  ["vpn", "shield", "Privacy and VPN", "sky"],
  ["ai-video", "video", "AI video", "lilac"],
  ["ai-audio", "waveform", "AI audio", "peach"],
  ["pitch-decks", "slides", "Pitch decks", "peach"],
  ["automation", "workflow", "Automation", "lilac"],
  ["ai-image", "picture", "AI images", "lemon"],
  ["knowledge-management", "notebook", "Notes", "lilac"],
  ["seo", "search-chart", "SEO", "mint"],
  ["copywriting", "megaphone", "AI writing", "lemon"],
  ["developer-tools", "code", "Developer tools", "mint"],
  ["cybersecurity", "shield", "Security", "sky"],
  ["design-tools", "picture", "Design tools", "lemon"],
  ["productivity", "notebook", "Productivity", "lilac"],
];

const fallback: (typeof byTag)[number] = ["", "ring", "Review", "sky"];

export function getArt(tags: string[] = []): Art {
  const [, name, label, stage] =
    byTag.find(([tag]) => tags.includes(tag)) ?? fallback;
  return { name, label, stage, ...getArtFiles(name) };
}

export function getArtFiles(name: string) {
  const large = files[`/src/assets/art/${name}.webp`]?.default;
  const small = files[`/src/assets/art/${name}-sm.webp`]?.default;
  if (!large || !small) throw new Error(`Missing illustration: ${name}`);
  return { large, small };
}
