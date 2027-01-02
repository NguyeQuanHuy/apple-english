"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Volume2, X } from "lucide-react";
import { CoachLine } from "@/components/coach-voice";
import { SpeakButton } from "@/components/SpeakButton";
import { pronKey, type PronLesson, type PronPair, type PronWord } from "@/data/pronunciation";
import { useProgress } from "@/lib/store";
import { useTTS } from "@/lib/useTTS";
import { playVoice, stopVoice, voiceAnswer, voiceOn, voiceResult } from "@/lib/voice";

const H2 = "font-display text-2xl font-extrabold text-navy-900 dark:text-white";
const CARD = "rounded-2xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10";
const ROUNDS = 8;

type Round = { pair: PronPair; answer: 0 | 1 };

/** Every pair comes up at least once before any repeats. */
function makeRounds(pairs: PronPair[]): Round[] {
  const mix = () => [...pairs].sort(() => Math.random() - 0.5);
  return [...mix(), ...mix()].slice(0, ROUNDS).map((pair) => ({ pair, answer: Math.random() < 0.5 ? 0 : 1 }));
}

function Word({ w }: { w: PronWord }) {
  return (
    <div className="flex items-center gap-3">
      <SpeakButton text={w.en} size="lg" className="flex-shrink-0" />
      <div className="min-w-0">
        <p lang="en" className="text-xl font-bold leading-tight text-navy-900 dark:text-white">{w.en}</p>
        <p className="text-[15px] leading-snug text-navy-500 dark:text-paper-200">{w.ipa} {w.vi}</p>
      </div>
    </div>
  );
}

