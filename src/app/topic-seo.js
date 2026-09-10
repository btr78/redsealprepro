// Topic-level SEO routes, derived from the trades × their category blocks.
// 9 trades × ~6 categories = 52 pages, each targeting a long-tail query like
// "motor controls PLC practice questions 309A" that the single trade landing
// page cannot rank for on its own.
//
// Client-safe: names and slugs only, NO question content. The questions come
// from the server-only bank in data/topicSamples.js.

import { TRADES_SEO } from "./trades-seo";
import { CATEGORIES_BY_TRADE } from "./tradeCategories";

export const slugifyTopic = (name) =>
  name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[/(),.]/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// [{ trade, code, tradeName, tradeShort, catId, catName, color, target, slug }]
export const TOPICS_SEO = TRADES_SEO.flatMap((t) =>
  (CATEGORIES_BY_TRADE[t.code] || []).map((c) => ({
    trade: t.slug,
    code: t.code,
    tradeName: t.name,
    tradeShort: t.short,
    catId: c.id,
    catName: c.name,
    color: c.color,
    target: c.target,
    slug: slugifyTopic(c.name),
  }))
);

export const topicsForTrade = (tradeSlug) =>
  TOPICS_SEO.filter((x) => x.trade === tradeSlug);

export const findTopic = (tradeSlug, topicSlug) =>
  TOPICS_SEO.find((x) => x.trade === tradeSlug && x.slug === topicSlug);

// Guard against two categories in the same trade colliding to one slug — that
// would silently drop a page from the build.
export function duplicateTopicSlugs() {
  const seen = new Set();
  const dupes = [];
  for (const t of TOPICS_SEO) {
    const key = `${t.trade}/${t.slug}`;
    if (seen.has(key)) dupes.push(key);
    seen.add(key);
  }
  return dupes;
}
