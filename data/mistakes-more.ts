import type { Mistake } from "./mistakes";

export const MISTAKES_MORE: Mistake[] = [
  // Grammar
  { id: "g11", group: "grammar", wrong: "Although it was late, but he kept working.", right: "Although it was late, he kept working.", why: "Tiếng Việt nói \"mặc dù… nhưng\", tiếng Anh chỉ cần một từ: although hoặc but, không dùng cả hai." },
  { id: "g12", group: "grammar", wrong: "In my city has many parks.", right: "There are many parks in my city.", why: "\"Ở đâu có cái gì\" là there is / there are, không dịch thẳng \"có\" thành has." },
  { id: "g13", group: "grammar", wrong: "My friend he lives in Da Nang.", right: "My friend lives in Da Nang.", why: "Đã có chủ ngữ \"my friend\" thì không thêm he. Mỗi động từ chỉ cần một chủ ngữ." },
  { id: "g14", group: "grammar", wrong: "She is more taller than me.", right: "She is taller than me.", why: "Tính từ ngắn đã thêm -er thì không dùng more nữa. More chỉ đi với tính từ dài: more expensive." },
  { id: "g15", group: "grammar", wrong: "He suggested me to take the bus.", right: "He suggested taking the bus.", why: "Suggest không đi với người + to V. Dùng suggest + V-ing hoặc suggest that I take the bus." },
  { id: "g16", group: "grammar", wrong: "I very like this song.", right: "I really like this song.", why: "Very không đứng trước động từ. Dùng really like, hoặc like … very much: I like this song very much." },
  { id: "g17", group: "grammar", wrong: "There have five people in my family.", right: "There are five people in my family.", why: "Sau there là is hoặc are, không có there have." },

  // Words
  { id: "w9", group: "words", wrong: "I forgot my phone at home.", right: "I left my phone at home.", why: "Quên đồ ở một nơi cụ thể dùng leave (left). Forget dùng khi không nói nơi chốn: I forgot my phone." },
  { id: "w10", group: "words", wrong: "Can you say me the answer?", right: "Can you tell me the answer?", why: "Có người nghe ngay sau thì dùng tell. Say đi với lời nói: say something to someone." },
  { id: "w11", group: "words", wrong: "I have a work in an office.", right: "I have a job in an office.", why: "Work là danh từ không đếm được nên không có a. Một công việc cụ thể là a job." },
  { id: "w12", group: "words", wrong: "She made her homework.", right: "She did her homework.", why: "Bài tập, việc nhà, tập thể dục đi với do. Make dùng khi tạo ra thứ mới: make a cake." },
  { id: "w13", group: "words", wrong: "Please close the TV.", right: "Please turn off the TV.", why: "Thiết bị điện dùng turn on / turn off. Close dùng cho cửa, sách, mắt." },
  { id: "w14", group: "words", wrong: "We discussed about the plan.", right: "We discussed the plan.", why: "Discuss đã có nghĩa \"bàn về\" nên không thêm about. Muốn dùng about thì nói talk about." },

  // Sound
  { id: "s7", group: "sound", wrong: "Vegetable đọc thành bốn âm tiết \"ve-ge-ta-bồ\"", right: "Vegetable /ˈvedʒtəbl/, ba âm tiết", why: "Nguyên âm giữa bị nuốt đi. Tương tự: chocolate /ˈtʃɒklət/, comfortable /ˈkʌmftəbl/." },
  { id: "s8", group: "sound", wrong: "Walked đọc thành \"uốc-kịt\"", right: "Walked /wɔːkt/, một âm tiết", why: "Đuôi -ed chỉ đọc thành /ɪd/ sau âm t và d (wanted, needed). Sau âm vô thanh như k, p, s thì đọc là /t/." },
  { id: "s9", group: "sound", wrong: "Island đọc có âm s", right: "Island /ˈaɪlənd/, chữ s câm", why: "Tiếng Anh có nhiều chữ câm: island (s), know (k), listen (t), climb (b), hour (h)." },

  // Talk
  { id: "t7", group: "talk", wrong: "A: How are you? — B: kể hết mọi chuyện không vui trong ngày", right: "A: How are you? — B: Good, thanks. You?", why: "Với người mới quen, \"How are you?\" gần như lời chào. Trả lời ngắn rồi hỏi lại. Với bạn thân thì cứ chia sẻ thật." },
  { id: "t8", group: "talk", wrong: "You are wrong.", right: "I'm not sure about that. / I see it differently.", why: "Nói thẳng \"You are wrong\" dễ gây căng thẳng. Nêu góc nhìn của mình thì ý vẫn rõ mà không làm người nghe khó chịu." },
  { id: "t9", group: "talk", wrong: "Have you eaten yet? (thay cho lời chào)", right: "Hi! How's it going?", why: "\"Ăn cơm chưa?\" là lời chào ở Việt Nam. Người nói tiếng Anh sẽ tưởng bạn sắp mời họ đi ăn." },
  { id: "t10", group: "talk", wrong: "What? (khi nghe không rõ)", right: "Sorry, could you say that again?", why: "Chỉ nói \"What?\" nghe cộc. \"Sorry?\" hoặc \"Pardon?\" ngắn gọn mà vẫn lịch sự." },
];
