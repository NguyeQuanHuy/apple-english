"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Eye, Pause, Play, RotateCcw, Volume2 } from "lucide-react";
import { DIALOGUES, dialogueKey, getDialogue, type Dialogue } from "@/data/dialogues";
import { useProgress } from "@/lib/store";
import { SpeakButton } from "@/components/SpeakButton";

type Who = "a" | "b";

/** Two speakers get two different voices when the browser has them, otherwise a different pitch. */
function useDialogueVoice() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    setOk(true);
    window.speechSynthesis.getVoices();
    return () => window.speechSynthesis.cancel();
  }, []);

  const say = useCallback((text: string, who: Who, onEnd?: () => void) => {
    if (!("speechSynthesis" in window)) return onEnd?.();
    const synth = window.speechSynthesis;
    synth.cancel();
    const en = synth.getVoices().filter((v) => v.lang.toLowerCase().startsWith("en"));
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.88;
    const voice = who === "a" ? en[0] : en[1];
    if (voice) u.voice = voice;
    if (who === "b" && !en[1]) u.pitch = 1.25;
    u.onend = () => onEnd?.();
    u.onerror = () => onEnd?.();
    synth.speak(u);
  }, []);

  const stop = useCallback(() => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  return { ok, say, stop };
}

function Avatar({ name, who }: { name: string; who: Who }) {
  return (
    <span
      aria-hidden="true"
      className={`w-9 h-9 rounded-full grid place-items-center text-sm font-extrabold flex-shrink-0 ${
        who === "a" ? "bg-navy-900 text-white dark:bg-white dark:text-navy-900" : "bg-apple-500 text-white"
      }`}
    >
      {name.charAt(0)}
    </span>
  );
}

function Bubble({
  d, i, showVi, active, onSpeak,
}: { d: Dialogue; i: number; showVi: boolean; active: boolean; onSpeak: () => void }) {
  const line = d.lines[i];
  const who = line.s;
  const right = who === "b";
  return (
    <li className={`flex items-end gap-2.5 ${right ? "flex-row-reverse" : ""}`}>
      <Avatar name={d.roles[who].name} who={who} />
      <div className={`max-w-[85%] sm:max-w-[75%] ${right ? "text-right" : ""}`}>
        <p className="text-xs font-semibold text-navy-400 mb-1 px-1">{d.roles[who].name}</p>
        <button
          onClick={onSpeak}
          className={`text-left rounded-2xl px-4 py-3 border-2 transition-colors ${
            right ? "rounded-br-md" : "rounded-bl-md"
          } ${
            active
              ? "border-apple-500 bg-apple-50 dark:bg-apple-500/15"
              : right
                ? "border-transparent bg-apple-50/70 dark:bg-apple-500/10 hover:border-apple-500/40"
                : "border-transparent bg-white dark:bg-navy-900 shadow-[0_1px_0_rgba(21,32,51,0.08)] hover:border-navy-900/20 dark:hover:border-white/20"
          }`}
          aria-label={`Nghe câu: ${line.en}`}
        >
          <span className="block text-[17px] font-semibold text-navy-900 dark:text-white leading-snug">{line.en}</span>
          {showVi && <span className="block text-[15px] text-navy-500 dark:text-paper-200 mt-1">{line.vi}</span>}
        </button>
      </div>
    </li>
  );
}

/* ───────── Listen mode: whole dialogue with play-all ───────── */

