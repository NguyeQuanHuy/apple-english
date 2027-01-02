import type { Metadata } from "next";
import { PRONUNCIATION } from "@/data/pronunciation";
import { PronIndex } from "./list";

const title = "Luyện phát âm tiếng Anh cho người Việt | Apple English";
const description = `${PRONUNCIATION.length} bài luyện những âm người Việt hay đọc sai: ship và sheep, three và tree, âm cuối, trọng âm. Có cách đặt miệng lưỡi và trò chơi nghe phân biệt.`;
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/learn/pronunciation" },
  openGraph: { title, description, type: "website", locale: "vi_VN" },
};

export default function PronunciationPage() {
  return <PronIndex />;
}
