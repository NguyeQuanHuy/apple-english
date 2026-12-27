type Built = { translate(text: string): Promise<string> };
type BuiltApi = { availability(o: object): Promise<string>; create(o: object): Promise<Built> };
const PAIR = { sourceLanguage: "en", targetLanguage: "vi" };

export type Translate = (lines: string[]) => Promise<string[]>;
/** Whether this browser can translate by itself: free, unlimited, on the device. */
export type Way = { kind: "device"; needsClick: boolean } | { kind: "none" };

/** Some Chromium-based browsers have the translator but never answer, so don't wait for ever. */
const within = <T,>(ms: number, p: Promise<T>) => Promise.race([p, new Promise<never>((_, no) => setTimeout(() => no(new Error("timeout")), ms))]);

const builtIn = () => (self as unknown as { Translator?: BuiltApi }).Translator;

export async function findWay(): Promise<Way> {
  try {
    const api = builtIn();
    const a = api && (await within(2500, api.availability(PAIR)));
    if (a && a !== "unavailable") return { kind: "device", needsClick: a !== "available" };
  } catch {}
  return { kind: "none" };
}

/** The first use may download the language pack, which the browser only allows right after a click. */
export async function deviceTranslator(onProgress: (pct: number) => void): Promise<Translate> {
  let moving = false;
  const made = builtIn()!.create({
    ...PAIR,
    monitor: (m: EventTarget) =>
      m.addEventListener("downloadprogress", (e) => {
        moving = true;
        onProgress(Math.round((e as ProgressEvent).loaded * 100));
      }),
  });
  // A download may take minutes; no sign of life in 30 seconds means it isn't coming
  const stuck = new Promise<never>((_, no) => setTimeout(() => !moving && no(new Error("timeout")), 30_000));
  const t = await Promise.race([made, stuck]);
  return async (lines) => {
    const out: string[] = [];
    for (const l of lines) out.push(await t.translate(l));
    return out;
  };
}
