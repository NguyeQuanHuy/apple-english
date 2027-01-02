"use client";
import { useState } from "react";
import { Check, X } from "lucide-react";
import type { SchoolQuiz } from "@/data/school";
import { shuffleOptions } from "@/lib/games";
import { voiceAnswer } from "@/lib/voice";

function Question({ q, n, onAnswer }: { q: SchoolQuiz; n: number; onAnswer: (ok: boolean) => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  const reveal = picked !== null;
  const ok = picked === q.correctIndex;
  return (
    <li>
      <p className="font-bold text-lg leading-snug text-navy-900 dark:text-white mb-3">{n}. {q.prompt}</p>
      <div className="grid sm:grid-cols-2 gap-2">
        {q.options.map((o, i) => {
          const right = reveal && i === q.correctIndex;
          const wrong = reveal && i === picked && !ok;
          return (
            <button
              key={o}
              type="button"
              disabled={reveal}
              onClick={() => {
                setPicked(i);
                voiceAnswer(i === q.correctIndex);
                onAnswer(i === q.correctIndex);
              }}
              className={`min-h-12 flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 text-left font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-apple-500 ${
                right ? "border-leaf-500 bg-leaf-50 dark:bg-leaf-500/15 text-leaf-700 dark:text-leaf-500"
                : wrong ? "border-err-500 bg-err-50 dark:bg-err-500/15 text-err-700 dark:text-err-500"
                : reveal ? "border-navy-900/10 dark:border-white/10 text-navy-400"
                : "border-navy-900/10 dark:border-white/15 bg-white dark:bg-navy-900 text-navy-900 dark:text-white hover:border-navy-900/30 dark:hover:border-white/30"
              }`}
            >
              <span className="flex-1">{o}</span>
              {right && <Check className="w-4 h-4 flex-shrink-0" strokeWidth={3} aria-label="Đáp án đúng" />}
              {wrong && <X className="w-4 h-4 flex-shrink-0" strokeWidth={3} aria-label="Bạn chọn, chưa đúng" />}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {reveal && (
          <p className="mt-3 text-[16px] leading-relaxed text-navy-700 dark:text-paper-100">
            <span className={`font-bold ${ok ? "text-leaf-700 dark:text-leaf-500" : "text-err-700 dark:text-err-500"}`}>{ok ? "Đúng rồi." : "Chưa đúng."}</span> {q.explain}
          </p>
        )}
      </div>
    </li>
  );
}

/** Questions shown together, each explained as soon as it is answered. Set `shuffle` only where it isn't rendered on the server. */
export function PracticeQuestions({ questions, shuffle = false }: { questions: SchoolQuiz[]; shuffle?: boolean }) {
  const [qs] = useState(() => (shuffle ? questions.map(shuffleOptions) : questions));
  const [results, setResults] = useState<boolean[]>([]);
  return (
    <div>
      <ol className="space-y-8">
        {qs.map((q, i) => <Question key={q.prompt} q={q} n={i + 1} onAnswer={(ok) => setResults((r) => [...r, ok])} />)}
      </ol>
      {results.length === qs.length && (
        <p className="mt-6 font-bold text-navy-900 dark:text-white" role="status">Bạn đúng {results.filter(Boolean).length}/{qs.length} câu.</p>
      )}
    </div>
  );
}
