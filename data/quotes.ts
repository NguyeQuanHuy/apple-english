export type QuoteTheme = "hoc" | "kientri" | "candam" | "hyvong" | "connguoi";

export type Quote = {
  id: string;
  en: string;
  vi: string;
  /** Person or publication. Left out for proverbs. */
  author?: string;
  /** Where the line really appears, so nothing is credited to the wrong person. */
  source: string;
  theme: QuoteTheme;
  /** A phrase copied exactly from `en`, with its meaning. */
  key: string;
  keyVi: string;
};

export const QUOTE_THEMES: { id: QuoteTheme; label: string }[] = [
  { id: "hoc", label: "Học tập" },
  { id: "kientri", label: "Kiên trì" },
  { id: "candam", label: "Can đảm" },
  { id: "hyvong", label: "Hy vọng" },
  { id: "connguoi", label: "Tình người" },
];

/** Only add a quote once its source has been checked: many popular quotes online are credited to the wrong person. */
export const QUOTES: Quote[] = [
  { id: "sail-my-ship", theme: "candam", en: "I'm not afraid of storms, for I'm learning how to sail my ship.", vi: "Tôi không sợ bão tố, vì tôi đang học cách lái con thuyền của mình.", author: "Louisa May Alcott", source: "Little Women, 1869", key: "afraid of", keyVi: "sợ điều gì" },
  { id: "limits-of-language", theme: "hoc", en: "The limits of my language mean the limits of my world.", vi: "Giới hạn của ngôn ngữ tôi biết là giới hạn của thế giới tôi sống.", author: "Ludwig Wittgenstein", source: "Tractatus Logico-Philosophicus, bản tiếng Anh 1922", key: "limits", keyVi: "giới hạn" },
  { id: "little-strokes", theme: "kientri", en: "Little strokes fell great oaks.", vi: "Nhát rìu nhỏ cũng đốn được cây sồi lớn.", author: "Benjamin Franklin", source: "Poor Richard's Almanack", key: "fell", keyVi: "đốn ngã (ở đây là động từ, không phải quá khứ của fall)" },
  { id: "thing-with-feathers", theme: "hyvong", en: "Hope is the thing with feathers.", vi: "Hy vọng là một sinh linh có cánh.", author: "Emily Dickinson", source: "Câu mở đầu bài thơ cùng tên, in năm 1891", key: "feathers", keyVi: "lông vũ" },
  { id: "have-a-friend", theme: "connguoi", en: "The only way to have a friend is to be one.", vi: "Muốn có một người bạn, cách duy nhất là hãy làm một người bạn.", author: "Ralph Waldo Emerson", source: "Friendship, 1841", key: "The only way to", keyVi: "cách duy nhất để" },
  { id: "never-too-late", theme: "hoc", en: "It's never too late to learn.", vi: "Học không bao giờ là muộn.", source: "Tục ngữ Anh", key: "too late to", keyVi: "quá muộn để làm gì" },
  { id: "always-through", theme: "kientri", en: "The best way out is always through.", vi: "Lối thoát tốt nhất luôn là đi xuyên qua.", author: "Robert Frost", source: "A Servant to Servants, 1914", key: "way out", keyVi: "lối ra, lối thoát" },
  { id: "no-bird", theme: "candam", en: "I am no bird; and no net ensnares me.", vi: "Tôi không phải cánh chim, và chẳng tấm lưới nào giữ được tôi.", author: "Charlotte Brontë", source: "Jane Eyre, 1847", key: "ensnares", keyVi: "giăng bẫy, làm mắc bẫy" },
  { id: "know-not-what-we-may-be", theme: "hyvong", en: "We know what we are, but know not what we may be.", vi: "Ta biết mình là ai, nhưng chưa biết mình có thể trở thành ai.", author: "William Shakespeare", source: "Hamlet, hồi IV cảnh 5", key: "know not", keyVi: "cách nói cổ của don't know" },
  { id: "kindness-never-wasted", theme: "connguoi", en: "A kindness is never wasted.", vi: "Lòng tốt không bao giờ uổng phí.", author: "Aesop", source: "Sư tử và Chuột", key: "wasted", keyVi: "bị lãng phí" },
  { id: "reading-exercise", theme: "hoc", en: "Reading is to the mind what exercise is to the body.", vi: "Đọc sách với trí óc cũng như tập luyện với cơ thể.", author: "The Tatler", source: "Tạp chí Anh, số 147, năm 1710", key: "is to the mind what", keyVi: "A is to B what C is to D: A với B cũng như C với D" },
  { id: "lost-time", theme: "kientri", en: "Lost time is never found again.", vi: "Thời gian đã mất thì không tìm lại được.", author: "Benjamin Franklin", source: "Poor Richard's Almanack", key: "found", keyVi: "được tìm thấy (find, found, found)" },
  { id: "fear-itself", theme: "candam", en: "The only thing we have to fear is fear itself.", vi: "Điều duy nhất ta phải sợ là chính nỗi sợ.", author: "Franklin D. Roosevelt", source: "Diễn văn nhậm chức, 1933", key: "itself", keyVi: "chính nó" },
  { id: "silver-lining", theme: "hyvong", en: "Every cloud has a silver lining.", vi: "Trong cái rủi có cái may.", source: "Tục ngữ Anh", key: "silver lining", keyVi: "điểm sáng trong chuyện buồn (nghĩa đen: viền bạc)" },
  { id: "friend-in-need", theme: "connguoi", en: "A friend in need is a friend indeed.", vi: "Bạn lúc khó khăn mới thật là bạn.", source: "Tục ngữ Anh", key: "in need", keyVi: "lúc hoạn nạn, khi cần giúp" },
  { id: "little-learning", theme: "hoc", en: "A little learning is a dangerous thing.", vi: "Biết nửa vời là điều nguy hiểm.", author: "Alexander Pope", source: "An Essay on Criticism, 1711", key: "A little", keyVi: "một chút, đi với danh từ không đếm được" },
  { id: "rome", theme: "kientri", en: "Rome wasn't built in a day.", vi: "Thành Rome không xây xong trong một ngày.", source: "Tục ngữ", key: "wasn't built", keyVi: "không được xây (câu bị động ở quá khứ)" },
  { id: "resistance-to-fear", theme: "candam", en: "Courage is resistance to fear, mastery of fear, not absence of fear.", vi: "Can đảm là chống lại nỗi sợ, làm chủ nỗi sợ, chứ không phải không biết sợ.", author: "Mark Twain", source: "Pudd'nhead Wilson, 1894", key: "absence of", keyVi: "sự vắng mặt, sự không có" },
  { id: "once-imagined", theme: "hyvong", en: "What is now proved was once only imagined.", vi: "Điều nay đã được chứng minh, xưa kia chỉ là tưởng tượng.", author: "William Blake", source: "The Marriage of Heaven and Hell, khoảng 1790", key: "once", keyVi: "đã từng, xưa kia" },
  { id: "less-difficult", theme: "connguoi", en: "What do we live for, if it is not to make life less difficult to each other?", vi: "Ta sống để làm gì, nếu không phải để cuộc đời của nhau bớt khó khăn hơn?", author: "George Eliot", source: "Middlemarch, 1872", key: "each other", keyVi: "nhau, lẫn nhau" },
  { id: "practice", theme: "hoc", en: "Practice makes perfect.", vi: "Có công mài sắt, có ngày nên kim.", source: "Tục ngữ Anh", key: "Practice", keyVi: "sự luyện tập" },
  { id: "where-theres-a-will", theme: "kientri", en: "Where there's a will, there's a way.", vi: "Có chí thì nên.", source: "Tục ngữ Anh", key: "will", keyVi: "ý chí (ở đây là danh từ)" },
  { id: "actions", theme: "candam", en: "Actions speak louder than words.", vi: "Hành động có sức nặng hơn lời nói.", source: "Tục ngữ Anh", key: "louder than", keyVi: "to hơn (so sánh hơn)" },
  { id: "we-change", theme: "hyvong", en: "Things do not change; we change.", vi: "Sự vật không đổi, chính ta thay đổi.", author: "Henry David Thoreau", source: "Walden, 1854", key: "change", keyVi: "thay đổi" },
  { id: "tenderness", theme: "connguoi", en: "There is no charm equal to tenderness of heart.", vi: "Không nét duyên nào sánh bằng một trái tim dịu dàng.", author: "Jane Austen", source: "Emma, 1815", key: "equal to", keyVi: "ngang bằng với" },
  { id: "enthusiasm", theme: "hoc", en: "Nothing great was ever achieved without enthusiasm.", vi: "Chưa từng có điều lớn lao nào đạt được mà thiếu lòng say mê.", author: "Ralph Waldo Emerson", source: "Circles, 1841", key: "achieved", keyVi: "đạt được" },
  { id: "better-late", theme: "kientri", en: "Better late than never.", vi: "Muộn còn hơn không.", source: "Tục ngữ", key: "Better", keyVi: "Better A than B: thà A còn hơn B" },
  { id: "fortune", theme: "candam", en: "Fortune favours the bold.", vi: "Vận may đứng về phía người dám làm.", source: "Tục ngữ La Tinh", key: "the bold", keyVi: "những người táo bạo (the + tính từ)" },
  { id: "dawn", theme: "hyvong", en: "It's always darkest before the dawn.", vi: "Đêm tối nhất là lúc trước bình minh.", source: "Tục ngữ Anh", key: "dawn", keyVi: "bình minh" },
  { id: "no-place-like-home", theme: "connguoi", en: "There's no place like home.", vi: "Không đâu bằng nhà mình.", source: "Tục ngữ Anh", key: "no place like", keyVi: "không nơi nào bằng" },
];

/** One quote per local calendar day; 7 shares no factor with 30, so every quote gets its day. */
export function quoteOfDay(d = new Date()): number {
  const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  return (day * 7) % QUOTES.length;
}
