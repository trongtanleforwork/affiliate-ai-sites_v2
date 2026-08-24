import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://tech.okeyreview.com/",
    title: "OkeyReview Tech",
    description:
      "Authoritative evaluations, LLM benchmarks, in-depth SaaS reviews, and developer tool comparisons to help tech teams and builders choose the right software.",
    author: "Tan Le",
    profile: "https://tech.okeyreview.com/about/",
    ogImage: "default-og.jpg",
    lang: "en",
    timezone: "UTC",
    dir: "ltr",
  },
  posts: {
    perPage: 6,
    perIndex: 6,
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
  },
  socials: [
    { name: "mail", url: "mailto:info.okeyreview@gmail.com" },
    { name: "facebook", url: "https://www.facebook.com/okeyreview/" },
    { name: "x", url: "https://x.com/okeyreview_auth" },
  ],
  shareLinks: [
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "linkedin", url: "https://www.linkedin.com/shareArticle?mini=true&url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});

