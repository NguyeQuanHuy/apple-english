"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Clock, X } from "lucide-react";
import { EXAM, EXAM_KEY, EXAM_MINUTES, EXAM_TOTAL, type ExamGroup } from "@/data/exam-thpt";
import { useProgress } from "@/lib/store";

type Answers = Record<number, number>;
type Saved = { answers: Answers; endAt: number };
const DRAFT = `apple-english:${EXAM_KEY}`;
const LETTERS = ["A", "B", "C", "D"];
const CARD = "rounded-2xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10";

/** An unfinished paper is kept in this browser, so a reload or a closed tab doesn't lose 40 minutes of work. */
function readDraft(): Saved | null {
  try {
    const d = JSON.parse(localStorage.getItem(DRAFT) ?? "null") as Saved | null;
    return d && d.endAt > Date.now() ? d : null;
  } catch {
    return null;
  }
}
function writeDraft(d: Saved | null) {
  try {
    if (d) localStorage.setItem(DRAFT, JSON.stringify(d));
    else localStorage.removeItem(DRAFT);
  } catch {
    // Storage is blocked: the paper still works, it just can't be resumed
  }
}

const correctIn = (g: ExamGroup, a: Answers) => g.questions.filter((q) => a[q.n] === q.correctIndex).length;
const toMark = (correct: number) => ((correct / EXAM_TOTAL) * 10).toLocaleString("vi-VN", { maximumFractionDigits: 2 });

