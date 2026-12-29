import type { Metadata } from "next";
import { ExamRunner } from "./exam";

const title = "Đề thi thử tốt nghiệp THPT môn Tiếng Anh có giải thích | Apple English";
const description = "Đề thi thử 40 câu, 50 phút theo cấu trúc áp dụng từ năm 2025. Chấm điểm ngay, xem điểm từng dạng bài và giải thích bằng tiếng Việt cho từng câu.";
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/learn/school/de-thi-thu" },
  openGraph: { title, description, type: "website", locale: "vi_VN" },
};

export default function ExamPage() {
  return <ExamRunner />;
}
