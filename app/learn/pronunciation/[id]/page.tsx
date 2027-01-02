import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRONUNCIATION, getPron } from "@/data/pronunciation";
import { PronLessonView } from "./lesson";

type Params = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PRONUNCIATION.map((l) => ({ id: l.id }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const l = getPron((await params).id);
  if (!l) return {};
  const [a, b] = l.pairs[0];
  const title = `Phát âm ${a.en} và ${b.en}: ${l.title} | Apple English`;
  return { title, description: l.problem, alternates: { canonical: `/learn/pronunciation/${l.id}` }, openGraph: { title, description: l.problem, type: "article", locale: "vi_VN" } };
}

export default async function PronLessonPage({ params }: Params) {
  const { id } = await params;
  const i = PRONUNCIATION.findIndex((l) => l.id === id);
  if (i < 0) notFound();
  return <PronLessonView lesson={PRONUNCIATION[i]} next={PRONUNCIATION[i + 1]} />;
}