export function ExamRunner() {
  const [phase, setPhase] = useState<"ready" | "doing" | "done">("ready");
  const [answers, setAnswers] = useState<Answers>({});
  const [endAt, setEndAt] = useState(0);
  const [left, setLeft] = useState(EXAM_MINUTES * 60);
  const [page, setPage] = useState(0);
  const [asking, setAsking] = useState(false);
  const [draft, setDraft] = useState<Saved | null>(null);
  const [mounted, setMounted] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const best = useProgress((s) => s.testScores[EXAM_KEY]);
  const recordTestScore = useProgress((s) => s.recordTestScore);
  const addXp = useProgress((s) => s.addXp);

  useEffect(() => {
    setMounted(true);
    setDraft(readDraft());
  }, []);

  const submit = useCallback((a: Answers) => {
    const score = EXAM.reduce((n, g) => n + correctIn(g, a), 0);
    recordTestScore(EXAM_KEY, score, EXAM_TOTAL);
    addXp(score * 3 + 20, `exam:${EXAM_KEY}`);
    writeDraft(null);
    setPage(0);
    setPhase("done");
    window.scrollTo(0, 0);
  }, [recordTestScore, addXp]);

  // Counts from a fixed end time, so the clock stays right when the phone sleeps
  useEffect(() => {
    if (phase !== "doing") return;
    const tick = () => {
      const s = Math.max(0, Math.round((endAt - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) submit(answers);
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [phase, endAt, answers, submit]);

  const start = (d: Saved | null) => {
    const s = d ?? { answers: {}, endAt: Date.now() + EXAM_MINUTES * 60000 };
    setAnswers(s.answers);
    setEndAt(s.endAt);
    writeDraft(s);
    setPage(0);
    setAsking(false);
    setPhase("doing");
    window.scrollTo(0, 0);
  };

  const pick = (n: number, i: number) => {
    const a = { ...answers, [n]: i };
    setAnswers(a);
    writeDraft({ answers: a, endAt });
  };

  const go = (i: number) => {
    setPage(i);
    setAsking(false);
    top.current?.scrollIntoView();
  };

  if (phase === "ready")
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-12">
        <Link href="/learn/school" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-500 dark:text-paper-200 hover:text-navy-900 dark:hover:text-white">
          <ArrowLeft className="w-4 h-4" /> Tất cả các lớp
        </Link>
        <h1 className="mt-6 font-display text-[34px] sm:text-[48px] font-extrabold leading-[1.1] tracking-[-0.025em] text-navy-900 dark:text-white mb-4 [text-wrap:balance]">Đề thi thử tốt nghiệp THPT</h1>
        <p className="text-lg leading-relaxed text-navy-500 dark:text-paper-200 mb-8">
          {EXAM_TOTAL} câu trong {EXAM_MINUTES} phút, theo cấu trúc đề áp dụng từ năm 2025. Đây là đề do Apple English soạn để luyện tập, không phải đề chính thức.
        </p>
        <ul className={`${CARD} divide-y divide-navy-900/[0.07] dark:divide-white/10 mb-6`}>
          {EXAM.map((g) => (
            <li key={g.id} className="flex items-baseline justify-between gap-4 px-5 py-3.5">
              <span className="font-bold text-navy-900 dark:text-white">{g.name}</span>
              <span className="text-sm font-semibold text-navy-500 dark:text-paper-200 whitespace-nowrap tabular-nums">Câu {g.questions[0].n}–{g.questions[g.questions.length - 1].n}</span>
            </li>
          ))}
        </ul>
        <p className="text-[17px] leading-relaxed text-navy-700 dark:text-paper-100 mb-8">
          Hãy ngồi chỗ yên tĩnh và không tra từ điển. Hết giờ, bài tự nộp. Nếu lỡ đóng trang, bạn mở lại trên cùng trình duyệt để làm tiếp, nhưng đồng hồ vẫn chạy.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {draft ? (
            <>
              <button type="button" onClick={() => start(draft)} className="btn-bump-ember">Làm tiếp bài dở</button>
              <button type="button" onClick={() => start(null)} className="btn-bump-ghost">Làm lại từ đầu</button>
            </>
          ) : (
            <button type="button" onClick={() => start(null)} className="btn-bump-ember">Bắt đầu tính giờ</button>
          )}
          <Link href="/learn/school/cach-lam-bai-thi" className="min-h-11 inline-flex items-center px-2 font-bold text-apple-600 dark:text-apple-500 underline underline-offset-4">Xem cách làm trước</Link>
        </div>
        {mounted && best && <p className="mt-6 text-navy-500 dark:text-paper-200">Lần gần nhất bạn được <b className="text-navy-900 dark:text-white">{toMark(best.score)} điểm</b> ({best.score}/{best.total} câu).</p>}
      </div>
    );

  const g = EXAM[page];
  const done = phase === "done";
  const answered = Object.keys(answers).length;
  const score = EXAM.reduce((n, x) => n + correctIn(x, answers), 0);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-40">
      {done && (
        <section className="mb-10">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900 dark:text-white mb-2">Bạn được {toMark(score)} điểm</h1>
          <p className="text-lg text-navy-500 dark:text-paper-200 mb-6">Đúng {score}/{EXAM_TOTAL} câu. Bấm vào từng phần để xem giải thích.</p>
          <ul className={`${CARD} p-5 space-y-4`}>
            {EXAM.map((x, i) => {
              const c = correctIn(x, answers);
              return (
                <li key={x.id}>
                  <button type="button" onClick={() => go(i)} className="w-full text-left group rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-apple-500">
                    <span className="flex justify-between gap-4 font-bold text-navy-900 dark:text-white group-hover:text-apple-600 dark:group-hover:text-apple-500">
                      <span>{x.name}</span><span className="tabular-nums">{c}/{x.questions.length}</span>
                    </span>
                    <span className="block mt-2 h-2 rounded-full bg-navy-900/[0.07] dark:bg-white/10 overflow-hidden" aria-hidden="true">
                      <span className={`block h-full rounded-full ${c / x.questions.length >= 0.7 ? "bg-leaf-500" : "bg-apple-500"}`} style={{ width: `${(c / x.questions.length) * 100}%` }} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <button type="button" onClick={() => { setDraft(null); setAnswers({}); setPhase("ready"); window.scrollTo(0, 0); }} className="btn-bump-ghost">Làm lại đề này</button>
            <Link href="/learn/school/cach-lam-bai-thi" className="btn-bump-teal">Xem cách làm từng dạng</Link>
          </div>
        </section>
      )}

      <div ref={top} className="scroll-mt-20" />
      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900 dark:text-white">{g.name}</h2>
      <p lang="en" className="text-navy-500 dark:text-paper-200 mt-1 mb-6">{g.instruction}</p>
      {g.passage && <div lang="en" className={`${CARD} p-5 sm:p-7 mb-8 whitespace-pre-line text-[17px] leading-[1.75] text-navy-900 dark:text-paper-50`}>{g.passage}</div>}

      <ol className="space-y-9">
        {g.questions.map((q) => (
          <li key={q.n} id={`cau-${q.n}`}>
            <p className="font-bold text-lg leading-relaxed whitespace-pre-line text-navy-900 dark:text-white mb-3"><span className="text-apple-600 dark:text-apple-500">Câu {q.n}.</span> {q.prompt}</p>
            <div role="radiogroup" aria-label={`Câu ${q.n}`} className="grid gap-2">
              {q.options.map((o, i) => {
                const picked = answers[q.n] === i;
                const right = done && i === q.correctIndex;
                const wrong = done && picked && !right;
                return (
                  <button
                    key={o}
                    type="button"
                    role="radio"
                    aria-checked={picked}
                    disabled={done}
                    onClick={() => pick(q.n, i)}
                    className={`min-h-12 flex items-center gap-3 px-4 py-2.5 rounded-xl border-2 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-apple-500 ${
                      right ? "border-leaf-500 bg-leaf-50 dark:bg-leaf-500/15 text-leaf-700 dark:text-leaf-500 font-semibold"
                      : wrong ? "border-err-500 bg-err-50 dark:bg-err-500/15 text-err-700 dark:text-err-500 font-semibold"
                      : picked ? "border-navy-900 dark:border-white bg-navy-900/[0.04] dark:bg-white/10 text-navy-900 dark:text-white font-semibold"
                      : "border-navy-900/10 dark:border-white/15 bg-white dark:bg-navy-900 text-navy-900 dark:text-white" + (done ? "" : " hover:border-navy-900/30 dark:hover:border-white/30")
                    }`}
                  >
                    <span className="font-bold w-4">{LETTERS[i]}</span>
                    <span className="flex-1">{o}</span>
                    {right && <Check className="w-4 h-4 flex-shrink-0" strokeWidth={3} aria-label="Đáp án đúng" />}
                    {wrong && <X className="w-4 h-4 flex-shrink-0" strokeWidth={3} aria-label="Bạn chọn, chưa đúng" />}
                  </button>
                );
              })}
            </div>
            {done && (
              <p className="mt-3 text-[16px] leading-relaxed text-navy-700 dark:text-paper-100">
                {answers[q.n] === undefined && <b>Bạn chưa trả lời. </b>}{q.explain}
              </p>
            )}
          </li>
        ))}
      </ol>

      {!done && page === EXAM.length - 1 && (
        <div className={`${CARD} mt-10 p-5`} aria-live="polite">
          {asking ? (
            <>
              <p className="font-bold text-lg text-navy-900 dark:text-white mb-4">Còn {EXAM_TOTAL - answered} câu chưa trả lời. Bạn vẫn muốn nộp bài?</p>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => submit(answers)} className="btn-bump-ember">Nộp bài</button>
                <button type="button" onClick={() => go(EXAM.findIndex((x) => x.questions.some((q) => answers[q.n] === undefined)))} className="btn-bump-ghost">Đến câu còn trống</button>
              </div>
            </>
          ) : (
            <button type="button" onClick={() => (answered < EXAM_TOTAL ? setAsking(true) : submit(answers))} className="btn-bump-ember">Nộp bài</button>
          )}
        </div>
      )}

      <div className="fixed bottom-0 inset-x-0 z-50 bg-white dark:bg-navy-900 border-t border-navy-900/10 dark:border-white/10 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
          <button type="button" onClick={() => go(page - 1)} disabled={page === 0} className="min-h-11 min-w-11 inline-flex items-center gap-1.5 font-bold text-navy-700 dark:text-paper-100 disabled:opacity-30">
            <ArrowLeft className="w-5 h-5" /> <span className="hidden sm:inline">Phần trước</span><span className="sr-only sm:hidden">Phần trước</span>
          </button>
          <div className="text-center leading-tight">
            {done ? (
              <p className="font-bold text-navy-900 dark:text-white">Phần {page + 1}/{EXAM.length}</p>
            ) : (
              <>
                <p className={`inline-flex items-center gap-1.5 font-bold text-lg tabular-nums ${left < 300 ? "text-err-600 dark:text-err-500" : "text-navy-900 dark:text-white"}`}>
                  <Clock className="w-4 h-4" aria-hidden="true" /> {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
                </p>
                <p className="text-sm text-navy-500 dark:text-paper-200">Đã làm {answered}/{EXAM_TOTAL} câu</p>
              </>
            )}
          </div>
          <button type="button" onClick={() => go(page + 1)} disabled={page === EXAM.length - 1} className="min-h-11 min-w-11 inline-flex items-center justify-end gap-1.5 font-bold text-navy-700 dark:text-paper-100 disabled:opacity-30">
            <span>Phần sau</span> <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
