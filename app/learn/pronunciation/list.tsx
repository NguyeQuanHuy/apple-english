"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { PRONUNCIATION, PRON_GROUPS, pronKey } from "@/data/pronunciation";
import { useProgress } from "@/lib/store";

export function PronIndex() {
  const scores = useProgress((s) => s.testScores);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 md:pt-12 pb-24 md:pb-12">
      <header className="max-w-2xl mb-12">
        <h1 className="font-display font-extrabold text-navy-900 dark:text-white text-[38px] sm:text-[48px] leading-[1.1] tracking-[-0.025em] mb-4">Luyện phát âm</h1>
        <p className="text-lg leading-relaxed text-navy-500 dark:text-paper-200">
          {PRONUNCIATION.length} bài về những âm người Việt hay đọc sai. Mỗi bài chỉ cách đặt miệng và lưỡi, rồi cho bạn nghe hai từ gần giống nhau để tập phân biệt. Tai nghe ra được thì miệng mới sửa được.
        </p>
      </header>

      <div className="space-y-12">
        {PRON_GROUPS.map((g) => (
          <section key={g.id} aria-labelledby={`pron-${g.id}`}>
            <h2 id={`pron-${g.id}`} className="font-display text-2xl font-extrabold text-navy-900 dark:text-white">{g.title}</h2>
            <p className="text-navy-500 dark:text-paper-200 mb-4">{g.desc}</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {PRONUNCIATION.filter((l) => l.group === g.id).map((l) => {
                const r = mounted ? scores[pronKey(l.id)] : undefined;
                const [a, b] = l.pairs[0];
                return (
                  <li key={l.id}>
                    <Link href={`/learn/pronunciation/${l.id}`} className="group flex h-full items-center gap-4 rounded-2xl border border-navy-900/[0.08] dark:border-white/10 bg-white dark:bg-navy-900 p-5 hover:border-navy-900/25 dark:hover:border-white/30 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-apple-500">
                      <span className="flex-1 min-w-0">
                        <span lang="en" className="block font-display text-[26px] font-extrabold leading-tight text-navy-900 dark:text-white">
                          {a.en} <span className="font-medium text-navy-400">/</span> {b.en}
                        </span>
                        <span className="block text-navy-500 dark:text-paper-200 mt-1">{l.title}</span>
                        {r && (
                          <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-leaf-700 dark:text-leaf-500">
                            <Check className="w-4 h-4" strokeWidth={3} aria-hidden="true" /> Nghe đúng {r.score}/{r.total}
                          </span>
                        )}
                      </span>
                      <ArrowRight className="w-5 h-5 text-navy-400 group-hover:text-apple-600 dark:group-hover:text-apple-500 flex-shrink-0" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-12 text-[17px] text-navy-700 dark:text-paper-100">
        Muốn biết một từ hay một câu bất kỳ đọc thế nào? <Link href="/tools/ipa" className="font-bold text-apple-600 dark:text-apple-500 underline underline-offset-4">Tra phiên âm IPA</Link>
      </p>
    </div>
  );
}
