/**
 * GET /api/cron/keepalive — run daily by Vercel Cron.
 *
 * Supabase's free tier pauses a project after ~7 days of inactivity. This one
 * was paused for roughly two weeks, and because sign-in here resolves a
 * Supabase session before Stripe is ever consulted, subscription verification
 * was failing for paying customers the whole time. The site itself kept
 * serving 200s, which is exactly why it went unnoticed.
 *
 * This app uses Supabase for AUTH only — there are no tables of our own — so
 * the check hits the auth endpoint rather than running a query.
 */
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";   // never cache a liveness check

export async function GET(req: NextRequest) {
  // Vercel Cron sends `Authorization: Bearer $CRON_SECRET`. When the secret
  // isn't set we still run — refusing to run defeats the purpose, and this
  // endpoint only reads public auth settings.
  const secret = process.env.CRON_SECRET;
  if (secret) {
    const auth = req.headers.get("authorization");
    if (auth !== `Bearer ${secret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const url  = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anon) {
    return NextResponse.json({ ok: false, error: "Supabase not configured." }, { status: 503 });
  }

  const started = Date.now();

  // Retry before reporting failure. A cold start can time out the first
  // connection, and a once-a-day cron shouldn't cry wolf over that — two
  // quick retries separate "slow to wake" from "actually down".
  const attempts: string[] = [];
  for (let i = 0; i < 3; i++) {
    if (i > 0) await new Promise(r => setTimeout(r, 1500));
    try {
      const res = await fetch(`${url}/auth/v1/settings`, {
        headers: { apikey: anon },
        cache: "no-store",
      });

      if (res.ok) {
        return NextResponse.json({
          ok: true,
          attempts: i + 1,
          ms: Date.now() - started,
          at: new Date().toISOString(),
        });
      }
      attempts.push(`HTTP ${res.status}`);
    } catch (err) {
      attempts.push(err instanceof Error ? (err.message || err.name) : String(err));
    }
  }

  // Non-200 so a paused or unreachable project shows as FAILED in the
  // Vercel cron log instead of quietly "succeeding".
  return NextResponse.json({
    ok: false,
    error: attempts[attempts.length - 1] || "Unknown failure",
    attempts,
    ms: Date.now() - started,
  }, { status: 500 });
}
