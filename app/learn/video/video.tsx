"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, FileUp, Languages, Loader2, Repeat, RotateCcw, X } from "lucide-react";
import { AuthModal } from "@/components/AuthModal";
import { SUGGESTED } from "@/data/videos";
import { AI_ERRORS, AI_READY, CAPTIONS_READY, postPublic } from "@/lib/ai-client";
import { BATCH, clock, lineAt, parseCaptions, toLines, youtubeId, type Line } from "@/lib/captions";
import { supabase } from "@/lib/supabase";
import { useProgress } from "@/lib/store";
import { YouTubePlayer, type Player } from "./player";
import { aiTranslate, deviceTranslator, fallbackWay, findWay, type Translate, type Way } from "./translate";

type Saved = { id: string; title: string; lines: Line[]; auto?: boolean }; // auto: found by us, not pasted
const STORE = "apple-english-videos";
const KEEP = 8;
const SPEEDS = [0.5, 0.75, 1, 1.25];
const TEXT = "text-navy-900 dark:text-white";
const SOFT = "text-navy-500 dark:text-paper-200";
const CHIP = "inline-flex items-center justify-center gap-1.5 h-11 px-3.5 rounded-xl font-semibold transition-colors";
const CHIP_OFF = "bg-navy-900/[0.05] dark:bg-white/10 text-navy-700 dark:text-paper-100 hover:bg-navy-900/10 dark:hover:bg-white/15";
const CHIP_ON = "bg-navy-900 text-white dark:bg-white dark:text-navy-900";

function readSaved(): Saved[] {
  try {
    const v = JSON.parse(localStorage.getItem(STORE) ?? "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x?.id === "string" && Array.isArray(x.lines) && x.lines.length) : [];
  } catch {
    return [];
  }
}
function writeSaved(list: Saved[]) {
  // Long videos can fill the browser's storage: drop the oldest until it fits
  for (let n = Math.min(list.length, KEEP); n >= 0; n--) {
    try {
      return localStorage.setItem(STORE, JSON.stringify(list.slice(0, n)));
    } catch {}
  }
}

function PasteBox({ id, onLines }: { id: string; onLines: (l: Line[]) => void }) {
  const [raw, setRaw] = useState("");
  const [bad, setBad] = useState(false);
  function use(text: string) {
    const lines = toLines(parseCaptions(text));
    if (!lines.length) return setBad(true);
    onLines(lines);
  }
  return (
    <div className="px-5 pb-5 sm:px-6 sm:pb-6">
      <p className={`mb-3 ${SOFT}`}>Dùng cách này khi bạn muốn bấm từng câu, lặp câu và xem bản dịch bên dưới.</p>
      <ol className="list-decimal pl-5 space-y-1.5 mb-4 text-navy-700 dark:text-paper-100">
        <li>Trên máy tính, <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer" className="font-bold text-apple-600 dark:text-apple-500 underline underline-offset-2">mở video trên YouTube</a>.</li>
        <li>Mở phần mô tả dưới video, bấm <b>Hiện bản chép lời</b> và chọn tiếng Anh.</li>
        <li>Bôi đen toàn bộ, gồm cả mốc giờ, rồi chép và dán vào đây.</li>
      </ol>
      <textarea
        value={raw} onChange={(e) => { setRaw(e.target.value); setBad(false); }} rows={7} aria-label="Bản chép lời"
        placeholder={"0:00\nHello everyone\n0:03\nwelcome back to the channel"}
        className={`w-full rounded-2xl border-2 border-navy-900/15 dark:border-white/20 bg-transparent p-3.5 text-[16px] outline-none focus:border-apple-500 placeholder:text-navy-400 ${TEXT}`}
      />
      {bad && <p role="alert" className="mt-2 text-err-700 dark:text-err-500">Chưa thấy mốc giờ nào. Bạn chép lại cả cột thời gian như 0:00, 0:03 nhé.</p>}
      <div className="flex flex-wrap items-center gap-3 mt-4">
        <button onClick={() => use(raw)} disabled={!raw.trim()} className="btn-bump-ember">Tạo phụ đề</button>
        <label className="btn-bump-ghost cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-apple-500">
          <FileUp className="w-4 h-4" /> Chọn file .srt, .vtt
          <input type="file" accept=".srt,.vtt,.txt" className="sr-only" onChange={async (e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) use(await f.text()); }} />
        </label>
      </div>
    </div>
  );
}