function ListenGame({ lesson }: { lesson: PronLesson }) {
  const { speak } = useTTS({ rate: 0.8 });
  const [supported, setSupported] = useState(true);
  const [rounds, setRounds] = useState<Round[] | null>(null);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<0 | 1 | null>(null);
  const [score, setScore] = useState(0);
  const nextRef = useRef<HTMLButtonElement>(null);
  const recordTestScore = useProgress((s) => s.recordTestScore);
  const addXp = useProgress((s) => s.addXp);

  useEffect(() => {
    setSupported("speechSynthesis" in window);
    return stopVoice;
  }, []);
  useEffect(() => {
    if (picked !== null) nextRef.current?.focus({ preventScroll: true });
  }, [picked]);

  if (!supported)
    return <p className={`${CARD} p-5 text-navy-700 dark:text-paper-100`}>Trình duyệt này không đọc được thành tiếng. Hãy mở trang bằng Chrome, Edge hoặc Safari để chơi phần nghe.</p>;

  const word = (r: Round) => r.pair[r.answer].en;
  const start = () => {
    const rs = makeRounds(lesson.pairs);
    setRounds(rs);
    setI(0);
    setScore(0);
    setPicked(null);
    if (rounds || !voiceOn()) return speak(word(rs[0]));
    const guide = playVoice("nghe-chon-tu");
    // Safari only speaks later if speech was first used inside the tap.
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(" "));
    guide.then((o) => { if (o !== "stopped") speak(word(rs[0])); });
  };

  if (!rounds)
    return (
      <div className={`${CARD} p-6`}>
        <p className="text-[17px] leading-relaxed text-navy-700 dark:text-paper-100 mb-5">Bạn sẽ nghe một từ rồi chọn từ vừa nghe. {ROUNDS} lượt, nghe lại bao nhiêu lần cũng được. Nên đeo tai nghe.</p>
        <button type="button" onClick={start} className="btn-bump-ember"><Volume2 className="w-5 h-5" /> Bắt đầu nghe</button>
      </div>
    );

  if (i >= rounds.length)
    return (
      <div className={`${CARD} p-6`} role="status">
        <p className="font-display text-3xl font-extrabold text-navy-900 dark:text-white mb-2">Đúng {score}/{rounds.length}</p>
        <p className="text-[17px] text-navy-700 dark:text-paper-100 mb-5">
          {score >= 7 ? "Tai bạn phân biệt tốt rồi. Giờ đọc to ba câu bên dưới nhé." : "Nghe lại từng cặp từ ở trên, chú ý chỗ khác nhau, rồi thử thêm một lượt."}
        </p>
        <button type="button" onClick={start} className="btn-bump-ghost">Nghe lượt mới</button>
      </div>
    );

  const r = rounds[i];
  const choose = (n: 0 | 1) => {
    setPicked(n);
    const s = score + (n === r.answer ? 1 : 0);
    setScore(s);
    if (i === rounds.length - 1) {
      recordTestScore(pronKey(lesson.id), s, rounds.length);
      addXp(s * 2, pronKey(lesson.id));
    }
    if (n === r.answer) voiceAnswer(true);
    else playVoice(Math.random() < 0.5 ? "sai-1" : "nghe-lai").then((o) => { if (o === "ended") speak(word(r)); });
  };
  const next = () => {
    setPicked(null);
    setI(i + 1);
    if (rounds[i + 1]) speak(word(rounds[i + 1]));
    else voiceResult(score >= 5);
  };

  return (
    <div className={`${CARD} p-5 sm:p-6`}>
      <div className="flex items-center justify-between gap-4 mb-5">
        <p className="font-bold text-navy-900 dark:text-white">Lượt {i + 1}/{rounds.length}</p>
        <button type="button" onClick={() => speak(word(r))} className="min-h-11 inline-flex items-center gap-2 px-4 rounded-full font-bold bg-navy-900 text-white dark:bg-white dark:text-navy-900 hover:bg-navy-700 dark:hover:bg-paper-100 transition-colors">
          <Volume2 className="w-5 h-5" /> Nghe lại
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {r.pair.map((w, n) => {
          const right = picked !== null && n === r.answer;
          const wrong = picked === n && !right;
          return (
            <button
              key={w.en}
              type="button"
              disabled={picked !== null}
              onClick={() => choose(n as 0 | 1)}
              className={`rounded-2xl border-2 px-3 py-6 text-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-apple-500 ${
                right ? "border-leaf-500 bg-leaf-50 dark:bg-leaf-500/15 text-leaf-700 dark:text-leaf-500"
                : wrong ? "border-err-500 bg-err-50 dark:bg-err-500/15 text-err-700 dark:text-err-500"
                : "border-navy-900/10 dark:border-white/15 text-navy-900 dark:text-white" + (picked === null ? " hover:border-navy-900/30 dark:hover:border-white/30" : "")
              }`}
            >
              <span lang="en" className="block font-display text-2xl sm:text-3xl font-extrabold break-words">{w.en}</span>
              <span className="mt-1 flex items-center justify-center gap-1.5 text-[15px] min-h-6">
                {picked !== null && <>{right && <Check className="w-4 h-4" strokeWidth={3} aria-label="Đáp án đúng" />}{wrong && <X className="w-4 h-4" strokeWidth={3} aria-label="Bạn chọn, chưa đúng" />}{w.ipa}</>}
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-5 min-h-12" aria-live="polite">
        {picked !== null && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-navy-700 dark:text-paper-100">{picked === r.answer ? <b className="text-leaf-700 dark:text-leaf-500">Đúng rồi.</b> : <><b className="text-err-700 dark:text-err-500">Chưa đúng.</b> Từ vừa nghe là <b lang="en">{word(r)}</b>.</>}</p>
            <button ref={nextRef} type="button" onClick={next} className="btn-bump-teal">{i < rounds.length - 1 ? "Lượt tiếp" : "Xem kết quả"} <ArrowRight className="w-4 h-4" /></button>
          </div>
        )}
      </div>
    </div>
  );
}

export function PronLessonView({ lesson, next }: { lesson: PronLesson; next?: PronLesson }) {
  const [a, b] = lesson.pairs[0];
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-12">
      <Link href="/learn/pronunciation" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-500 dark:text-paper-200 hover:text-navy-900 dark:hover:text-white">
        <ArrowLeft className="w-4 h-4" /> Tất cả bài phát âm
      </Link>
      <header className="mt-6 mb-10">
        <h1 className="font-display font-extrabold text-navy-900 dark:text-white leading-[1.05] tracking-[-0.025em] text-[40px] sm:text-[60px] mb-3 break-words" lang="en">
          {a.en} <span className="font-medium text-navy-400">/</span> {b.en}
        </h1>
        <p className="text-xl font-bold text-navy-900 dark:text-white mb-2">{lesson.title}</p>
        <p className="text-lg leading-relaxed text-navy-500 dark:text-paper-200">{lesson.problem}</p>
      </header>

      <div className="space-y-12">
        <section>
          <h2 className={`${H2} mb-3`}>Đặt miệng thế nào</h2>
          <CoachLine id="nhin-guong" className="mb-4" />
          <ol className={`${CARD} divide-y divide-navy-900/[0.07] dark:divide-white/10`}>
            {lesson.steps.map((s, i) => (
              <li key={s} className="flex gap-4 p-4 sm:p-5">
                <span className="w-8 h-8 rounded-full bg-navy-900 text-white dark:bg-white dark:text-navy-900 grid place-items-center text-sm font-bold flex-shrink-0">{i + 1}</span>
                <p className="text-[17px] leading-relaxed text-navy-900 dark:text-paper-50">{s}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 rounded-2xl bg-hl-200/60 dark:bg-hl-300/10 border border-hl-300 dark:border-hl-300/20 p-4 sm:p-5 text-[17px] leading-relaxed text-navy-900 dark:text-paper-50"><b>Tự kiểm tra:</b> {lesson.check}</p>
        </section>

        <section>
          <h2 className={`${H2} mb-1`}>Nghe từng cặp</h2>
          <CoachLine id="nghe-doc-theo" className="mt-2 mb-4" />
          <ul className={`${CARD} divide-y divide-navy-900/[0.07] dark:divide-white/10`}>
            {lesson.pairs.map((p) => (
              <li key={p[0].en} className="grid sm:grid-cols-2 gap-4 p-4 sm:p-5"><Word w={p[0]} /><Word w={p[1]} /></li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={`${H2} mb-4`}>Bạn nghe được từ nào?</h2>
          <ListenGame key={lesson.id} lesson={lesson} />
        </section>

        <section>
          <h2 className={`${H2} mb-1`}>Đọc to trong câu</h2>
          <p className="text-navy-500 dark:text-paper-200 mb-4">Nghe mẫu, đọc theo ba lần: lần đầu chậm, lần sau nhanh dần.</p>
          <ul className={`${CARD} divide-y divide-navy-900/[0.07] dark:divide-white/10`}>
            {lesson.sentences.map((s) => (
              <li key={s.en} className="flex gap-4 p-4 sm:p-5">
                <SpeakButton text={s.en} size="lg" className="flex-shrink-0" />
                <div>
                  <p lang="en" className="text-lg font-bold leading-snug text-navy-900 dark:text-white">{s.en}</p>
                  <p className="text-navy-500 dark:text-paper-200 mt-0.5">{s.vi}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <Link href={next ? `/learn/pronunciation/${next.id}` : "/learn/pronunciation"} className="flex items-center justify-between gap-4 rounded-2xl bg-navy-900 dark:bg-white/[0.08] text-white px-5 sm:px-6 py-5 hover:bg-navy-700 dark:hover:bg-white/15 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-apple-500">
          <span>
            <span className="block text-white/75">{next ? "Bài tiếp theo" : "Bạn đã đến bài cuối"}</span>
            <span className="block font-display text-xl font-extrabold mt-0.5">{next ? `${next.pairs[0][0].en} / ${next.pairs[0][1].en}` : "Xem lại tất cả bài phát âm"}</span>
          </span>
          <ArrowRight className="w-6 h-6 flex-shrink-0" />
        </Link>
      </div>
    </div>
  );
}
