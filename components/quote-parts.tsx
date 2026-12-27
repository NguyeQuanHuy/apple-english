"use client";
import Link from "next/link";
import { Literata } from "next/font/google";
import { useEffect, useState } from "react";
import { ArrowRight, Check, Copy, Square, Volume2 } from "lucide-react";
import { useTTS } from "@/lib/useTTS";
import { QUOTES, quoteOfDay, type Quote, type QuoteTheme } from "@/data/quotes";

// Literata was drawn for reading books: English quotes get it, Vietnamese stays in the site font
const book = Literata({ subsets: ["latin"], weight: ["500"], display: "swap" });

/** Each theme has its own cover colour, the same in every skin. */
export const COVER: Record<QuoteTheme, { bg: string; ink: string; light?: boolean }> = {
  hoc: { bg: "#23468F", ink: "#FFFFFF" },
  kientri: { bg: "#1D6844", ink: "#FFFFFF" },
  candam: { bg: "#BC2C30", ink: "#FFFFFF" },
  hyvong: { bg: "#F5C745", ink: "#2A2008", light: true },
  connguoi: { bg: "#633063", ink: "#FFFFFF" },
};

export type Speech = ReturnType<typeof useTTS>;
export const useQuoteSpeech = () => useTTS({ rate: 0.85 });

export function QuoteText({ quote, className = "" }: { quote: Quote; className?: string }) {
  const at = quote.en.indexOf(quote.key);
  const end = at + quote.key.length;
  return (
    <blockquote lang="en" className={`${book.className} tracking-[-0.015em] [text-wrap:balance] ${className}`}>
      {quote.en.slice(0, at)}
      <span className="underline decoration-2 underline-offset-[0.18em] [text-decoration-color:color-mix(in_srgb,currentColor_45%,transparent)]">{quote.en.slice(at, end)}</span>
      {quote.en.slice(end)}
    </blockquote>
  );
}

export function KeyNote({ quote }: { quote: Quote }) {
  return (
    <p className="text-[15px] leading-relaxed">
      <span lang="en" className="font-bold">{quote.key}</span>: {quote.keyVi}
    </p>
  );
}

export function QuoteCredit({ quote }: { quote: Quote }) {
  return (
    <figcaption className="text-[15px] leading-snug">
      {quote.author && <span className="block font-bold">{quote.author}</span>}
      <span className="block opacity-80">{quote.source}</span>
    </figcaption>
  );
}

export function QuoteActions({ quote, speech }: { quote: Quote; speech: Speech }) {
  const [copied, setCopied] = useState(false);
  const [canSpeak, setCanSpeak] = useState(false);
  useEffect(() => setCanSpeak("speechSynthesis" in window), []);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);
  const playing = speech.state === "speaking" && speech.currentWord === quote.en;
  const btn = `w-11 h-11 rounded-full grid place-items-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${COVER[quote.theme].light ? "bg-black/10 hover:bg-black/20" : "bg-white/15 hover:bg-white/25"}`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`“${quote.en}”\n${quote.vi}\n(${quote.author ? `${quote.author}, ` : ""}${quote.source})`);
      setCopied(true);
    } catch {
      // Clipboard blocked by the browser: leave the icon unchanged so it never claims a copy that didn't happen
    }
  };
  return (
    <div className="flex gap-2 flex-shrink-0">
      {canSpeak && (
        <button type="button" onClick={() => (playing ? speech.stop() : speech.speak(quote.en))} aria-label={playing ? "Dừng đọc" : `Nghe câu: ${quote.en}`} title={playing ? "Dừng" : "Nghe"} className={btn}>
          {playing ? <Square className="w-4 h-4" fill="currentColor" /> : <Volume2 className="w-5 h-5" />}
        </button>
      )}
      <button type="button" onClick={copy} aria-label={copied ? "Đã chép" : `Chép câu: ${quote.en}`} title={copied ? "Đã chép" : "Chép"} className={btn}>
        {copied ? <Check className="w-5 h-5" /> : <Copy className="w-[18px] h-[18px]" />}
      </button>
    </div>
  );
}

/** Index of today's quote. Known only in the browser, because the page itself is built ahead of time. */
export function useToday() {
  const [i, setI] = useState<number | null>(null);
  useEffect(() => setI(quoteOfDay()), []);
  return i;
}

/** Today's quote on the blog index. */
export function QuoteTeaser() {
  const today = useToday();
  const speech = useQuoteSpeech();
  const q = QUOTES[today ?? 0];
  const c = COVER[q.theme];
  return (
    <section aria-labelledby="quote-today" className={`rounded-3xl p-6 sm:p-10 ${today === null ? "invisible" : ""}`} style={{ background: c.bg, color: c.ink }}>
      <div className="flex items-center justify-between gap-4 mb-8">
        <h2 id="quote-today" className="font-bold text-lg">Quote hôm nay</h2>
        <QuoteActions quote={q} speech={speech} />
      </div>
      <figure>
        <QuoteText quote={q} className="text-[30px] sm:text-[42px] leading-[1.18] max-w-[22em]" />
        <p className="text-lg leading-relaxed mt-4 mb-8 max-w-2xl">{q.vi}</p>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <QuoteCredit quote={q} />
          <Link href="/blog/quotes" className="inline-flex items-center gap-2 font-bold underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current rounded">
            Xem {QUOTES.length} quotes <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </figure>
    </section>
  );
}
