import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Luyện đọc tiếng Anh có dịch, theo trình độ A1–B1 | Apple English",
  description: "Truyện ngắn và bài đọc tiếng Anh dễ hiểu cho người Việt: bấm vào câu để xem nghĩa, nghe đọc mẫu, tra từ và làm câu hỏi có giải thích.",
};

export default function ReadingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