const CARD = "group w-full text-left rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-apple-500";
const Thumb = ({ id, time }: { id: string; time?: string }) => (
  <span className="relative block">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`} alt="" loading="lazy" className="w-full aspect-video object-cover rounded-2xl bg-navy-900/10 dark:bg-white/10" />
    {time && <span className="absolute bottom-2 right-2 rounded-md bg-navy-900/85 px-1.5 py-0.5 text-sm font-semibold tabular-nums text-white">{time}</span>}
  </span>
);

function Suggestions({ onOpen }: { onOpen: (id: string) => void }) {
  const placement = useProgress((s) => s.testScores.placement);
  const [level, setLevel] = useState("A1");
  // Start at the level from the placement test, as the AI chat does
  useEffect(() => {
    if (placement) setLevel(placement.score >= 3 ? "B1" : placement.score === 2 ? "A2" : "A1");
  }, [placement]);
  const group = SUGGESTED.find((g) => g.level === level) ?? SUGGESTED[0];
  return (
    <section className="mt-12">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 className={`font-display text-2xl font-extrabold ${TEXT}`}>Video gợi ý</h2>
        <div role="group" aria-label="Trình độ" className="flex gap-2">
          {SUGGESTED.map((g) => (
            <button key={g.level} aria-pressed={g.level === level} onClick={() => setLevel(g.level)} className={`${CHIP} ${g.level === level ? CHIP_ON : CHIP_OFF}`}>{g.level} <span className="hidden sm:inline font-medium opacity-75">{g.name}</span></button>
          ))}
        </div>
      </div>
      <ul className="grid sm:grid-cols-3 gap-5">
        {group.items.map((v) => (
          <li key={v.id}>
            <button onClick={() => onOpen(v.id)} className={CARD}>
              <Thumb id={v.id} time={clock(v.secs)} />
              <span lang="en" className={`block mt-2 font-bold group-hover:text-apple-600 dark:group-hover:text-apple-500 ${TEXT}`}>{v.title}</span>
              <span className="block text-[15px] text-navy-700 dark:text-paper-100">{v.vi}</span>
              <span className={`block text-sm mt-0.5 ${SOFT}`}>{v.by}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function LinkForm({ onOpen }: { onOpen: (id: string) => void }) {
  const [link, setLink] = useState("");
  const [bad, setBad] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const id = youtubeId(link);
        if (!id) return setBad(true);
        setLink("");
        onOpen(id);
      }}
      className="max-w-3xl"
    >
      <div className="flex gap-2 rounded-2xl border-2 border-navy-900/15 dark:border-white/20 bg-white dark:bg-navy-900 p-1.5 focus-within:border-apple-500">
        <input
          value={link} onChange={(e) => { setLink(e.target.value); setBad(false); }} inputMode="url" autoComplete="off" aria-label="Link video YouTube" aria-invalid={bad}
          placeholder="Dán link YouTube" className={`flex-1 min-w-0 bg-transparent px-3 h-12 text-[17px] outline-none placeholder:text-navy-400 ${TEXT}`}
        />
        <button disabled={!link.trim()} className="px-5 rounded-xl bg-apple-500 hover:bg-apple-600 text-white font-bold disabled:opacity-40 whitespace-nowrap">Mở video</button>
      </div>
      {bad && <p role="alert" className="mt-2 text-err-700 dark:text-err-500">Link này chưa phải link YouTube. Ví dụ đúng: youtube.com/watch?v=… hoặc youtu.be/…</p>}
    </form>
  );
}

export function VideoTab() {
  const [id, setId] = useState<string | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [auto, setAuto] = useState(false);
  const [title, setTitle] = useState("");
  const [saved, setSaved] = useState<Saved[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(""); // caption lookup
  const [playerError, setPlayerError] = useState<"" | "embed" | "load">("");
  const [login, setLogin] = useState(false);

  const [way, setWay] = useState<Way | null>(null);
  const [translate, setTranslate] = useState<Translate | null>(null);
  const [pct, setPct] = useState<number | null>(null);
  const [viError, setViError] = useState("");
  const [showVi, setShowVi] = useState(true);

  const [active, setActive] = useState(-1);
  const [loop, setLoop] = useState<number | null>(null);
  const [speed, setSpeed] = useState(1);
  const player = useRef<Player | null>(null);
  const list = useRef<HTMLOListElement>(null);
  const current = useRef<string | null>(null); // answers for a video that was left are dropped
  const heard = useRef(new Set<number>());
  const addXp = useProgress((s) => s.addXp);

  const fetchCaptions = useCallback(async (vid: string) => {
    if (!CAPTIONS_READY) return;
    setLoading(true);
    setError("");
    try {
      const { lines: got } = await postPublic<{ lines: Line[] }>("/api/captions", { id: vid });
      if (current.current !== vid) return;
      setAuto(true);
      setLines(got);
    } catch (e) {
      if (current.current !== vid) return;
      setError(e instanceof Error ? e.message : "failed");
    } finally {
      if (current.current === vid) setLoading(false);
    }
  }, []);

  const startDevice = useCallback(async () => {
    setPct(0);
    setViError("");
    try {
      const t = await deviceTranslator(setPct);
      setTranslate(() => t);
    } catch {
      // Fall back to the AI, or say plainly that this browser can't
      const next = fallbackWay();
      setWay(next);
      if (next.kind === "ai") setTranslate(() => aiTranslate);
    }
    setPct(null);
  }, []);

  const open = useCallback((vid: string) => {
    const old = readSaved().find((s) => s.id === vid);
    current.current = vid;
    player.current = null;
    heard.current = new Set();
    setId(vid);
    setLines(old?.lines ?? []);
    setAuto(old?.auto ?? false);
    setTitle(old?.title ?? "");
    setActive(-1);
    setLoop(null);
    setSpeed(1);
    setError("");
    setViError("");
    setPlayerError("");
    setLoading(false);
    window.history.replaceState(null, "", `/learn/video?v=${vid}`);
    window.scrollTo({ top: 0 });
    if (!old) fetchCaptions(vid);
  }, [fetchCaptions]);

  function close() {
    current.current = null;
    player.current = null;
    setId(null);
    setSaved(readSaved());
    window.history.replaceState(null, "", "/learn/video");
  }

  // Opened with a link: shared from another app, or a saved address
  useEffect(() => {
    setSaved(readSaved());
    const q = new URLSearchParams(window.location.search);
    const vid = youtubeId(q.get("v") ?? "") ?? youtubeId([q.get("url"), q.get("text"), q.get("title")].filter(Boolean).join(" "));
    if (vid) open(vid);
    findWay().then((w) => {
      setWay(w);
      if (w.kind === "device" && !w.needsClick) startDevice();
      if (w.kind === "ai") setTranslate(() => aiTranslate);
    });
  }, [open, startDevice]);

  // Carry on translating by itself after signing in
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((e) => {
      if (e !== "SIGNED_IN") return;
      setLogin(false);
      setViError((x) => (x === "login" ? "" : x));
    });
    return () => data.subscription.unsubscribe();
  }, []);

  // Translate a batch at a time, starting from what is being watched
  const ours = auto && AI_READY; // translated on the server: no account, nothing to switch on
  const busy = useRef(false);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!(ours || translate) || !id || !showVi || viError || busy.current) return;
    const from = Math.max(0, active - 1);
    const device = !ours && way?.kind === "device";
    // On-device is free, so do the whole video. AI turns are limited, so stay just ahead of the viewer.
    let start = lines.findIndex((l, i) => i >= from && (device || i < from + BATCH / 2) && l.vi === undefined);
    if (start < 0 && device) start = lines.findIndex((l) => l.vi === undefined);
    if (start < 0) return;
    const pick: number[] = [];
    const block = Math.floor(start / BATCH);
    if (ours) for (let i = block * BATCH; i < Math.min(lines.length, (block + 1) * BATCH); i++) pick.push(i);
    else for (let i = start; i < lines.length && pick.length < (device ? 8 : BATCH); i++) if (lines[i].vi === undefined) pick.push(i);
    busy.current = true;
    const job = ours ? postPublic<{ vi: string[] }>("/api/captions/vi", { id, block }).then((a) => a.vi) : translate!(pick.map((i) => lines[i].en));
    job
      .then((vi) => {
        if (current.current === id) setLines((ls) => ls.map((l, i) => (pick.includes(i) ? { ...l, vi: vi[pick.indexOf(i)] ?? "" } : l)));
      })
      .catch((e) => {
        if (current.current !== id) return;
        setViError(device ? "device" : e instanceof Error ? e.message : "failed");
      })
      .finally(() => {
        busy.current = false;
        setTick((n) => n + 1);
      });
  }, [ours, translate, way, id, lines, active, showVi, viError, tick]);

  // Remember the video with its subtitles, so opening it again is instant and free
  useEffect(() => {
    if (!id || !lines.length) return;
    const t = setTimeout(() => writeSaved([{ id, title, lines, auto }, ...readSaved().filter((s) => s.id !== id)]), 600);
    return () => clearTimeout(t);
  }, [id, title, lines, auto]);

  // Keep the spoken line in view, scrolling only the list and never the page
  useEffect(() => {
    const box = list.current;
    const el = box?.children[active] as HTMLElement | undefined;
    if (!box || !el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollTo({ top: el.offsetTop - box.clientHeight / 2 + el.clientHeight / 2, behavior: calm ? "auto" : "smooth" });
  }, [active]);

  function onTime(t: number) {
    if (!lines.length) return;
    if (loop !== null && lines[loop]) {
      const end = Math.min(lines[loop].end + 0.15, lines[loop + 1]?.t ?? Infinity);
      if (t >= end || t < lines[loop].t - 1) return player.current?.seekTo(lines[loop].t, true);
    }
    const i = loop ?? lineAt(lines, t + 0.05);
    if (i === active) return;
    setActive(i);
    if (i >= 0 && !heard.current.has(i)) {
      heard.current.add(i);
      if (heard.current.size === 20) addXp(10);
    }
  }

  function go(i: number) {
    const l = lines[i];
    if (!l) return;
    if (loop !== null) setLoop(i);
    setActive(i);
    player.current?.seekTo(l.t, true);
    player.current?.playVideo();
  }

  if (!id)
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 md:pt-14 pb-24 md:pb-12">
        <header className="max-w-3xl mb-8">
          <h1 className={`font-display font-extrabold text-[38px] sm:text-[48px] lg:text-[56px] leading-[1.1] tracking-[-0.025em] mb-4 [text-wrap:balance] ${TEXT}`}>Xem video, hiểu từng câu.</h1>
          <p className={`text-lg max-w-[38rem] ${SOFT}`}>Dán link một video YouTube tiếng Anh. Phụ đề tiếng Anh chạy theo lời nói, bản dịch tiếng Việt nằm ngay bên dưới.</p>
        </header>
        <LinkForm onOpen={open} />
        {saved.length > 0 && (
          <section className="mt-12">
            <h2 className={`font-display text-2xl font-extrabold mb-4 ${TEXT}`}>Xem gần đây</h2>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {saved.map((s) => (
                <li key={s.id} className="relative">
                  <button onClick={() => open(s.id)} className={CARD}>
                    <Thumb id={s.id} />
                    <span className={`mt-2 font-bold line-clamp-2 group-hover:text-apple-600 dark:group-hover:text-apple-500 ${TEXT}`}>{s.title || "Video YouTube"}</span>
                    <span className={`block text-sm ${SOFT}`}>{s.lines.length} câu</span>
                  </button>
                  <button aria-label={`Xoá ${s.title || "video"} khỏi danh sách`} onClick={() => { const n = saved.filter((x) => x.id !== s.id); writeSaved(n); setSaved(n); }} className="absolute top-2 right-2 w-9 h-9 grid place-items-center rounded-full bg-navy-900/75 text-white hover:bg-navy-900"><X className="w-4 h-4" /></button>
                </li>
              ))}
            </ul>
          </section>
        )}
        <Suggestions onOpen={open} />
      </div>
    );

  // Nothing can be learnt from a video that won't play, so offer another one instead of asking for its transcript
  if (playerError === "embed")
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-24 md:pb-12">
        <div role="alert" className="max-w-3xl mb-6">
          <h1 className={`font-display font-extrabold text-3xl sm:text-[40px] leading-[1.15] tracking-[-0.02em] mb-3 [text-wrap:balance] ${TEXT}`}>Video này chỉ xem được trên YouTube</h1>
          <p className={`text-lg ${SOFT}`}>Chủ kênh không cho phát ở trang khác, hoặc video đã bị gỡ. Phim và ca nhạc hay bị như vậy. Bạn dán link khác, hoặc chọn một video bên dưới.</p>
        </div>
        <LinkForm onOpen={open} />
        <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer" className="inline-block mt-4 font-bold text-apple-600 dark:text-apple-500 underline underline-offset-2">Vẫn muốn xem video này trên YouTube</a>
        <Suggestions onOpen={open} />
      </div>
    );

  const now = lines[Math.max(active, 0)];
  const waiting = (ours || translate) && !viError;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-24 md:pb-10">
      <div className="flex items-center gap-2 mb-3">
        <button onClick={close} aria-label="Chọn video khác" className="p-2 -ml-2 rounded-xl text-navy-700 dark:text-paper-100 hover:bg-navy-900/5 dark:hover:bg-white/10"><ArrowLeft className="w-5 h-5" /></button>
        <h1 className={`font-bold truncate ${TEXT}`}>{title || "Video YouTube"}</h1>
      </div>

      <div className={`grid gap-5 ${lines.length ? "lg:grid-cols-[1.45fr_1fr]" : "lg:grid-cols-2"} items-start`}>
        <div className="min-w-0">
          <YouTubePlayer
            id={id}
            captions={!lines.length && !CAPTIONS_READY}
            onReady={(p) => { player.current = p; const t = p.getVideoData?.().title; if (t) setTitle(t); }}
            onTime={onTime}
            onError={setPlayerError}
          />
          {playerError && (
            <p role="alert" className="mt-3 rounded-xl bg-err-50 dark:bg-err-500/15 text-err-700 dark:text-err-500 px-4 py-2.5">
              Chưa tải được trình phát YouTube. Kiểm tra mạng rồi tải lại trang.
            </p>
          )}

          {now && (
            <>
              <div className="mt-4 min-h-[8.5rem]">
                <p lang="en" className={`text-[22px] sm:text-[26px] leading-snug font-bold [text-wrap:pretty] ${TEXT}`}>{now.en}</p>
                {showVi && (now.vi ? <p lang="vi" className="mt-2 text-[18px] sm:text-[20px] leading-snug text-apple-600 dark:text-apple-500 [text-wrap:pretty]">{now.vi}</p> : waiting && now.vi === undefined && <p className={`mt-2 inline-flex items-center gap-2 ${SOFT}`}><Loader2 className="w-4 h-4 animate-spin" /> Đang dịch…</p>)}
              </div>
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <button onClick={() => go(Math.max(active, 0) - 1)} disabled={active < 1} aria-label="Câu trước" className={`${CHIP} ${CHIP_OFF} disabled:opacity-40`}><ChevronLeft className="w-5 h-5" /></button>
                <button onClick={() => go(Math.max(active, 0))} className={`${CHIP} ${CHIP_OFF}`}><RotateCcw className="w-4 h-4" /> Nghe lại</button>
                <button onClick={() => go(active + 1)} disabled={active >= lines.length - 1} aria-label="Câu sau" className={`${CHIP} ${CHIP_OFF} disabled:opacity-40`}><ChevronRight className="w-5 h-5" /></button>
                <button onClick={() => setLoop(loop === null ? Math.max(active, 0) : null)} aria-pressed={loop !== null} className={`${CHIP} ${loop !== null ? CHIP_ON : CHIP_OFF}`}><Repeat className="w-4 h-4" /> Lặp câu</button>
                <button onClick={() => setShowVi(!showVi)} aria-pressed={showVi} className={`${CHIP} ${showVi ? CHIP_ON : CHIP_OFF}`}><Languages className="w-4 h-4" /> Tiếng Việt</button>
                <button onClick={() => { const n = SPEEDS[(SPEEDS.indexOf(speed) + SPEEDS.length - 1) % SPEEDS.length]; setSpeed(n); player.current?.setPlaybackRate(n); }} aria-label={`Tốc độ ${speed}, bấm để đổi`} className={`${CHIP} ${speed !== 1 ? CHIP_ON : CHIP_OFF} tabular-nums`}>{String(speed).replace(".", ",")}×</button>
              </div>
              {showVi && !ours && way?.kind === "device" && !translate && (
                <div className="mt-4 rounded-2xl bg-hl-200/70 dark:bg-hl-300/15 p-4">
                  <p className={`mb-3 ${TEXT}`}>Trình duyệt của bạn dịch được miễn phí. Lần đầu cần tải gói tiếng Việt, những lần sau dùng ngay.</p>
                  <button onClick={startDevice} disabled={pct !== null} className="btn-bump-ember">{pct !== null ? <><Loader2 className="w-4 h-4 animate-spin" /> Đang tải {pct > 0 && `${pct}%`}</> : "Bật dịch tiếng Việt"}</button>
                </div>
              )}
              {showVi && !ours && way?.kind === "none" && lines.some((l) => !l.vi) && <p className={`mt-4 rounded-2xl bg-hl-200/70 dark:bg-hl-300/15 p-4 ${TEXT}`}>Trình duyệt này chưa dịch được. Bạn mở trang bằng Chrome hoặc Edge bản mới trên máy tính để có bản dịch tiếng Việt miễn phí.</p>}
              {showVi && viError && (
                <p role="alert" className="mt-4 rounded-xl bg-err-50 dark:bg-err-500/15 text-err-700 dark:text-err-500 px-4 py-2.5">
                  {viError === "login" ? "Đăng nhập để AI dịch phụ đề cho bạn." : viError === "limit" || viError === "busy" ? AI_ERRORS[viError].replace("Mai mình nói tiếp nhé!", "Mai xem tiếp nhé!") : "Chưa dịch được đoạn này."}
                  {viError !== "limit" && viError !== "busy" && <button onClick={() => (viError === "login" ? setLogin(true) : ours || translate ? setViError("") : startDevice())} className="ml-2 font-bold underline">{viError === "login" ? "Đăng nhập" : "Thử lại"}</button>}
                </p>
              )}
            </>
          )}
        </div>

        {lines.length > 0 ? (
          <ol ref={list} className="relative h-[46dvh] lg:h-[calc(100dvh-9rem)] overflow-y-auto overscroll-contain rounded-3xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10 p-2" aria-label="Toàn bộ phụ đề">
            {lines.map((l, i) => (
              <li key={i}>
                <button onClick={() => go(i)} aria-current={i === active ? "true" : undefined} className={`w-full text-left flex gap-3 rounded-xl px-3 py-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-apple-500 ${i === active ? "bg-apple-50 dark:bg-apple-500/20" : "hover:bg-navy-900/[0.04] dark:hover:bg-white/5"}`}>
                  <span className={`text-sm tabular-nums pt-0.5 w-10 flex-shrink-0 ${SOFT}`}>{clock(l.t)}</span>
                  <span className="min-w-0">
                    <span lang="en" className={`block font-semibold ${TEXT}`}>{l.en}</span>
                    {showVi && l.vi && <span lang="vi" className={`block text-[15px] mt-0.5 ${SOFT}`}>{l.vi}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        ) : loading ? (
          <p className={`flex items-center gap-3 rounded-3xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10 p-6 ${TEXT}`} role="status"><Loader2 className="w-5 h-5 animate-spin text-apple-500" /> Đang lấy phụ đề tiếng Anh…</p>
        ) : (
          <div>
            {error && (
              <p role="alert" className="mb-3 rounded-xl bg-err-50 dark:bg-err-500/15 text-err-700 dark:text-err-500 px-4 py-2.5">
                {["nocaptions", "quota", "wait"].includes(error) ? AI_ERRORS[error] : "Chưa lấy được phụ đề."}
                {error !== "nocaptions" && error !== "quota" && <button onClick={() => fetchCaptions(id)} className="ml-2 font-bold underline">Thử lại</button>}
              </p>
            )}
            <div className="rounded-3xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10 p-5 sm:p-6 mb-3">
              <h2 className={`font-display text-2xl font-extrabold mb-2 ${TEXT}`}>{error ? "Xem bằng phụ đề của YouTube" : "Phụ đề nằm ngay trong video"}</h2>
              <p className="text-navy-700 dark:text-paper-100 mb-3">Bấm phát là xem được. {error ? "Nếu chưa thấy phụ đề, bấm nút CC trong video." : "Phụ đề tiếng Anh tự bật nếu video có."}</p>
              <p className="text-navy-700 dark:text-paper-100">Muốn tiếng Việt: bấm bánh răng trong video, chọn <b>Phụ đề</b>, rồi <b>Dịch tự động</b> và <b>Tiếng Việt</b>.</p>
            </div>
            <details className="rounded-3xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10">
              <summary className={`cursor-pointer px-5 sm:px-6 py-4 font-bold ${TEXT}`}>Tự thêm bản chép lời</summary>
              <PasteBox key={id} id={id} onLines={(l) => { setError(""); setAuto(false); setLines(l); window.scrollTo({ top: 0 }); }} />
            </details>
          </div>
        )}
      </div>
      {login && <AuthModal onClose={() => setLogin(false)} />}
    </div>
  );
}

