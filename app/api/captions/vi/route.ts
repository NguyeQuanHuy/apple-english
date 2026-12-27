import { NextRequest, NextResponse } from "next/server";
import { aiError } from "@/lib/ai";
import { CaptionError, isVideoId, tooMany, translateBlock } from "@/lib/video-captions";

export const maxDuration = 60;

/** Vietnamese for one block of a video's subtitles. No sign-in, and free. */
export async function POST(req: NextRequest) {
  if (!process.env.SUPADATA_API_KEY) return aiError("off", 503);
  const body = await req.json().catch(() => null);
  const id: unknown = body?.id;
  const block: unknown = body?.block;
  if (!isVideoId(id) || typeof block !== "number" || !Number.isInteger(block) || block < 0 || block > 99) return aiError("input", 400);
  if (tooMany(req, "vi", 200)) return aiError("wait", 429);
  try {
    return NextResponse.json({ vi: await translateBlock(id, block) });
  } catch (e) {
    console.error("translate block", e instanceof Error ? e.message : e);
    // unstable_cache may hand back a plain Error, so go by the message
    const quota = e instanceof Error && (e instanceof CaptionError ? e.code : e.message) === "quota";
    return aiError(quota ? "quota" : "failed", quota ? 503 : 502);
  }
}
