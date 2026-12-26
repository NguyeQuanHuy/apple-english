import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { GRAMMAR, GRAMMAR_GROUPS, getGrammar, grammarKey } from "@/data/grammar";
import { CheckQuiz } from "@/components/check-quiz";
import { SpeakButton } from "@/components/SpeakButton";

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return GRAMMAR.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const g = getGrammar((await params).slug);
  if (!g) return {};
  return { title: `${g.title} (${g.en}): công thức, ví dụ, bài tập | Apple English`, description: g.explain };
}

const H2 = "font-display text-2xl font-extrabold text-navy-900 dark:text-white mb-3";

export default async function GrammarPage({ params }: P) {
  const g = getGrammar((await params).slug);
  if (!g) notFound();
  const group = GRAMMAR_GROUPS.find((x) => x.id === g.group)!;
  const same = GRAMMAR.filter((x) => x.group === g.group);
  const next = same[same.indexOf(g) + 1] ?? GRAMMAR[GRAMMAR.indexOf(g) + 1];
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-12 lg:grid lg:grid-cols-[1fr_17rem] lg:gap-14">
      <article className="max-w-3xl min-w-0">
        <Link href="/learn/grammar" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-500 dark:text-paper-200 hover:text-navy-900 dark:hover:text-white">
          <ArrowLeft className="w-4 h-4" /> Tất cả ngữ pháp
        </Link>
        <header className="mt-6 mb-8">
          <p className="text-sm font-semibold text-navy-400">{g.level} · {g.en}</p>
          <h1 className="font-display text-3xl sm:text-[42px] leading-tight font-extrabold tracking-[-0.02em] text-navy-900 dark:text-white mb-4 [text-wrap:balance]">{g.title}</h1>
          <p className="text-lg leading-relaxed text-navy-700 dark:text-paper-100">{g.explain}</p>
        </header>

        <section className="mb-10">
          <h2 className={H2}>Công thức</h2>
          <ul className="rounded-2xl bg-hl-200/60 dark:bg-hl-300/15 px-5 divide-y divide-navy-900/10 dark:divide-white/10">
            {g.forms.map((f) => <li key={f} className="py-3.5 font-semibold text-navy-900 dark:text-white">{f}</li>)}
          </ul>
        </section>

        <section className="mb-10">
          <h2 className={H2}>Ví dụ</h2>
          <ul className="space-y-4">
            {g.examples.map((e) => (
              <li key={e.en} className="flex items-start gap-3">
                <SpeakButton text={e.en} size="sm" className="flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-[17px] font-bold text-navy-900 dark:text-white">{e.en}</p>
                  <p className="text-navy-500 dark:text-paper-200">{e.vi}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={H2}>Lỗi hay gặp</h2>
          <div className="rounded-2xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10 p-5">
            <p className="flex items-start gap-2.5 text-[17px] text-navy-500 dark:text-paper-200 mb-2">
              <X className="w-5 h-5 mt-0.5 text-err-600 dark:text-err-500 flex-shrink-0" strokeWidth={3} aria-label="Sai" /> {g.mistake.wrong}
            </p>
            <p className="flex items-start gap-2.5 text-[17px] font-bold text-navy-900 dark:text-white mb-3">
              <Check className="w-5 h-5 mt-0.5 text-leaf-600 dark:text-leaf-500 flex-shrink-0" strokeWidth={3} aria-label="Đúng" /> {g.mistake.right}
            </p>
            <p className="text-navy-700 dark:text-paper-100 leading-relaxed">{g.mistake.why}</p>
          </div>
        </section>

        <CheckQuiz key={g.slug} questions={g.questions} doneKey={grammarKey(g.slug)} xp={10} title="Kiểm tra nhanh" intro="3 câu, có giải thích ngay sau khi chọn." doneText="Nắm được rồi!" />

        {next && (
          <Link href={`/learn/grammar/${next.slug}`} className="group mt-10 flex items-center justify-between gap-4 rounded-2xl bg-navy-900 text-white p-5 dark:bg-white dark:text-navy-900">
            <span>
              <span className="block text-sm text-white/70 dark:text-navy-500">Điểm ngữ pháp tiếp theo</span>
              <span className="block font-bold text-lg">{next.title}</span>
            </span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        )}
      </article>

      <aside className="hidden lg:block pt-12">
        <nav aria-label={group.title} className="sticky top-24">
          <p className="font-bold text-navy-900 dark:text-white mb-3">{group.title}</p>
          <ul className="border-l-2 border-navy-900/10 dark:border-white/15">
            {same.map((x) => (
              <li key={x.slug}>
                <Link href={`/learn/grammar/${x.slug}`} aria-current={x === g ? "page" : undefined} className={`block -ml-[2px] border-l-2 pl-4 py-1.5 text-[15px] ${x === g ? "border-apple-500 font-bold text-apple-600 dark:text-apple-500" : "border-transparent text-navy-500 dark:text-paper-200 hover:text-navy-900 dark:hover:text-white"}`}>{x.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </div>
  );
}
