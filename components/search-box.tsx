"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import type { Hit } from "@/lib/search";

const TRY = ["hiện tại hoàn thành", "hộ chiếu", "phỏng vấn", "a an the", "should"];

/** Opens with the button, Ctrl/⌘ K or "/". The index is only downloaded on first open. */
export function SearchButton({ className, children }: { className?: string; children?: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState("");
  const [on, setOn] = useState(0);
  const [find, setFind] = useState<((q: string) => Hit[]) | null>(null);
  const router = useRouter();
  const hits = find && q ? find(q) : [];

  function open() {
    if (!ref.current || ref.current.open) return;
    ref.current.showModal();
    if (!find) import("@/lib/search").then((m) => setFind(() => m.search));
  }
  const close = () => ref.current?.close();

  useEffect(() => {
    const onKey = (ev: KeyboardEvent) => {
      const t = ev.target as HTMLElement;
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable;
      if ((ev.key.toLowerCase() === "k" && (ev.ctrlKey || ev.metaKey)) || (ev.key === "/" && !typing && !document.querySelector("dialog[open]"))) {
        ev.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function keys(ev: React.KeyboardEvent) {
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
      ev.preventDefault();
      if (hits.length) setOn((o) => (o + (ev.key === "ArrowDown" ? 1 : -1) + hits.length) % hits.length);
    } else if (ev.key === "Enter" && hits[on]) {
      router.push(hits[on].href);
      close();
    }
  }

  return (
    <>
      <button onClick={open} className={className} aria-label="Tìm kiếm">{children ?? <Search className="w-5 h-5" />}</button>
      <dialog ref={ref} aria-label="Tìm kiếm" onClick={(ev) => ev.target === ev.currentTarget && close()} className="mx-auto mt-[8dvh] mb-auto w-[40rem] max-w-[calc(100vw-1.5rem)] rounded-3xl p-0 overflow-hidden bg-white dark:bg-navy-900 text-navy-900 dark:text-white backdrop:bg-black/50 text-left">
        <div className="flex items-center gap-3 px-5 border-b border-navy-900/10 dark:border-white/10">
          <Search className="w-5 h-5 text-navy-400 flex-shrink-0" />
          <input autoFocus value={q} onChange={(ev) => { setQ(ev.target.value); setOn(0); }} onKeyDown={keys} placeholder="Tìm ngữ pháp, từ vựng, bài học…" aria-label="Từ khoá" role="combobox" aria-expanded={hits.length > 0} aria-controls="search-hits" aria-activedescendant={hits[on] ? `hit-${on}` : undefined} className="flex-1 min-w-0 h-16 bg-transparent text-lg outline-none placeholder:text-navy-400" />
          <button onClick={close} className="p-2 rounded-xl hover:bg-navy-900/5 dark:hover:bg-white/10" aria-label="Đóng"><X className="w-5 h-5" /></button>
        </div>
        <div className="max-h-[60dvh] overflow-y-auto p-2">
          {!q ? (
            <div className="p-3">
              <p className="text-sm text-navy-500 dark:text-paper-200 mb-3">Gõ có dấu hay không dấu đều được. Thử:</p>
              <div className="flex flex-wrap gap-2">{TRY.map((t) => <button key={t} onClick={() => { setQ(t); setOn(0); }} className="px-3 py-1.5 rounded-xl bg-navy-900/[0.06] dark:bg-white/10 font-semibold text-[15px]">{t}</button>)}</div>
            </div>
          ) : !find ? (
            <p className="p-4 text-navy-500 dark:text-paper-200">Đang mở…</p>
          ) : hits.length === 0 ? (
            <p className="p-4 text-navy-500 dark:text-paper-200">Chưa có bài nào khớp với “{q}”. Thử từ ngắn hơn, hoặc tiếng Anh thay cho tiếng Việt.</p>
          ) : (
            <ul id="search-hits" role="listbox" aria-label="Kết quả">
              {hits.map((h, i) => (
                <li key={h.href + h.title} id={`hit-${i}`} role="option" aria-selected={i === on}>
                  <Link href={h.href} onClick={close} onMouseEnter={() => setOn(i)} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl ${i === on ? "bg-apple-50 dark:bg-apple-500/20" : ""}`}>
                    <span className="flex-1 min-w-0"><span className="block font-bold truncate">{h.title}</span><span className="block text-sm text-navy-500 dark:text-paper-200 truncate">{h.sub}</span></span>
                    <span className="text-xs font-semibold text-navy-400 whitespace-nowrap">{h.kind}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </dialog>
    </>
  );
}
