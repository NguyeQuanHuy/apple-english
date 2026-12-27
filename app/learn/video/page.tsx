import type { Metadata } from "next";
import { VideoTab } from "./video";

export const metadata: Metadata = {
  title: "Học tiếng Anh qua video YouTube, phụ đề Anh Việt | Apple English",
  description: "Dán link video YouTube tiếng Anh, xem phụ đề tiếng Anh kèm bản dịch tiếng Việt bên dưới. Bấm vào câu để nghe lại, lặp câu, giảm tốc độ.",
};

export default function Page() {
  return <VideoTab />;
}
