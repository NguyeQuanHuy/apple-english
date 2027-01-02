"use client";
import { useEffect, useState } from "react";
import { PracticeQuestions } from "@/components/practice-questions";
import type { SchoolQuiz } from "@/data/school-types";

/** Shuffled after mount, so the server and browser HTML match. */
export function WritingQuiz({ questions }: { questions: SchoolQuiz[] }) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready ? <PracticeQuestions questions={questions} shuffle /> : <div className="min-h-[36rem]" />;
}
