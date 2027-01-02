/** Common English mistakes Vietnamese speakers make, with the fix and the reason. */

import { MISTAKES_MORE } from "./mistakes-more";

export type MistakeGroup = "grammar" | "words" | "sound" | "talk";
export type Mistake = { id: string; group: MistakeGroup; wrong: string; right: string; why: string };

export const MISTAKE_GROUPS: { id: MistakeGroup; title: string; desc: string }[] = [
  { id: "grammar", title: "Ngữ pháp", desc: "Lỗi do dịch thẳng cấu trúc câu tiếng Việt" },
  { id: "words", title: "Dùng từ", desc: "Từ nghe giống nhau nhưng nghĩa khác" },
  { id: "sound", title: "Phát âm", desc: "Âm tiếng Việt không có nên hay đọc sai" },
  { id: "talk", title: "Giao tiếp", desc: "Đúng ngữ pháp nhưng nghe lạ hoặc thiếu lịch sự" },
];

const BASE: Mistake[] = [
  // Grammar
  { id: "g1", group: "grammar", wrong: "She go to work by bus.", right: "She goes to work by bus.", why: "Ở thì hiện tại đơn, chủ ngữ he/she/it thì động từ thêm -s hoặc -es. Tiếng Việt không chia động từ nên rất dễ quên." },
  { id: "g2", group: "grammar", wrong: "I am agree with you.", right: "I agree with you.", why: "\"Agree\" đã là động từ, không cần \"am\". Lỗi này đến từ cách nói \"tôi thì đồng ý\"." },
  { id: "g3", group: "grammar", wrong: "Yesterday I go to the market.", right: "Yesterday I went to the market.", why: "Tiếng Việt dùng \"hôm qua\" để chỉ quá khứ, động từ giữ nguyên. Tiếng Anh phải đổi động từ sang quá khứ: go → went." },
  { id: "g4", group: "grammar", wrong: "I have two sister.", right: "I have two sisters.", why: "Danh từ đếm được ở số nhiều phải thêm -s. Có số đếm (two) rồi vẫn phải thêm." },
  { id: "g5", group: "grammar", wrong: "Although it rained, but we went out.", right: "Although it rained, we went out.", why: "Tiếng Việt nói \"Mặc dù… nhưng…\", tiếng Anh chỉ dùng một trong hai: although hoặc but." },
  { id: "g6", group: "grammar", wrong: "I very like football.", right: "I really like football.", why: "\"Very\" không đứng trước động từ. Dùng \"really like\" hoặc \"like … very much\"." },
  { id: "g7", group: "grammar", wrong: "There have many people here.", right: "There are many people here.", why: "\"Có\" để chỉ sự tồn tại là \"there is / there are\", không phải \"there have\"." },
  { id: "g8", group: "grammar", wrong: "I am living in Hanoi since 2020.", right: "I have lived in Hanoi since 2020.", why: "Việc bắt đầu trong quá khứ và kéo dài đến nay, đi với \"since\", dùng thì hiện tại hoàn thành." },
  { id: "g9", group: "grammar", wrong: "He is boring with his job.", right: "He is bored with his job.", why: "-ed chỉ cảm xúc của người (bored = thấy chán). -ing chỉ tính chất của sự việc (a boring job = công việc nhàm chán)." },
  { id: "g10", group: "grammar", wrong: "Can you explain me this word?", right: "Can you explain this word to me?", why: "\"Explain\" không theo mẫu explain + người + vật. Phải dùng explain something to someone." },

  // Words
  { id: "w1", group: "words", wrong: "Can you open the light?", right: "Can you turn on the light?", why: "\"Mở đèn\" là turn on / switch on. \"Open\" dùng cho cửa, hộp, sách." },
  { id: "w2", group: "words", wrong: "I want to play with you this weekend.", right: "I want to hang out with you this weekend.", why: "Người lớn \"đi chơi\" là hang out. \"Play\" với người lớn nghe như trẻ con chơi đùa." },
  { id: "w3", group: "words", wrong: "My house is near the sea, so the wind is very big.", right: "My house is near the sea, so the wind is very strong.", why: "Gió, mưa mạnh dùng strong / heavy (heavy rain), không dùng big." },
  { id: "w4", group: "words", wrong: "I learned English for the exam last night.", right: "I studied English for the exam last night.", why: "\"Study\" là ngồi học, ôn bài. \"Learn\" là tiếp thu được một kiến thức hay kỹ năng mới." },
  { id: "w5", group: "words", wrong: "Please borrow me your pen.", right: "Please lend me your pen.", why: "Borrow là mượn (từ người khác), lend là cho mượn. Người đưa đồ là người \"lend\"." },
  { id: "w6", group: "words", wrong: "The price of this phone is very expensive.", right: "This phone is very expensive.", why: "Giá (price) thì high hoặc low. Món đồ mới expensive hoặc cheap." },
  { id: "w7", group: "words", wrong: "I'm very interesting in music.", right: "I'm very interested in music.", why: "Bạn \"quan tâm, thích\" là interested in. \"Interesting\" nghĩa là bạn thú vị." },
  { id: "w8", group: "words", wrong: "I go to school by foot.", right: "I go to school on foot.", why: "Đi bằng xe dùng by (by bus, by car), nhưng đi bộ là on foot. Đây là trường hợp đặc biệt cần nhớ riêng." },

  // Sound
  { id: "s1", group: "sound", wrong: "I like rice /raɪ/.", right: "I like rice /raɪs/.", why: "Người Việt hay nuốt âm cuối. Thiếu /s/ thì rice nghe như \"rye\". Đọc rõ âm cuối /s/, /t/, /k/, /d/." },
  { id: "s2", group: "sound", wrong: "Think /tɪŋk/ → \"tink\"", right: "Think /θɪŋk/", why: "/θ/ không có trong tiếng Việt. Đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi ra, không đọc thành \"t\" hay \"th\" tiếng Việt." },
  { id: "s3", group: "sound", wrong: "Ship /ʃɪp/ đọc giống sheep /ʃiːp/", right: "ship /ʃɪp/ ngắn, sheep /ʃiːp/ dài", why: "Tiếng Anh phân biệt nguyên âm ngắn và dài. /ɪ/ ngắn và gọn, /iː/ kéo dài hơn và căng môi." },
  { id: "s4", group: "sound", wrong: "Student đọc là \"xờ-tiu-đần\"", right: "Student /ˈstjuːdənt/ đọc liền \"st\"", why: "Không chèn nguyên âm vào giữa cụm phụ âm. /st/, /sp/, /tr/ phải đọc dính liền." },
  { id: "s5", group: "sound", wrong: "Desert và dessert đọc giống nhau", right: "DEsert /ˈdezət/ (sa mạc), desSERT /dɪˈzɜːt/ (món tráng miệng)", why: "Trọng âm đổi thì nghĩa đổi. Tiếng Việt dùng thanh điệu, tiếng Anh dùng trọng âm để phân biệt từ." },
  { id: "s6", group: "sound", wrong: "She sells đọc thành \"xi xeo\"", right: "She /ʃiː/ sells /selz/", why: "/ʃ/ (she) tròn môi, đẩy hơi; /s/ (sells) đặt lưỡi sau răng. Cả hai khác âm \"x\" tiếng Việt." },

  // Talk
  { id: "t1", group: "talk", wrong: "Give me a coffee.", right: "Could I have a coffee, please?", why: "Câu mệnh lệnh nghe thô lỗ khi gọi đồ. Thêm \"Could I…\" và \"please\"." },
  { id: "t2", group: "talk", wrong: "How old are you? How much is your salary?", right: "What do you do?", why: "Hỏi tuổi, lương, cân nặng khi mới quen bị xem là bất lịch sự ở nhiều nước. Hỏi về công việc, sở thích thì an toàn." },
  { id: "t3", group: "talk", wrong: "A: Thank you! — B: Yes.", right: "A: Thank you! — B: You're welcome. / No problem.", why: "Đáp lời cảm ơn bằng \"Yes\" nghe như đồng ý \"ừ, bạn nên cảm ơn tôi\"." },
  { id: "t4", group: "talk", wrong: "Teacher, can I ask a question?", right: "Excuse me, Ms Smith, can I ask a question?", why: "Ở nước nói tiếng Anh, học sinh gọi thầy cô bằng Mr/Ms + họ. Gọi \"Teacher\" nghe lạ." },
  { id: "t5", group: "talk", wrong: "A: You don't like durian? — B: Yes, I don't.", right: "A: You don't like durian? — B: No, I don't.", why: "Tiếng Anh trả lời theo sự thật: không thích thì \"No, I don't\", dù câu hỏi là phủ định." },
  { id: "t6", group: "talk", wrong: "I'm fine, thank you. And you?", right: "Pretty good, thanks! How about you?", why: "Câu sách giáo khoa không sai, nhưng nghe như học thuộc. Thử \"Pretty good\", \"Not bad\", \"Busy but good\"." },
];

/** Kept in group order, so the full list reads grammar, words, sound, talk. */
export const MISTAKES: Mistake[] = MISTAKE_GROUPS.flatMap((g) => [...BASE, ...MISTAKES_MORE].filter((m) => m.group === g.id));
