"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, AudioLines, BookOpenText, Headphones, Languages, MessagesSquare, PencilRuler } from "lucide-react";
import { useProgress } from "@/lib/store";

export type SkillCount = { grammar: number; words: number; reading: number; talk: number; listening: number };

/** The six skills. Counts are passed in by a server page so the data files stay out of the browser bundle. */
export function SkillGrid({ n }: { n: SkillCount }) {
  const skills = [
    { href: "/learn/grammar", Icon: PencilRuler, title: "Ngữ pháp", count: `${n.grammar} điểm`, desc: "Công thức, ví dụ và lỗi người Việt hay mắc" },
    { href: "/learn/topics", Icon: Languages, title: "Từ vựng", count: `${n.words} từ`, desc: "Theo chủ đề đời sống, có phát âm và quiz" },
    { href: "/learn/toeic/listening", Icon: Headphones, title: "Nghe", count: `${n.listening} câu`, desc: "Nghe câu hỏi và chọn câu đáp như thi thật" },
    { href: "/learn/talk", Icon: MessagesSquare, title: "Nói", count: `${n.talk} tình huống`, desc: "Đóng một vai, máy đọc lời người kia" },
    { href: "/learn/reading", Icon: BookOpenText, title: "Đọc", count: `${n.reading} truyện`, desc: "Bấm vào câu để xem nghĩa tiếng Việt" },
    { href: "/learn/pronunciation", Icon: AudioLines, title: "Phát âm", count: "12 bài", desc: "Phân biệt những âm người Việt hay đọc sai" },
  ];
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
      {skills.map(({ href, Icon, title, count, desc }) => (
        <li key={href}>
          <Link href={href} className="group h-full flex sm:flex-col gap-4 rounded-2xl sm:rounded-3xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10 p-5 sm:p-6 hover:border-apple-500 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-apple-500">
            <Icon className="w-8 h-8 text-apple-500 flex-shrink-0" strokeWidth={1.9} />
            <span className="flex-1">
              <span className="flex items-baseline justify-between gap-3 mb-1">
                <span className="font-display text-xl sm:text-2xl font-extrabold text-navy-900 dark:text-white">{title}</span>
                <span className="text-sm font-semibold text-navy-400 whitespace-nowrap">{count}</span>
              </span>
              <span className="block text-navy-500 dark:text-paper-200">{desc}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const STEPS = [
  { id: "A0", name: "Mất gốc", can: "Chưa nhớ gì, học lại từ chữ cái", href: "/learn/beginner" },
  { id: "A1", name: "Mới bắt đầu", can: "Chào hỏi, giới thiệu, câu ngắn", href: "/learn/level/a1" },
  { id: "A2", name: "Sơ cấp", can: "Du lịch, mua sắm, đi khám", href: "/learn/level/a2" },
  { id: "B1", name: "Trung cấp", can: "Công việc, nêu ý kiến", href: "/learn/level/b1" },
];

export function LevelPicker() {
  const placement = useProgress((s) => s.testScores.placement);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const mine = mounted && placement ? STEPS[placement.score]?.id ?? "done" : null;
  return (
    <div className="grid lg:grid-cols-[1fr_1.9fr] rounded-3xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10 overflow-hidden">
      <div className="p-6 sm:p-8 bg-hl-200/60 dark:bg-hl-300/10">
        <h2 className="font-display text-2xl sm:text-[28px] leading-tight font-extrabold text-navy-900 dark:text-white mb-2">{mine === "done" ? "Bạn đã vượt mức B1" : mine ? `Mức của bạn: ${mine}` : "Chưa biết bắt đầu từ đâu?"}</h2>
        <p className="text-navy-700 dark:text-paper-100 mb-6">{mine ? "Theo bài kiểm tra gần nhất. Học một thời gian rồi làm lại để thấy mình tiến bộ." : "Làm bài kiểm tra khoảng 5 phút, bạn sẽ biết nên học từ mức nào."}</p>
        <Link href="/level-test" className={mine ? "btn-bump-ghost" : "btn-bump-ember"}>{mine ? "Kiểm tra lại" : "Kiểm tra trình độ"} <ArrowRight className="w-4 h-4" /></Link>
      </div>
      <ul className="grid sm:grid-cols-2">
        {STEPS.map((s) => (
          <li key={s.id} className="border-t sm:[&:nth-child(even)]:border-l lg:[&:nth-child(-n+2)]:border-t-0 lg:border-l border-navy-900/[0.08] dark:border-white/10">
            <Link href={s.href} className={`group h-full flex items-center gap-4 p-5 sm:p-6 hover:bg-navy-900/[0.03] dark:hover:bg-white/[0.04] ${mine === s.id ? "bg-apple-50 dark:bg-apple-500/15" : ""}`}>
              <span className="font-display text-3xl font-extrabold text-apple-500 w-12">{s.id}</span>
              <span className="flex-1">
                <span className="block font-bold text-navy-900 dark:text-white">{s.name}</span>
                <span className="block text-[15px] text-navy-500 dark:text-paper-200">{s.can}</span>
              </span>
              <ArrowRight className="w-4 h-4 text-navy-400 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
