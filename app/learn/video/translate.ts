import { AI_READY, postAi } from "@/lib/ai-client";

type Built = { translate(text: string): Promise<string> };
type BuiltApi = { availability(o: object): Promise<string>; create(o: object): Promise<Built> };
const PAIR = { sourceLanguage: "en", targetLanguage: "vi" };

export type Translate = (lines: string[]) => Promise<string[]>;
/** How this browser can translate: free on the device, through our AI, or not at all. */
export type Way = { kind: "device"; needsClick: boolean } | { kind: "ai" } | { kind: "none" };

const builtIn = () => (self as unknown as { Translator?: BuiltApi }).Translator;

export async function findWay(): Promise<Way> {
  try {
    const a = await builtIn()?.availability(PAIR);
    if (a && a !== "unavailable") return { kind: "device", needsClick: a !== "available" };
  } catch {}
  return AI_READY ? { kind: "ai" } : { kind: "none" };
}

/** The first use may download the language pack, which the browser only allows right after a click. */
export async function deviceTranslator(onProgress: (pct: number) => void): Promise<Translate> {
  const t = await builtIn()!.create({
    ...PAIR,
    monitor: (m: EventTarget) => m.addEventListener("downloadprogress", (e) => onProgress(Math.round((e as ProgressEvent).loaded * 100))),
  });
  return async (lines) => {
    const out: string[] = [];
    for (const l of lines) out.push(await t.translate(l));
    return out;
  };
}

export const aiTranslate: Translate = async (lines) => (await postAi<{ vi: string[] }>("/api/translate", { lines })).vi;
