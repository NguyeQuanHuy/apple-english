import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { LEVELS, itemsFor } from "@/lib/catalog";
import { DoneMark } from "@/components/done-mark";

type P = { params: Promise<{ level: string }> };
const find = (raw: string) => LEVELS.find((l) => l.id.toLowerCase() === raw.toLowerCase());

export function generateStaticParams() {
  return LEVELS.map((l) => ({ level: l.id.toLowerCase() }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const l = find((await params).level);
  if (!l) return {};
  return { title: `Học tiếng Anh trình độ ${l.id} (${l.name}) | Apple English`, description: `Bài học, ngữ pháp, bài đọc và hội thoại trình độ ${l.id}. ${l.can}.` };
}

export default async function LevelPage({ params }: P) {
  const l = find((await params).level);
  if (!l) notFound();
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 md:pt-14 pb-24 md:pb-12">
      <nav aria-label="Trình độ" className="flex gap-2 mb-8">
        {LEVELS.map((x) => (
          <Link key={x.id} href={`/learn/level/${x.id.toLowerCase()}`} aria-current={x === l ? "page" : undefined} className={`px-5 py-2 rounded-xl font-bold ${x === l ? "bg-navy-900 text-white dark:bg-white dark:text-navy-900" : "bg-navy-900/[0.05] dark:bg-white/10 text-navy-700 dark:text-paper-100 hover:bg-navy-900/10"}`}>{x.id}</Link>
        ))}
      </nav>
      <header className="grid md:grid-cols-[1.2fr_1fr] gap-8 mb-12 items-end">
        <div>
          <h1 className="font-display font-extrabold text-navy-900 dark:text-white text-[38px] sm:text-[52px] leading-[1.1] tracking-[-0.025em] mb-3">{l.id}: {l.name}</h1>
          <p className="text-lg text-navy-500 dark:text-paper-200">{l.can}. Chưa chắc mình ở mức này? <Link href="/level-test" className="font-bold text-apple-600 dark:text-apple-500 hover:underline">Làm bài kiểm tra</Link></p>
        </div>
        <ul className="space-y-2">
          {l.cando.map((c) => <li key={c} className="flex items-start gap-2.5 text-navy-700 dark:text-paper-100"><Check className="w-5 h-5 mt-0.5 text-leaf-600 dark:text-leaf-500 flex-shrink-0" strokeWidth={3} /> {c}</li>)}
        </ul>
      </header>
      <div className="grid lg:grid-cols-2 gap-4 items-start">
        {itemsFor(l.id).map((s) => (
          <section key={s.title} className="rounded-3xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10 overflow-hidden">
            <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white px-5 sm:px-6 pt-6 pb-4">{s.title} <span className="text-base font-semibold text-navy-400">{s.items.length}</span></h2>
            <ul className="divide-y divide-navy-900/[0.07] dark:divide-white/10 border-t border-navy-900/[0.07] dark:border-white/10">
              {s.items.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="group flex items-center gap-3 px-5 sm:px-6 py-3.5 hover:bg-navy-900/[0.03] dark:hover:bg-white/[0.04]">
                    <span className="flex-1 min-w-0">
                      <span className="block font-bold text-navy-900 dark:text-white">{i.title}</span>
                      <span className="block text-sm text-navy-400">{i.sub}</span>
                    </span>
                    <DoneMark id={i.key} />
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
