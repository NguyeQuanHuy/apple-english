import { unstable_cache } from "next/cache";
import { BATCH, clean, parseCaptions, toLines, type Line } from "@/lib/captions";

/** Server-only: subtitles and translations for the video tab. Free services only: nothing here may ever cost money. */

const MONTH = 60 * 60 * 24 * 30;
export const isVideoId = (id: unknown): id is string => typeof id === "string" && /^[\w-]{11}$/.test(id);

export class CaptionError extends Error {
  constructor(public code: "off" | "quota" | "nocaptions" | "failed") {
    super(code);
  }
}

const clockMs = (t: number) => `${Math.floor(t / 3600)}:${Math.floor(t / 60) % 60}:${(t % 60).toFixed(3)}`;

/** English subtitles through Supadata, one line per sentence. One credit per video per month, however many learners open it. */
export async function getLines(id: string): Promise<Line[]> {
  const key = process.env.SUPADATA_API_KEY;
  if (!key) throw new CaptionError("off");
  const q = new URLSearchParams({ url: `https://www.youtube.com/watch?v=${id}`, lang: "en", mode: "native" });
  let res: Response;
  try {
    res = await fetch(`${process.env.SUPADATA_BASE_URL ?? "https://api.supadata.ai"}/v1/transcript?${q}`, { headers: { "x-api-key": key }, signal: AbortSignal.timeout(45_000), next: { revalidate: MONTH } });
  } catch (e) {
    console.error("supadata", e instanceof Error ? e.message : e);
    throw new CaptionError("failed");
  }
  if (res.status === 402 || res.status === 429) throw new CaptionError("quota");
  if (res.status === 206 || res.status === 403 || res.status === 404) throw new CaptionError("nocaptions");
  if (res.status !== 200) {
    console.error("supadata", res.status, (await res.text()).slice(0, 200));
    throw new CaptionError("failed");
  }
  const data = await res.json().catch(() => null);
  if (!data || !String(data.lang ?? "en").startsWith("en")) throw new CaptionError("nocaptions");
  const segs = (Array.isArray(data.content) ? data.content : [])
    .filter((c: { text?: unknown; offset?: unknown }) => typeof c?.text === "string" && typeof c.offset === "number")
    // Same clean-up as pasted text: tags, [Music], entities
    .flatMap((c: { text: string; offset: number }) => parseCaptions(`${clockMs(c.offset / 1000)} --> 0\n${c.text.replace(/\s+/g, " ")}`));
  const lines = toLines(segs);
  if (!lines.length) throw new CaptionError("nocaptions");
  return lines;
}

/** One line through MyMemory: free, no key. 5,000 characters a day, or 50,000 when MYMEMORY_EMAIL is set. */
async function translateLine(en: string): Promise<string> {
  const q = new URLSearchParams({ q: en.slice(0, 480), langpair: "en|vi" });
  if (process.env.MYMEMORY_EMAIL) q.set("de", process.env.MYMEMORY_EMAIL);
  const res = await fetch(`${process.env.MYMEMORY_BASE_URL ?? "https://api.mymemory.translated.net"}/get?${q}`, { signal: AbortSignal.timeout(12_000), cache: "no-store" });
  const data = await res.json().catch(() => null);
  const text: unknown = data?.responseData?.translatedText;
  // The used-up notice comes back in place of the translation
  if (res.status === 429 || data?.quotaFinished === true || Number(data?.responseStatus) === 429 || (typeof text === "string" && /^MYMEMORY WARNING/i.test(text))) throw new CaptionError("quota");
  if (!res.ok || Number(data?.responseStatus) !== 200 || typeof text !== "string") throw new CaptionError("failed");
  return clean(text);
}

const cachedTranslation = unstable_cache(
  async (lines: string[]): Promise<string[]> => {
    const vi: string[] = Array(lines.length).fill("");
    let next = 0;
    let missed = 0;
    // A few at a time, to go easy on a free service
    await Promise.all(
      Array.from({ length: 5 }, async () => {
        while (next < lines.length) {
          const i = next++;
          try {
            vi[i] = await translateLine(lines[i]);
          } catch (e) {
            if (e instanceof CaptionError && e.code === "quota") throw e;
            missed++;
          }
        }
      }),
    );
    if (missed > lines.length / 4) throw new CaptionError("failed"); // thrown, so a failure is never remembered
    return vi;
  },
  ["video-vi-2"],
  { revalidate: MONTH },
);

/**
 * Vietnamese for one block of a video's lines. Remembered on the server, so the daily free allowance is spent once per
 * video and not once per learner. Only subtitles we looked up ourselves go through here, never text sent by a browser.
 * The lookup stays outside the cached part: inside it, Next.js skips the lookup's own cache and spends a credit each time.
 */
export async function translateBlock(id: string, block: number): Promise<string[]> {
  const lines = (await getLines(id)).slice(block * BATCH, (block + 1) * BATCH);
  return lines.length ? cachedTranslation(lines.map((l) => l.en)) : [];
}

// A brake on one address hammering the routes. Per server instance, so not a guarantee; see the limits above.
const seen = new Map<string, { n: number; until: number }>();
export function tooMany(req: Request, what: string, perHour: number) {
  const now = Date.now();
  const who = `${what} ${req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "?"}`;
  if (seen.size > 5000) seen.clear();
  const s = seen.get(who);
  if (!s || s.until < now) {
    seen.set(who, { n: 1, until: now + 3_600_000 });
    return false;
  }
  return ++s.n > perHour;
}
