import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SpeakButton } from "@/components/SpeakButton";
import type { IeltsWord, QA } from "@/data/ielts";

export const H2 = "font-display text-2xl font-extrabold text-navy-900 dark:text-white";
export const CARD = "rounded-2xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10";
export const TIP = "rounded-2xl bg-hl-200/60 dark:bg-hl-300/10 border border-hl-300 dark:border-hl-300/20 p-4 sm:p-5 text-[17px] leading-relaxed text-navy-900 dark:text-paper-50";

export function IeltsHeader({ kind, title, titleEn }: { kind: string; title: string; titleEn: string }) {
  return (
    <>
      <Link href="/learn/ielts" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-500 dark:text-paper-200 hover:text-navy-900 dark:hover:text-white">
        <ArrowLeft className="w-4 h-4" /> Luyện IELTS
      </Link>
      <header className="mt-6 mb-10">
        <h1 className="font-display font-extrabold text-navy-900 dark:text-white leading-[1.1] tracking-[-0.025em] text-[36px] sm:text-[48px] mb-2">{title}</h1>
        <p className="text-lg text-navy-500 dark:text-paper-200">{kind}: <span lang="en">{titleEn}</span></p>
      </header>
    </>
  );
}

/** The sample stays folded so the learner answers first. */
export function QAList({ items }: { items: QA[] }) {
  return (
    <ul className={`${CARD} divide-y divide-navy-900/[0.07] dark:divide-white/10`}>
      {items.map((x) => (
        <li key={x.q} className="p-4 sm:p-5">
          <div className="flex gap-4">
            <SpeakButton text={x.q} size="lg" className="flex-shrink-0" />
            <div className="min-w-0">
              <p lang="en" className="text-lg font-bold leading-snug text-navy-900 dark:text-white">{x.q}</p>
              <p className="text-navy-500 dark:text-paper-200 mt-0.5">{x.vi}</p>
            </div>
          </div>
          <details className="mt-3 sm:ml-16">
            <summary className="cursor-pointer inline-flex items-center min-h-11 font-bold text-apple-600 dark:text-apple-500">Xem câu trả lời mẫu</summary>
            <div className="flex gap-3 mt-1">
              <p lang="en" className="flex-1 text-[17px] leading-relaxed text-navy-900 dark:text-paper-50">{x.a}</p>
              <SpeakButton text={x.a} className="flex-shrink-0" />
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}

export function Steps({ items }: { items: string[] }) {
  return (
    <ol className={`${CARD} divide-y divide-navy-900/[0.07] dark:divide-white/10`}>
      {items.map((s, i) => (
        <li key={s} className="flex gap-4 p-4 sm:p-5">
          <span className="w-8 h-8 rounded-full bg-navy-900 text-white dark:bg-white dark:text-navy-900 grid place-items-center text-sm font-bold flex-shrink-0">{i + 1}</span>
          <p className="text-[17px] leading-relaxed text-navy-900 dark:text-paper-50">{s}</p>
        </li>
      ))}
    </ol>
  );
}

export function PhraseList({ items }: { items: IeltsWord[] }) {
  return (
    <ul className="grid sm:grid-cols-2 sm:gap-x-8 border-t border-navy-900/10 dark:border-white/10">
      {items.map((w) => (
        <li key={w.en} className="flex items-center gap-3 py-3 border-b border-navy-900/10 dark:border-white/10">
          <SpeakButton text={w.en.replace(/…/g, "").replace(/\bsb\b/g, "somebody").replace(/\bsth\b/g, "something")} className="flex-shrink-0" />
          <span><span lang="en" className="block font-bold text-navy-900 dark:text-white">{w.en}</span><span className="block text-navy-500 dark:text-paper-200">{w.vi}</span></span>
        </li>
      ))}
    </ul>
  );
}

export function NextLink({ href, label, title }: { href: string; label: string; title: string }) {
  return (
    <Link href={href} className="flex items-center justify-between gap-4 rounded-2xl bg-navy-900 dark:bg-white/[0.08] text-white px-5 sm:px-6 py-5 hover:bg-navy-700 dark:hover:bg-white/15 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-apple-500">
      <span><span className="block text-white/75">{label}</span><span className="block font-display text-xl font-extrabold mt-0.5">{title}</span></span>
      <ArrowRight className="w-6 h-6 flex-shrink-0" />
    </Link>
  );
}
