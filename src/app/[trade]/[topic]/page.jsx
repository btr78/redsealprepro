// One dynamic route → 52 statically-generated topic pages (9 trades × their
// category blocks). These target the long-tail queries the single trade page
// cannot rank for — "motor controls PLC practice questions 309A" and friends.
//
// Each page shows a capped, deterministic sample of REAL questions with their
// explanations. That is the whole point: thin doorway pages do not rank, and
// genuinely useful free content is what earns the trade page its authority.
// The sample cap in data/topicSamples.js keeps most of the bank behind Pro.

import { TRADES_SEO, findTrade } from "../../trades-seo";
import { TOPICS_SEO, findTopic, topicsForTrade } from "../../topic-seo";
import { sampleForTopic } from "../../data/topicSamples";
import AffiliateShelf from "../../monetize/AffiliateShelf";
import AdSlot from "../../monetize/AdSlot";

export const dynamicParams = false; // only the 52 generated topic routes exist

export function generateStaticParams() {
  return TOPICS_SEO.map((x) => ({ trade: x.trade, topic: x.slug }));
}

const SITE = "https://www.redsealprep.pro";

export async function generateMetadata({ params }) {
  const { trade, topic } = await params;
  const x = findTopic(trade, topic);
  if (!x) return {};
  const { total } = sampleForTopic(x.code, x.catId);
  const title = `${x.catName} — ${x.tradeShort} ${x.code} Practice Questions | RedSeal Prep Pro`;
  const description = `Free ${x.code} ${x.tradeName} practice questions on ${x.catName}, with a written explanation for every answer. ${total} questions in this topic inside RedSeal Prep Pro.`;
  const url = `${SITE}/${x.trade}/${x.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", siteName: "RedSeal Prep Pro", images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

const C = { bg: "#07090f", bg2: "#0e1118", border: "#1c2230", text: "#e8eaed", text2: "#9aa3b2", accent: "#ff6b35", good: "#2ecc71" };
const wrap = { maxWidth: 820, margin: "0 auto", padding: "0 20px" };

export default async function TopicPage({ params }) {
  const { trade, topic } = await params;
  const x = findTopic(trade, topic);
  if (!x) return null;
  const t = findTrade(trade);
  const { sample, total } = sampleForTopic(x.code, x.catId);
  const siblings = topicsForTrade(trade).filter((s) => s.slug !== x.slug);
  const locked = Math.max(0, total - sample.length);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Red Seal Trades", item: SITE },
          { "@type": "ListItem", position: 2, name: `${x.tradeName} (${x.code})`, item: `${SITE}/${x.trade}` },
          { "@type": "ListItem", position: 3, name: x.catName, item: `${SITE}/${x.trade}/${x.slug}` },
        ],
      },
      {
        "@type": "Quiz",
        name: `${x.catName} — ${x.code} ${x.tradeName} Practice Questions`,
        about: { "@type": "Thing", name: x.catName },
        educationalLevel: "Apprenticeship / Certificate of Qualification",
        hasPart: sample.map((q) => ({
          "@type": "Question",
          eduQuestionType: "Multiple choice",
          name: q.q,
          acceptedAnswer: { "@type": "Answer", text: `${q.opts[q.ans]} — ${q.exp}` },
          suggestedAnswer: q.opts
            .map((o, i) => (i === q.ans ? null : { "@type": "Answer", text: o }))
            .filter(Boolean),
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: `How many ${x.catName} questions are on the ${x.code} exam?`,
            acceptedAnswer: { "@type": "Answer", text: `The Red Seal NOA weights ${x.catName} at roughly ${x.target}% of the ${x.tradeName} exam. RedSeal Prep Pro has ${total} practice questions in this block.` },
          },
          {
            "@type": "Question",
            name: `Are these real ${x.code} exam questions?`,
            acceptedAnswer: { "@type": "Answer", text: `No. These are original practice questions written in the style of the Certificate of Qualification. RedSeal Prep Pro is not affiliated with the Red Seal Program or any provincial certification body.` },
          },
        ],
      },
    ],
  };

  return (
    <main style={{ fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif", background: C.bg, color: C.text, minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav style={{ ...wrap, maxWidth: 1100, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderBottom: `1px solid ${C.border}` }}>
        <a href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", color: C.text }}>
          <span style={{ width: 30, height: 30, background: `linear-gradient(135deg, ${C.accent}, #e65100)`, borderRadius: 8, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>⚙️</span>
          <b>RedSeal<span style={{ color: C.accent }}>Prep</span></b>
        </a>
        <a href="/" style={{ background: C.accent, color: "#fff", padding: "9px 18px", borderRadius: 8, fontWeight: 700, fontSize: 13, textDecoration: "none" }}>Start Free →</a>
      </nav>

      <article style={{ ...wrap, padding: "34px 20px 16px" }}>
        <p style={{ fontSize: 13, color: C.text2, margin: "0 0 16px" }}>
          <a href="/" style={{ color: C.text2 }}>Red Seal Trades</a>
          {" › "}
          <a href={`/${x.trade}`} style={{ color: C.text2 }}>{x.tradeName} ({x.code})</a>
          {" › "}
          <span style={{ color: C.text }}>{x.catName}</span>
        </p>

        <div style={{ display: "inline-block", background: "rgba(255,107,53,0.1)", border: "1px solid rgba(255,107,53,0.25)", borderRadius: 20, padding: "5px 14px", fontSize: 12, color: C.accent, fontWeight: 600, marginBottom: 18 }}>
          🇨🇦 {x.code} · BLOCK {x.catId} · ~{x.target}% OF THE EXAM
        </div>

        <h1 style={{ fontSize: "clamp(1.6rem, 4.6vw, 2.5rem)", fontWeight: 900, lineHeight: 1.15, letterSpacing: "-1px", margin: "0 0 16px" }}>
          {x.catName} — {x.tradeShort} ({x.code}) Practice Questions
        </h1>

        <p style={{ fontSize: "1.05rem", color: C.text2, lineHeight: 1.7, maxWidth: 660, margin: "0 0 22px" }}>
          {x.catName} makes up about {x.target}% of the {x.code} {x.tradeName} Red Seal exam.
          Below are {sample.length} free practice questions from this block, each with the
          answer and a plain-English explanation of why it is right.
        </p>

        <a href="/" style={{ display: "inline-block", background: C.accent, color: "#fff", padding: "14px 28px", borderRadius: 10, fontWeight: 800, fontSize: 15.5, textDecoration: "none" }}>
          Practice all {total} {x.catName} questions →
        </a>
      </article>

      <section style={{ ...wrap, padding: "20px 20px 0" }}>
        <h2 style={{ fontSize: "1.4rem", fontWeight: 800, margin: "20px 0 18px" }}>
          Free {x.catName} practice questions
        </h2>

        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 16 }}>
          {sample.map((q, i) => (
            <li key={q.id} style={{ background: C.bg2, border: `1px solid ${C.border}`, borderRadius: 12, padding: "18px 18px 16px" }}>
              <p style={{ fontWeight: 700, fontSize: 15.5, lineHeight: 1.5, margin: "0 0 12px" }}>
                <span style={{ color: C.accent, marginRight: 8 }}>{i + 1}.</span>
                {q.q}
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 12px", display: "grid", gap: 6 }}>
                {q.opts.map((o, oi) => (
                  <li
                    key={oi}
                    style={{
                      fontSize: 14.5,
                      padding: "8px 12px",
                      borderRadius: 8,
                      border: `1px solid ${oi === q.ans ? "rgba(46,204,113,0.4)" : C.border}`,
                      background: oi === q.ans ? "rgba(46,204,113,0.08)" : "transparent",
                      color: oi === q.ans ? C.good : C.text2,
                    }}
                  >
                    <b style={{ marginRight: 8 }}>{String.fromCharCode(65 + oi)}.</b>
                    {o}
                    {oi === q.ans && <b style={{ float: "right" }}>✓</b>}
                  </li>
                ))}
              </ul>
              <p style={{ fontSize: 14, color: C.text2, lineHeight: 1.65, margin: 0, paddingTop: 10, borderTop: `1px solid ${C.border}` }}>
                <b style={{ color: C.text }}>Why:</b> {q.exp}
              </p>
            </li>
          ))}
        </ol>

        <AdSlot slot={process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOPIC} />

        {locked > 0 && (
          <div style={{ marginTop: 28, padding: "22px 20px", background: C.bg2, border: `1px solid ${C.border}`, borderRadius: 12, textAlign: "center" }}>
            <p style={{ fontSize: 16, fontWeight: 700, margin: "0 0 6px" }}>
              {locked} more {x.catName} questions inside
            </p>
            <p style={{ fontSize: 14, color: C.text2, margin: "0 0 16px", lineHeight: 1.6 }}>
              Plus a timed {x.code} exam simulator, spaced-repetition review of every
              question you get wrong, and an AI tutor you can ask “why?”.
            </p>
            <a href="/" style={{ display: "inline-block", background: C.accent, color: "#fff", padding: "13px 26px", borderRadius: 10, fontWeight: 800, fontSize: 15, textDecoration: "none" }}>
              Start free — 20 questions a day →
            </a>
          </div>
        )}

        <AffiliateShelf code={x.code} tradeShort={x.tradeShort} />

        {siblings.length > 0 && (
          <>
            <h2 style={{ fontSize: "1.2rem", fontWeight: 800, margin: "44px 0 12px" }}>
              Other {x.code} exam blocks
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {siblings.map((s) => (
                <a key={s.slug} href={`/${s.trade}/${s.slug}`} style={{ color: C.text2, background: C.bg2, border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 12px", fontSize: 13, textDecoration: "none" }}>
                  {s.catName}
                </a>
              ))}
            </div>
          </>
        )}

        <h2 style={{ fontSize: "1.2rem", fontWeight: 800, margin: "36px 0 12px" }}>Other Red Seal trades</h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {TRADES_SEO.filter((o) => o.slug !== x.trade).map((o) => (
            <a key={o.slug} href={`/${o.slug}`} style={{ color: C.text2, background: C.bg2, border: `1px solid ${C.border}`, borderRadius: 8, padding: "8px 12px", fontSize: 13, textDecoration: "none" }}>
              {o.name} ({o.code})
            </a>
          ))}
        </div>

        <p style={{ fontSize: 12.5, color: "#5b6474", lineHeight: 1.6, margin: "36px 0 0" }}>
          RedSeal Prep Pro is an independent study tool. Practice questions are original
          content written in the style of the Certificate of Qualification and are not
          affiliated with the Red Seal Program, {t?.name ? `the ${t.name} trade board,` : ""} or any
          provincial certification body.
        </p>
      </section>

      <footer style={{ ...wrap, maxWidth: 1100, borderTop: `1px solid ${C.border}`, padding: "24px 20px", marginTop: 40, color: C.text2, fontSize: 13, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
        <span>© {new Date().getFullYear()} RedSeal Prep Pro</span>
        <span><a href="/privacy" style={{ color: C.text2 }}>Privacy</a> · <a href="/terms" style={{ color: C.text2 }}>Terms</a></span>
      </footer>
    </main>
  );
}
