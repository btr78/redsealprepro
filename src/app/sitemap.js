import { TRADES_SEO } from "./trades-seo";
import { TOPICS_SEO } from "./topic-seo";

export default function sitemap() {
  const base = "https://www.redsealprep.pro";
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...TRADES_SEO.map((t) => ({ url: `${base}/${t.slug}`, lastModified: now, changeFrequency: "weekly", priority: 0.9 })),
    // 52 topic pages — one per exam block per trade. Lower priority than the
    // trade hubs they feed, but they are what catches the long-tail searches.
    ...TOPICS_SEO.map((x) => ({ url: `${base}/${x.trade}/${x.slug}`, lastModified: now, changeFrequency: "monthly", priority: 0.7 })),
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
