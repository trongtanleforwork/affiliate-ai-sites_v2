import type { UIStrings } from "../types";

export default {
  nav: {
    home: "Home",
    posts: "Reviews",
    tags: "Topics",
    about: "About",
    archives: "Archives",
    search: "Search",
  },
  post: {
    publishedAt: "Published at",
    updatedAt: "Updated",
    sharePostIntro: "Share this review",
    sharePostOn: "Share this post on {{platform}}",
    sharePostViaEmail: "Share this post via email",
    tagLabel: "Tags",
    backToTop: "Back to top",
    goBack: "Go back",
    editPage: "Edit page",
    previousPost: "Previous review",
    nextPost: "Next review",
  },
  pagination: {
    prev: "Prev",
    next: "Next",
    page: "Page",
  },
  home: {
    socialLinks: "Social Links",
    featured: "Featured",
    recentPosts: "Recent Posts",
    allPosts: "All Posts",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "All rights reserved.",
  },
  pages: {
    tagTitle: "Topic",
    tagDesc: "Every review about",

    tagsTitle: "Topics",
    tagsDesc: "Pick a topic to see every review about it.",

    postsTitle: "All reviews",
    postsDesc: "Every guide and comparison, newest first.",

    archivesTitle: "Archive",
    archivesDesc: "Every review by month.",

    searchTitle: "Search",
    searchDesc: "Find a product, a brand or a comparison.",
  },
  a11y: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Toggle theme",
    searchPlaceholder: "Search posts...",
    noResults: "No results found",
    goToPreviousPage: "Go to previous page",
    goToNextPage: "Go to next page",
  },
  notFound: {
    title: "404 Not Found",
    message: "This page doesn't exist or has moved.",
    goHome: "Go to the home page",
  },
} satisfies UIStrings;
