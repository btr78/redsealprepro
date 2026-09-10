// Amazon.ca gear shelf for the free SEO pages.
//
// Server component — it is only links, so nothing ships to the client bundle.
// Renders NOTHING when NEXT_PUBLIC_AMAZON_TAG is unset, so the site is safe to
// deploy before the Associates account is approved.
//
// The disclosure is not optional: Amazon's operating agreement requires it, and
// so does the Competition Bureau's guidance on material connections in Canada.

import { affiliatesFor, amazonUrl, AMAZON_TAG } from "./affiliates";

const C = {
  bg2: "#0e1118",
  border: "#1c2230",
  text: "#e8eaed",
  text2: "#9aa3b2",
  accent: "#ff6b35",
};

export default function AffiliateShelf({ code, tradeShort }) {
  if (!AMAZON_TAG) return null;
  const items = affiliatesFor(code);
  if (items.length === 0) return null;

  return (
    <section
      style={{
        marginTop: 48,
        padding: "22px 20px",
        background: C.bg2,
        border: `1px solid ${C.border}`,
        borderRadius: 12,
      }}
      aria-labelledby="gear-heading"
    >
      <h2
        id="gear-heading"
        style={{ fontSize: 19, margin: "0 0 4px", color: C.text }}
      >
        Gear and references {tradeShort} apprentices actually use
      </h2>
      <p style={{ fontSize: 13, color: C.text2, margin: "0 0 18px" }}>
        Picked to match the topics on this page.{" "}
        <strong style={{ color: C.text2 }}>
          As an Amazon Associate we earn from qualifying purchases
        </strong>{" "}
        — the price you pay is the same either way.
      </p>

      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10 }}>
        {items.map((item) => {
          const href = amazonUrl(item);
          if (!href) return null;
          return (
            <li key={item.label}>
              <a
                href={href}
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                style={{
                  display: "block",
                  padding: "11px 13px",
                  border: `1px solid ${C.border}`,
                  borderRadius: 8,
                  textDecoration: "none",
                }}
              >
                <span style={{ color: C.accent, fontWeight: 600, fontSize: 14.5 }}>
                  {item.label}
                </span>
                <span style={{ display: "block", color: C.text2, fontSize: 13, marginTop: 3 }}>
                  {item.why}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
