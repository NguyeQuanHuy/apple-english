import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { SchoolGuide, SchoolQuiz } from "@/data/school";
import { StepList } from "@/components/school-guide";
import { PracticeQuestions } from "@/components/practice-questions";

const title = "Cách làm đề thi tốt nghiệp THPT môn Tiếng Anh | Apple English";
const description = "Bốn dạng bài trong đề tốt nghiệp THPT môn Tiếng Anh: các bước làm, thời gian gợi ý và câu luyện có giải thích bằng tiếng Việt.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/learn/school/cach-lam-bai-thi" },
  openGraph: { title, description, type: "article", locale: "vi_VN" },
};

const q = (prompt: string, options: string[], correctIndex: number, explain: string): SchoolQuiz => ({ prompt, options, correctIndex, explain });

type Part = { id: string; name: string; count: number; minutes: number; intro: string; steps: SchoolGuide["steps"]; text?: string[]; questions: SchoolQuiz[] };

// Question counts follow the format used since 2025. Minutes are our own suggestion, with 5 minutes left to check.
const PARTS: Part[] = [
  {
    id: "dien-tu", name: "Điền từ vào quảng cáo, thông báo, tờ rơi", count: 12, minutes: 10,
    intro: "Một văn bản ngắn có chỗ trống. Mỗi chỗ trống hỏi một điểm: từ loại, giới từ, mệnh đề quan hệ hoặc từ vựng hợp ngữ cảnh.",
    steps: [
      { do: "Đọc lướt cả văn bản trong 20 giây.", why: "Biết văn bản quảng cáo gì, viết cho ai thì chọn từ dễ hơn." },
      { do: "Nhìn bốn đáp án để biết câu hỏi về cái gì.", why: "Cùng gốc từ là hỏi từ loại. Toàn giới từ là hỏi cụm cố định. who/which/whose là hỏi mệnh đề quan hệ." },
      { do: "Nhìn từ ngay trước và ngay sau chỗ trống.", why: "Giữa a và danh từ là tính từ. Sau động từ thường là trạng từ." },
      { do: "Đọc lại cả câu với đáp án đã chọn.", why: "Đúng ngữ pháp mà nghĩa vô lý thì vẫn sai." },
    ],
    text: ["GREEN WEEKEND", "Are you looking for a (1) ___ way to spend your Saturday? Join us (2) ___ a beach clean-up in Da Nang. All volunteers (3) ___ arrive before 8 a.m. will get a free T-shirt."],
    questions: [
      q("Chỗ trống (1)", ["meaning", "meaningful", "meaningfully", "mean"], 1, "Đứng giữa a và danh từ way nên cần tính từ. meaningful way = cách ý nghĩa."),
      q("Chỗ trống (2)", ["of", "at", "for", "by"], 2, "Cụm join somebody for something = tham gia cùng ai trong hoạt động gì."),
      q("Chỗ trống (3)", ["who", "which", "whose", "whom"], 0, "Thay cho volunteers (người) và làm chủ ngữ của arrive nên dùng who."),
    ],
  },
  {
    id: "sap-xep", name: "Sắp xếp câu thành đoạn văn, lá thư, hội thoại", count: 5, minutes: 6,
    intro: "Mỗi câu cho 3 đến 5 câu bị xáo trộn. Bạn chọn thứ tự hợp lý.",
    steps: [
      { do: "Tìm câu mở đầu và nhìn đáp án để loại.", why: "Câu mở đầu giới thiệu chủ đề, không chứa it, they, this, also hay so mà chưa biết chỉ cái gì." },
      { do: "Ghép các cặp chắc chắn đi liền nhau.", why: "Câu hỏi với câu trả lời, danh từ với đại từ thay cho nó, nguyên nhân với kết quả." },
      { do: "Dựa vào từ nối.", why: "First, Then, However, As a result, In conclusion cho biết vị trí của câu." },
      { do: "Đọc lại theo thứ tự đã chọn.", why: "Mạch văn phải trôi, không bị nhảy ý." },
    ],
    text: ["a. As a result, I now have more energy in class.", "b. Last term, I was always tired because I slept only five hours a night.", "c. I also stopped using my phone in bed.", "d. So I decided to go to bed before eleven every day."],
    questions: [
      q("Thứ tự đúng là:", ["a – b – d – c", "b – d – c – a", "b – c – a – d", "d – b – c – a"], 1, "b nêu vấn đề nên mở đầu. d có So là giải pháp cho b. c có also là giải pháp thêm. a có As a result là kết quả cuối cùng."),
    ],
  },
  {
    id: "dien-cau", name: "Điền cụm từ hoặc câu còn thiếu vào đoạn văn", count: 5, minutes: 7,
    intro: "Chỗ trống dài cả một mệnh đề hoặc một câu. Phần này kiểm tra cấu trúc câu và sự liên kết ý.",
    steps: [
      { do: "Xem phần còn lại của câu đã đủ chủ ngữ và động từ chưa.", why: "Chưa đủ thì đáp án phải có. Đủ rồi thì đáp án chỉ là phần bổ sung." },
      { do: "Loại đáp án sai ngữ pháp trước.", why: "Thường có hai đáp án sai cấu trúc: thừa động từ, that sau dấu phẩy, Despite + mệnh đề." },
      { do: "So nghĩa các đáp án còn lại với câu trước và câu sau.", why: "Ý phải nối tiếp hoặc đối lập đúng như từ nối yêu cầu." },
    ],
    text: ["Electric buses are becoming common in big cities. They make less noise than diesel buses, (1) ___. (2) ___, many people still prefer motorbikes because they are more convenient."],
    questions: [
      q("Chỗ trống (1)", ["that makes streets more pleasant", "making streets are more pleasant", "which makes streets more pleasant", "and more pleasant streets"], 2, "Câu đã đủ, sau dấu phẩy cần mệnh đề bổ sung cho cả ý trước → which. that không đứng sau dấu phẩy; making streets are thừa động từ."),
      q("Chỗ trống (2)", ["Although the new buses are cheap", "Despite the new buses are cheap", "Because the new buses are cheap", "The new buses are cheap"], 0, "Hai ý trái ngược: xe rẻ nhưng nhiều người vẫn đi xe máy → Although + mệnh đề. Despite không đi với mệnh đề."),
    ],
  },
  {
    id: "doc-hieu", name: "Đọc hiểu hai bài dài", count: 18, minutes: 22,
    intro: "Một bài 8 câu và một bài 10 câu. Đây là phần nhiều điểm nhất nên cần giữ đủ thời gian.",
    steps: [
      { do: "Đọc câu hỏi trước, gạch từ khoá.", why: "Tên riêng, con số, thời gian và từ viết hoa như NOT, OPPOSITE là thứ dễ tìm nhất." },
      { do: "Làm câu chi tiết, từ vựng, đại từ trước.", why: "Các câu này có vị trí rõ trong bài. Câu ý chính, tiêu đề, suy luận để sau cùng." },
      { do: "Với từ vựng, thay từng đáp án vào câu.", why: "Từ quen có thể mang nghĩa khác trong bài. Nghĩa theo ngữ cảnh mới là đáp án." },
      { do: "Với câu suy luận, chỉ chọn điều bài cho phép kết luận.", why: "Đáp án nghe đúng ngoài đời nhưng bài không nói tới là bẫy." },
    ],
    text: ["Night markets attract thousands of tourists every weekend. They bring income to local families, but they also produce a lot of rubbish. Some towns have now asked sellers to use paper boxes instead of plastic ones. The change was unpopular at first because paper costs more. Six months later, however, most sellers say their customers like it."],
    questions: [
      q("The word \"ones\" refers to ___.", ["towns", "tourists", "sellers", "boxes"], 3, "paper boxes instead of plastic ones: ones thay cho danh từ boxes vừa nhắc."),
      q("Which best paraphrases \"The change was unpopular at first because paper costs more\"?", ["At first, few people liked the change since paper was more expensive.", "Paper was so expensive that the change never happened.", "People liked paper because it was cheap.", "The change was popular until paper became expensive."], 0, "unpopular = few people liked; because = since; costs more = more expensive. Ba đáp án kia đổi mất ý gốc."),
      q("What can be inferred from the passage?", ["Night markets will close soon.", "Tourists dislike local food.", "Sellers have become more positive about paper boxes.", "Plastic boxes are illegal everywhere."], 2, "Lúc đầu không được ưa chuộng, sau sáu tháng hầu hết người bán nói khách thích: thái độ đã tốt lên."),
    ],
  },
];

