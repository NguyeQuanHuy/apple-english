import type { Metadata } from "next";
import { Chat } from "./chat";

export const metadata: Metadata = {
  title: "Trò chuyện tiếng Anh với AI, sửa lỗi bằng tiếng Việt | Apple English",
  description: "Nói hoặc gõ tiếng Anh như đang trò chuyện. AI đáp lại theo trình độ của bạn, sửa câu và giải thích bằng tiếng Việt.",
};

export default function Page() {
  return <Chat />;
}
