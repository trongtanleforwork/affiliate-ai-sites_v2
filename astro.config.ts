import {
  defineConfig,
  envField,
  fontProviders,
  svgoOptimizer,
} from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { unified } from "@astrojs/markdown-remark";
import remarkToc from "remark-toc";
import remarkCollapse from "remark-collapse";
import rehypeCallouts from "rehype-callouts";
import {
  transformerNotationDiff,
  transformerNotationHighlight,
  transformerNotationWordHighlight,
} from "@shikijs/transformers";
import { transformerFileName } from "./src/utils/transformers/fileName";
import { rehypeReview } from "./src/utils/rehypeReview";
import config from "./astro-paper.config";

export default defineConfig({
  server: {
    host: "0.0.0.0",
    port: 3000,
  },
  site: config.site.url,
  integrations: [
    mdx(),
    sitemap({
      filter: page =>
        config.features?.showArchives !== false || !page.endsWith("/archives/"),
    }),
  ],
  i18n: {
    locales: ["en"],
    defaultLocale: "en",
    routing: {
      prefixDefaultLocale: false,
    },
  },
  markdown: {
    processor: unified({
      remarkPlugins: [
        remarkToc,
        [remarkCollapse, { test: "Table of contents" }],
      ],
      rehypePlugins: [rehypeCallouts, [rehypeReview, { site: config.site.url }]],
    }),
    shikiConfig: {
      themes: { light: "github-light-default", dark: "github-dark-default" },
      defaultColor: false,
      wrap: false,
      transformers: [
        transformerFileName({ style: "v2", hideDot: false }),
        transformerNotationHighlight(),
        transformerNotationWordHighlight(),
        transformerNotationDiff({ matchAlgorithm: "v3" }),
      ],
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      name: "Bricolage Grotesque",
      cssVariable: "--font-bricolage",
      provider: fontProviders.google(),
      fallbacks: ["sans-serif"],
      weights: [700, 800],
      styles: ["normal"],
      subsets: ["latin"],
    },
    {
      name: "Source Sans 3",
      cssVariable: "--font-source-sans",
      provider: fontProviders.google(),
      fallbacks: ["sans-serif"],
      weights: [400, 600, 700],
      styles: ["normal", "italic"],
      subsets: ["latin"],
    },
    {
      name: "Google Sans Code",
      cssVariable: "--font-google-sans-code",
      provider: fontProviders.google(),
      fallbacks: ["monospace"],
      weights: [400, 700],
      styles: ["normal"],
      subsets: ["latin"],
    },
    // Share images only: they are drawn at build time and cannot read woff2.
    // Kept apart so readers never download these larger files.
    {
      name: "Bricolage Grotesque",
      cssVariable: "--font-card-title",
      provider: fontProviders.google(),
      weights: [700],
      styles: ["normal"],
      subsets: ["latin"],
      formats: ["woff"],
    },
    {
      name: "Source Sans 3",
      cssVariable: "--font-card-text",
      provider: fontProviders.google(),
      weights: [600],
      styles: ["normal"],
      subsets: ["latin"],
      formats: ["woff"],
    },
  ],
  env: {
    schema: {
      PUBLIC_GOOGLE_SITE_VERIFICATION: envField.string({
        access: "public",
        context: "client",
        optional: true,
      }),
    },
  },
  experimental: {
    svgOptimizer: svgoOptimizer(),
  },
});
