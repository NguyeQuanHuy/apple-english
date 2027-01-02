"use client";
import { useState } from "react";
import { RotateCcw } from "lucide-react";
import type { Question } from "@/data/grammar";
import { useProgress } from "@/lib/store";
import { voiceAnswer, voiceResult } from "@/lib/voice";

/** A few multiple-choice questions with instant explanations. Finishing marks `doneKey` complete. */
export function CheckQuiz({ questions, doneKey, title, intro, doneText, xp = 15 }: { questions: Question[]; doneKey: string; title: string; intro: string; doneText: string; xp?: number }) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [earned, setEarned] = useState(0);
  const completed = useProgress((s) => s.completedLessons);
  const addXp = useProgress((s) => s.addXp);
  const markLessonComplete = useProgress((s) => s.markLessonComplete);
  const score = answers.filter((a, i) => a === questions[i].correctIndex).length;
  const finished = answers.every((a) => a !== null);

  function choose(qi: number, oi: number) {
    if (answers[qi] !== null) return;
    const nextAnswers = answers.map((a, i) => (i === qi ? oi : a));
    setAnswers(nextAnswers);
    const last = nextAnswers.every((a) => a !== null);
    if (last) voiceResult(nextAnswers.filter((a, i) => a === questions[i].correctIndex).length >= questions.length / 2);
    else voiceAnswer(oi === questions[qi].correctIndex);
    if (last) {
      const first = !completed.includes(doneKey);
      const gain = first ? xp : 5;
      setEarned(gain);
      addXp(gain);
      if (first) markLessonComplete(doneKey);
    }
  }

  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white mb-1">{title}</h2>
      <p className="text-navy-500 dark:text-paper-200 mb-5">{intro}</p>
      <ol className="space-y-5">
        {questions.map((q, qi) => {
          const picked = answers[qi];
          return (
            <li key={qi} className="rounded-2xl border-2 border-navy-900/[0.08] dark:border-white/10 bg-white dark:bg-navy-900 p-5">
              <p className="font-bold text-[17px] text-navy-900 dark:text-white mb-3">{qi + 1}. {q.prompt}</p>
              <div className="space-y-2">
                {q.options.map((o, oi) => {
                  let cls = "border-navy-900/10 dark:border-white/15 text-navy-900 dark:text-white hover:border-navy-900/30 dark:hover:border-white/30";
                  if (picked !== null && oi === q.correctIndex) cls = "border-leaf-500 bg-leaf-50 dark:bg-leaf-500/15 text-leaf-700 dark:text-leaf-500";
                  else if (picked === oi) cls = "border-err-500 bg-err-50 dark:bg-err-500/15 text-err-700 dark:text-err-500";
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
                    <strong className={picked === q.correctIndex ? "text-leaf-700 dark:text-leaf-500" : "text-err-700 dark:text-err-500"}>{picked === q.correctIndex ? "Đúng rồi. " : "Chưa đúng. "}</strong>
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
          <p className="font-hand text-apple-500 text-3xl mb-1" style={{ transform: "rotate(-2deg)" }}>{doneText}</p>
          <p className="font-semibold text-navy-900 dark:text-white mb-4">Đúng {score}/{questions.length} câu · +{earned} XP</p>
          <button onClick={() => setAnswers(questions.map(() => null))} className="btn-bump-ghost"><RotateCcw className="w-4 h-4" /> Làm lại câu hỏi</button>
        </div>
      )}
    </section>
  );
}
