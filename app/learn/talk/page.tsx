"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { DIALOGUES, dialogueKey, type Dialogue } from "@/data/dialogues";
import { MISTAKES } from "@/data/mistakes";
import { useProgress } from "@/lib/store";
import { AI_READY } from "@/lib/ai-client";

const LEVELS: { id: Dialogue["level"]; title: string; desc: string }[] = [
  { id: "A1", title: "Mới bắt đầu", desc: "Câu ngắn, tình huống ai cũng gặp hằng ngày" },
  { id: "A2", title: "Sơ cấp", desc: "Đi du lịch, mua sắm, đi khám bệnh" },
  { id: "B1", title: "Trung cấp", desc: "Công việc, điện thoại, giải quyết vấn đề" },
];

export default function TalkIndex() {
  const completed = useProgress((s) => s.completedLessons);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDone = (id: string) => mounted && completed.includes(dialogueKey(id));
  const doneCount = DIALOGUES.filter((d) => isDone(d.id)).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 md:pt-14 pb-24 md:pb-12">
      <header className="max-w-3xl mb-12">
        <p className="text-sm font-semibold text-navy-500 dark:text-paper-200 mb-3">{DIALOGUES.length} tình huống · nghe và nhập vai</p>
        <h1 className="font-display font-extrabold text-navy-900 dark:text-white text-[38px] sm:text-[48px] lg:text-[56px] leading-[1.1] tracking-[-0.025em] mb-4 [text-wrap:balance]">
          Hội thoại thật, nói được ngay.
        </h1>
        <p className="text-lg text-navy-500 dark:text-paper-200 max-w-[36rem]">
          Nghe cả đoạn hội thoại, rồi đóng một vai. Máy đọc lời người kia, bạn nhìn nghĩa tiếng Việt và tự nói câu tiếng Anh của mình trước khi xem đáp án.
        </p>
        {mounted && doneCount > 0 && (
          <p className="mt-4 text-sm font-semibold text-leaf-700 dark:text-leaf-500">Bạn đã luyện {doneCount}/{DIALOGUES.length} tình huống</p>
        )}
      </header>

      <div className="space-y-12">
        {LEVELS.map((lv) => {
          const items = DIALOGUES.filter((d) => d.level === lv.id);
          return (
            <section key={lv.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-4">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-900 dark:text-white">
                  <span className="text-apple-500 mr-2">{lv.id}</span>{lv.title}
                </h2>
                <p className="text-sm text-navy-500 dark:text-paper-200">{lv.desc}</p>
              </div>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {items.map((d) => {
                  const done = isDone(d.id);
                  return (
                    <li key={d.id}>
                      <Link
                        href={`/learn/talk/${d.id}`}
                        className="group h-full flex flex-col rounded-2xl border-2 border-navy-900/[0.08] dark:border-white/10 bg-white dark:bg-navy-900 p-5 hover:border-navy-900/25 dark:hover:border-white/25 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-apple-500"
                      >
                        <span className="flex items-start justify-between gap-3 mb-1">
                          <span className="font-bold text-lg text-navy-900 dark:text-white group-hover:text-apple-600 dark:group-hover:text-apple-500 transition-colors">{d.title}</span>
                          {done && <span className="w-6 h-6 rounded-full bg-leaf-500 text-white grid place-items-center flex-shrink-0" aria-label="Đã luyện"><Check className="w-3.5 h-3.5" strokeWidth={3} /></span>}
                        </span>
                        <span className="text-sm font-semibold text-navy-400 mb-2">{d.titleEn}</span>
                        <span className="text-[15px] text-navy-500 dark:text-paper-200 leading-relaxed mb-4">{d.situation}</span>
                        <span className="mt-auto flex items-center justify-between text-sm font-semibold text-navy-400">
                          {d.lines.length} lượt nói · {d.phrases.length} mẫu câu
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      {AI_READY && (
        <Link href="/learn/chat" className="group mt-14 flex items-center justify-between gap-4 rounded-3xl bg-navy-900 text-white dark:bg-white dark:text-navy-900 p-6 sm:p-8">
          <span>
            <span className="block font-display text-2xl font-extrabold mb-1">Muốn nói tự do hơn?</span>
            <span className="block text-white/75 dark:text-navy-500">Trò chuyện với AI, không có kịch bản. AI đáp lại và sửa câu cho bạn.</span>
          </span>
          <ArrowRight className="w-6 h-6 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      )}

      <Link
        href="/learn/mistakes"
        className="group mt-14 flex flex-col sm:flex-row sm:items-center gap-4 rounded-3xl bg-hl-200/70 dark:bg-hl-300/15 p-6 sm:p-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-apple-500"
      >
        <div className="flex-1">
          <p className="font-display text-2xl font-extrabold text-navy-900 dark:text-white mb-1">{MISTAKES.length} lỗi sai người Việt hay mắc</p>
          <p className="text-navy-700 dark:text-paper-100">&quot;I am agree&quot;, &quot;open the light&quot;, nuốt âm cuối… Xem cách sửa và tự kiểm tra trong 2 phút.</p>
        </div>
        <span className="btn-bump-teal self-start sm:self-auto">Xem lỗi sai <ArrowRight className="w-4 h-4" /></span>
      </Link>
    </div>
  );
}
