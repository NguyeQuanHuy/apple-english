import { NextRequest, NextResponse } from "next/server";
import { aiError, takeTurn } from "@/lib/ai";

export const maxDuration = 60;

/** English captions of a YouTube video, through Supadata (needs SUPADATA_API_KEY). Signed-in learners only: each lookup costs a credit. */
export async function POST(req: NextRequest) {
  const key = process.env.SUPADATA_API_KEY;
  if (!key) return aiError("off", 503);
  const body = await req.json().catch(() => null);
  const id: unknown = body?.id;
  if (typeof id !== "string" || !/^[\w-]{11}$/.test(id)) return aiError("input", 400);
  const turn = await takeTurn(req, false);
  if (turn instanceof NextResponse) return turn;

  const q = new URLSearchParams({ url: `https://www.youtube.com/watch?v=${id}`, lang: "en", mode: "native" });
  try {
    const res = await fetch(`https://api.supadata.ai/v1/transcript?${q}`, {
      headers: { "x-api-key": key },
      signal: AbortSignal.timeout(45_000),
      next: { revalidate: 60 * 60 * 24 }, // the same video on the same day costs one credit, not one per learner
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
