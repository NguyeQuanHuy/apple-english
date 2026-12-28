export type SchoolWord = { en: string; vi: string; example: string };

export type SchoolQuiz = { prompt: string; options: string[]; correctIndex: number; explain: string };

export type SchoolGuide = {
  steps: { do: string; why: string }[];
  worked: { question: string; think: string[]; answer: string };
  traps: { wrong: string; right: string; why: string }[];
  reading: { title: string; text: string; vi: string; questions: SchoolQuiz[] };
};

export type SchoolUnit = {
  id: string; // unique within a grade, e.g. "u1"
  title: string; // Vietnamese
  titleEn: string;
  words: SchoolWord[];
  grammar: {
    title: string;
    explain: string;
    forms: string[];
    examples: { en: string; vi: string }[];
  };
  quiz: SchoolQuiz[];
  /** How to do this kind of exercise, plus a reading text. Upper secondary only for now. */
  guide?: SchoolGuide;
};

export type SchoolGrade = {
  grade: number;
  focus: string; // what this grade builds, one line
  units: SchoolUnit[];
};