export default function ExamGuidePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-24 md:pb-12">
      <Link href="/learn/school" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-500 dark:text-paper-200 hover:text-navy-900 dark:hover:text-white">
        <ArrowLeft className="w-4 h-4" /> Tất cả các lớp
      </Link>
      <header className="mt-6 mb-8">
        <h1 className="font-display text-[34px] sm:text-[48px] font-extrabold leading-[1.1] tracking-[-0.025em] text-navy-900 dark:text-white mb-4 [text-wrap:balance]">Cách làm đề thi tốt nghiệp THPT</h1>
        <p className="text-lg leading-relaxed text-navy-500 dark:text-paper-200">
          Đề Tiếng Anh theo cấu trúc áp dụng từ năm 2025 có 40 câu trắc nghiệm, làm trong 50 phút, mỗi câu 0,25 điểm. Số phút dưới đây là gợi ý của Apple English, chừa lại 5 phút để soát bài. Trước kỳ thi, bạn hãy xem lại thông báo mới nhất của Bộ GD&ĐT.
        </p>
      </header>

      <nav aria-label="Các dạng bài" className="mb-14">
        <ul className="rounded-2xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10 divide-y divide-navy-900/[0.07] dark:divide-white/10">
          {PARTS.map((p) => (
            <li key={p.id}>
              <a href={`#${p.id}`} className="block px-5 py-4 hover:bg-navy-900/[0.03] dark:hover:bg-white/5">
                <span className="flex items-baseline justify-between gap-4">
                  <span className="font-bold text-navy-900 dark:text-white">{p.name}</span>
                  <span className="text-sm font-semibold text-navy-500 dark:text-paper-200 whitespace-nowrap tabular-nums">{p.count} câu, {p.minutes} phút</span>
                </span>
                <span className="block mt-2.5 h-2 rounded-full bg-navy-900/[0.07] dark:bg-white/10" aria-hidden="true"><span className="block h-full rounded-full bg-apple-500" style={{ width: `${(p.count / 18) * 100}%` }} /></span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-20">
        {PARTS.map((p) => (
          <section key={p.id} id={p.id} aria-labelledby={`${p.id}-h`} className="scroll-mt-24">
            <h2 id={`${p.id}-h`} className="font-display text-[26px] sm:text-3xl font-extrabold leading-tight text-navy-900 dark:text-white mb-3">{p.name}</h2>
            <p className="text-[17px] leading-relaxed text-navy-700 dark:text-paper-100 mb-6">{p.intro}</p>
            <StepList steps={p.steps} />
            <h3 className="font-bold text-xl text-navy-900 dark:text-white mt-10 mb-4">Làm thử</h3>
            {p.text && (
              <div lang="en" className="rounded-2xl bg-hl-200/60 dark:bg-hl-300/10 border border-hl-300 dark:border-hl-300/20 p-5 sm:p-6 mb-6 space-y-2 text-[18px] leading-[1.75] text-navy-900 dark:text-paper-50">
                {p.text.map((t) => <p key={t}>{t}</p>)}
              </div>
            )}
            <PracticeQuestions questions={p.questions} />
          </section>
        ))}
      </div>

      <aside className="mt-20 rounded-3xl bg-navy-900 dark:bg-white/[0.06] text-white p-6 sm:p-8">
        <p className="font-display text-2xl font-extrabold mb-2">Đã nắm cách làm?</p>
        <p className="text-white/70 mb-5">Thử sức với đề đủ 40 câu trong 50 phút, có chấm điểm và giải thích.</p>
        <Link href="/learn/school/de-thi-thu" className="btn-bump-ember mb-10">Làm đề thi thử <ArrowRight className="w-4 h-4" /></Link>
        <p className="font-display text-2xl font-extrabold mb-2">Còn yếu ngữ pháp hay từ vựng?</p>
        <p className="text-white/70 mb-6">Học lại từ lớp 10. Mỗi bài có các bước làm, câu mẫu và 8 câu luyện tập.</p>
        <div className="flex flex-wrap gap-3">
          {[10, 11, 12].map((g) => (
            <Link key={g} href={`/learn/school/${g}`} className="inline-flex items-center gap-2 bg-white text-navy-900 font-bold px-5 py-3 rounded-2xl hover:bg-paper-100 transition-colors">Lớp {g} <ArrowRight className="w-4 h-4" /></Link>
          ))}
        </div>
      </aside>
    </div>
  );
}
