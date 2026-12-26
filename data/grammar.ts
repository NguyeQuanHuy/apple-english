import { SCHOOL_GRADES } from "./school";

/**
 * Grammar library. Explanations, forms and examples come from the school units;
 * the typical mistake and the three check questions are written for the library.
 */
export type Level = "A1" | "A2" | "B1";
export type GrammarGroup = "tense" | "verb" | "sentence" | "noun";
export type Question = { prompt: string; options: string[]; correctIndex: number; explain: string };
export type GrammarPoint = {
  slug: string;
  level: Level;
  group: GrammarGroup;
  title: string;
  en: string;
  explain: string;
  forms: string[];
  examples: { en: string; vi: string }[];
  mistake: { wrong: string; right: string; why: string };
  questions: Question[];
};

export const GRAMMAR_GROUPS: { id: GrammarGroup; title: string; desc: string }[] = [
  { id: "tense", title: "Các thì", desc: "Nói về hiện tại, quá khứ và tương lai" },
  { id: "verb", title: "Động từ", desc: "Can, should, to V hay V-ing, cụm động từ" },
  { id: "noun", title: "Danh từ và so sánh", desc: "Số nhiều, đếm được, hơn và nhất" },
  { id: "sentence", title: "Cấu trúc câu", desc: "Điều kiện, bị động, tường thuật, mệnh đề quan hệ" },
];

/** [prompt, "right answer|wrong|wrong", explanation] */
type Q = [string, string, string];
type Row = [src: string, slug: string, level: Level, group: GrammarGroup, title: string, en: string, wrong: string, right: string, why: string, qs: [Q, Q, Q]];

