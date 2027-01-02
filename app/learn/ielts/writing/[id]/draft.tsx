"use client";
import { useEffect, useState } from "react";

/** A place to write, with a live word count. Kept in this browser only. */
export function Draft({ id }: { id: string }) {
  const key = `ielts-draft-${id}`;
  const [text, setText] = useState("");
  useEffect(() => {
    try { setText(localStorage.getItem(key) ?? ""); } catch { /* storage blocked */ }
  }, [key]);
  const save = (v: string) => {
    setText(v);
    try { localStorage.setItem(key, v); } catch { /* storage blocked */ }
  };
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return (
    <div>
      <label htmlFor="draft" className="sr-only">Bài viết của bạn</label>
      <textarea id="draft" lang="en" value={text} onChange={(e) => save(e.target.value)} rows={12} placeholder="Write your essay here" className="w-full rounded-2xl border-2 border-navy-900/10 dark:border-white/15 bg-white dark:bg-navy-900 p-4 sm:p-5 text-[17px] leading-relaxed text-navy-900 dark:text-white placeholder:text-navy-400 focus:outline-none focus:border-apple-500" />
      <p className="mt-2 text-navy-700 dark:text-paper-100"><b className="tabular-nums">{words}</b> từ. {words >= 250 ? "Đã đủ tối thiểu 250 từ." : "Cần ít nhất 250 từ."} Bài được lưu trên trình duyệt này.</p>
    </div>
  );
}
