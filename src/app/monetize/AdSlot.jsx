"use client";

// A single AdSense unit for the free SEO pages.
//
// Renders nothing at all unless NEXT_PUBLIC_ADSENSE_CLIENT is set, so this is
// safe to ship before AdSense approves the site.
//
// The <ins> is rendered server-side so it is present in the prerendered HTML —
// an ad unit that only appears after hydration fills late and shifts the page.
// The subscriber check therefore runs the other way round: render for everyone,
// then hide after mount for anyone holding an `rsp_token`. Server and client
// markup match on first paint, so there is no hydration mismatch.
//
// Never place this inside the quiz itself. AdSense policy aside, ads beside a
// timed exam are the fastest way to make a $12/month tool feel like a free one.

import { useEffect, useRef, useState } from "react";

const CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "";

export default function AdSlot({ slot, format = "auto", label = true }) {
  const [hidden, setHidden] = useState(false);
  const pushed = useRef(false);

  useEffect(() => {
    if (!CLIENT || !slot) return;

    let subscriber = false;
    try {
      subscriber = Boolean(window.localStorage.getItem("rsp_token"));
    } catch {
      subscriber = false; // private mode / storage blocked — treat as free user
    }

    if (subscriber) {
      setHidden(true);
      return; // never request an ad for someone who paid to not see them
    }

    if (pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      /* adblocker or script blocked — leave the reserved space empty */
    }
  }, [slot]);

  if (!CLIENT || !slot || hidden) return null;

  return (
    <div style={{ margin: "32px 0", minHeight: 90 }}>
      {label && (
        <div
          style={{
            fontSize: 11,
            letterSpacing: 0.6,
            textTransform: "uppercase",
            color: "#5b6474",
            marginBottom: 6,
          }}
        >
          Advertisement
        </div>
      )}
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
