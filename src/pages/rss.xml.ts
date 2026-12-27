import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { getArt } from "@/art";
import { getSortedPosts } from "@/utils/getSortedPosts";
import { getPostUrl } from "@/utils/getPostPaths";
import config from "@/config";

export async function GET() {
  const posts = await getCollection("posts");
  const sortedPosts = getSortedPosts(posts);

  return rss({
    title: config.site.title,
    description: config.site.description,
    site: config.site.url,
    items: sortedPosts.map(({ data, id, filePath }) => {
      const art = getArt(data.tags);
      return {
        link: getPostUrl(id, filePath, config.site.lang),
        title: data.title,
        description: data.description,
        pubDate: new Date(data.modDatetime ?? data.pubDatetime),
        // okeyreview.com reads these to show the same cover as this site.
        customData:
          `<category>${art.label}</category>` +
          `<category domain="art">${art.name}</category>` +
          `<category domain="stage">${art.stage}</category>`,
      };
    }),
  });
}
