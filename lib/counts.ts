import { DIALOGUES } from "@/data/dialogues";
import { GRAMMAR } from "@/data/grammar";
import { READINGS } from "@/data/readings";
import { PART2 } from "@/data/toeic-practice";
import { TOPICS } from "@/data/topics";

export const SKILL_COUNTS = {
  grammar: GRAMMAR.length,
  words: TOPICS.reduce((n, t) => n + t.basicVocab.length + t.advancedVocab.length, 0),
  reading: READINGS.length,
  talk: DIALOGUES.length,
  listening: PART2.length,
};
