import { BEGINNER_LESSONS } from "@/data/beginner-lessons";
import { EXTRA_LESSONS } from "@/data/extra-lessons";
import { DIALOGUES, dialogueKey } from "@/data/dialogues";
import { GRAMMAR, grammarKey, type Level } from "@/data/grammar";
import { READINGS, readingKey } from "@/data/readings";

export const LEVELS: { id: Level; name: string; can: string; cando: string[] }[] = [
  { id: "A1", name: "Mới bắt đầu", can: "Chào hỏi, giới thiệu, hỏi đáp câu ngắn", cando: ["Giới thiệu bản thân và gia đình", "Gọi món, hỏi đường, mua đồ", "Kể việc hằng ngày và việc hôm qua"] },
  { id: "A2", name: "Sơ cấp", can: "Xoay xở khi đi du lịch, mua sắm, đi khám", cando: ["Kể chuyện đã xảy ra và kế hoạch sắp tới", "Xử lý tình huống ở khách sạn, sân bay, hiệu thuốc", "Đọc hiểu truyện ngắn đơn giản"] },
  { id: "B1", name: "Trung cấp", can: "Nói được ý kiến, làm việc bằng tiếng Anh cơ bản", cando: ["Phỏng vấn, họp, gọi điện cho khách hàng", "Nói chuyện giả định, thuật lại lời người khác", "Đọc bài dài và suy ra ý ngầm"] },
];

export type Item = { href: string; title: string; sub: string; key: string };

export function itemsFor(level: Level): { title: string; items: Item[] }[] {
  const lessons = [...BEGINNER_LESSONS, ...EXTRA_LESSONS].filter((l) => l.level === level || (level === "A1" && l.level === "A0"));
  return [
    { title: "Bài học theo lộ trình", items: lessons.map((l) => ({ href: `/learn/beginner/${l.id}`, title: l.title, sub: l.subtitle, key: l.id })) },
    { title: "Ngữ pháp", items: GRAMMAR.filter((g) => g.level === level).map((g) => ({ href: `/learn/grammar/${g.slug}`, title: g.title, sub: g.en, key: grammarKey(g.slug) })) },
    { title: "Luyện đọc", items: READINGS.filter((r) => r.level === level).map((r) => ({ href: `/learn/reading/${r.id}`, title: r.titleEn, sub: r.title, key: readingKey(r.id) })) },
    { title: "Hội thoại", items: DIALOGUES.filter((d) => d.level === level).map((d) => ({ href: `/learn/talk/${d.id}`, title: d.title, sub: d.titleEn, key: dialogueKey(d.id) })) },
  ].filter((s) => s.items.length);
}
