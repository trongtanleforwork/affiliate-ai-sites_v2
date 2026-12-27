import type { CollectionEntry } from "astro:content";

/** Policy pages live in the posts collection but are not reviews. */
export const isReview = ({ filePath }: CollectionEntry<"posts">): boolean =>
  !filePath?.includes("/policy/");
