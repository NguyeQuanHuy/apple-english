import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { READINGS, getReading } from "@/data/readings";
import { Reader } from "./reader";

export function generateStaticParams() {
  return READINGS.map((r) => ({ id: r.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const r = getReading(id);
  if (!r) return {};
  return {
    title: `${r.titleEn}: bài đọc tiếng Anh ${r.level} có dịch | Apple English`,
    description: `${r.title}. ${r.summary}`,
  };
}

export default async function ReadingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const r = getReading(id);
  if (!r) notFound();
  const next = READINGS[READINGS.indexOf(r) + 1];
  return <Reader key={r.id} r={r} next={next && { id: next.id, titleEn: next.titleEn }} />;
}
