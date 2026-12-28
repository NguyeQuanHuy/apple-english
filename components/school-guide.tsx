"use client";
import { useState } from "react";
import { Check, X } from "lucide-react";
import type { SchoolGuide } from "@/data/school";
import { SpeakButton } from "@/components/SpeakButton";
import { PracticeQuestions } from "@/components/practice-questions";

const H2 = "font-display text-2xl font-extrabold text-navy-900 dark:text-white mb-4";
const CARD = "rounded-2xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10";

export function StepList({ steps }: { steps: SchoolGuide["steps"] }) {
  return (
    <ol className={`${CARD} divide-y divide-navy-900/[0.07] dark:divide-white/10`}>
      {steps.map((s, i) => (
        <li key={s.do} className="flex gap-4 p-4 sm:p-5">
          <span className="w-8 h-8 rounded-full bg-navy-900 text-white dark:bg-white dark:text-navy-900 grid place-items-center text-sm font-bold flex-shrink-0">{i + 1}</span>
          <div>
            <p className="font-bold text-lg leading-snug text-navy-900 dark:text-white">{s.do}</p>
            <p className="text-[16px] leading-relaxed text-navy-500 dark:text-paper-200 mt-1">{s.why}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** The solved question opens one thought at a time, so the learner can guess the next move first. */
function Worked({ worked }: { worked: SchoolGuide["worked"] }) {
  const [shown, setShown] = useState(0);
  const total = worked.think.length + 1; // the answer comes last
  return (
    <div className="oli-paper rounded-2xl border border-navy-900/10 dark:border-white/10 pl-16 pr-5 py-6">
      <p className="text-lg font-bold leading-relaxed text-navy-900 dark:text-white">{worked.question}</p>
      <div aria-live="polite">
        <ol className="mt-4 space-y-3">
          {worked.think.slice(0, shown).map((t, i) => (
            <li key={t} className="flex gap-3 text-[16px] leading-relaxed text-navy-700 dark:text-paper-100">
              <span className="font-bold tabular-nums">{i + 1}.</span> <span>{t}</span>
            </li>
          ))}
        </ol>
        {shown === total && (
          <p className="mt-4 flex items-start gap-3 text-xl font-bold text-leaf-700 dark:text-leaf-500">
            <SpeakButton text={worked.answer} size="sm" className="flex-shrink-0 mt-0.5" /> {worked.answer}
          </p>
        )}
      </div>
      {shown < total && (
        <button type="button" onClick={() => setShown((n) => n + 1)} className="btn-bump-ghost mt-5">
          {shown === 0 ? "Xem cách nghĩ" : shown === total - 1 ? "Xem đáp án" : "Nghĩ tiếp"}
        </button>
      )}
    </div>
  );
}

export function HowTo({ guide }: { guide: SchoolGuide }) {
  return (
    <div className="space-y-10">
      <section>
        <h2 className={H2}>Các bước làm</h2>
        <StepList steps={guide.steps} />
      </section>
      <section>
        <h2 className={H2}>Làm mẫu một câu</h2>
        <p className="text-navy-500 dark:text-paper-200 -mt-2 mb-4">Tự nghĩ trước, rồi mở từng bước để so.</p>
        <Worked worked={guide.worked} />
      </section>
      <section>
        <h2 className={H2}>Bẫy hay gặp</h2>
        <ul className={`${CARD} divide-y divide-navy-900/[0.07] dark:divide-white/10`}>
          {guide.traps.map((t) => (
            <li key={t.wrong} className="p-4 sm:p-5 space-y-2">
              <p className="flex gap-3 text-[17px] text-err-700 dark:text-err-500"><X className="w-5 h-5 flex-shrink-0 mt-0.5" strokeWidth={3} aria-label="Sai" /> <span className="line-through decoration-1">{t.wrong}</span></p>
              <p className="flex gap-3 text-[17px] font-bold text-leaf-700 dark:text-leaf-500"><Check className="w-5 h-5 flex-shrink-0 mt-0.5" strokeWidth={3} aria-label="Đúng" /> {t.right}</p>
              <p className="pl-8 text-[16px] leading-relaxed text-navy-500 dark:text-paper-200">{t.why}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export function Reading({ reading }: { reading: SchoolGuide["reading"] }) {
  const [vi, setVi] = useState(false);
  return (
    <div className="space-y-8">
      <p className="text-[17px] leading-relaxed text-navy-700 dark:text-paper-100">
        Đọc câu hỏi trước, gạch từ khoá, rồi mới đọc bài để tìm đúng chỗ có từ khoá đó. Làm xong hãy xem bản dịch.
      </p>
      <article className={`${CARD} p-5 sm:p-7`}>
        <div className="flex items-start justify-between gap-4 mb-3">
          <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white" lang="en">{reading.title}</h2>
          <SpeakButton text={reading.text} size="md" className="flex-shrink-0" />
        </div>
        <p lang="en" className="text-[18px] leading-[1.8] text-navy-900 dark:text-paper-50">{reading.text}</p>
        <button type="button" onClick={() => setVi((v) => !v)} aria-expanded={vi} className="mt-4 min-h-11 font-bold text-apple-600 dark:text-apple-500 underline underline-offset-4">
          {vi ? "Ẩn bản dịch" : "Xem bản dịch"}
        </button>
        {vi && <p className="mt-2 text-[17px] leading-[1.75] text-navy-500 dark:text-paper-200">{reading.vi}</p>}
      </article>
      <PracticeQuestions questions={reading.questions} shuffle />
    </div>
  );
}
