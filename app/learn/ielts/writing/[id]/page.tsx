import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CARD, H2, IeltsHeader, NextLink, PhraseList, Steps, TIP } from "@/components/ielts-parts";
import { WRITING, essayWords, getWriting } from "@/data/ielts";
import { Draft } from "./draft";
import { WritingQuiz } from "./quiz";

type Params = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => WRITING.map((w) => ({ id: w.id }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const w = getWriting((await params).id);
  if (!w) return {};
  const title = `IELTS Writing Task 2 dạng ${w.title} (${w.titleEn}) | Apple English`;
  const description = `Cách nhận dạng đề, các bước làm, bài mẫu có chú thích từng đoạn và cụm từ cần nhớ cho dạng ${w.title}.`;
  return { title, description, alternates: { canonical: `/learn/ielts/writing/${w.id}` }, openGraph: { title, description, type: "article", locale: "vi_VN" } };
}

export default async function WritingPage({ params }: Params) {
  const { id } = await params;
  const i = WRITING.findIndex((w) => w.id === id);
  if (i < 0) notFound();
  const w = WRITING[i];
  const next = WRITING[i + 1];
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-12">
      <IeltsHeader kind="IELTS Writing Task 2" title={w.title} titleEn={w.titleEn} />
      <div className="space-y-12">
        <section>
          <h2 className={`${H2} mb-4`}>Đề bài</h2>
          <div className="rounded-2xl border-2 border-navy-900 dark:border-white/70 p-5 sm:p-6">
            <p lang="en" className="font-display text-xl sm:text-2xl font-extrabold leading-snug text-navy-900 dark:text-white">{w.prompt}</p>
            <p className="text-navy-500 dark:text-paper-200 mt-3">{w.promptVi}</p>
          </div>
          <p className={`${TIP} mt-4`}><b>Nhận ra dạng này:</b> {w.spot}</p>
        </section>

        <section>
          <h2 className={`${H2} mb-4`}>Các bước làm</h2>
          <Steps items={w.steps} />
        </section>

        <section>
          <h2 className={`${H2} mb-1`}>Viết thử trước khi xem mẫu</h2>
          <p className="text-navy-500 dark:text-paper-200 mb-4">Khi thi bạn có khoảng 40 phút cho bài này.</p>
          <Draft key={w.id} id={w.id} />
        </section>

        <section>
          <h2 className={`${H2} mb-1`}>Bài mẫu</h2>
          <p className="text-navy-500 dark:text-paper-200 mb-4">{essayWords(w)} từ. Chú thích dưới mỗi đoạn cho biết đoạn đó làm nhiệm vụ gì.</p>
          <div className={`${CARD} divide-y divide-navy-900/[0.07] dark:divide-white/10`}>
            {w.essay.map((p) => (
              <div key={p.role} className="p-4 sm:p-6">
                <h3 className="font-bold text-navy-900 dark:text-white mb-2">{p.role}</h3>
                <p lang="en" className="text-[17px] leading-[1.75] text-navy-900 dark:text-paper-50">{p.text}</p>
                <p className="mt-3 text-navy-500 dark:text-paper-200">{p.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className={`${H2} mb-4`}>Cụm từ nên nhớ</h2>
          <PhraseList items={w.phrases} />
        </section>

        <section>
          <h2 className={`${H2} mb-4`}>Lỗi hay gặp</h2>
          <ul className="list-disc pl-6 space-y-2 text-[17px] leading-relaxed text-navy-900 dark:text-paper-50">{w.traps.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>

        <section>
          <h2 className={`${H2} mb-5`}>Kiểm tra nhanh</h2>
          <WritingQuiz key={w.id} questions={w.quiz} />
        </section>

        <NextLink href={next ? `/learn/ielts/writing/${next.id}` : "/learn/ielts"} label={next ? "Dạng bài tiếp theo" : "Bạn đã đến dạng cuối"} title={next ? next.title : "Về trang Luyện IELTS"} />
      </div>
    </div>
  );
}
