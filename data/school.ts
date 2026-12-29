import type { SchoolGrade } from "./school-types";
import { PRIMARY as PRIMARY_BASE } from "./school-primary";
import { PRIMARY_GUIDES } from "./school-primary-guides";
import { LOWER_SECONDARY as LOWER_BASE } from "./school-lower";
import { LOWER_GUIDES } from "./school-lower-guides";
import { UPPER_SECONDARY as UPPER_BASE } from "./school-upper";
import { UPPER_GUIDES } from "./school-upper-guides";

export type { SchoolGrade, SchoolUnit, SchoolWord, SchoolQuiz, SchoolGuide } from "./school-types";

/** Adds the how-to guide and extra practice to every unit that has them. */
const withGuides = (grades: SchoolGrade[], guides: typeof UPPER_GUIDES): SchoolGrade[] => grades.map((g) => ({
  ...g,
  units: g.units.map((u) => {
    const extra = guides[`${g.grade}-${u.id}`];
    return extra ? { ...u, guide: extra.guide, quiz: [...u.quiz, ...extra.more] } : u;
  }),
}));

const PRIMARY = withGuides(PRIMARY_BASE, PRIMARY_GUIDES);
const LOWER_SECONDARY = withGuides(LOWER_BASE, LOWER_GUIDES);
const UPPER_SECONDARY = withGuides(UPPER_BASE, UPPER_GUIDES);

export const SCHOOL_LEVELS: { id: "primary" | "lower" | "upper"; title: string; grades: SchoolGrade[]; desc: string }[] = [
  { id: "primary", title: "Tiểu học", grades: PRIMARY, desc: "Lớp 3–5 · Chào hỏi, gia đình, mẫu câu ngắn, làm quen các thì cơ bản" },
  { id: "lower", title: "Trung học cơ sở", grades: LOWER_SECONDARY, desc: "Lớp 6–9 · Hệ thống thì, so sánh, câu điều kiện, bị động, tường thuật" },
  { id: "upper", title: "Trung học phổ thông", grades: UPPER_SECONDARY, desc: "Lớp 10–12 · Ngữ pháp nâng cao và từ vựng cho kỳ thi tốt nghiệp" },
];

export const SCHOOL_GRADES: SchoolGrade[] = SCHOOL_LEVELS.flatMap((l) => l.grades);

export const getGrade = (g: number) => SCHOOL_GRADES.find((x) => x.grade === g);
export const unitKey = (grade: number, unitId: string) => `school-${grade}-${unitId}`;
export const levelOf = (g: number) => SCHOOL_LEVELS.find((l) => l.grades.some((x) => x.grade === g))!;

/** Correct answers needed to pass a unit: 3 of 4, 6 of 8. */
export const passMark = (total: number) => Math.ceil(total * 0.75);
