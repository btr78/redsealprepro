// SERVER-ONLY. Selects the small public sample of questions shown on each
// topic landing page. Imported only by the statically-generated topic page,
// which renders on the server — the full bank never reaches the browser,
// same contract as questionBanks.js.
//
// Two rules drive the selection:
//   1. DETERMINISTIC. The same questions must render on every build. Google
//      treats content that churns each deploy as unstable and ranks it worse.
//   2. CAPPED. These pages exist to rank, not to replace the product. At most
//      SAMPLE_MAX per topic and never more than SAMPLE_FRACTION of a category,
//      so the large majority of the 1,321 questions stays behind the paywall.

import { BANKS } from "./questionBanks";

export const SAMPLE_MAX = 8;        // hard ceiling per topic page
export const SAMPLE_MIN = 4;        // below this a page is too thin to publish
export const SAMPLE_FRACTION = 0.4; // never expose more than 40% of a category

/** All questions belonging to one category of one trade. */
export function categoryQuestions(code, catId) {
  const bank = BANKS[code] || [];
  return bank.filter((q) => q.cat === catId);
}

/**
 * Evenly-spaced deterministic sample. Striding rather than slicing means the
 * page shows questions from across the whole topic instead of only the easy
 * ones at the top of the block.
 */
export function sampleForTopic(code, catId) {
  const all = categoryQuestions(code, catId);
  if (all.length === 0) return { sample: [], total: 0 };

  const n = Math.min(SAMPLE_MAX, Math.max(1, Math.floor(all.length * SAMPLE_FRACTION)));
  if (all.length <= n) return { sample: all, total: all.length };

  const stride = all.length / n;
  const sample = [];
  for (let i = 0; i < n; i++) sample.push(all[Math.floor(i * stride)]);
  return { sample, total: all.length };
}

/** Topics with too few questions to make a page worth publishing. */
export function thinTopics(topics) {
  return topics.filter((t) => categoryQuestions(t.code, t.catId).length < SAMPLE_MIN);
}

/** Build-time coverage report: how much of the bank these pages expose. */
export function coverageReport(topics) {
  let exposed = 0;
  let total = 0;
  for (const code of Object.keys(BANKS)) total += BANKS[code].length;
  for (const t of topics) exposed += sampleForTopic(t.code, t.catId).sample.length;
  return { exposed, total, pct: total ? (exposed / total) * 100 : 0 };
}
