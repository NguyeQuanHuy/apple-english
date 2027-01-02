import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CoachLine } from "@/components/coach-voice";
import { CARD, H2, IeltsHeader, NextLink, PhraseList, QAList, TIP } from "@/components/ielts-parts";
import { SpeakButton } from "@/components/SpeakButton";
import { SpeakingTimer } from "@/components/speaking-timer";
import { SPEAKING, getSpeaking } from "@/data/ielts";

type Params = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => SPEAKING.map((t) => ({ id: t.id }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const t = getSpeaking((await params).id);
  if (!t) return {};
  const title = `IELTS Speaking chủ đề ${t.title} (${t.titleEn}) | Apple English`;
  const description = `Câu hỏi Part 1, 2, 3 chủ đề ${t.title}, có câu trả lời mẫu, đồng hồ 1 phút chuẩn bị và 2 phút nói, ghi âm nghe lại.`;
  return { title, description, alternates: { canonical: `/learn/ielts/speaking/${t.id}` }, openGraph: { title, description, type: "article", locale: "vi_VN" } };
}

export default async function SpeakingPage({ params }: Params) {
  const { id } = await params;
  const i = SPEAKING.findIndex((t) => t.id === id);
  if (i < 0) notFound();
  const t = SPEAKING[i];
  const next = SPEAKING[i + 1];
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-12">
      <IeltsHeader kind="IELTS Speaking" title={t.title} titleEn={t.titleEn} />
      <div className="space-y-12">
        <section>
          <h2 className={`${H2} mb-1`}>Part 1: hỏi đáp ngắn</h2>
          <p className="text-navy-500 dark:text-paper-200 mb-4">Tự trả lời thành tiếng trước, rồi mới mở câu mẫu.</p>
          <CoachLine id="den-luot" className="mb-4" />
          <QAList items={t.part1} />
          <p className={`${TIP} mt-4`}><b>Mẹo:</b> {t.tip}</p>
        </section>

        <section>
          <h2 className={`${H2} mb-4`}>Part 2: nói một mình</h2>
          <div className="rounded-2xl border-2 border-navy-900 dark:border-white/70 p-5 sm:p-6 mb-4">
            <div className="flex gap-4 items-start">
              <p lang="en" className="flex-1 font-display text-xl sm:text-2xl font-extrabold leading-snug text-navy-900 dark:text-white">{t.cue.task}</p>
              <SpeakButton text={`${t.cue.task} You should say: ${t.cue.points.join(", ")}.`} className="flex-shrink-0" />
            </div>
            <p className="text-navy-500 dark:text-paper-200 mt-1 mb-4">{t.cue.taskVi}</p>
            <div lang="en" className="text-[17px] text-navy-900 dark:text-paper-50">
              <p className="mb-1">You should say:</p>
              <ul className="list-disc pl-6 space-y-1">{t.cue.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </div>
          <SpeakingTimer key={t.id} points={t.cue.points} />

          <h3 className="font-bold text-lg text-navy-900 dark:text-white mt-8 mb-3">Dàn ý cho bài mẫu</h3>
          <ul className="list-disc pl-6 space-y-1.5 text-[17px] text-navy-700 dark:text-paper-100 mb-5">{t.cue.outline.map((o) => <li key={o}>{o}</li>)}</ul>
          <details className={`${CARD} p-4 sm:p-5`}>
            <summary className="cursor-pointer min-h-11 flex items-center font-bold text-apple-600 dark:text-apple-500">Xem bài nói mẫu</summary>
            <div className="space-y-4 mt-2">
              {t.cue.sample.map((p) => (
                <div key={p} className="flex gap-3">
                  <p lang="en" className="flex-1 text-[17px] leading-relaxed text-navy-900 dark:text-paper-50">{p}</p>
                  <SpeakButton text={p} className="flex-shrink-0" />
                </div>
              ))}
            </div>
          </details>
        </section>

        <section>
          <h2 className={`${H2} mb-1`}>Part 3: thảo luận</h2>
          <p className="text-navy-500 dark:text-paper-200 mb-4">Câu hỏi rộng hơn. Nêu ý kiến, giải thích, rồi cho ví dụ hoặc nhìn sang phía khác.</p>
          <QAList items={t.part3} />
        </section>

        <section>
          <h2 className={`${H2} mb-4`}>Cụm từ nên nhớ</h2>
          <PhraseList items={t.words} />
        </section>

        <NextLink href={next ? `/learn/ielts/speaking/${next.id}` : "/learn/ielts"} label={next ? "Chủ đề tiếp theo" : "Bạn đã đến chủ đề cuối"} title={next ? next.title : "Về trang Luyện IELTS"} />
      </div>
    </div>
  );
}
