import { NextRequest, NextResponse } from "next/server";
import { aiError } from "@/lib/ai";
import { CaptionError, getLines, isVideoId, tooMany } from "@/lib/video-captions";

export const maxDuration = 60;

/** English subtitles of a YouTube video. No sign-in: they should simply be there. */
export async function POST(req: NextRequest) {
  const id: unknown = (await req.json().catch(() => null))?.id;
  if (!isVideoId(id)) return aiError("input", 400);
  if (tooMany(req, "captions", 20)) return aiError("wait", 429);
  try {
    return NextResponse.json({ lines: await getLines(id) });
  } catch (e) {
    const code = e instanceof CaptionError ? e.code : "failed";
    return aiError(code, code === "nocaptions" ? 404 : code === "failed" ? 502 : 503);
  }
}
