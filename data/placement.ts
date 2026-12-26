import type { Question } from "./grammar";

/** Short placement check: four bands of five questions, easiest first. It estimates a starting point, not a certificate. */
export type Band = "A0" | "A1" | "A2" | "B1";
export const BANDS: Band[] = ["A0", "A1", "A2", "B1"];
/** Right answers out of five needed to move on to the next band. */
export const PASS = 4;
export const PLACEMENT_KEY = "placement";

const q = (prompt: string, options: [string, string, string], correctIndex: number, explain: string): Question => ({ prompt, options, correctIndex, explain });

export const PLACEMENT: Record<Band, Question[]> = {
  A0: [
    q("Hello, my name ___ Lan.", ["am", "is", "are"], 1, "My name = it → is."),
    q("\"Cảm ơn\" tiếng Anh là gì?", ["Sorry", "Please", "Thank you"], 2, "Thank you = cảm ơn."),
    q("I ___ a student.", ["am", "is", "be"], 0, "I luôn đi với am."),
    q("Số nào là \"twelve\"?", ["20", "12", "2"], 1, "Twelve = 12, twenty = 20."),
    q("How are you? — ___", ["I'm Lan.", "I'm fine, thanks.", "Yes, I am."], 1, "How are you? hỏi thăm sức khoẻ."),
  ],
  A1: [
    q("She ___ to work by bus.", ["go", "going", "goes"], 2, "She → goes."),
    q("There ___ three chairs in the room.", ["are", "is", "have"], 0, "Số nhiều → there are."),
    q("___ does the shop open? — At nine.", ["Where", "What time", "Who"], 1, "Trả lời bằng giờ → What time."),
    q("Look! They ___ football.", ["play", "plays", "are playing"], 2, "Đang diễn ra → are playing."),
    q("Yesterday I ___ my grandmother.", ["visited", "visit", "visiting"], 0, "Yesterday → quá khứ đơn."),
  ],
  A2: [
    q("This phone is ___ than my old one.", ["more good", "better", "best"], 1, "Good → better."),
    q("If it ___ tomorrow, we'll stay home.", ["rains", "will rain", "rained"], 0, "Vế if loại 1 → hiện tại đơn."),
    q("I've lived here ___ five years.", ["since", "from", "for"], 2, "Khoảng thời gian → for."),
    q("You ___ pay. It's free.", ["mustn't", "don't have to", "haven't"], 1, "Không cần → don't have to."),
    q("I enjoy ___ new people.", ["meeting", "to meet", "meet"], 0, "Enjoy + V-ing."),
  ],
  B1: [
    q("If I ___ more money, I would buy a house.", ["have", "had", "would have"], 1, "Điều kiện loại 2 → quá khứ đơn."),
    q("The woman ___ car was stolen called the police.", ["who", "which", "whose"], 2, "Xe của người phụ nữ → whose."),
    q("She asked me where ___.", ["I lived", "did I live", "do I live"], 0, "Câu hỏi tường thuật theo trật tự câu kể."),
    q("By the time we arrived, the film ___.", ["has started", "had started", "starts"], 1, "Xảy ra trước một việc trong quá khứ → had + V3."),
    q("I'm looking forward to ___ you.", ["see", "saw", "seeing"], 2, "To ở đây là giới từ → V-ing."),
  ],
};
