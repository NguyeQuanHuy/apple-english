"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from "lucide-react";
import { readingKey, readingWordCount, type Reading } from "@/data/readings";
import { SpeakButton } from "@/components/SpeakButton";
import { useProgress } from "@/lib/store";

/** Underlines the new words inside one sentence. */
function Marked({ text, words }: { text: string; words: Reading["words"] }) {
  const parts = useMemo(() => {
    const escaped = [...words]
      .sort((a, b) => b.w.length - a.w.length)
      .map((x) => x.w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    return text.split(new RegExp(`\\b(${escaped.join("|")})\\b`, "g"));
  }, [text, words]);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 ? <span key={i} className="underline decoration-apple-500/60 decoration-2 underline-offset-4">{p}</span> : p
      )}
    </>
  );
}

function Quiz({ r }: { r: Reading }) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => r.questions.map(() => null));
  const completed = useProgress((s) => s.completedLessons);
  const addXp = useProgress((s) => s.addXp);
  const markLessonComplete = useProgress((s) => s.markLessonComplete);
  const [earned, setEarned] = useState(0);
  const score = answers.filter((a, i) => a === r.questions[i].correctIndex).length;
  const finished = answers.every((a) => a !== null);

  function choose(qi: number, oi: number) {
    if (answers[qi] !== null) return;
    const nextAnswers = answers.map((a, i) => (i === qi ? oi : a));
    setAnswers(nextAnswers);
    if (nextAnswers.every((a) => a !== null)) {
      const key = readingKey(r.id);
      const first = !completed.includes(key);
      const xp = first ? 15 : 5;
      setEarned(xp);
      addXp(xp);
      if (first) markLessonComplete(key);
    }
  }

  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white mb-1">Bạn hiểu đến đâu?</h2>
      <p className="text-navy-500 dark:text-paper-200 mb-5">Cứ kéo lên đọc lại bài khi cần. Đi tìm câu trả lời cũng là luyện đọc.</p>
      <ol className="space-y-5">
        {r.questions.map((q, qi) => {
          const picked = answers[qi];
          return (
            <li key={qi} className="rounded-2xl border-2 border-navy-900/[0.08] dark:border-white/10 bg-white dark:bg-navy-900 p-5">
              <p className="font-bold text-[17px] text-navy-900 dark:text-white mb-3">{qi + 1}. {q.prompt}</p>
              <div className="space-y-2">
                {q.options.map((o, oi) => {
                  let cls = "border-navy-900/10 dark:border-white/15 text-navy-900 dark:text-white hover:border-navy-900/30 dark:hover:border-white/30";
                  if (picked !== null && oi === q.correctIndex) cls = "border-leaf-500 bg-leaf-50 dark:bg-leaf-500/15 text-leaf-700 dark:text-leaf-500";
                  else if (picked === oi) cls = "border-apple-500 bg-apple-50 dark:bg-apple-500/15 text-apple-700 dark:text-apple-500";
                  else if (picked !== null) cls = "border-navy-900/10 dark:border-white/10 text-navy-500 dark:text-paper-200";
                  return (
                    <button key={oi} disabled={picked !== null} onClick={() => choose(qi, oi)} className={`w-full text-left px-4 py-3 rounded-xl border-2 font-semibold transition-colors ${cls}`}>
                      {o}
                    </button>
                  );
                })}
              </div>
              <div aria-live="polite">
                {picked !== null && (
                  <p className="mt-3 text-[15px] text-navy-700 dark:text-paper-100 leading-relaxed">
                    <strong className={picked === q.correctIndex ? "text-leaf-700 dark:text-leaf-500" : "text-apple-700 dark:text-apple-500"}>{picked === q.correctIndex ? "Đúng rồi. " : "Chưa đúng. "}</strong>
                    {q.explain}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      {finished && (
        <div className="mt-6 rounded-3xl bg-leaf-50 dark:bg-leaf-500/15 p-6 text-center" role="status">
          <p className="font-hand text-apple-500 text-3xl mb-1" style={{ transform: "rotate(-2deg)" }}>Đọc xong rồi!</p>
          <p className="font-semibold text-navy-900 dark:text-white mb-4">Đúng {score}/{r.questions.length} câu · +{earned} XP</p>
          <button onClick={() => setAnswers(r.questions.map(() => null))} className="btn-bump-ghost"><RotateCcw className="w-4 h-4" /> Làm lại câu hỏi</button>
        </div>
      )}
    </section>
  );
}

export function Reader({ r, next }: { r: Reading; next?: { id: string; titleEn: string } }) {
  const flat = useMemo(() => r.paragraphs.flat(), [r]);
  const [open, setOpen] = useState<Set<number>>(new Set());
  const [playing, setPlaying] = useState<number | null>(null);
  const [canSpeak, setCanSpeak] = useState(false);
  const run = useRef(0);

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    setCanSpeak(true);
    window.speechSynthesis.getVoices();
    return () => {
      run.current++;
      window.speechSynthesis.cancel();
    };
  }, []);

  function stop() {
    run.current++;
    window.speechSynthesis.cancel();
    setPlaying(null);
  }
  function playAll() {
    const mine = ++run.current;
    const step = (i: number) => {
      if (mine !== run.current) return;
      if (i >= flat.length) return setPlaying(null);
      setPlaying(i);
      const u = new SpeechSynthesisUtterance(flat[i].en);
      u.lang = "en-US";
      u.rate = r.level === "A1" ? 0.8 : 0.88;
      const voice = window.speechSynthesis.getVoices().find((v) => v.lang.replace("_", "-") === "en-US");
      if (voice) u.voice = voice;
      const go = () => {
        if (mine === run.current) setTimeout(() => step(i + 1), 250);
      };
      u.onend = go;
      u.onerror = () => mine === run.current && setPlaying(null);
      window.speechSynthesis.speak(u);
    };
    window.speechSynthesis.cancel();
    step(0);
  }
  function toggle(i: number) {
    setOpen((o) => {
      const n = new Set(o);
      if (!n.delete(i)) n.add(i);
      return n;
    });
  }

  const allOpen = open.size === flat.length;
  let index = -1;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-12">
      <Link href="/learn/reading" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-500 dark:text-paper-200 hover:text-navy-900 dark:hover:text-white">
        <ArrowLeft className="w-4 h-4" /> Tất cả bài đọc
      </Link>

      <header className="mt-6 mb-6">
        <p className="text-sm font-semibold text-navy-400">{r.level} · {readingWordCount(r)} từ</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-navy-900 dark:text-white mb-1">{r.titleEn}</h1>
        <p className="text-navy-500 dark:text-paper-200">{r.title}</p>
      </header>

      <div className="flex flex-wrap items-center gap-2 mb-5">
        {canSpeak && (playing === null ? (
          <button onClick={playAll} className="btn-bump-teal"><Play className="w-4 h-4" fill="currentColor" /> Nghe cả bài</button>
        ) : (
          <button onClick={stop} className="btn-bump-teal"><Pause className="w-4 h-4" fill="currentColor" /> Dừng</button>
        ))}
        <button
          onClick={() => setOpen(allOpen ? new Set() : new Set(flat.map((_, i) => i)))}
          className="text-sm font-semibold px-3 py-2 rounded-xl text-navy-700 dark:text-paper-100 bg-navy-900/[0.05] dark:bg-white/10 hover:bg-navy-900/10"
        >
          {allOpen ? "Ẩn hết bản dịch" : "Hiện hết bản dịch"}
        </button>
      </div>

      <article className="rounded-3xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10 p-5 sm:p-8">
        <p className="text-sm text-navy-500 dark:text-paper-200 mb-5">Bấm vào một câu để xem nghĩa. Từ gạch chân có trong phần từ mới bên dưới.</p>
        <div className="space-y-6">
          {r.paragraphs.map((p, pi) => (
            <div key={pi} className="text-[19px] leading-[1.8] text-navy-900 dark:text-white">
              {p.map((x) => {
                index++;
                const i = index;
                const isOpen = open.has(i);
                return (
                  <span key={i}>
                    <span
                      role="button"
                      tabIndex={0}
                      aria-expanded={isOpen}
                      onClick={() => toggle(i)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggle(i);
                        }
                      }}
                      className={`cursor-pointer rounded-md box-decoration-clone transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-apple-500 ${
                        playing === i ? "bg-hl-200 dark:bg-hl-300/30" : isOpen ? "bg-navy-900/[0.05] dark:bg-white/10" : "hover:bg-navy-900/[0.05] dark:hover:bg-white/10"
                      }`}
                    >
                      <Marked text={x.en} words={r.words} />
                    </span>{" "}
                    {isOpen && <span lang="vi" className="block border-l-2 border-apple-500 pl-3 my-1 text-base leading-relaxed text-navy-500 dark:text-paper-200">{x.vi}</span>}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </article>

      <section className="mt-12">
        <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white mb-3">Từ mới trong bài</h2>
        <ul className="grid sm:grid-cols-2 gap-x-8 rounded-2xl border border-navy-900/10 dark:border-white/10 bg-white dark:bg-navy-900 px-5 py-2">
          {r.words.map((x) => (
            <li key={x.w} className="flex items-start gap-3 py-3">
              <SpeakButton text={x.w} size="sm" className="flex-shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="font-bold text-navy-900 dark:text-white">{x.w}</p>
                <p className="text-navy-700 dark:text-paper-100">{x.vi}</p>
                {x.note && <p className="text-sm text-navy-500 dark:text-paper-200">{x.note}</p>}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Quiz r={r} />

      <Link href={next ? `/learn/reading/${next.id}` : "/learn/talk"} className="group mt-10 flex items-center justify-between gap-4 rounded-2xl bg-navy-900 text-white p-5 dark:bg-white dark:text-navy-900">
        <span>
          <span className="block text-sm text-white/70 dark:text-navy-500">{next ? "Bài đọc tiếp theo" : "Đọc hết rồi! Giờ luyện nói"}</span>
          <span className="block font-bold text-lg">{next ? next.titleEn : "Hội thoại tình huống"}</span>
        </span>
        <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </div>
  );
}
