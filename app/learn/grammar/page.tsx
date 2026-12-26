import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GRAMMAR, GRAMMAR_GROUPS, grammarKey } from "@/data/grammar";
import { DoneMark } from "@/components/done-mark";

export const metadata: Metadata = {
  title: "Ngữ pháp tiếng Anh giải thích bằng tiếng Việt, từ A1 đến B1 | Apple English",
  description: `${GRAMMAR.length} điểm ngữ pháp cốt lõi: công thức, ví dụ có dịch, lỗi người Việt hay mắc và câu hỏi kiểm tra.`,
};

export default function GrammarIndex() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 md:pt-14 pb-24 md:pb-12">
      <header className="max-w-3xl mb-10">
        <h1 className="font-display font-extrabold text-navy-900 dark:text-white text-[38px] sm:text-[48px] lg:text-[56px] leading-[1.1] tracking-[-0.025em] mb-4 [text-wrap:balance]">Ngữ pháp, tra là hiểu.</h1>
        <p className="text-lg text-navy-500 dark:text-paper-200 max-w-[38rem]">
          {GRAMMAR.length} điểm ngữ pháp dùng nhiều nhất. Mỗi trang có công thức, ví dụ, lỗi người Việt hay mắc và 3 câu kiểm tra.
        </p>
      </header>
      <div className="grid lg:grid-cols-2 gap-4 items-start">
        {GRAMMAR_GROUPS.map((g) => (
          <section key={g.id} className="rounded-3xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10 overflow-hidden">
            <div className="px-5 sm:px-6 pt-6 pb-4">
              <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white">{g.title}</h2>
              <p className="text-navy-500 dark:text-paper-200">{g.desc}</p>
            </div>
            <ul className="divide-y divide-navy-900/[0.07] dark:divide-white/10 border-t border-navy-900/[0.07] dark:border-white/10">
              {GRAMMAR.filter((x) => x.group === g.id).map((x) => (
                <li key={x.slug}>
                  <Link href={`/learn/grammar/${x.slug}`} className="group flex items-center gap-3 px-5 sm:px-6 py-3.5 hover:bg-navy-900/[0.03] dark:hover:bg-white/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-apple-500">
                    <span className="w-8 text-sm font-bold text-apple-600 dark:text-apple-500 flex-shrink-0">{x.level}</span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-bold text-navy-900 dark:text-white">{x.title}</span>
                      <span className="block text-sm text-navy-400">{x.en}</span>
                    </span>
                    <DoneMark id={grammarKey(x.slug)} />
                    <ArrowRight className="w-4 h-4 text-navy-400 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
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
