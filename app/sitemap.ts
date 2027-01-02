import type { MetadataRoute } from "next";
import { BEGINNER_LESSONS } from "@/data/beginner-lessons";
import { EXTRA_LESSONS } from "@/data/extra-lessons";
import { DIALOGUES } from "@/data/dialogues";
import { GRAMMAR } from "@/data/grammar";
import { SPEAKING, WRITING } from "@/data/ielts";
import { PRONUNCIATION } from "@/data/pronunciation";
import { READINGS } from "@/data/readings";
import { SCHOOL_GRADES } from "@/data/school";
import { TOPICS } from "@/data/topics";
import { POSTS, parsePostDate } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/learn", "/level-test", "/learn/beginner", "/learn/grammar", "/learn/reading", "/learn/talk", "/learn/video", "/learn/topics", "/learn/toeic", "/learn/toeic/listening", "/learn/toeic/part5", "/learn/ielts", "/learn/school", "/learn/school/cach-lam-bai-thi", "/learn/school/de-thi-thu", "/learn/mistakes", "/learn/pronunciation", "/learn/alphabet", "/learn/level/a1", "/learn/level/a2", "/learn/level/b1", "/tools/ipa", "/games", "/blog", "/blog/quotes", ...(process.env.ANTHROPIC_API_KEY ? ["/learn/chat"] : [])];
  const items = [
    ...GRAMMAR.map((g) => `/learn/grammar/${g.slug}`),
    ...READINGS.map((r) => `/learn/reading/${r.id}`),
    ...SPEAKING.map((t) => `/learn/ielts/speaking/${t.id}`),
    ...WRITING.map((w) => `/learn/ielts/writing/${w.id}`),
    ...PRONUNCIATION.map((l) => `/learn/pronunciation/${l.id}`),
    ...DIALOGUES.map((d) => `/learn/talk/${d.id}`),
    ...TOPICS.map((t) => `/learn/topics/${t.id}`),
    ...[...BEGINNER_LESSONS, ...EXTRA_LESSONS].map((l) => `/learn/beginner/${l.id}`),
    ...SCHOOL_GRADES.flatMap((g) => [`/learn/school/${g.grade}`, ...g.units.map((u) => `/learn/school/${g.grade}/${u.id}`)]),
  ];
  return [
    ...[...pages, ...items].map((p) => ({ url: SITE_URL + p })),
    ...POSTS.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: parsePostDate(p.date) ?? undefined })),
  ];
}
