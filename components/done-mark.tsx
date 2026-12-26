"use client";
import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { useProgress } from "@/lib/store";

/** Green tick once the learner has finished the item with this progress key. */
export function DoneMark({ id }: { id: string }) {
  const done = useProgress((s) => s.completedLessons.includes(id));
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted || !done) return null;
  return <span className="w-6 h-6 rounded-full bg-leaf-500 text-white grid place-items-center flex-shrink-0" role="img" aria-label="Đã học"><Check className="w-3.5 h-3.5" strokeWidth={3} /></span>;
}
