import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CARD, H2 } from "@/components/ielts-parts";
import { SPEAKING, WRITING } from "@/data/ielts";

const title = "Luyện IELTS Speaking và Writing miễn phí | Apple English";
const description = `${SPEAKING.length} chủ đề Speaking có câu trả lời mẫu, đồng hồ và ghi âm. ${WRITING.length} dạng Writing Task 2 có bài mẫu chú thích từng đoạn bằng tiếng Việt.`;
export const metadata: Metadata = { title, description, alternates: { canonical: "/learn/ielts" }, openGraph: { title, description, type: "website", locale: "vi_VN" } };

const PAPERS = [
  { name: "Listening", vi: "Nghe", time: "Khoảng 30 phút", parts: "4 phần, 40 câu" },
  { name: "Reading", vi: "Đọc", time: "60 phút", parts: "40 câu" },
  { name: "Writing", vi: "Viết", time: "60 phút", parts: "2 bài: 150 và 250 từ" },
  { name: "Speaking", vi: "Nói", time: "11–14 phút", parts: "3 phần, nói với giám khảo" },
];
const ROW = "group flex items-center gap-4 p-4 sm:p-5 hover:bg-navy-900/[0.02] dark:hover:bg-white/[0.03] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-apple-500";

function Rows({ items }: { items: { href: string; title: string; en: string }[] }) {
  return (
    <ul className={`${CARD} divide-y divide-navy-900/[0.07] dark:divide-white/10 overflow-hidden`}>
      {items.map((x) => (
        <li key={x.href}>
          <Link href={x.href} className={ROW}>
            <span className="flex-1 min-w-0">
              <span className="block text-lg font-bold text-navy-900 dark:text-white group-hover:text-apple-600 dark:group-hover:text-apple-500">{x.title}</span>
              <span lang="en" className="block text-navy-500 dark:text-paper-200">{x.en}</span>
            </span>
            <ArrowRight className="w-5 h-5 text-navy-400 flex-shrink-0" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function IeltsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 md:pt-12 pb-24 md:pb-12">
      <header className="max-w-2xl mb-12">
        <h1 className="font-display font-extrabold text-navy-900 dark:text-white text-[38px] sm:text-[48px] leading-[1.1] tracking-[-0.025em] mb-4">Luyện IELTS</h1>
        <p className="text-lg leading-relaxed text-navy-500 dark:text-paper-200">Nói và viết là hai phần khó tự học nhất, nên trang này tập trung vào đó. Bạn tự làm trước, rồi so với bài mẫu có chú thích tiếng Việt. Phù hợp khi bạn đã học xong khoảng mức A2.</p>
      </header>

      <div className="grid lg:grid-cols-2 gap-x-8 gap-y-12">
        <section>
          <h2 className={H2}>Speaking</h2>
          <p className="text-navy-500 dark:text-paper-200 mb-4">Mỗi chủ đề đủ Part 1, 2, 3, có đồng hồ và ghi âm nghe lại.</p>
          <Rows items={SPEAKING.map((t) => ({ href: `/learn/ielts/speaking/${t.id}`, title: t.title, en: t.cue.task }))} />
        </section>
        <section>
          <h2 className={H2}>Writing Task 2</h2>
          <p className="text-navy-500 dark:text-paper-200 mb-4">Mỗi dạng đề có các bước làm, chỗ viết thử và bài mẫu.</p>
          <Rows items={WRITING.map((w) => ({ href: `/learn/ielts/writing/${w.id}`, title: w.title, en: w.titleEn }))} />
        </section>
      </div>

      <section className="mt-14">
        <h2 className={`${H2} mb-4`}>Bài thi gồm những gì</h2>
        <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-5 border-t border-navy-900/10 dark:border-white/10 pt-5">
          {PAPERS.map((p) => (
            <div key={p.name}>
              <dt className="font-bold text-lg text-navy-900 dark:text-white"><span lang="en">{p.name}</span> ({p.vi})</dt>
              <dd className="text-navy-700 dark:text-paper-100">{p.time}<br />{p.parts}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-[42rem] leading-relaxed text-navy-500 dark:text-paper-200">IELTS có bản Academic và General Training. Nghe và nói giống nhau, đọc và viết khác nhau. Đề và bài mẫu ở đây do Apple English tự soạn để luyện tập, không phải đề thi thật. Muốn luyện thêm nghe và đọc, bạn vào <Link href="/learn/toeic/listening" className="font-bold text-apple-600 dark:text-apple-500 underline underline-offset-4">Nghe</Link> và <Link href="/learn/reading" className="font-bold text-apple-600 dark:text-apple-500 underline underline-offset-4">Đọc</Link>.</p>
      </section>
    </div>
  );
}
