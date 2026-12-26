"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { SpeakButton } from "@/components/SpeakButton";

const PAPER = "bg-white dark:bg-[#1C2536]";
const more = "mt-auto inline-flex items-center gap-1.5 self-start text-[15px] font-bold text-apple-600 dark:text-apple-500 hover:underline";

function Page({ title, n, children, className = PAPER }: { title: string; n: number; children: React.ReactNode; className?: string }) {
  return (
    <div className={`h-full flex flex-col p-6 lg:p-5 xl:p-6 ${className}`}>
      <p className="flex justify-between text-[13px] font-semibold text-navy-400 mb-4"><span>{title}</span><span>{n}</span></p>
      {children}
    </div>
  );
}

const WORDS = [
  { en: "passport", vi: "hộ chiếu" },
  { en: "luggage", vi: "hành lý" },
  { en: "receipt", vi: "hoá đơn, biên lai" },
  { en: "neighbour", vi: "hàng xóm" },
];

/** Faces in reading order: cover, then left/right pages, then the back cover. */
const FACES: { label: string; node: React.ReactNode }[] = [
  {
    label: "Bìa",
    node: (
      <div className="h-full bg-navy-900 text-white flex flex-col items-center justify-center text-center p-6 relative">
        <span aria-hidden="true" className="absolute left-3 inset-y-0 w-px bg-white/20" />
        <LogoMark size={104} />
        <p className="font-display text-3xl font-extrabold mt-5">Vở tiếng Anh</p>
        <p className="text-white/70 mt-1">Lật trang để xem thử</p>
      </div>
    ),
  },
  {
    label: "Sửa bài",
    node: (
      <div className="oli-paper h-full pl-[60px] pr-4 py-6 flex flex-col">
        <p className="text-[13px] font-semibold text-navy-400 mb-9">Sửa bài · 1</p>
        <p className="font-hand text-[27px] lg:text-[23px] xl:text-[26px] leading-[1.35] text-navy-700 dark:text-paper-50">
          She{" "}
          <span className="relative inline-block">
            <span className="line-through decoration-apple-500 decoration-[3px]">go</span>
            <span className="absolute -top-7 left-1/2 -translate-x-1/2 -rotate-3 text-apple-500">goes</span>
          </span>{" "}
          to school every day.
        </p>
        <p className="font-hand text-apple-600 dark:text-apple-500 text-[19px] leading-snug mt-5" style={{ transform: "rotate(-2deg)" }}>He, she, it: động từ thêm -s nhé!</p>
        <div className="mt-auto flex items-center gap-2.5 text-sm text-navy-500 dark:text-paper-200">
          <SpeakButton text="She goes to school every day." size="sm" /> Nghe câu đúng
        </div>
      </div>
    ),
  },
  {
    label: "Từ vựng",
    node: (
      <Page title="Từ vựng" n={2}>
        <ul className="space-y-3.5">
          {WORDS.map((w) => (
            <li key={w.en} className="flex items-center gap-3">
              <SpeakButton text={w.en} size="sm" className="flex-shrink-0" />
              <span className="leading-tight"><span className="block text-lg font-bold text-navy-900 dark:text-white">{w.en}</span><span className="text-[15px] text-navy-500 dark:text-paper-200">{w.vi}</span></span>
            </li>
          ))}
        </ul>
        <Link draggable={false} href="/learn/topics" className={more}>Học thêm từ <ArrowRight size={15} /></Link>
      </Page>
    ),
  },
  {
    label: "Ngữ pháp",
    node: (
      <Page title="Ngữ pháp" n={3}>
        <p className="font-display text-2xl font-extrabold text-navy-900 dark:text-white leading-tight mb-3">Câu điều kiện loại 1</p>
        <p className="rounded-xl bg-hl-200/70 dark:bg-hl-300/15 px-3.5 py-3 font-semibold text-navy-900 dark:text-white leading-snug mb-4">If + hiện tại đơn, will + động từ</p>
        <p className="font-bold text-navy-900 dark:text-white leading-snug">If it rains, I will stay home.</p>
        <p className="text-[15px] text-navy-500 dark:text-paper-200">Nếu trời mưa, tôi sẽ ở nhà.</p>
        <Link draggable={false} href="/learn/grammar/cau-dieu-kien-loai-1" className={more}>Xem bài này <ArrowRight size={15} /></Link>
      </Page>
    ),
  },
  {
    label: "Hội thoại",
    node: (
      <Page title="Hội thoại" n={4}>
        <div className="space-y-2.5 text-[15px] font-semibold leading-snug">
          <p className="w-fit max-w-[88%] rounded-2xl rounded-bl-md bg-navy-900/[0.06] dark:bg-white/10 px-3.5 py-2.5 text-navy-900 dark:text-white">What can I get for you?</p>
          <p className="w-fit max-w-[88%] ml-auto rounded-2xl rounded-br-md bg-apple-500 text-white px-3.5 py-2.5">Can I have a latte, please?</p>
          <p className="w-fit max-w-[88%] rounded-2xl rounded-bl-md bg-navy-900/[0.06] dark:bg-white/10 px-3.5 py-2.5 text-navy-900 dark:text-white">Is that for here or to go?</p>
          <p className="w-fit max-w-[88%] ml-auto rounded-2xl rounded-br-md bg-apple-500 text-white px-3.5 py-2.5">To go, please.</p>
        </div>
        <Link draggable={false} href="/learn/talk/coffee" className={more}>Nhập vai thử <ArrowRight size={15} /></Link>
      </Page>
    ),
  },
  {
    label: "Truyện ngắn",
    node: (
      <Page title="Truyện ngắn" n={5}>
        <p className="font-display text-2xl font-extrabold text-navy-900 dark:text-white leading-tight mb-3">The blue umbrella</p>
        <p className="text-[17px] leading-relaxed text-navy-700 dark:text-paper-100">It is raining hard. Tuan is standing at the bus stop. He has a blue umbrella. An old woman is standing near him…</p>
        <Link draggable={false} href="/learn/reading/rain" className={more}>Đọc tiếp <ArrowRight size={15} /></Link>
      </Page>
    ),
  },
  {
    label: "Lỗi hay gặp",
    node: (
      <Page title="Lỗi hay gặp" n={6}>
        <ul className="space-y-4 text-[17px] leading-snug">
          {[["Open the light.", "Turn on the light."], ["I very like it.", "I really like it."], ["I am agree.", "I agree."]].map(([no, yes]) => (
            <li key={no}>
              <p className="flex gap-2 text-navy-500 dark:text-paper-200"><X className="w-5 h-5 text-err-600 dark:text-err-500 flex-shrink-0" strokeWidth={3} aria-label="Sai" />{no}</p>
              <p className="flex gap-2 font-bold text-navy-900 dark:text-white"><Check className="w-5 h-5 text-leaf-600 dark:text-leaf-500 flex-shrink-0" strokeWidth={3} aria-label="Đúng" />{yes}</p>
            </li>
          ))}
        </ul>
        <Link draggable={false} href="/learn/mistakes" className={more}>Xem 30 lỗi <ArrowRight size={15} /></Link>
      </Page>
    ),
  },
  {
    label: "Bìa sau",
    node: (
      <div className="h-full bg-navy-900 text-white flex flex-col items-center justify-center text-center p-6">
        <p className="font-display text-[26px] leading-tight font-extrabold mb-2">Trang tiếp theo là của bạn</p>
        <p className="text-white/70 mb-6">Xem mình nên bắt đầu từ mức nào.</p>
        <Link draggable={false} href="/level-test" className="inline-flex items-center gap-2 rounded-2xl bg-apple-500 hover:bg-apple-600 px-5 py-3 font-bold">Thử trình độ <ArrowRight size={16} /></Link>
      </div>
    ),
  },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * A book with real 3D page turns. Wide screens show two pages per spread (each sheet has a front and a back);
 * phones show one page at a time. Turn by dragging, clicking a side, the buttons or the arrow keys.
 */
export function FlipBook({ className = "" }: { className?: string }) {
  const [single, setSingle] = useState(false);
  const [turn, setTurn] = useState(0);
  const sheets = single ? FACES.map((_, i) => [i, -1]) : Array.from({ length: FACES.length / 2 }, (_, i) => [i * 2, i * 2 + 1]);
  const last = single ? sheets.length - 1 : sheets.length;

  const book = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const pos = useRef<number[]>([]);
  const vel = useRef<number[]>([]);
  const raf = useRef(0);
  const calm = useRef(false);
  const touched = useRef(false);
  const state = useRef({ turn, single });
  state.current = { turn, single };
  const drag = useRef<{ x: number; sheet: number; from: number; on: boolean; p: number } | null>(null);
  const swallowClick = useRef(false);

  const paint = useCallback(() => {
    const n = els.current.length;
    els.current.forEach((el, i) => {
      if (!el) return;
      const p = pos.current[i] ?? 0;
      const lift = Math.sin(p * Math.PI); // 0 when flat, 1 when the sheet stands upright
      el.style.transform = `rotateY(${-180 * p}deg) skewY(${-3.5 * lift}deg)`;
      el.style.zIndex = String(p > 0.5 ? i + 1 : n * 2 - i);
      el.style.setProperty("--lift", lift.toFixed(3));
      el.style.visibility = state.current.single && p > 0.97 ? "hidden" : "visible";
    });
    if (book.current) {
      // Closed book sits in the middle; opening it slides the spine to the centre
      const x = state.current.single ? 0 : -25 * (1 - (pos.current[0] ?? 0)) + 25 * (pos.current[n - 1] ?? 0);
      book.current.style.transform = `translateX(${x}%)`;
    }
  }, []);

  const run = useCallback(() => {
    cancelAnimationFrame(raf.current);
    let t0 = performance.now();
    const step = (t: number) => {
      const dt = Math.min(0.032, (t - t0) / 1000);
      t0 = t;
      let moving = false;
      els.current.forEach((_, i) => {
        const d = drag.current;
        const held = d?.on && d.sheet === i;
        const goal = held ? d.p : i < state.current.turn ? 1 : 0;
        let p = pos.current[i] ?? 0;
        let v = vel.current[i] ?? 0;
        if (calm.current) {
          p = goal;
          v = 0;
        } else {
          const k = held ? 420 : 46;
          v += ((goal - p) * k - v * 2 * Math.sqrt(k)) * dt;
          p += v * dt;
          if (Math.abs(goal - p) < 0.001 && Math.abs(v) < 0.01) {
            p = goal;
            v = 0;
          } else moving = true;
        }
        pos.current[i] = p;
        vel.current[i] = v;
      });
      paint();
      if (moving || drag.current?.on) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, [paint]);

  useEffect(() => {
    calm.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wide = window.matchMedia("(min-width: 640px)");
    const fit = () => {
      setSingle(!wide.matches);
      setTurn(0);
      pos.current = [];
      vel.current = [];
    };
    fit();
    wide.addEventListener("change", fit);
    // The cover opens by itself once, so visitors see that the book can be turned
    const intro = setTimeout(() => !touched.current && setTurn((t) => t || 1), 1100);
    return () => {
      wide.removeEventListener("change", fit);
      clearTimeout(intro);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  useEffect(() => {
    els.current.length = sheets.length;
    run();
  }, [turn, single, run, sheets.length]);

  const go = (d: number) => {
    touched.current = true;
    setTurn((t) => Math.min(last, Math.max(0, t + d)));
  };

  function down(e: React.PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    const r = e.currentTarget.getBoundingClientRect();
    const closed = !single && (turn === 0 || turn === last);
    const back = closed ? turn === last : (e.clientX - r.left) / r.width < (single ? 0.3 : 0.5);
    drag.current = { x: e.clientX, sheet: back ? turn - 1 : turn, from: back ? 1 : 0, on: false, p: back ? 1 : 0 };
    swallowClick.current = false;
  }
  function move(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.on) {
      if (Math.abs(dx) < 8) return;
      // The direction of the swipe decides which sheet moves
      d.from = dx > 0 ? 1 : 0;
      d.sheet = dx > 0 ? turn - 1 : turn;
      if (d.sheet < 0 || d.sheet >= last) return void (drag.current = null);
      d.on = true;
      d.p = d.from;
      touched.current = true;
      swallowClick.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      run();
    }
    const span = e.currentTarget.getBoundingClientRect().width * (single ? 0.9 : 0.75);
    d.p = clamp(d.from - dx / span);
  }
  function up(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (d.on) {
      const turned = d.from === 0 ? d.p > 0.22 : d.p > 0.78;
      setTurn(turned ? d.sheet + 1 : d.sheet);
      run();
    } else if (e.type === "pointerup" && !(e.target as HTMLElement).closest("a,button")) go(d.from ? -1 : 1);
  }

  // Faces the reader can currently see and use
  const visible = single ? [turn] : [turn * 2 - 1, turn * 2];
  const label = visible.filter((f) => f >= 0 && f < FACES.length).map((f) => FACES[f].label).join(" và ");

  return (
    <div className={className} role="group" aria-roledescription="quyển sách" aria-label="Lật thử vài trang" onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
      <div
        className="flip-stage h-[410px] lg:h-[390px] xl:h-[410px] select-none cursor-grab active:cursor-grabbing"
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onClickCapture={(e) => { if (swallowClick.current) { e.preventDefault(); e.stopPropagation(); swallowClick.current = false; } }}
      >
        <div ref={book} className="flip-3d relative w-full h-full" style={{ transform: single ? undefined : "translateX(-25%)" }}>
          {sheets.map(([front, back], i) => (
            <div
              key={`${single}-${front}`}
              ref={(el) => { els.current[i] = el; }}
              className="flip-3d flip-sheet absolute inset-y-0 right-0 w-full sm:w-1/2"
              style={{ zIndex: sheets.length * 2 - i }}
            >
              <div className="flip-face flip-front" inert={!visible.includes(front)}>{FACES[front].node}</div>
              <div className={`flip-face flip-back ${back < 0 ? PAPER : ""}`} inert={!visible.includes(back)}>{back >= 0 && FACES[back].node}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 flex items-center justify-center gap-4">
        <button onClick={() => go(-1)} disabled={turn === 0} aria-label="Trang trước" className="w-11 h-11 rounded-full border-2 border-navy-900/15 dark:border-white/20 grid place-items-center text-navy-900 dark:text-white hover:border-apple-500 disabled:opacity-30 disabled:hover:border-navy-900/15 transition-colors"><ChevronLeft className="w-5 h-5" /></button>
        <p className="min-w-[11.5rem] text-center text-[15px] font-semibold text-navy-500 dark:text-paper-200" aria-live="polite">{label}</p>
        <button onClick={() => go(1)} disabled={turn === last} aria-label="Trang sau" className="w-11 h-11 rounded-full border-2 border-navy-900/15 dark:border-white/20 grid place-items-center text-navy-900 dark:text-white hover:border-apple-500 disabled:opacity-30 disabled:hover:border-navy-900/15 transition-colors"><ChevronRight className="w-5 h-5" /></button>
      </div>
    </div>
  );
}
