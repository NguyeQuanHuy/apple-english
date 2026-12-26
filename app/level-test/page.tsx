import type { Metadata } from "next";
import { LevelTest } from "./test";

export const metadata: Metadata = {
  title: "Kiểm tra trình độ tiếng Anh miễn phí trong 5 phút | Apple English",
  description: "Tối đa 20 câu, từ mất gốc đến B1. Biết ngay nên bắt đầu học từ đâu, không cần tạo tài khoản.",
};

export default function Page() {
  return <LevelTest />;
}