function Listen({ d, voice }: { d: Dialogue; voice: ReturnType<typeof useDialogueVoice> }) {
  const [showVi, setShowVi] = useState(true);
  const [playing, setPlaying] = useState<number | null>(null);
  const runRef = useRef(0);

  function playFrom(i: number) {
    const run = ++runRef.current;
    const step = (k: number) => {
      if (run !== runRef.current) return;
      if (k >= d.lines.length) return setPlaying(null);
      setPlaying(k);
      voice.say(d.lines[k].en, d.lines[k].s, () => {
        if (run === runRef.current) setTimeout(() => step(k + 1), 450);
      });
    };
    step(i);
  }
  function stopAll() {
    runRef.current++;
    voice.stop();
    setPlaying(null);
  }
  function speakOne(i: number) {
    runRef.current++;
    setPlaying(i);
    voice.say(d.lines[i].en, d.lines[i].s, () => setPlaying((p) => (p === i ? null : p)));
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-5">
        {voice.ok && (
          playing === null ? (
            <button onClick={() => playFrom(0)} className="btn-bump-teal"><Play className="w-4 h-4" fill="currentColor" /> Nghe cả bài</button>
          ) : (
            <button onClick={stopAll} className="btn-bump-teal"><Pause className="w-4 h-4" fill="currentColor" /> Dừng</button>
          )
        )}
        <button onClick={() => setShowVi((v) => !v)} aria-pressed={!showVi} className="text-sm font-semibold px-3 py-2 rounded-xl text-navy-700 dark:text-paper-100 bg-navy-900/[0.05] dark:bg-white/10 hover:bg-navy-900/10">
          {showVi ? "Ẩn tiếng Việt" : "Hiện tiếng Việt"}
        </button>
      </div>
      <ol className="space-y-4">
        {d.lines.map((_, i) => (
          <Bubble key={i} d={d} i={i} showVi={showVi} active={playing === i} onSpeak={() => speakOne(i)} />
        ))}
      </ol>
      <p className="text-sm text-navy-400 mt-4">Bấm vào một câu để nghe riêng câu đó.</p>
    </div>
  );
}

/* ───────── Role-play mode ───────── */

