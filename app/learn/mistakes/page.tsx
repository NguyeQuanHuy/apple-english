"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { MISTAKES, MISTAKE_GROUPS, type Mistake, type MistakeGroup } from "@/data/mistakes";
import { useProgress } from "@/lib/store";
import { shuffle } from "@/lib/games";
import { SpeakButton } from "@/components/SpeakButton";

const QUIZ_KEY = "mistakes-quiz";
const QUIZ_LEN = 10;
// Sound items are IPA notes, not sentences, so they stay out of the "which is correct" check
const QUIZ_POOL = MISTAKES.filter((m) => m.group !== "sound");

type Q = { m: Mistake; options: string[]; correct: number };
function makeQuiz(): Q[] {
  return shuffle(QUIZ_POOL).slice(0, QUIZ_LEN).map((m) => {
    const rightFirst = Math.random() < 0.5;
    return { m, options: rightFirst ? [m.right, m.wrong] : [m.wrong, m.right], correct: rightFirst ? 0 : 1 };
  });
}

function MistakeCard({ m }: { m: Mistake }) {
  const speakable = m.group !== "sound" && !m.right.startsWith("A:");
  return (
    <li className="rounded-2xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10 p-5">
      <p className="flex items-start gap-2.5 text-[17px] text-navy-500 dark:text-paper-200 mb-2">
        <span className="w-6 h-6 mt-0.5 rounded-full bg-apple-50 dark:bg-apple-500/15 text-apple-600 dark:text-apple-500 grid place-items-center flex-shrink-0" aria-label="Sai"><X className="w-3.5 h-3.5" strokeWidth={3} /></span>
        <span className="line-through decoration-apple-500/60 decoration-2">{m.wrong}</span>
      </p>
      <p className="flex items-start gap-2.5 text-[17px] font-bold text-navy-900 dark:text-white mb-3">
        <span className="w-6 h-6 mt-0.5 rounded-full bg-leaf-50 dark:bg-leaf-500/15 text-leaf-700 dark:text-leaf-500 grid place-items-center flex-shrink-0" aria-label="Đúng"><Check className="w-3.5 h-3.5" strokeWidth={3} /></span>
        <span className="flex-1">{m.right}</span>
        {speakable && <SpeakButton text={m.right} size="sm" className="flex-shrink-0" />}
      </p>
      <p className="text-[15px] text-navy-700 dark:text-paper-100 leading-relaxed pl-[34px]">{m.why}</p>
    </li>
  );
}

