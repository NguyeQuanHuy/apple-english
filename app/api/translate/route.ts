import { NextRequest, NextResponse } from "next/server";
import { aiError, takeTurn } from "@/lib/ai";
import { BATCH, MAX_LINE } from "@/lib/captions";
import { translateLines } from "@/lib/video-captions";

export const maxDuration = 60;

/** Translates lines a learner pasted in. Any text can come through here, so it needs a signed-in learner with turns left. */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const lines: unknown = body?.lines;
  if (!Array.isArray(lines) || !lines.length || lines.length > BATCH || !lines.every((l) => typeof l === "string" && l.trim() && l.length <= MAX_LINE)) return aiError("input", 400);
  const turn = await takeTurn(req);
  if (turn instanceof NextResponse) return turn;
  const vi = await translateLines(lines as string[]);
  return vi ? NextResponse.json({ vi, left: turn.left }) : aiError("failed", 502);
}
