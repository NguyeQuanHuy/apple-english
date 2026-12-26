"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Lock, Mic, RotateCcw, Square, Star } from "lucide-react";
import { BEGINNER_PATH as A1_PATH } from "@/data/beginner-lessons";
import { EXTRA_PATH } from "@/data/extra-lessons";
import { DIALOGUES, dialogueKey } from "@/data/dialogues";
import { READINGS, readingKey } from "@/data/readings";
import { SpeakButton } from "@/components/SpeakButton";
import { isRecognitionSupported, listen, similarity } from "@/lib/audio";
import type { Skin } from "@/lib/skins";

type Props = { startHref: string; hasStarted: boolean; completed: string[] };
const PATH = [...A1_PATH, ...EXTRA_PATH];
const LESSON_IDS = PATH.flatMap((u) => u.lessonIds);

const H1 = "font-display font-extrabold tracking-[-0.025em] leading-[1.12] text-[38px] sm:text-[48px] lg:text-[56px] text-navy-900 dark:text-white [text-wrap:balance]";
const LEAD = "text-lg text-navy-500 dark:text-paper-200 leading-relaxed max-w-[34rem]";
const CTA = "inline-flex items-center justify-center gap-2 bg-apple-500 hover:bg-apple-600 text-white font-bold px-7 py-4 rounded-2xl shadow-press active:shadow-none active:translate-y-1 transition-all focus-visible:outline focus-visible:outline-4 focus-visible:outline-apple-100";
const CTA2 = "inline-flex items-center justify-center gap-2 font-bold px-7 py-4 rounded-2xl text-navy-700 dark:text-paper-50 border-2 border-navy-900/10 dark:border-white/20 hover:border-navy-900/30 dark:hover:border-white/40 transition-colors";
const WRAP = "max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 md:pt-16 md:pb-20";
const SPLIT = `${WRAP} grid md:grid-cols-[1.1fr_1fr] gap-12 items-center`;

/* ───────── 1. Game: the real units as a level map ───────── */

function Mascot() {
  return (
    <svg viewBox="0 0 64 70" className="w-full" aria-hidden="true">
      <path d="M22 60v7M42 60v7" stroke="rgb(var(--navy-900))" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M8 40C3 39 1 34 2 30M56 38C61 35 62 29 60 24" stroke="#CC2F35" strokeWidth="3.6" strokeLinecap="round" fill="none" />
      <path d="M32 15.5C27.5 12.6 21.5 12 16.8 14.6C9.6 18.6 7 27 8.6 36.2C10.4 46.8 17.4 58.8 25 60.2C27.8 60.7 29.6 59.2 32 59.2C34.4 59.2 36.2 60.7 39 60.2C46.6 58.8 53.6 46.8 55.4 36.2C57 27 54.4 18.6 47.2 14.6C42.5 12 36.5 12.6 32 15.5Z" fill="#E5484D" />
      <path d="M33.5 12.2C34.6 5.6 39.6 2.6 46.2 3.2C46 9.6 41 13.4 33.5 12.2Z" fill="#2F9E5B" />
      <circle cx="24" cy="32" r="6" fill="#fff" /><circle cx="40" cy="32" r="6" fill="#fff" />
      <circle cx="25.4" cy="32.6" r="2.8" fill="#152033" /><circle cx="38.6" cy="32.6" r="2.8" fill="#152033" />
      <path d="M25 43C28 48.5 36 48.5 39 43Z" fill="#7A1419" />
    </svg>
  );
}