const ROWS: Row[] = [
  // ── Tenses ──
  ["5u1", "hien-tai-don", "A1", "tense", "Thì hiện tại đơn", "Present simple",
    "She work in a bank.", "She works in a bank.", "Chủ ngữ he/she/it thì động từ phải thêm -s hoặc -es. Tiếng Việt không chia động từ nên rất dễ quên.",
    [["My brother ___ up at six.", "gets|get|getting", "My brother = he → gets."], ["___ you like coffee?", "Do|Does|Are", "Like là động từ thường, chủ ngữ you → mượn Do."], ["She doesn't ___ meat.", "eat|eats|eating", "Sau doesn't động từ về nguyên mẫu, -s đã nằm ở does."]]],
  ["6u1", "hien-tai-tiep-dien", "A1", "tense", "Hiện tại đơn và hiện tại tiếp diễn", "Present simple vs continuous",
    "Look! The baby sleeps.", "Look! The baby is sleeping.", "Look!, now, at the moment báo việc đang diễn ra → am/is/are + V-ing.",
    [["Be quiet! I ___ on the phone.", "am talking|talk|talks", "Việc đang diễn ra lúc nói → tiếp diễn."], ["He usually ___ tea, not coffee.", "drinks|is drinking|drink", "Usually chỉ thói quen → hiện tại đơn."], ["I ___ what you mean.", "understand|am understanding|understands", "Understand là động từ trạng thái, không dùng -ing."]]],
  ["5u2", "qua-khu-don", "A1", "tense", "Thì quá khứ đơn", "Past simple",
    "Did you went to school yesterday?", "Did you go to school yesterday?", "Did đã mang nghĩa quá khứ, động từ sau nó trở về nguyên mẫu.",
    [["We ___ a great film last night.", "saw|see|seen", "Last night → quá khứ. See bất quy tắc: see – saw – seen."], ["I ___ go to work yesterday. I was ill.", "didn't|don't|wasn't", "Phủ định quá khứ của động từ thường: didn't + nguyên mẫu."], ["Where ___ you born?", "were|was|did", "Hỏi nơi sinh luôn là were you born."]]],
  ["10u1", "will-va-be-going-to", "A2", "tense", "Will và be going to", "Will vs be going to",
    "I will to call you later.", "I will call you later.", "Sau will là động từ nguyên mẫu, không có to.",
    [["The phone's ringing. — I ___ it!", "'ll get|'m going to get|get", "Quyết định ngay lúc nói → will."], ["We've bought the tickets. We ___ fly to Da Nang.", "'re going to|will to|go to", "Đã có kế hoạch từ trước → be going to."], ["Look at those clouds! It ___ rain.", "is going to|will to|goes to", "Dự đoán dựa trên dấu hiệu nhìn thấy → be going to."]]],
  ["7u3", "hien-tai-hoan-thanh", "A2", "tense", "Thì hiện tại hoàn thành", "Present perfect",
    "I have seen her yesterday.", "I saw her yesterday.", "Có mốc quá khứ rõ ràng (yesterday, last week, in 2020) thì dùng quá khứ đơn.",
    [["I ___ never been to London.", "have|has|am", "I đi với have."], ["She has lived here ___ 2019.", "since|for|from", "Since + mốc bắt đầu."], ["Have you ___ your homework yet?", "done|did|do", "Sau have dùng V3: do – did – done."]]],
  ["12u1", "qua-khu-tiep-dien", "A2", "tense", "Quá khứ đơn và quá khứ tiếp diễn", "Past simple vs continuous",
    "When he called, I cooked dinner. (lúc đó đang nấu)", "When he called, I was cooking dinner.", "Việc đang dang dở thì có việc khác xen vào → was/were + V-ing.",
    [["I ___ TV when the lights went out.", "was watching|watched|am watching", "Đang xem thì mất điện → quá khứ tiếp diễn."], ["While they ___, it started to rain.", "were walking|was walking|walked in", "While + việc đang diễn ra; they đi với were."], ["He ___ his leg while he was skiing.", "broke|was breaking|breaks", "Việc xen vào, xảy ra nhanh → quá khứ đơn."]]],
  ["11u1", "hien-tai-hoan-thanh-tiep-dien", "B1", "tense", "Hoàn thành và hoàn thành tiếp diễn", "Present perfect simple vs continuous",
    "I have been knowing him for years.", "I have known him for years.", "Động từ trạng thái (know, like, own…) không dùng dạng tiếp diễn.",
    [["I'm tired. I ___ all day.", "have been working|have work|worked been", "Nhấn mạnh quá trình kéo dài đến giờ → have been + V-ing."], ["She ___ three emails this morning.", "has written|has been writing|writes", "Nói số lượng đã xong → hoàn thành đơn."], ["How long ___ English?", "have you been learning|do you learn|are you learning", "How long hỏi việc kéo dài đến hiện tại."]]],
  ["11u3", "tuong-lai-tiep-dien", "B1", "tense", "Thì tương lai tiếp diễn", "Future continuous",
    "This time tomorrow I will fly to Hue.", "This time tomorrow I will be flying to Hue.", "Đúng thời điểm đó hành động đang diễn ra → will be + V-ing.",
    [["At 9 p.m. tonight, we ___ dinner.", "will be having|will have be|are have", "Đang diễn ra tại một giờ cụ thể trong tương lai."], ["Don't call at two. I ___.", "will be working|will working|work be", "Đủ ba phần: will + be + V-ing."], ["This time next week she ___ on the beach.", "will be lying|will lie be|lies", "This time next week là dấu hiệu quen thuộc. Lie → lying."]]],

  // ── Verbs ──
  ["4u3", "can-va-cant", "A1", "verb", "Can và can't", "Can / can't",
    "He can to swim.", "He can swim.", "Sau can là động từ nguyên mẫu, không to, không thêm -s.",
    [["My sister can ___ the piano.", "play|plays|to play", "Can + động từ nguyên mẫu."], ["___ you help me, please?", "Can|Do|Are", "Nhờ vả hoặc hỏi khả năng: đưa can lên đầu."], ["I'm sorry, I ___ come tomorrow. I'm busy.", "can't|can|don't can", "Phủ định của can là can't, không dùng don't."]]],
  ["7u1", "like-love-enjoy-v-ing", "A1", "verb", "Like, love, enjoy + V-ing", "Verbs of liking",
    "I enjoy to cook.", "I enjoy cooking.", "Enjoy chỉ đi với V-ing.",
    [["She enjoys ___ books.", "reading|to read|read", "Enjoy + V-ing."], ["Do you like ___?", "swimming|swim|swims", "Like + V-ing khi nói về sở thích."], ["My dad hates ___ in traffic.", "waiting|wait|waits", "Hate + V-ing."]]],
  ["8u4", "should-va-have-to", "A2", "verb", "Should và have to", "Should / have to",
    "You mustn't pay. It's free.", "You don't have to pay. It's free.", "Mustn't là cấm. Không cần phải thì dùng don't have to.",
    [["You look ill. You ___ see a doctor.", "should|shouldn't|don't have to", "Lời khuyên → should."], ["She ___ to wear a uniform at work.", "has|have|must", "Quy định, chủ ngữ she → has to."], ["Tomorrow is Sunday. I ___ get up early.", "don't have to|must|has to", "Không cần thiết → don't have to."]]],
  ["8u1", "v-ing-hay-to-v", "A2", "verb", "V-ing hay to V", "Gerund or infinitive",
    "I want going home.", "I want to go home.", "Want, decide, hope, plan đi với to V.",
    [["We decided ___ a taxi.", "to take|taking|take", "Decide + to V."], ["Have you finished ___?", "eating|to eat|eat", "Finish + V-ing."], ["I hope ___ you soon.", "to see|seeing|see", "Hope + to V."]]],
  ["9u1", "cum-dong-tu", "A2", "verb", "Cụm động từ thường gặp", "Phrasal verbs",
    "Please turn down the light. (ý là tắt hẳn)", "Please turn off the light.", "Đổi một giới từ là đổi cả nghĩa: turn down là từ chối hoặc vặn nhỏ, turn off là tắt.",
    [["Who ___ your cat when you travel?", "looks after|looks for|looks at", "Look after = chăm sóc; look for = tìm kiếm."], ["Did you ___ what time it starts?", "find out|find in|turn down", "Find out = tìm ra, tìm hiểu được."], ["She ___ the offer because the pay was low.", "turned down|turned on|set up", "Turn down = từ chối."]]],
  ["11u2", "danh-dong-tu", "B1", "verb", "Danh động từ", "Gerunds as subjects and after prepositions",
    "Thank you for help me.", "Thank you for helping me.", "Sau giới từ (for, in, of, about…) động từ phải ở dạng V-ing.",
    [["___ every day is good for you.", "Walking|Walk|Walks", "V-ing làm chủ ngữ."], ["He's good at ___.", "drawing|draw|to draw", "Sau giới từ at → V-ing."], ["She left without ___ goodbye.", "saying|say|to say", "Without + V-ing."]]],
  ["10u3", "stop-remember-try", "B1", "verb", "Stop, remember, try: to V hay V-ing", "Verbs that change meaning",
    "He stopped to smoke last year. (ý là đã bỏ)", "He stopped smoking last year.", "Stop + V-ing là thôi không làm nữa. Stop to smoke là dừng lại để hút thuốc.",
    [["Remember ___ the door when you leave.", "to lock|locking|lock", "Việc cần làm, chưa làm → remember + to V."], ["I remember ___ him at a party years ago.", "meeting|to meet|meet", "Nhớ lại việc đã xảy ra → V-ing."], ["We stopped ___ some petrol.", "to buy|buying|buy", "Dừng lại để mua → stop + to V."]]],

  // ── Nouns, comparison ──
  ["3u2", "this-that-a-an", "A1", "noun", "This, that và a, an", "This / that, a / an",
    "This is a apple.", "This is an apple.", "Trước âm nguyên âm dùng an. Nghe âm chứ đừng nhìn chữ: an hour, a university.",
    [["___ is my house over there.", "That|This|These", "Over there = đằng kia, ở xa → that."], ["She is ___ engineer.", "an|a|the an", "Engineer bắt đầu bằng nguyên âm → an."], ["Is this your bag? — Yes, ___ is.", "it|this|that's", "Trả lời ngắn dùng it."]]],
  ["6u4", "so-sanh-hon-nhat", "A1", "noun", "So sánh hơn và so sánh nhất", "Comparatives and superlatives",
    "My bag is more bigger than yours.", "My bag is bigger than yours.", "Đã thêm -er thì không dùng more nữa.",
    [["Today is ___ than yesterday.", "hotter|more hot|hottest", "Hot → gấp đôi t, thêm -er."], ["She is the ___ person in my family.", "youngest|younger|most young", "The + -est để nói nhất."], ["This film is ___ than the last one.", "better|gooder|best", "Good – better – the best."]]],
  ["7u2", "dem-duoc-khong-dem-duoc", "A2", "noun", "Danh từ đếm được và không đếm được", "Countable and uncountable nouns",
    "I need some informations.", "I need some information.", "Information, advice, homework, furniture, money không đếm được nên không thêm -s.",
    [["There are ___ cars on Sundays.", "fewer|less|little", "Cars đếm được → fewer."], ["Can you give me some ___?", "advice|advices|an advice", "Advice không đếm được."], ["You should eat ___ sugar.", "less|fewer|few", "Sugar không đếm được → less."]]],
  ["8u2", "so-sanh-trang-tu", "A2", "noun", "So sánh hơn với trạng từ", "Comparative adverbs",
    "She speaks English more good than me.", "She speaks English better than me.", "Bổ nghĩa cho động từ cần trạng từ: well → better.",
    [["Please drive ___.", "more slowly|more slow|slowlier", "Trạng từ đuôi -ly → more + trạng từ."], ["He works ___ than anyone here.", "harder|more hard|hardlier", "Hard vừa là tính từ vừa là trạng từ → harder. Hardly nghĩa là hầu như không."], ["I got up ___ than usual.", "earlier|more early|earliest", "Early → earlier."]]],

  // ── Sentence structure ──
  ["6u2", "there-is-there-are", "A1", "sentence", "There is và there are", "There is / there are",
    "In my room have a bed.", "There is a bed in my room.", "\"Có\" theo nghĩa tồn tại ở đâu đó là there is/are, không phải have.",
    [["___ two windows in the kitchen.", "There are|There is|They are", "Two windows số nhiều → there are."], ["___ a bank near here?", "Is there|Are there|Has there", "Số ít, câu hỏi → Is there…?"], ["The cat is ___ the table. (dưới)", "under|on|between", "Under = ở dưới."]]],
  ["7u4", "although-however", "A2", "sentence", "Although và however", "Although / however",
    "Although it was late, but he kept working.", "Although it was late, he kept working.", "Tiếng Việt nói \"mặc dù… nhưng\", tiếng Anh chỉ dùng một từ.",
    [["___ he was tired, he finished the report.", "Although|However|But", "Although đứng đầu mệnh đề phụ."], ["The hotel was cheap. ___, it was very clean.", "However|Although|Because", "However mở câu thứ hai và có dấu phẩy sau."], ["I like the job, ___ the pay is low.", "although|however|despite", "Nối hai mệnh đề trong một câu → although."]]],
  ["8u3", "cau-dieu-kien-loai-1", "A2", "sentence", "Câu điều kiện loại 1", "First conditional",
    "If it will rain, we will stay home.", "If it rains, we will stay home.", "Vế if dùng hiện tại đơn, không dùng will.",
    [["If you ___ now, you'll catch the train.", "leave|will leave|left", "Vế if → hiện tại đơn."], ["If she calls, I ___ her the news.", "will tell|tell will|told", "Vế chính → will + nguyên mẫu."], ["We won't go unless he ___.", "comes|will come|doesn't come", "Unless = if not, theo sau là hiện tại đơn khẳng định."]]],
  ["9u4", "cau-bi-dong", "A2", "sentence", "Câu bị động", "Passive voice",
    "My phone stole yesterday.", "My phone was stolen yesterday.", "Điện thoại không tự lấy trộm. Vật chịu tác động → be + V3.",
    [["This bridge ___ in 1998.", "was built|built|is built", "In 1998 → quá khứ: was + V3."], ["English ___ in many countries.", "is spoken|speaks|is speaking", "Sự thật hiện tại → is + V3."], ["The windows ___ every week.", "are cleaned|is cleaned|clean", "Windows số nhiều → are + V3."]]],
  ["10u4", "menh-de-quan-he", "B1", "sentence", "Mệnh đề quan hệ who, which, that", "Relative clauses",
    "The man who he lives next door is a doctor.", "The man who lives next door is a doctor.", "Who đã thay cho \"he\" rồi, không lặp lại chủ ngữ.",
    [["The woman ___ called you is my boss.", "who|which|what", "Thay cho người → who."], ["This is the book ___ I told you about.", "that|who|what", "Thay cho vật → that hoặc which. What không dùng ở đây."], ["I like people ___ honest.", "who are|who they are|which are", "Who làm chủ ngữ, không thêm they."]]],
  ["12u4", "whose-where", "B1", "sentence", "Whose, where và mệnh đề có dấu phẩy", "Non-defining clauses, whose, where",
    "Hanoi, that is the capital, is very old.", "Hanoi, which is the capital, is very old.", "Sau dấu phẩy không dùng that.",
    [["That's the girl ___ father is a pilot.", "whose|who|which", "Bố của cô ấy → whose."], ["This is the café ___ we first met.", "where|which|when", "Chỉ nơi chốn, sau đó là câu đủ chủ vị → where."], ["My brother, ___ lives in Berlin, is visiting us.", "who|that|which", "Người, có dấu phẩy → who."]]],
  ["11u4", "cau-dieu-kien-loai-2", "B1", "sentence", "Câu điều kiện loại 2", "Second conditional",
    "If I would have more time, I would travel.", "If I had more time, I would travel.", "Would chỉ nằm ở vế chính. Vế if dùng quá khứ đơn.",
    [["If I ___ you, I would take the job.", "were|am|would be", "If I were you: mẫu câu khuyên quen thuộc."], ["If we lived closer, we ___ more often.", "would meet|will meet|met", "Vế chính → would + nguyên mẫu."], ["What would you do if you ___ your passport?", "lost|lose|would lose", "Giả định khó xảy ra → quá khứ đơn."]]],
  ["12u2", "cau-dieu-kien-loai-3", "B1", "sentence", "Câu điều kiện loại 3", "Third conditional",
    "If I knew, I would have told you. (chuyện đã qua)", "If I had known, I would have told you.", "Tiếc chuyện đã qua thì vế if phải là had + V3.",
    [["If you ___ earlier, you would have seen her.", "had come|came|would come", "Trái với quá khứ → had + V3."], ["If he had studied, he ___ the exam.", "would have passed|would pass|had passed", "Vế chính → would have + V3."], ["We would have been late if we ___ the bus.", "had missed|missed|have missed", "Vế if → had + V3."]]],
  ["9u3", "cau-uoc-wish", "B1", "sentence", "Câu ước với wish", "Wish for the present",
    "I wish I can speak French.", "I wish I could speak French.", "Ước trái với hiện tại thì lùi thì: can → could.",
    [["I wish I ___ taller.", "were|am|will be", "Be lùi thành were."], ["She wishes she ___ more free time.", "had|has|have", "Has lùi về quá khứ đơn → had."], ["I wish I ___ the answer.", "knew|know|known", "Know → knew."]]],
  ["9u2", "cau-tuong-thuat", "B1", "sentence", "Câu tường thuật", "Reported statements",
    "She said me that she was tired.", "She told me that she was tired.", "Có người nghe thì dùng told + người. Said không đi thẳng với tân ngữ chỉ người.",
    [["\"I'm busy.\" → He said he ___ busy.", "was|is|were", "Lùi thì: am → was."], ["\"I will help.\" → She said she ___ help.", "would|will|can", "Will → would."], ["He ___ me he liked the food.", "told|said|spoke", "Có tân ngữ me → told."]]],
  ["12u3", "tuong-thuat-cau-hoi", "B1", "sentence", "Tường thuật câu hỏi", "Reported questions",
    "He asked me where did I live.", "He asked me where I lived.", "Câu tường thuật theo trật tự câu kể: chủ ngữ rồi đến động từ, bỏ do/does/did.",
    [["\"Are you OK?\" → She asked ___ I was OK.", "if|that|what", "Câu hỏi Yes/No → if hoặc whether."], ["He asked me what ___.", "I wanted|did I want|do I want", "Trật tự câu kể."], ["\"Where is the station?\" → She asked where the station ___.", "was|is it|did", "Lùi thì is → was, đứng sau chủ ngữ."]]],
  ["10u2", "bi-dong-voi-can-must", "B1", "sentence", "Bị động với can, must, should", "Passive with modals",
    "This form must fill in today.", "This form must be filled in today.", "Sau động từ khuyết thiếu vẫn cần be + V3.",
    [["The meeting can ___ online.", "be held|held|be hold", "Can + be + V3: hold – held – held."], ["Phones must ___ off.", "be turned|turned|be turning", "Must + be + V3."], ["This problem should ___ soon.", "be solved|solve|be solving", "Should + be + V3."]]],
];

const SOURCE = new Map<string, (typeof SCHOOL_GRADES)[number]["units"][number]["grammar"]>(SCHOOL_GRADES.flatMap((g) => g.units.map((u) => [`${g.grade}${u.id}`, u.grammar] as const)));

/** Turns "right|wrong|wrong" into options with the right answer in a fixed but varied slot (same on server and client). */
function toQuestion([prompt, opts, explain]: Q, n: number): Question {
  const [right, ...wrong] = opts.split("|");
  const at = (prompt.length + n) % 3;
  const options = [...wrong];
  options.splice(at, 0, right);
  return { prompt, options, correctIndex: at, explain };
}

export const GRAMMAR: GrammarPoint[] = ROWS.map(([src, slug, level, group, title, en, wrong, right, why, qs]) => {
  const g = SOURCE.get(src)!;
  return { slug, level, group, title, en, explain: g.explain, forms: g.forms, examples: g.examples, mistake: { wrong, right, why }, questions: qs.map(toQuestion) };
});

export const getGrammar = (slug: string) => GRAMMAR.find((g) => g.slug === slug);
export const grammarKey = (slug: string) => `gram-${slug}`;