function SelfCheck({ onClose }: { onClose: () => void }) {
  const [qs, setQs] = useState<Q[]>([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const nextRef = useRef<HTMLButtonElement>(null);
  const recordTestScore = useProgress((s) => s.recordTestScore);
  const addXp = useProgress((s) => s.addXp);
  const best = useProgress((s) => s.testScores[QUIZ_KEY]);

  useEffect(() => setQs(makeQuiz()), []);
  useEffect(() => {
    if (picked !== null) nextRef.current?.focus();
  }, [picked]);

  if (!qs.length) return null;
  const q = qs[idx];

  function choose(i: number) {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.correct) setScore((s) => s + 1);
  }
  function next() {
    if (idx < qs.length - 1) {
      setIdx(idx + 1);
      setPicked(null);
    } else {
      setDone(true);
      recordTestScore(QUIZ_KEY, score, qs.length);
      addXp(score);
    }
  }
  function retry() {
    setQs(makeQuiz());
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  }

  return (
    <div className="rounded-3xl border-2 border-navy-900 dark:border-white bg-white dark:bg-navy-900 p-5 sm:p-8">
      {done ? (
        <div className="text-center py-2">
          <p className="font-display text-7xl font-extrabold text-navy-900 dark:text-white tabular-nums">{score}<span className="text-3xl text-navy-400">/{qs.length}</span></p>
          <p className="text-lg font-semibold text-navy-700 dark:text-paper-100 mt-3 mb-1">
            {score >= 9 ? "Gần như không còn lỗi nào. Tuyệt vời!" : score >= 6 ? "Khá lắm. Đọc lại những lỗi bạn chọn sai nhé." : "Đừng lo, ai mới học cũng mắc những lỗi này. Đọc danh sách bên dưới rồi thử lại."}
          </p>
          <p className="text-sm text-navy-400 mb-6">+{score} XP{best ? ` · Điểm cao nhất: ${Math.max(best.score, score)}/${qs.length}` : ""}</p>
          <div className="flex flex-wrap justify-center gap-2">
            <button onClick={retry} className="btn-bump-teal"><RotateCcw className="w-4 h-4" /> Làm bộ câu khác</button>
            <button onClick={onClose} className="btn-bump-ghost">Đóng</button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold text-navy-400">Câu {idx + 1}/{qs.length} · Câu nào đúng?</p>
            <button onClick={onClose} className="text-sm font-semibold text-navy-500 hover:text-navy-900 dark:text-paper-200 dark:hover:text-white">Thoát</button>
          </div>
          <div className="space-y-2.5">
            {q.options.map((o, i) => {
              const isAns = i === q.correct;
              let cls = "border-navy-900/10 dark:border-white/15 text-navy-900 dark:text-white hover:border-navy-900/30 dark:hover:border-white/30";
              if (picked !== null && isAns) cls = "border-leaf-500 bg-leaf-50 dark:bg-leaf-500/15 text-leaf-700 dark:text-leaf-500";
              else if (picked === i) cls = "border-apple-500 bg-apple-50 dark:bg-apple-500/15 text-apple-700 dark:text-apple-500";
              else if (picked !== null) cls = "border-navy-900/10 dark:border-white/10 text-navy-400 opacity-60";
              return (
                <button key={i} disabled={picked !== null} onClick={() => choose(i)} className={`w-full text-left p-4 rounded-2xl border-2 text-[17px] font-semibold transition-colors ${cls}`}>
                  {o}
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <div className="mt-4">
              <div className={`rounded-2xl p-4 ${picked === q.correct ? "bg-leaf-50 dark:bg-leaf-500/15" : "bg-apple-50 dark:bg-apple-500/15"}`}>
                <p className={`font-bold mb-1 ${picked === q.correct ? "text-leaf-700 dark:text-leaf-500" : "text-apple-700 dark:text-apple-500"}`}>{picked === q.correct ? "Chính xác!" : "Chưa đúng."}</p>
                <p className="text-[15px] text-navy-700 dark:text-paper-100">{q.m.why}</p>
              </div>
              <div className="mt-4 flex justify-end">
                <button ref={nextRef} onClick={next} className="btn-bump-teal">{idx < qs.length - 1 ? "Câu tiếp" : "Xem kết quả"} <ArrowRight className="w-4 h-4" /></button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function MistakesPage() {
  const [group, setGroup] = useState<MistakeGroup | "all">("all");
  const [checking, setChecking] = useState(false);
  const list = group === "all" ? MISTAKES : MISTAKES.filter((m) => m.group === group);
  const groups = group === "all" ? MISTAKE_GROUPS : MISTAKE_GROUPS.filter((g) => g.id === group);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 md:pt-14 pb-24 md:pb-12">
      <header className="mb-8">
        <p className="text-sm font-semibold text-navy-500 dark:text-paper-200 mb-3">{MISTAKES.length} lỗi, chia thành {MISTAKE_GROUPS.length} nhóm</p>
        <h1 className="font-display font-extrabold text-navy-900 dark:text-white text-[36px] sm:text-[46px] leading-[1.1] tracking-[-0.025em] mb-4 [text-wrap:balance]">
          Lỗi sai người Việt hay mắc
        </h1>
        <p className="text-lg text-navy-500 dark:text-paper-200">
          Phần lớn lỗi đến từ việc dịch thẳng từ tiếng Việt. Biết trước thì tránh được ngay. Mỗi lỗi có câu đúng để nghe và lời giải thích ngắn.
        </p>
      </header>

      {checking ? (
        <div className="mb-10"><SelfCheck onClose={() => setChecking(false)} /></div>
      ) : (
        <button onClick={() => setChecking(true)} className="w-full mb-10 flex items-center justify-between gap-4 rounded-2xl bg-navy-900 text-white dark:bg-white dark:text-navy-900 p-5 text-left">
          <span>
            <span className="block font-bold text-lg">Tự kiểm tra trong 2 phút</span>
            <span className="block text-sm text-white/70 dark:text-navy-500">{QUIZ_LEN} cặp câu, chọn câu đúng. Mỗi câu đúng được 1 XP.</span>
          </span>
          <ArrowRight className="w-5 h-5 flex-shrink-0" />
        </button>
      )}

      <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Nhóm lỗi">
        {([{ id: "all", title: "Tất cả" }, ...MISTAKE_GROUPS] as { id: MistakeGroup | "all"; title: string }[]).map((g) => (
          <button
            key={g.id}
            role="tab"
            aria-selected={group === g.id}
            onClick={() => setGroup(g.id)}
            className={`px-4 py-2 rounded-xl text-[15px] font-bold transition-colors ${group === g.id ? "bg-navy-900 text-white dark:bg-white dark:text-navy-900" : "bg-navy-900/[0.05] dark:bg-white/10 text-navy-700 dark:text-paper-100 hover:bg-navy-900/10"}`}
          >
            {g.title}
          </button>
        ))}
      </div>

      <div className="space-y-10">
        {groups.map((g) => (
          <section key={g.id}>
            <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white">{g.title}</h2>
            <p className="text-navy-500 dark:text-paper-200 mb-4">{g.desc}</p>
            <ul className="space-y-3">
              {list.filter((m) => m.group === g.id).map((m) => <MistakeCard key={m.id} m={m} />)}
            </ul>
          </section>
        ))}
      </div>

      <Link href="/learn/talk" className="group mt-12 flex items-center justify-between gap-4 rounded-2xl border-2 border-navy-900/[0.08] dark:border-white/10 p-5 hover:border-navy-900/25">
        <span>
          <span className="block text-sm text-navy-400">Luyện nói đúng ngay</span>
          <span className="block font-bold text-lg text-navy-900 dark:text-white">Hội thoại tình huống có nhập vai</span>
        </span>
        <ArrowRight className="w-5 h-5 text-navy-400 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </div>
  );
}
