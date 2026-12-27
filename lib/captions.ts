/** Pure helpers for the video tab: read a link, read captions in several formats, regroup them into sentences. */

export type Seg = { t: number; text: string }; // t = start, in seconds
export type Line = { t: number; end: number; en: string; vi?: string };

export const MAX_LINE = 400;
export const BATCH = 30;

/** Finds a YouTube video id in a link, or in shared text that contains one. */
export function youtubeId(input: string): string | null {
  const s = input.trim();
  if (/^[\w-]{11}$/.test(s) && /[\d_A-Z-]/.test(s)) return s;
  const m = s.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:shorts\/|embed\/|live\/|v\/|watch\?(?:[^\s#]*&)?v=))([\w-]{11})(?![\w-])/i);
  return m ? m[1] : null;
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
export const clean = (s: string) =>
  s
    .replace(/&(?:#(\d+)|(\w+));/g, (all, n, name) => (n ? String.fromCodePoint(Math.min(+n, 0x10ffff)) : ENTITIES[name] ?? all))
    .replace(/<[^>]*>/g, "")
    .replace(/\{\\[^}]*\}/g, "")
    .replace(/\[[^\]]{1,40}\]|♪|♫/g, " ") // [Music], [Applause]
    .replace(/(^|\s)>>+\s*/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const secs = (s: string) => s.replace(",", ".").split(":").reduce((a, b) => a * 60 + parseFloat(b), 0);

const STAMP = /^\s*[[(]?((?:\d{1,2}:)?\d{1,3}:\d{2})[\])]?(?!\d)\s*(.*)$/;
// Newer YouTube pages also copy the spoken form of each time: "1 minute, 3 seconds" / "1 phút, 3 giây"
const SPOKEN = /^\s*\d+\s*(?:hours?|minutes?|seconds?|giờ|phút|giây)(?:[\s,]+\d+\s*(?:minutes?|seconds?|phút|giây))*\s*/i;

/** Reads .srt, .vtt, or a transcript copied from YouTube. Returns [] when there are no times in it. */
export function parseCaptions(raw: string): Seg[] {
  const text = raw.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const out: Seg[] = [];
  const push = (t: number, body: string) => {
    const c = clean(body);
    // Rolling auto-captions repeat the previous row; keep only what is new
    if (c && Number.isFinite(t) && c !== out[out.length - 1]?.text) out.push({ t, text: c });
  };
  if (/-->/.test(text)) {
    let last: string[] = [];
    for (const block of text.split(/\n\s*\n/)) {
      const rows = block.split("\n");
      const at = rows.findIndex((r) => r.includes("-->"));
      if (at < 0) continue;
      const body = rows.slice(at + 1).map(clean).filter(Boolean);
      push(secs(rows[at].split("-->")[0].trim()), body.filter((r) => !last.includes(r)).join(" "));
      if (body.length) last = body;
    }
  } else {
    let t: number | null = null;
    let body: string[] = [];
    let fresh = false;
    for (const row of text.split("\n")) {
      const m = row.match(STAMP);
      if (m) {
        if (t !== null) push(t, body.join(" "));
        t = secs(m[1]);
        const rest = m[2].replace(SPOKEN, "");
        body = rest ? [rest] : [];
        fresh = !rest;
      } else if (t !== null) {
        body.push(fresh ? row.replace(SPOKEN, "") : row);
        if (row.trim()) fresh = false;
      }
    }
    if (t !== null) push(t, body.join(" "));
  }
  return out.sort((a, b) => a.t - b.t);
}

const ABBR = /(?:\b(?:Mr|Mrs|Ms|Dr|St|Prof|vs|etc|e\.g|i\.e)|\b[A-Z])\.$/;
const ENDS = /[.!?…]["'”’)]*$/;

/** Captions are cut to fit the screen, often mid-sentence. Regroup them so each line is a sentence worth translating. */
export function toLines(segs: Seg[]): Line[] {
  // 1. Cut every piece at sentence ends, sharing its time out by length
  const parts: { t: number; end: number; text: string }[] = [];
  segs.forEach((s, i) => {
    const words = s.text.split(" ").length;
    const guess = s.t + Math.max(1.5, words * 0.45);
    const next = segs[i + 1]?.t;
    const end = next !== undefined && next > s.t ? Math.min(next, guess + 2) : guess;
    const bits: string[] = [];
    for (const b of s.text.split(/(?<=[.!?…]["'”’)]*)\s+/)) {
      if (bits.length && ABBR.test(bits[bits.length - 1])) bits[bits.length - 1] += ` ${b}`;
      else bits.push(b);
    }
    let used = 0;
    for (const b of bits) {
      const at = (n: number) => s.t + ((end - s.t) * n) / s.text.length;
      parts.push({ t: at(used), end: at(Math.min(used + b.length + 1, s.text.length)), text: b });
      used += b.length + 1;
    }
  });
  // 2. Join pieces until a sentence ends, there is a pause, or the line gets long
  const punctuated = parts.filter((p) => ENDS.test(p.text)).length > parts.length / 12;
  const limit = punctuated ? 150 : 75;
  const lines: Line[] = [];
  let cur: Line | null = null;
  for (const p of parts) {
    if (cur) {
      const stop = (ENDS.test(cur.en) && !ABBR.test(cur.en)) || p.t - cur.end > 1.2 || cur.en.length + p.text.length > limit;
      if (stop) {
        lines.push(cur);
        cur = null;
      }
    }
    if (cur) {
      cur.en += ` ${p.text}`;
      cur.end = p.end;
    } else cur = { t: p.t, end: p.end, en: p.text };
  }
  if (cur) lines.push(cur);
  return lines.map((l) => ({ ...l, t: Math.round(l.t * 100) / 100, end: Math.round(l.end * 100) / 100, en: l.en.slice(0, MAX_LINE) }));
}

/** Index of the line being spoken at time t, or the latest one before it. -1 before the first line. */
export function lineAt(lines: Line[], t: number): number {
  let lo = 0;
  let hi = lines.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (lines[mid].t <= t) lo = mid + 1;
    else hi = mid;
  }
  return lo - 1;
}

export const clock = (t: number) => {
  const s = Math.max(0, Math.floor(t));
  const h = Math.floor(s / 3600);
  const m = Math.floor(s / 60) % 60;
  return `${h ? `${h}:${String(m).padStart(2, "0")}` : m}:${String(s % 60).padStart(2, "0")}`;
};
