import { BEGINNER_LESSONS } from "@/data/beginner-lessons";
import { EXTRA_LESSONS } from "@/data/extra-lessons";
import { DIALOGUES } from "@/data/dialogues";
import { GRAMMAR } from "@/data/grammar";
import { SPEAKING, WRITING } from "@/data/ielts";
import { MISTAKES } from "@/data/mistakes";
import { PRONUNCIATION } from "@/data/pronunciation";
import { QUOTES } from "@/data/quotes";
import { READINGS } from "@/data/readings";
import { SCHOOL_GRADES } from "@/data/school";
import { TOPICS } from "@/data/topics";
import { POSTS } from "@/lib/blog";

export type Hit = { href: string; title: string; sub: string; kind: string };
type Entry = Hit & { head: string; body: string };

/** Lower-case, no Vietnamese marks, so "ngu phap" finds "Ngữ pháp". */
export const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

const e = (kind: string, href: string, title: string, sub: string, body = ""): Entry => ({ kind, href, title, sub, head: fold(title), body: fold(`${sub} ${body}`) });

const INDEX: Entry[] = [
  ...(process.env.NEXT_PUBLIC_AI_READY ? [e("Trang", "/learn/chat", "Trò chuyện với AI", "Nói tiếng Anh tự do, được sửa câu", "chat ai noi speaking conversation")] : []),
  e("Trang", "/learn/video", "Học qua video", "Dán link YouTube, xem phụ đề Anh Việt", "youtube phim subtitle phu de song ngu nghe"),
  e("Trang", "/level-test", "Kiểm tra trình độ", "Khoảng 5 phút", "placement level test xep lop"),
  e("Trang", "/learn/toeic", "Luyện TOEIC", "Từ vựng, đề mini, Part 2, Part 5", "de thi"),
  e("Trang", "/learn/ielts", "Luyện IELTS", "Speaking và Writing có bài mẫu", "thi ielts noi viet"),
  ...SPEAKING.map((t) => e("IELTS Speaking", `/learn/ielts/speaking/${t.id}`, t.title, t.cue.task, `ielts ${t.titleEn}`)),
  ...WRITING.map((w) => e("IELTS Writing", `/learn/ielts/writing/${w.id}`, w.title, w.titleEn, `ielts task 2 ${w.prompt}`)),
  e("Trang", "/learn/mistakes", "Lỗi sai người Việt hay mắc", "50 lỗi và cách sửa"),
  e("Trang", "/learn/pronunciation", "Luyện phát âm", "12 bài về âm người Việt hay đọc sai", "phat am pronunciation ipa"),
  ...PRONUNCIATION.map((l) => e("Phát âm", `/learn/pronunciation/${l.id}`, `${l.pairs[0][0].en} / ${l.pairs[0][1].en}`, l.title, l.pairs.flat().map((w) => w.en).join(" "))),
  e("Trang", "/tools/ipa", "Tra phiên âm IPA", "Dán một câu, xem phiên âm", "phat am pronunciation"),
  e("Trang", "/learn/school/de-thi-thu", "Đề thi thử tốt nghiệp THPT", "40 câu, 50 phút, có giải thích", "thi dai hoc quoc gia lop 12 on thi luyen de"),
  e("Trang", "/learn/school/cach-lam-bai-thi", "Cách làm đề thi tốt nghiệp THPT", "4 dạng bài và các bước làm", "thi dai hoc quoc gia lop 12 on thi"),
  e("Trang", "/blog/quotes", "Quotes tiếng Anh hay", `${QUOTES.length} câu có dịch và phát âm`, "cau noi hay tuc ngu danh ngon trich dan"),
  ...GRAMMAR.map((g) => e("Ngữ pháp", `/learn/grammar/${g.slug}`, g.title, `${g.level} · ${g.en}`, g.forms.join(" "))),
  ...[...BEGINNER_LESSONS, ...EXTRA_LESSONS].map((l) => e("Bài học", `/learn/beginner/${l.id}`, l.title, l.subtitle)),
  ...READINGS.map((r) => e("Bài đọc", `/learn/reading/${r.id}`, r.titleEn, r.title, r.words.map((w) => `${w.w} ${w.vi}`).join(" "))),
  ...DIALOGUES.map((d) => e("Hội thoại", `/learn/talk/${d.id}`, d.title, d.titleEn, d.situation)),
  ...TOPICS.map((t) => e("Chủ đề", `/learn/topics/${t.id}`, t.title, "Từ vựng theo chủ đề")),
  ...POSTS.map((p) => e("Bài viết", `/blog/${p.slug}`, p.title, p.summary, (p.tags ?? []).join(" "))),
  ...QUOTES.map((q) => e("Quote", `/blog/quotes#${q.id}`, q.en, q.vi, q.author ?? "")),
  ...SCHOOL_GRADES.flatMap((g) => g.units.map((u) => e("Học sinh", `/learn/school/${g.grade}/${u.id}`, u.title, `Lớp ${g.grade} · ${u.titleEn}`, u.grammar.title))),
  ...TOPICS.flatMap((t) => [...t.basicVocab, ...t.advancedVocab].map((w) => e("Từ vựng", `/learn/topics/${t.id}`, w.en, `${w.vi} · chủ đề ${t.title}`))),
  ...MISTAKES.map((m) => e("Lỗi sai", "/learn/mistakes", m.right, `Không nói: ${m.wrong}`)),
];

export function search(query: string, limit = 12): Hit[] {
  const q = fold(query.trim());
  if (!q) return [];
  const words = q.split(/\s+/);
  return INDEX.map((x) => {
    const all = `${x.head} ${x.body}`;
    if (!words.every((w) => all.includes(w))) return null;
    const score = x.head === q ? 5 : x.head.startsWith(q) ? 4 : ` ${x.head}`.includes(` ${q}`) ? 3 : words.every((w) => ` ${x.head}`.includes(` ${w}`)) ? 2 : ` ${x.body}`.includes(` ${q}`) ? 1 : 0;
    return { x, score };
  })
    .filter((r): r is { x: Entry; score: number } => r !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.x);
}