function RolePlay({ d, voice, onFinish }: { d: Dialogue; voice: ReturnType<typeof useDialogueVoice>; onFinish: () => void }) {
  const [role, setRole] = useState<Who | null>(null);
  const [step, setStep] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const line = d.lines[step];
  const myTurn = role !== null && line?.s === role;

  // Partner lines are read aloud as soon as they appear
  useEffect(() => {
    if (role === null || done || !line) return;
    if (line.s !== role) voice.say(line.en, line.s);
  }, [role, step, done]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [step, revealed, done]);

  function reveal() {
    setRevealed(true);
    voice.say(line.en, line.s);
  }
  function next() {
    if (step < d.lines.length - 1) {
      setStep(step + 1);
      setRevealed(false);
    } else {
      voice.stop();
      setDone(true);
      onFinish();
    }
  }
  function restart(r: Who | null) {
    voice.stop();
    setRole(r);
    setStep(0);
    setRevealed(false);
    setDone(false);
  }

  if (role === null) {
    return (
      <div className="rounded-3xl border-2 border-navy-900/[0.08] dark:border-white/10 bg-white dark:bg-navy-900 p-6 sm:p-8">
        <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white mb-2">Bạn muốn đóng vai ai?</h2>
        <p className="text-navy-500 dark:text-paper-200 mb-6">
          Máy đọc lời người kia. Đến lượt bạn, nhìn nghĩa tiếng Việt, nói to câu tiếng Anh, rồi bấm xem để so sánh.
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          {(["a", "b"] as Who[]).map((w) => (
            <button key={w} onClick={() => restart(w)} className="flex items-center gap-3 p-4 rounded-2xl border-2 border-navy-900/10 dark:border-white/15 hover:border-apple-500 text-left transition-colors">
              <Avatar name={d.roles[w].name} who={w} />
              <span>
                <span className="block font-bold text-navy-900 dark:text-white">{d.roles[w].name}</span>
                <span className="block text-sm text-navy-500 dark:text-paper-200">{d.roles[w].role}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const shown = d.lines.slice(0, done ? d.lines.length : step);

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-5">
        <p className="text-sm font-semibold text-navy-500 dark:text-paper-200">
          Bạn là <span className="text-navy-900 dark:text-white">{d.roles[role].name}</span> · lượt {Math.min(step + 1, d.lines.length)}/{d.lines.length}
        </p>
        <button onClick={() => restart(null)} className="text-sm font-semibold text-navy-500 hover:text-navy-900 dark:text-paper-200 dark:hover:text-white">Đổi vai</button>
      </div>

      <ol className="space-y-4">
        {shown.map((_, i) => (
          <Bubble key={i} d={d} i={i} showVi={false} active={false} onSpeak={() => voice.say(d.lines[i].en, d.lines[i].s)} />
        ))}

        {!done && line && (
          myTurn ? (
            <li className="flex items-end gap-2.5 flex-row-reverse">
              <Avatar name={d.roles[line.s].name} who={line.s} />
              <div className="max-w-[85%] sm:max-w-[75%] text-right">
                <p className="text-xs font-semibold text-apple-600 dark:text-apple-500 mb-1 px-1">Đến lượt bạn</p>
                <div className="text-left rounded-2xl rounded-br-md px-4 py-3 border-2 border-dashed border-apple-500 bg-white dark:bg-navy-900">
                  <p className="text-[15px] text-navy-500 dark:text-paper-200">Nói bằng tiếng Anh:</p>
                  <p className="text-[17px] font-semibold text-navy-900 dark:text-white">{line.vi}</p>
                  {revealed && (
                    <p className="mt-2 pt-2 border-t border-navy-900/10 dark:border-white/10 text-[17px] font-semibold text-leaf-700 dark:text-leaf-500 flex items-start gap-2">
                      <span className="flex-1">{line.en}</span>
                      <SpeakButton text={line.en} size="sm" className="flex-shrink-0" />
                    </p>
                  )}
                </div>
              </div>
            </li>
          ) : (
            <Bubble d={d} i={step} showVi={false} active onSpeak={() => voice.say(line.en, line.s)} />
          )
        )}
      </ol>

      <div ref={endRef} className="mt-6 flex flex-wrap justify-end gap-2">
        {done ? (
          <div className="w-full rounded-3xl bg-leaf-50 dark:bg-leaf-500/15 p-6 text-center">
            <p className="font-hand text-apple-500 text-3xl mb-1" style={{ transform: "rotate(-2deg)" }}>Xong rồi!</p>
            <p className="font-semibold text-navy-900 dark:text-white mb-4">Bạn đã nói hết vai {d.roles[role].name}. Thử đổi vai để luyện cả hai phía.</p>
            <div className="flex flex-wrap justify-center gap-2">
              <button onClick={() => restart(role === "a" ? "b" : "a")} className="btn-bump-teal">Đóng vai {d.roles[role === "a" ? "b" : "a"].name}</button>
              <button onClick={() => restart(role)} className="btn-bump-ghost"><RotateCcw className="w-4 h-4" /> Luyện lại</button>
            </div>
          </div>
        ) : myTurn && !revealed ? (
          <button onClick={reveal} className="btn-bump-ember"><Eye className="w-4 h-4" /> Mình đã nói, xem đáp án</button>
        ) : (
          <>
            {!myTurn && voice.ok && (
              <button onClick={() => voice.say(line.en, line.s)} className="btn-bump-ghost"><Volume2 className="w-4 h-4" /> Nghe lại</button>
            )}
            <button onClick={next} className="btn-bump-teal">{step < d.lines.length - 1 ? "Tiếp" : "Hoàn thành"} <ArrowRight className="w-4 h-4" /></button>
          </>
        )}
      </div>
    </div>
  );
}

/* ───────── Page ───────── */

export default function DialoguePage() {
  const params = useParams<{ id: string }>();
  const d = getDialogue(params.id);
  const voice = useDialogueVoice();
  const [mode, setMode] = useState<"listen" | "role">("listen");
  const addXp = useProgress((s) => s.addXp);
  const markLessonComplete = useProgress((s) => s.markLessonComplete);
  const completed = useProgress((s) => s.completedLessons);

  if (!d) {
    return (
      <div className="max-w-md mx-auto px-4 pt-16 pb-24 text-center">
        <p className="text-lg text-navy-700 dark:text-paper-100 mb-4">Không tìm thấy đoạn hội thoại này.</p>
        <Link href="/learn/talk" className="font-bold text-apple-600 dark:text-apple-500">Xem tất cả hội thoại</Link>
      </div>
    );
  }

  const idx = DIALOGUES.findIndex((x) => x.id === d.id);
  const nextD = DIALOGUES[idx + 1];

  function finish() {
    const key = dialogueKey(d!.id);
    const first = !completed.includes(key);
    addXp(first ? 15 : 5);
    if (first) markLessonComplete(key);
  }

  function switchMode(m: "listen" | "role") {
    voice.stop();
    setMode(m);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-12">
      <Link href="/learn/talk" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-500 dark:text-paper-200 hover:text-navy-900 dark:hover:text-white">
        <ArrowLeft className="w-4 h-4" /> Tất cả hội thoại
      </Link>

      <header className="mt-6 mb-6">
        <p className="text-sm font-semibold text-navy-400">{d.level} · {d.titleEn}</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-navy-900 dark:text-white mb-2">{d.title}</h1>
        <p className="text-navy-500 dark:text-paper-200">{d.situation}</p>
      </header>

      <div role="tablist" aria-label="Cách luyện" className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-navy-900/[0.05] dark:bg-white/10 mb-6">
        {([["listen", "Nghe hội thoại"], ["role", "Nhập vai"]] as const).map(([m, label]) => (
          <button
            key={m}
            role="tab"
            aria-selected={mode === m}
            onClick={() => switchMode(m)}
            className={`py-2.5 rounded-xl text-[15px] font-bold transition-colors ${mode === m ? "bg-navy-900 text-white dark:bg-white dark:text-navy-900" : "text-navy-500 dark:text-paper-200 hover:text-navy-900 dark:hover:text-white"}`}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === "listen" ? <Listen d={d} voice={voice} /> : <RolePlay key={d.id} d={d} voice={voice} onFinish={finish} />}

      <section className="mt-12">
        <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white mb-3">Mẫu câu đáng nhớ</h2>
        <div className="oli-paper rounded-2xl border border-navy-900/10 dark:border-white/10 pl-16 pr-4 sm:pr-5 py-5">
          <p className="font-hand text-apple-500 text-xl mb-3" style={{ transform: "rotate(-1.5deg)" }}>Chép vào vở</p>
          <ul className="space-y-4">
            {d.phrases.map((p) => (
              <li key={p.en} className="flex items-start gap-3">
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-navy-900 dark:text-white">{p.en}</p>
                  <p className="font-semibold text-apple-600 dark:text-apple-500">{p.vi}</p>
                  <p className="text-[15px] text-navy-500 dark:text-paper-200">{p.note}</p>
                </div>
                <SpeakButton text={p.en.replace(/…/g, "")} size="sm" className="flex-shrink-0" />
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4 rounded-2xl bg-hl-200/70 dark:bg-hl-300/15 p-5">
          <p className="font-bold text-navy-900 dark:text-white mb-1">Mẹo nhỏ</p>
          <p className="text-navy-700 dark:text-paper-100 leading-relaxed">{d.tip}</p>
        </div>
      </section>

      {nextD && (
        <Link href={`/learn/talk/${nextD.id}`} className="group mt-10 flex items-center justify-between gap-4 rounded-2xl bg-navy-900 text-white p-5 dark:bg-white dark:text-navy-900">
          <span>
            <span className="block text-sm text-white/60 dark:text-navy-500">Tình huống tiếp theo</span>
            <span className="block font-bold text-lg">{nextD.title}</span>
          </span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      )}
    </div>
  );
}
