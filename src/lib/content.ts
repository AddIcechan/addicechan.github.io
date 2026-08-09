export const platformLabels = {
  "app-store": "App Store",
  "google-play": "Google Play",
  web: "Web",
} as const;

export function categorySlug(category: string) {
  return category
    .normalize("NFKD")
    .toLocaleLowerCase("en")
    .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

export function formatDate(date: Date, locale = "zh-TW") {
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}
