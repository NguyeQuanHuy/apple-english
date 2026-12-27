import type { Metadata } from "next";
import { QUOTES } from "@/data/quotes";
import { QuotesWall } from "./quotes";

const title = "Quotes tiếng Anh hay có dịch và phát âm | Apple English";
const description = `${QUOTES.length} câu nói và tục ngữ tiếng Anh hay về học tập, kiên trì, can đảm, hy vọng và tình người. Có bản dịch, nguồn gốc, từ đáng nhớ và nút nghe.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blog/quotes" },
  openGraph: { title, description, type: "article", locale: "vi_VN" },
};

export default function QuotesPage() {
  return <QuotesWall />;
}
