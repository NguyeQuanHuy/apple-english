"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { READINGS, readingKey, readingWordCount, type Reading } from "@/data/readings";
import { useProgress } from "@/lib/store";

const LEVELS: { id: Reading["level"]; title: string; desc: string }[] = [
  { id: "A1", title: "Mới bắt đầu", desc: "Câu ngắn, chủ yếu thì hiện tại" },
  { id: "A2", title: "Sơ cấp", desc: "Kể chuyện ở quá khứ, từ vựng đời thường" },
  { id: "B1", title: "Trung cấp", desc: "Câu dài hơn, có ý phải tự suy ra" },
];

export default function ReadingIndex() {
  const completed = useProgress((s) => s.completedLessons);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDone = (id: string) => mounted && completed.includes(readingKey(id));
  const doneCount = READINGS.filter((r) => isDone(r.id)).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 md:pt-14 pb-24 md:pb-12">
      <header className="max-w-3xl mb-12">
        <p className="text-sm font-semibold text-navy-500 dark:text-paper-200 mb-3">{READINGS.length} bài đọc ngắn · có dịch, có giọng đọc</p>
        <h1 className="font-display font-extrabold text-navy-900 dark:text-white text-[38px] sm:text-[48px] lg:text-[56px] leading-[1.1] tracking-[-0.025em] mb-4 [text-wrap:balance]">
          Đọc truyện, nhớ từ.
        </h1>
        <p className="text-lg text-navy-500 dark:text-paper-200 max-w-[36rem]">
          Đọc hết một lượt trước, đoán nghĩa từ mạch truyện. Câu nào chưa hiểu thì bấm vào để xem tiếng Việt, rồi trả lời 4 câu hỏi cuối bài.
        </p>
        {mounted && doneCount > 0 && (
          <p className="mt-4 text-sm font-semibold text-leaf-700 dark:text-leaf-500">Bạn đã đọc {doneCount}/{READINGS.length} bài</p>
        )}
      </header>

      <div className="space-y-12">
        {LEVELS.map((lv) => (
          <section key={lv.id}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-4">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900 dark:text-white">
                <span className="text-apple-500 mr-2">{lv.id}</span>{lv.title}
              </h2>
              <p className="text-sm text-navy-500 dark:text-paper-200">{lv.desc}</p>
            </div>
            <ul className="grid sm:grid-cols-2 gap-3">
              {READINGS.filter((r) => r.level === lv.id).map((r) => (
                <li key={r.id}>
                  <Link
                    href={`/learn/reading/${r.id}`}
                    className="group h-full flex flex-col rounded-2xl border-2 border-navy-900/[0.08] dark:border-white/10 bg-white dark:bg-navy-900 p-5 hover:border-navy-900/25 dark:hover:border-white/25 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-apple-500"
                  >
                    <span className="flex items-start justify-between gap-3 mb-1">
                      <span className="font-bold text-lg text-navy-900 dark:text-white group-hover:text-apple-600 dark:group-hover:text-apple-500 transition-colors">{r.titleEn}</span>
                      {isDone(r.id) && <span className="w-6 h-6 rounded-full bg-leaf-500 text-white grid place-items-center flex-shrink-0" aria-label="Đã đọc"><Check className="w-3.5 h-3.5" strokeWidth={3} /></span>}
                    </span>
                    <span className="text-sm font-semibold text-navy-400 mb-2">{r.title}</span>
                    <span className="text-[15px] text-navy-500 dark:text-paper-200 leading-relaxed mb-4">{r.summary}</span>
                    <span className="mt-auto flex items-center justify-between text-sm font-semibold text-navy-400">
                      {readingWordCount(r)} từ · {r.words.length} từ mới
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
