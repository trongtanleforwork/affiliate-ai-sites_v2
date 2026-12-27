import config from "@/config";

export const formatDate = (date: Date): string =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: config.site.timezone,
  }).format(date);
