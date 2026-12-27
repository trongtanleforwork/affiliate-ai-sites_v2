import type { FontData } from "astro:assets";

export function getFontPathByWeight(
  fonts: FontData[],
  weight: number,
  options?: {
    style?: "normal" | "italic";
    /** Satori cannot read woff2, so share images ask for woff. */
    format?: string;
  }
): string | undefined {
  const style = options?.style ?? "normal";
  const format = options?.format ?? "woff";

  // Each format can be listed as its own entry, so look through all of them.
  return fonts
    .filter(font => font.weight === String(weight) && font.style === style)
    .flatMap(font => font.src)
    .find(file => file.format === format)?.url;
}
