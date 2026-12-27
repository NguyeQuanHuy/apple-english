import { NextRequest, NextResponse } from "next/server";
import { aiError } from "@/lib/ai";

export const maxDuration = 60;

// No sign-in: subtitles should simply be there. Lookups are cached for everyone, and this slows down a single
// address hammering the route. It is per server instance, so a brake rather than a guarantee; the hard stop is
// the plan's monthly credit limit at Supadata.
const PER_HOUR = 20;
const seen = new Map<string, { n: number; until: number }>();
function tooMany(ip: string) {
  const now = Date.now();
  if (seen.size > 5000) seen.clear();
  const s = seen.get(ip);
  if (!s || s.until < now) {
    seen.set(ip, { n: 1, until: now + 3_600_000 });
    return false;
  }
  return ++s.n > PER_HOUR;
}

/** English captions of a YouTube video, through Supadata (needs SUPADATA_API_KEY). */
export async function POST(req: NextRequest) {
  const key = process.env.SUPADATA_API_KEY;
  if (!key) return aiError("off", 503);
  const body = await req.json().catch(() => null);
  const id: unknown = body?.id;
  if (typeof id !== "string" || !/^[\w-]{11}$/.test(id)) return aiError("input", 400);
  if (tooMany(req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "?")) return aiError("wait", 429);

  const q = new URLSearchParams({ url: `https://www.youtube.com/watch?v=${id}`, lang: "en", mode: "native" });
  try {
    const res = await fetch(`https://api.supadata.ai/v1/transcript?${q}`, {
      headers: { "x-api-key": key },
      signal: AbortSignal.timeout(45_000),
      next: { revalidate: 60 * 60 * 24 * 30 }, // one credit per video per month, however many learners open it
    });
    if (res.status === 402 || res.status === 429) return aiError("quota", 503);
    if (res.status === 206 || res.status === 403 || res.status === 404) return aiError("nocaptions", 404);
    if (res.status !== 200) {
      console.error("supadata", res.status, (await res.text()).slice(0, 200));
      return aiError("failed", 502);
    }
    const data = await res.json();
    const segs = (Array.isArray(data.content) ? data.content : [])
      .filter((c: { text?: unknown; offset?: unknown }) => typeof c?.text === "string" && typeof c.offset === "number")
      .map((c: { text: string; offset: number }) => ({ t: c.offset / 1000, text: c.text }));
    if (!segs.length || !String(data.lang ?? "en").startsWith("en")) return aiError("nocaptions", 404);
    return NextResponse.json({ segs });
  } catch (e) {
    console.error("supadata", e instanceof Error ? e.message : e);
    return aiError("failed", 502);
  }
}
