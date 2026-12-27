"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Eye, EyeOff, Shuffle } from "lucide-react";
import { QUOTES, QUOTE_THEMES, type Quote, type QuoteTheme } from "@/data/quotes";
import { COVER, KeyNote, QuoteActions, QuoteCredit, QuoteText, useQuoteSpeech, useToday, type Speech } from "@/components/quote-parts";

/** Short lines are set large, long ones smaller, so the wall gets its rhythm from the words themselves. */
const size = (en: string) => (en.length <= 34 ? "text-[36px] leading-[1.12]" : en.length <= 56 ? "text-[29px] leading-[1.18]" : "text-[24px] leading-[1.28]");

function Cover({ quote, speech, hideVi }: { quote: Quote; speech: Speech; hideVi: boolean }) {
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [hideVi]);
  const c = COVER[quote.theme];
  const shown = !hideVi || open;
  return (
    <li id={quote.id} className="break-inside-avoid mb-5 scroll-mt-24">
      <figure className="rounded-2xl p-6 sm:p-7" style={{ background: c.bg, color: c.ink }}>
        <QuoteText quote={quote} className={size(quote.en)} />
        {shown ? (
          <div className="mt-5 space-y-3">
            <p className="text-[17px] leading-relaxed">{quote.vi}</p>
            <KeyNote quote={quote} />
          </div>
        ) : (
          <button type="button" onClick={() => setOpen(true)} className="mt-5 inline-flex items-center gap-2 min-h-11 font-bold underline underline-offset-4 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current">
            <Eye className="w-4 h-4" /> Xem nghĩa
          </button>
        )}
        <div className="flex items-end justify-between gap-4 mt-8">
          <QuoteCredit quote={quote} />
          <QuoteActions quote={quote} speech={speech} />
        </div>
      </figure>
    </li>
  );
}

export function QuotesWall() {
  const today = useToday();
  const [picked, setPicked] = useState<number | null>(null);
  const [theme, setTheme] = useState<QuoteTheme | null>(null);
  const [hideVi, setHideVi] = useState(false);
  const speech = useQuoteSpeech();

  const index = picked ?? today ?? 0;
  const hero = QUOTES[index];
  const c = COVER[hero.theme];
  const list = theme ? QUOTES.filter((q) => q.theme === theme) : QUOTES;
  const another = () => {
    speech.stop();
    setPicked((index + 1 + Math.floor(Math.random() * (QUOTES.length - 1))) % QUOTES.length);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 md:pt-12 pb-24 md:pb-12">
      <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-500 dark:text-paper-200 hover:text-navy-900 dark:hover:text-white mb-8">
        <ArrowLeft className="w-4 h-4" /> Tất cả bài viết
      </Link>
      <header className="mb-9 max-w-2xl">
        <h1 className="font-display font-extrabold text-navy-900 dark:text-white text-[38px] sm:text-[48px] lg:text-[56px] leading-[1.1] tracking-[-0.025em] mb-4">Quotes tiếng Anh hay</h1>
        <p className="text-lg text-navy-500 dark:text-paper-200">
          {QUOTES.length} câu nói và tục ngữ đáng thuộc. Câu nào cũng có bản dịch, nguồn gốc và một cụm từ để bạn mang vào câu của mình.
        </p>
      </header>

      <section aria-labelledby="hero-label" className={`rounded-3xl p-6 sm:p-10 lg:p-14 mb-14 transition-colors duration-500 motion-reduce:transition-none ${today === null ? "invisible" : ""}`} style={{ background: c.bg, color: c.ink }}>
        <div className="flex items-center justify-between gap-4 mb-10 lg:mb-14">
          <h2 id="hero-label" className="font-bold text-lg">{index === today ? "Quote hôm nay" : "Quote ngẫu nhiên"}</h2>
          <button type="button" onClick={another} className={`inline-flex items-center gap-2 min-h-11 px-4 rounded-full font-bold text-[15px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${c.light ? "bg-black/10 hover:bg-black/20" : "bg-white/15 hover:bg-white/25"}`}>
            <Shuffle className="w-4 h-4" /> Câu khác
          </button>
        </div>
        <figure className="flex flex-col lg:min-h-[21rem]" aria-live="polite">
          <QuoteText quote={hero} className="text-[36px] sm:text-[52px] lg:text-[68px] leading-[1.08]" />
          <div className="mt-6 mb-10 max-w-2xl space-y-3">
            <p className="text-lg sm:text-xl leading-relaxed">{hero.vi}</p>
            <KeyNote quote={hero} />
          </div>
          <div className="mt-auto flex items-end justify-between gap-4">
            <QuoteCredit quote={hero} />
            <QuoteActions quote={hero} speech={speech} />
          </div>
        </figure>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 mb-6">
        <div role="group" aria-label="Lọc theo chủ đề" className="flex flex-wrap gap-2">
          {[{ id: null, label: "Tất cả" }, ...QUOTE_THEMES].map((t) => {
            const active = theme === t.id;
            return (
              <button
                key={t.id ?? "all"}
                type="button"
                onClick={() => setTheme(t.id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[15px] font-semibold transition-colors ${
                  active ? "bg-navy-900 text-white dark:bg-white dark:text-navy-900" : "bg-navy-900/[0.05] text-navy-700 hover:bg-navy-900/10 dark:bg-white/[0.07] dark:text-paper-100 dark:hover:bg-white/15"
                }`}
              >
                {t.id && <span className="w-3 h-3 rounded-full ring-1 ring-white/40" style={{ background: COVER[t.id].bg }} aria-hidden="true" />}
                {t.label}
              </button>
            );
          })}
        </div>
        <button type="button" onClick={() => setHideVi((v) => !v)} aria-pressed={hideVi} className="inline-flex items-center gap-2 min-h-11 text-[15px] font-semibold text-navy-700 dark:text-paper-100 hover:text-apple-600 dark:hover:text-apple-500 transition-colors">
          {hideVi ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />} {hideVi ? "Hiện bản dịch" : "Ẩn bản dịch để tự đoán"}
        </button>
      </div>

      <ul className="sm:columns-2 lg:columns-3 gap-5">
        {list.map((q) => (
          <Cover key={q.id} quote={q} speech={speech} hideVi={hideVi} />
        ))}
      </ul>
    </div>
  );
}