function GameHero({ startHref, hasStarted, completed }: Props) {
  const done = PATH.map((u) => u.lessonIds.every((id) => completed.includes(id)));
  const firstOpen = done.indexOf(false);
  const current = firstOpen < 0 ? PATH.length - 1 : firstOpen;
  const from = Math.max(0, Math.min(current - 1, PATH.length - 5));
  const xs = [50, 74, 58, 28, 46];
  const ys = [44, 128, 218, 300, 388];
  const units = PATH.slice(from, from + 5);
  return (
    <section className={SPLIT}>
      <div>
        <h1 className={`${H1} mb-5`}>Học tiếng Anh như đang phá đảo.</h1>
        <p className={`${LEAD} mb-8`}>{PATH.length} màn, mỗi màn vài bài ngắn. Qua bài nhận XP, học mỗi ngày giữ lửa, sai thì chơi lại chứ không mất mạng.</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href={startHref} className={CTA}>{hasStarted ? "Chơi tiếp" : "Vào màn 1"} <ArrowRight size={18} /></Link>
          <Link href="/games" className={CTA2}>Mini games</Link>
        </div>
      </div>
      <div className="relative h-[440px] max-w-[400px] w-full mx-auto">
        <svg viewBox="0 0 100 440" preserveAspectRatio="none" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <path d="M50 44C74 70 78 100 74 128S70 190 58 218S22 270 28 300S40 360 46 388" fill="none" stroke="rgb(var(--apple-500) / .3)" strokeWidth="12" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {units.map((u, i) => {
          const n = from + i;
          const state = done[n] ? "done" : n === current ? "now" : "lock";
          const node = (
            <span className={`w-[76px] h-[76px] rounded-full grid place-items-center text-2xl font-extrabold font-display ${
              state === "done" ? "bg-hl-300 text-navy-900 shadow-[0_7px_0_0_#C9930F] dark:text-[#2A1B4E]" : state === "now" ? "bg-apple-500 text-white shadow-[0_7px_0_0_rgb(var(--apple-700))]" : "bg-[#DDD3F0] dark:bg-[#3A2C5C] text-navy-400 shadow-[0_7px_0_0_rgb(42_27_78/.18)]"
            }`}>
              {state === "done" ? <Star className="w-8 h-8" fill="currentColor" /> : state === "now" ? n + 1 : <Lock className="w-6 h-6" />}
            </span>
          );
          const left = xs[i] > 50;
          return (
            <div key={u.unit} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${xs[i]}%`, top: ys[i] }}>
              {state === "now" ? <Link href={startHref} aria-label={`Vào màn ${n + 1}: ${u.title}`} className="block hop rounded-full">{node}</Link> : node}
              <span className={`absolute top-1/2 -translate-y-1/2 w-[7.5rem] leading-snug ${left ? "right-[90px] text-right" : "left-[90px]"}`}>
                <span className="block text-xs font-bold text-navy-400">Màn {n + 1}</span>
                <span className="block text-[15px] font-bold text-navy-900 dark:text-white">{u.title}</span>
              </span>
            </div>
          );
        })}
        <div className="absolute w-[84px] left-0 bottom-0"><Mascot /></div>
      </div>
    </section>
  );
}

/* ───────── 2. Minimal: one headline, one question to try ───────── */

function MinimalHero({ startHref, hasStarted }: Props) {
  const [picked, setPicked] = useState<string | null>(null);
  const ok = picked === "goes";
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-16 pb-16 md:pt-24 md:pb-24 text-center">
      <h1 className="font-display font-bold tracking-[-0.035em] leading-[1.08] text-[42px] sm:text-[60px] lg:text-[68px] text-navy-900 dark:text-white [text-wrap:balance] mb-5">Mười phút tiếng Anh.<br />Không gì khác.</h1>
      <p className={`${LEAD} mx-auto mb-9`}>Bài ngắn, giải thích bằng tiếng Việt, không quảng cáo.</p>
      <Link href={startHref} className={CTA}>{hasStarted ? "Học tiếp" : "Bắt đầu"} <ArrowRight size={18} /></Link>
      <div className="mt-16 border-t border-navy-900/10 dark:border-white/15 pt-10">
        <p className="text-sm text-navy-400 mb-4">Thử một câu</p>
        <p className="text-2xl sm:text-3xl font-semibold text-navy-900 dark:text-white mb-6">
          She <span className={`inline-block min-w-[3.4ch] border-b-2 ${!picked ? "border-navy-900/30 dark:border-white/40" : ok ? "border-leaf-500 text-leaf-600 dark:text-leaf-500" : "border-err-500 text-err-600 dark:text-err-500"}`}>{picked ?? "\u00a0"}</span> to school every day.
        </p>
        <div className="flex justify-center gap-2">
          {["go", "goes", "going"].map((o) => (
            <button key={o} onClick={() => setPicked(o)} aria-pressed={picked === o} className={`px-5 py-2.5 rounded-xl border font-semibold transition-colors ${picked === o ? "border-navy-900 dark:border-white" : "border-navy-900/15 dark:border-white/20 hover:border-navy-900/40 dark:hover:border-white/50"}`}>{o}</button>
          ))}
        </div>
        <p className="mt-5 min-h-[1.75rem] text-navy-500 dark:text-paper-200" aria-live="polite">
          {picked && (ok ? "Đúng. She, he, it thì động từ thêm -s hoặc -es." : "Chưa đúng. Chủ ngữ là she, thử lại nhé.")}
        </p>
      </div>
    </section>
  );
}

/* ───────── 3. Premium: navy panel with a live progress board ───────── */

function PremiumHero({ startHref, hasStarted, completed }: Props) {
  const has = (id: string) => completed.includes(id);
  const rows = [
    { name: "Lộ trình A0 đến A2", unit: "bài", done: LESSON_IDS.filter(has).length, total: LESSON_IDS.length, href: "/learn/beginner" },
    { name: "Hội thoại tình huống", unit: "tình huống", done: DIALOGUES.filter((d) => has(dialogueKey(d.id))).length, total: DIALOGUES.length, href: "/learn/talk" },
    { name: "Luyện đọc A1 đến B1", unit: "bài", done: READINGS.filter((r) => has(readingKey(r.id))).length, total: READINGS.length, href: "/learn/reading" },
  ];
  const done = rows.reduce((n, r) => n + r.done, 0);
  const total = rows.reduce((n, r) => n + r.total, 0);
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-14 md:pb-20">
      <div className="rounded-3xl bg-[#0D1A3A] text-white p-6 sm:p-10 lg:p-14 grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-center">
        <div>
          <h1 className={`${H1} !text-white mb-5`}>Tiếng Anh bài bản, từ nền tảng đến TOEIC.</h1>
          <p className="text-lg text-[#C6D0EA] leading-relaxed max-w-[34rem] mb-8">Giáo trình chia theo cấp độ, mỗi phần đều có bài luyện và giải thích tiếng Việt. Bạn luôn biết mình đang ở đâu.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href={startHref} className="inline-flex items-center justify-center gap-2 bg-[#D6AA54] hover:bg-[#E3BC6E] text-[#0D1A3A] font-bold px-7 py-4 rounded-2xl transition-colors">{hasStarted ? "Tiếp tục học" : "Bắt đầu lộ trình"} <ArrowRight size={18} /></Link>
            <Link href="/learn/toeic" className="inline-flex items-center justify-center font-bold px-7 py-4 rounded-2xl border border-white/30 hover:border-white/60 transition-colors">Luyện TOEIC</Link>
          </div>
        </div>
        <div className="rounded-2xl bg-white text-[#0D1A3A] p-5 sm:p-7">
          <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#0D1A3A]/10">
            <p className="font-bold">Tiến độ của bạn</p>
            <p className="font-display text-3xl font-extrabold tabular-nums">{done}<span className="text-base font-semibold text-[#5C6A8C]">/{total}</span></p>
          </div>
          <ul className="divide-y divide-[#0D1A3A]/10">
            {rows.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="block py-4 group">
                  <span className="flex justify-between gap-3 mb-2.5">
                    <span className="font-semibold group-hover:text-[#2A4BA8]">{r.name}</span>
                    <span className="text-sm text-[#5C6A8C] tabular-nums whitespace-nowrap">{r.done}/{r.total} {r.unit}</span>
                  </span>
                  <span className="block h-1.5 rounded-full bg-[#E3E9F5] overflow-hidden"><span className="block h-full bg-[#2A4BA8]" style={{ width: `${(r.done / r.total) * 100}%` }} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────── 4. Friendly: two people saying hello ───────── */

function HelloScene() {
  return (
    <svg viewBox="0 0 520 430" className="w-full" role="img" aria-label="Một cô gái đội nón lá nói Xin chào, một chàng trai đáp Hello, giữa hai người là quyển sách">
      <path d="M58 214C40 108 142 34 262 40C390 46 492 128 480 238C472 316 420 356 262 356C120 356 70 296 58 214Z" fill="#FFD9A8" />
      <circle cx="392" cy="112" r="34" fill="#FFB65C" />
      <path d="M62 262C120 214 178 226 226 262C284 218 372 214 478 262C470 326 412 356 262 356C130 356 78 318 62 262Z" fill="#F6B78A" />
      {/* girl */}
      <path d="M96 356C96 292 124 262 168 262C212 262 240 292 240 356Z" fill="#2E8C7D" />
      <path d="M154 232H182V262C182 278 154 278 154 262Z" fill="#E9A77F" />
      <path d="M126 196C120 240 122 276 134 296C146 284 146 240 146 206ZM210 196C216 240 214 276 202 296C190 284 190 240 190 206Z" fill="#3A2642" />
      <ellipse cx="168" cy="208" rx="33" ry="37" fill="#F6C09B" />
      <path d="M100 186L168 124L236 186C214 198 122 198 100 186Z" fill="#F3D08A" />
      <path d="M116 180L168 132L220 180" fill="none" stroke="#D9AE5C" strokeWidth="2.5" />
      <circle cx="156" cy="212" r="3.4" fill="#3A2642" /><circle cx="181" cy="212" r="3.4" fill="#3A2642" />
      <path d="M159 225C163 231 174 231 178 225" fill="none" stroke="#3A2642" strokeWidth="3" strokeLinecap="round" />
      {/* boy */}
      <path d="M282 356C282 290 310 258 356 258C402 258 430 290 430 356Z" fill="#D14A35" />
      <path d="M342 226H370V258C370 274 342 274 342 258Z" fill="#8A5238" />
      <ellipse cx="356" cy="200" rx="34" ry="38" fill="#A86747" />
      <path d="M320 200C312 156 336 142 360 146C392 146 402 168 392 202C388 182 372 176 352 178C334 178 324 184 320 200Z" fill="#2B1B22" />
      <g fill="none" stroke="#FFF6E9" strokeWidth="3"><circle cx="343" cy="204" r="9.5" /><circle cx="370" cy="204" r="9.5" /><path d="M352.500 204H360.500" /></g>
      <circle cx="343" cy="204" r="3" fill="#2B1B22" /><circle cx="370" cy="204" r="3" fill="#2B1B22" />
      <path d="M346 221C351 228 363 228 368 221Z" fill="#fff" />
      {/* table, book, cups */}
      <rect x="44" y="350" width="436" height="18" rx="9" fill="#8C4F3A" />
      <path d="M262 340C242 326 218 326 200 332V350C220 344 244 344 262 352C280 344 304 344 324 350V332C306 326 282 326 262 340Z" fill="#fff" />
      <path d="M262 340V352" stroke="#E3C9B8" strokeWidth="2.5" />
      <path d="M84 324H112V342C112 350 84 350 84 342Z" fill="#fff" /><path d="M112 329C122 329 122 341 112 341" fill="none" stroke="#fff" strokeWidth="4" />
      {/* bubbles */}
      <g fontFamily="var(--font-round), var(--font-sans), sans-serif" fontWeight="800" fontSize="23" textAnchor="middle">
        <path d="M40 60H182A16 16 0 0 1 198 76V98A16 16 0 0 1 182 114H160L148 130L140 114H40A16 16 0 0 1 24 98V76A16 16 0 0 1 40 60Z" fill="#fff" />
        <text x="111" y="95" fill="#3A2642">Xin chào!</text>
        <path d="M338 52H438A16 16 0 0 1 454 68V88A16 16 0 0 1 438 104H376L364 122L356 104H338A16 16 0 0 1 322 88V68A16 16 0 0 1 338 52Z" fill="#3A2642" />
        <text x="388" y="86" fill="#fff">Hello!</text>
      </g>
    </svg>
  );
}

function FriendlyHero({ startHref, hasStarted }: Props) {
  return (
    <section className={SPLIT}>
      <div>
        <h1 className={`${H1} mb-5`}>Từ “Xin chào” đến “Hello”, mình đi cùng nhau.</h1>
        <p className={`${LEAD} mb-8`}>Quên hết rồi cũng không sao. Bắt đầu từ câu dễ nhất, mỗi bài đều giải thích bằng tiếng Việt, nói sai thì thử lại.</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href={startHref} className={CTA}>{hasStarted ? "Học tiếp nào" : "Bắt đầu nào"} <ArrowRight size={18} /></Link>
          <Link href="/learn/talk" className={CTA2}>Nghe hội thoại</Link>
        </div>
      </div>
      <HelloScene />
    </section>
  );
}

/* ───────── 5. Speaking: a working pronunciation check ───────── */

const PHRASES = [
  { en: "Nice to meet you.", vi: "Rất vui được gặp bạn." },
  { en: "Can I have a coffee, please?", vi: "Cho tôi một ly cà phê nhé." },
  { en: "I have lived here for three years.", vi: "Tôi sống ở đây được ba năm rồi." },
];

function SpeakHero({ startHref }: Props) {
  const [i, setI] = useState(0);
  const [state, setState] = useState<"idle" | "live" | "done" | "error">("idle");
  const [heard, setHeard] = useState("");
  const [supported, setSupported] = useState(true);
  const session = useRef<{ stop: () => void } | null>(null);
  const p = PHRASES[i];
  const score = Math.round(similarity(heard, p.en) * 100);

  useEffect(() => {
    setSupported(isRecognitionSupported());
    return () => session.current?.stop();
  }, []);

  function start() {
    window.speechSynthesis?.cancel();
    setHeard("");
    setState("live");
    session.current = listen({
      onResult: (t) => {
        setHeard(t);
        setState("done");
      },
      onError: () => setState("error"),
    });
  }
  function stop() {
    session.current?.stop();
    setState((s) => (s === "live" ? "idle" : s));
  }

  const live = state === "live";
  return (
    <section className={SPLIT}>
      <div>
        <h1 className={`${H1} mb-5`}>Nói to lên. Máy nghe và chấm cho bạn.</h1>
        <p className={`${LEAD} mb-8`}>Bấm micro, đọc câu tiếng Anh, xem máy nghe ra bao nhiêu phần trăm. Sau đó nhập vai trong {DIALOGUES.length} tình huống đời thường.</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/learn/talk" className={CTA}>Luyện hội thoại <ArrowRight size={18} /></Link>
          <Link href={startHref} className={CTA2}>Học từ đầu</Link>
        </div>
      </div>
      <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-6 sm:p-8 text-center text-white">
        <div className="flex items-center justify-center gap-3">
          <p className="font-display text-2xl sm:text-[28px] font-extrabold leading-snug">{p.en}</p>
          <SpeakButton text={p.en} size="sm" className="flex-shrink-0" />
        </div>
        <p className="text-paper-200 mt-1">{p.vi}</p>
        <div className="relative w-28 h-28 mx-auto my-8">
          <span aria-hidden="true" className={`absolute -inset-4 rounded-full bg-apple-500/25 ${live ? "orb-live" : ""}`} />
          <button onClick={live ? stop : start} disabled={!supported} aria-label={live ? "Dừng nghe" : "Bấm để nói"} className="relative w-28 h-28 rounded-full grid place-items-center bg-apple-500 hover:bg-apple-600 text-white shadow-press transition-colors disabled:opacity-40 focus-visible:outline focus-visible:outline-4 focus-visible:outline-white">
            {live ? <Square className="w-9 h-9" fill="currentColor" /> : <Mic className="w-11 h-11" />}
          </button>
        </div>
        <div className="min-h-[5.5rem]" aria-live="polite">
          {!supported ? (
            <p className="text-paper-200">Trình duyệt này chưa hỗ trợ nhận giọng nói. Bạn mở bằng Chrome hoặc Edge nhé.</p>
          ) : state === "live" ? (
            <p className="font-semibold">Đang nghe…</p>
          ) : state === "error" ? (
            <p className="text-paper-200">Chưa nghe được. Kiểm tra quyền dùng micro rồi thử lại nhé.</p>
          ) : state === "done" ? (
            <>
              <p className="font-display text-3xl font-extrabold tabular-nums">Khớp {score}%</p>
              <p className="text-paper-200">Máy nghe được: “{heard}”</p>
              <p className="font-semibold mt-1">{score >= 90 ? "Rất rõ!" : score >= 60 ? "Gần đúng rồi, nói lại chậm hơn một chút." : "Nghe mẫu một lần rồi thử lại nhé."}</p>
            </>
          ) : (
            <p className="text-paper-200">Bấm micro rồi đọc câu trên</p>
          )}
        </div>
        <button onClick={() => { stop(); setI((i + 1) % PHRASES.length); setState("idle"); setHeard(""); }} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-paper-100 hover:text-white">
          {state === "done" && score >= 90 ? <Check className="w-4 h-4" /> : <RotateCcw className="w-4 h-4" />} Câu khác
        </button>
      </div>
    </section>
  );
}

export function SkinHero({ skin, ...p }: Props & { skin: Skin }) {
  switch (skin) {
    case "game": return <GameHero {...p} />;
    case "minimal": return <MinimalHero {...p} />;
    case "premium": return <PremiumHero {...p} />;
    case "friendly": return <FriendlyHero {...p} />;
    case "ai": return <SpeakHero {...p} />;
    default: return null;
  }
}
