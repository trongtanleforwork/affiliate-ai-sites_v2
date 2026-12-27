import type { APIRoute } from "astro";
import { brand } from "@/brand";
import config from "@/config";
import { renderShareCard } from "@/utils/shareCard";

/** Share image for pages that are not a post. */
export const GET: APIRoute = async ({ url }) => {
  const png = await renderShareCard({
    title: brand.headline,
    host: new URL(config.site.url).hostname,
    url,
  });
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
