"use client";
import { useRef } from "react";
import { Check, Palette, X } from "lucide-react";
import { SKINS } from "@/lib/skins";
import { useTheme } from "./theme-provider";

function Preview({ sw: [bg, card, brand, text], r }: { sw: [string, string, string, string]; r: number }) {
  return (
    <svg viewBox="0 0 160 92" className="w-full block" aria-hidden="true">
      <rect width="160" height="92" fill={bg} />
      <rect x="14" y="20" width="58" height="8" rx="3" fill={text} />
      <rect x="14" y="33" width="42" height="8" rx="3" fill={text} />
      <rect x="14" y="49" width="52" height="4" rx="2" fill={text} opacity=".4" />
      <rect x="14" y="62" width="38" height="15" rx={Math.min(r, 7.5)} fill={brand} />
      <rect x="92" y="16" width="54" height="60" rx={r} fill={card} stroke={text} strokeOpacity=".14" />
      <circle cx="119" cy="40" r="12" fill={brand} />
      <rect x="104" y="60" width="30" height="5" rx="2.5" fill={brand} opacity=".45" />
    </svg>
  );
}

export function SkinGrid({ onPick }: { onPick?: () => void }) {
  const { skin, setSkin } = useTheme();
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
      {SKINS.map((s) => {
        const on = s.id === skin;
        return (
          <button
            key={s.id}
            aria-pressed={on}
            onClick={() => {
              setSkin(s.id);
              window.scrollTo({ top: 0 });
              onPick?.();
            }}
            className={`text-left rounded-2xl overflow-hidden border-2 bg-white dark:bg-navy-900 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-apple-500 ${on ? "border-apple-500" : "border-navy-900/10 dark:border-white/15 hover:border-navy-900/30 dark:hover:border-white/40"}`}
          >
            <Preview sw={s.sw} r={s.r} />
            <span className="block p-3 sm:p-4">
              <span className="flex items-center justify-between gap-2 font-bold text-navy-900 dark:text-white">
                {s.name}
                {on && <Check className="w-4 h-4 text-apple-500" strokeWidth={3} />}
              </span>
              <span className="block text-sm text-navy-500 dark:text-paper-200">{s.desc}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function SkinButton({ className, label }: { className?: string; label?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  return (
    <>
      <button onClick={() => ref.current?.showModal()} className={className} aria-label="Đổi phong cách giao diện">
        <Palette className="w-[18px] h-[18px]" />
        {label && "Đổi phong cách"}
      </button>
      <dialog
        ref={ref}
        aria-label="Chọn phong cách giao diện"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[44rem] max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-3xl p-0 bg-[rgb(var(--bg))] text-navy-900 dark:text-white backdrop:bg-black/50"
      >
        <div className="p-5 sm:p-7">
          <div className="flex items-center justify-between gap-4 mb-5">
            <p className="font-display text-2xl font-extrabold">Chọn phong cách</p>
            <button onClick={close} className="p-2 rounded-xl hover:bg-navy-900/5 dark:hover:bg-white/10" aria-label="Đóng"><X className="w-5 h-5" /></button>
          </div>
          <SkinGrid onPick={close} />
        </div>
      </dialog>
    </>
  );
}
