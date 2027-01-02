import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LevelPicker, SkillGrid } from "@/components/learn-sections";
import { SKILL_COUNTS } from "@/lib/counts";

export const metadata: Metadata = {
  title: "Học tiếng Anh theo kỹ năng và trình độ | Apple English",
  description: "Ngữ pháp, từ vựng, nghe, nói, đọc, phát âm. Chọn theo kỹ năng hoặc theo trình độ A1, A2, B1.",
};

const MORE = [
  { href: "/learn/video", title: "Học qua video", desc: "Dán link YouTube, xem phụ đề Anh Việt" },
  { href: "/learn/beginner", title: "Lộ trình mất gốc", desc: "20 bài đi từng bước" },
  { href: "/learn/toeic", title: "Luyện TOEIC", desc: "Từ vựng, đề mini, luyện theo Part" },
  { href: "/learn/ielts", title: "Luyện IELTS", desc: "Speaking và Writing có bài mẫu" },
  { href: "/learn/school", title: "Học sinh lớp 3–12", desc: "Bài theo từng lớp" },
  { href: "/learn/mistakes", title: "Lỗi người Việt hay mắc", desc: "50 lỗi và cách sửa" },
  { href: "/games", title: "Mini games", desc: "Mỗi ván khoảng 1 phút" },
];

export default function LearnHub() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 md:pt-14 pb-24 md:pb-12">
      <h1 className="font-display font-extrabold text-navy-900 dark:text-white text-[38px] sm:text-[48px] leading-[1.1] tracking-[-0.025em] mb-8">Hôm nay luyện gì?</h1>
      <SkillGrid n={SKILL_COUNTS} />
      <div className="my-12"><LevelPicker /></div>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-navy-900/10 dark:border-white/10">
        {MORE.map((m) => (
          <li key={m.href} className="border-b border-navy-900/10 dark:border-white/10">
            <Link href={m.href} className="group flex items-center gap-3 py-4">
              <span className="flex-1"><span className="block font-bold text-navy-900 dark:text-white group-hover:text-apple-600 dark:group-hover:text-apple-500">{m.title}</span><span className="block text-[15px] text-navy-500 dark:text-paper-200">{m.desc}</span></span>
              <ArrowRight className="w-4 h-4 text-navy-400" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
