import type { BlogPost } from "./blog.d";

/** Posts added November 2026. */
export const BLOG_NEW: BlogPost[] = [
  // ─────────────────────────────────────────────────────────────
  {
    slug: "cach-dung-a-an-the",
    title: "Cách dùng a, an, the: quy tắc đơn giản cho người Việt",
    emoji: "🔤",
    summary: "Tiếng Việt không có mạo từ nên đây là lỗi người Việt mắc nhiều nhất. Bốn câu hỏi giúp bạn chọn đúng a, an, the hay không dùng gì cả.",
    tags: ["Ngữ pháp", "Mất gốc"],
    date: "12/11/2026",
    readingTime: "6 phút đọc",
    content: [
      { type: "paragraph", text: "\"I bought book yesterday\" hay \"I bought a book yesterday\"? Người Việt hay bỏ quên mạo từ vì tiếng Việt không có thứ này. Người bản xứ vẫn hiểu, nhưng câu nghe rõ là \"thiếu thiếu\". Tin vui là chỉ cần trả lời 4 câu hỏi theo thứ tự, bạn sẽ chọn đúng trong phần lớn trường hợp." },

      { type: "heading", text: "Câu hỏi 1: Danh từ đếm được hay không đếm được?" },
      { type: "paragraph", text: "\"A\" và \"an\" chỉ đi với danh từ đếm được ở số ít (một cái). Danh từ không đếm được như water, money, information, advice không bao giờ đi với a/an." },
      { type: "compare", leftLabel: "Chưa đúng", left: "Can you give me an advice?", rightLabel: "Đúng", right: "Can you give me some advice? / a piece of advice" },
      { type: "compare", leftLabel: "Chưa đúng", left: "I need a information.", rightLabel: "Đúng", right: "I need some information." },

      { type: "heading", text: "Câu hỏi 2: Người nghe đã biết đó là cái nào chưa?" },
      { type: "paragraph", text: "Đây là câu hỏi quan trọng nhất. Lần đầu nhắc đến, người nghe chưa biết là cái nào thì dùng a/an. Từ lần thứ hai, hoặc khi cả hai cùng biết đang nói về cái nào, dùng the." },
      { type: "callout", emoji: "💡", text: "I saw a dog in the park. The dog was chasing a ball.\nTôi thấy một con chó trong công viên. Con chó đó đang đuổi theo một quả bóng." },
      { type: "paragraph", text: "\"The park\" dùng the vì cả hai người đều biết công viên nào (công viên gần nhà). \"A dog\" lần đầu xuất hiện, \"the dog\" là con chó vừa nhắc." },

      { type: "heading", text: "Câu hỏi 3: Thứ đó có phải là duy nhất không?" },
      { type: "paragraph", text: "Những thứ chỉ có một luôn dùng the: the sun, the moon, the internet, the world. Tương tự với so sánh nhất và số thứ tự: the best, the first, the last." },
      { type: "vocab", word: "the sun / the moon / the sky", meaning: "mặt trời, mặt trăng, bầu trời", example: "The sun rises in the east." },
      { type: "vocab", word: "the best / the tallest", meaning: "tốt nhất, cao nhất", example: "She is the best student in my class." },
      { type: "vocab", word: "the first / the last", meaning: "đầu tiên, cuối cùng", example: "This is the first time I've been to Germany." },

      { type: "heading", text: "Câu hỏi 4: Đang nói chung chung hay nói về cái cụ thể?" },
      { type: "paragraph", text: "Khi nói chung về cả một loại, dùng danh từ số nhiều hoặc danh từ không đếm được, không có mạo từ." },
      { type: "compare", leftLabel: "Nói chung", left: "I love cats. Music makes me happy.", rightLabel: "Cái cụ thể", right: "The cats next door are noisy. The music at this party is too loud." },

      { type: "heading", text: "A hay an? Nghe âm, đừng nhìn chữ" },
      { type: "paragraph", text: "Dùng \"an\" khi từ tiếp theo bắt đầu bằng một nguyên âm khi đọc, không phải khi viết." },
      { type: "list", items: [
        "an apple, an egg, an hour (chữ h câm, đọc là /aʊə/)",
        "a university, a uniform (đọc là /juː/, bắt đầu bằng phụ âm /j/)",
        "an MBA (đọc là /em/), nhưng a manager",
      ] },

      { type: "heading", text: "Những chỗ không dùng mạo từ" },
      { type: "list", items: [
        "Bữa ăn: have breakfast, have lunch (không nói have a breakfast).",
        "Môn học, ngôn ngữ: I study English. Maths is hard.",
        "Phương tiện sau by: by bus, by train.",
        "Một số nơi khi nói về mục đích chính: go to school, go to bed, go to work.",
        "Tên quốc gia và thành phố: Vietnam, Berlin (trừ the USA, the UK, the Philippines).",
      ] },

      { type: "heading", text: "Bài tập nhanh" },
      { type: "paragraph", text: "Điền a, an, the hoặc để trống. Đáp án ở cuối bài." },
      { type: "list", items: [
        "1. I want to buy ___ umbrella.",
        "2. ___ moon looks beautiful tonight.",
        "3. She plays ___ piano very well.",
        "4. I usually go to ___ work by ___ bus.",
        "5. He is ___ honest man.",
      ] },
      { type: "callout", emoji: "✅", text: "Đáp án: 1. an (umbrella đọc bắt đầu bằng nguyên âm) · 2. The (duy nhất) · 3. the (chơi nhạc cụ dùng the) · 4. để trống, để trống · 5. an (h trong honest là âm câm)" },
      { type: "quote", text: "Khi phân vân, hãy hỏi: người nghe có biết mình đang nói về cái nào không? Biết thì dùng the, chưa biết thì dùng a/an." },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: "gioi-tu-in-on-at",
    title: "Giới từ in, on, at: một hình tam giác là nhớ hết",
    emoji: "📍",
    summary: "Mẹo hình tam giác ngược giúp phân biệt in, on, at cho cả thời gian lẫn nơi chốn, kèm các trường hợp đặc biệt hay ra trong đề thi.",
    tags: ["Ngữ pháp", "Phương pháp"],
    date: "13/11/2026",
    readingTime: "5 phút đọc",
    content: [
      { type: "paragraph", text: "\"In Monday\", \"on the morning\", \"at Vietnam\"… In, on, at đều có thể dịch là \"vào\" hoặc \"ở\" nên người Việt rất dễ dùng lẫn. Cách dễ nhớ nhất là tưởng tượng một hình tam giác ngược: đi từ rộng nhất xuống hẹp nhất." },

      { type: "heading", text: "Hình tam giác ngược" },
      { type: "callout", emoji: "🔻", text: "IN: rộng nhất (tháng, năm, mùa, quốc gia, thành phố)\nON: vừa (ngày, thứ, con đường, bề mặt)\nAT: hẹp nhất (giờ cụ thể, một điểm, một địa chỉ)" },

      { type: "heading", text: "Thời gian" },
      { type: "vocab", word: "in + tháng, năm, mùa, thế kỷ", meaning: "khoảng thời gian dài", example: "in May, in 2026, in summer, in the 21st century" },
      { type: "vocab", word: "in + buổi trong ngày", meaning: "buổi sáng, chiều, tối", example: "in the morning, in the afternoon, in the evening" },
      { type: "vocab", word: "on + thứ, ngày cụ thể", meaning: "một ngày", example: "on Monday, on 2 September, on my birthday, on Christmas Day" },
      { type: "vocab", word: "at + giờ, thời điểm", meaning: "một điểm thời gian", example: "at 7 o'clock, at noon, at midnight, at the weekend (Anh-Anh)" },
      { type: "paragraph", text: "Chú ý ngoại lệ hay ra đề: \"at night\" (không phải in the night), và khi buổi đi cùng một ngày cụ thể thì dùng on: \"on Monday morning\", \"on the morning of 5 May\"." },

      { type: "heading", text: "Nơi chốn" },
      { type: "vocab", word: "in + không gian có bao quanh", meaning: "bên trong", example: "in Vietnam, in Hanoi, in the room, in a box, in the car" },
      { type: "vocab", word: "on + bề mặt, con đường", meaning: "bên trên, dọc theo", example: "on the table, on the wall, on the second floor, on Nguyen Hue Street" },
      { type: "vocab", word: "at + một điểm, địa chỉ cụ thể", meaning: "tại một chỗ", example: "at the bus stop, at home, at work, at 25 Le Loi Street" },
      { type: "paragraph", text: "Mẹo: có số nhà thì dùng at (at 25 Le Loi Street), chỉ có tên đường thì dùng on (on Le Loi Street)." },

      { type: "heading", text: "Phương tiện: in a car nhưng on a bus" },
      { type: "list", items: [
        "in: xe nhỏ bạn phải cúi người chui vào: in a car, in a taxi.",
        "on: phương tiện lớn bạn có thể đứng hoặc đi lại bên trong: on a bus, on a train, on a plane, on a bike.",
      ] },

      { type: "heading", text: "Khi nào không dùng giới từ?" },
      { type: "paragraph", text: "Trước next, last, this, every, today, tomorrow, yesterday thì không dùng in, on, at." },
      { type: "compare", leftLabel: "Chưa đúng", left: "I'll call you on next Monday.", rightLabel: "Đúng", right: "I'll call you next Monday." },
      { type: "compare", leftLabel: "Chưa đúng", left: "We met at last week.", rightLabel: "Đúng", right: "We met last week." },

      { type: "heading", text: "Bài tập nhanh" },
      { type: "list", items: [
        "1. The meeting starts ___ 9 a.m. ___ Friday.",
        "2. I was born ___ 1998 ___ Da Nang.",
        "3. My keys are ___ the table.",
        "4. She's waiting ___ the bus stop.",
        "5. I don't like driving ___ night.",
      ] },
      { type: "callout", emoji: "✅", text: "Đáp án: 1. at, on · 2. in, in · 3. on · 4. at · 5. at" },
      { type: "quote", text: "Rộng thì in, vừa thì on, một điểm thì at." },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: "50-dong-tu-bat-quy-tac-thong-dung",
    title: "50 động từ bất quy tắc thông dụng nhất (chia theo nhóm dễ nhớ)",
    emoji: "📚",
    summary: "Không cần học thuộc 360 động từ. 50 động từ này chiếm phần lớn những gì bạn nghe và đọc hằng ngày. Chia theo 4 nhóm có quy luật để nhớ nhanh gấp đôi.",
    tags: ["Từ vựng", "Ngữ pháp"],
    date: "14/11/2026",
    readingTime: "8 phút đọc",
    content: [
      { type: "paragraph", text: "Bảng động từ bất quy tắc trong sách có hơn 300 từ, và học theo thứ tự A–Z là cách nhanh nhất để bỏ cuộc. Thực tế bạn chỉ cần khoảng 50 từ để nói và viết hằng ngày. Bí quyết là học theo nhóm có cùng cách biến đổi." },
      { type: "callout", emoji: "📌", text: "Cách đọc: V1 (nguyên mẫu) – V2 (quá khứ đơn) – V3 (quá khứ phân từ). Ví dụ: go – went – gone." },

      { type: "heading", text: "Nhóm 1: Ba dạng giống hệt nhau (dễ nhất)" },
      { type: "vocab", word: "cut – cut – cut", meaning: "cắt", example: "I cut my finger yesterday." },
      { type: "vocab", word: "put – put – put", meaning: "đặt, để", example: "She put her phone on the table." },
      { type: "vocab", word: "let – let – let", meaning: "để cho, cho phép", example: "My parents let me go to the party." },
      { type: "vocab", word: "hit – hit – hit", meaning: "đánh, va vào", example: "The ball hit the window." },
      { type: "vocab", word: "cost – cost – cost", meaning: "có giá", example: "The tickets cost 20 euros." },
      { type: "vocab", word: "shut – shut – shut", meaning: "đóng", example: "Have you shut the door?" },
      { type: "vocab", word: "set – set – set", meaning: "đặt, thiết lập", example: "I set my alarm for 6 a.m." },
      { type: "vocab", word: "read – read – read", meaning: "đọc (V2, V3 đọc là /red/)", example: "I read that book last year." },

      { type: "heading", text: "Nhóm 2: V2 giống V3" },
      { type: "vocab", word: "buy – bought – bought", meaning: "mua", example: "I bought a new laptop." },
      { type: "vocab", word: "bring – brought – brought", meaning: "mang đến", example: "Have you brought your passport?" },
      { type: "vocab", word: "think – thought – thought", meaning: "nghĩ", example: "I thought you were at home." },
      { type: "vocab", word: "teach – taught – taught", meaning: "dạy", example: "My mother taught me to cook." },
      { type: "vocab", word: "catch – caught – caught", meaning: "bắt", example: "We caught the last train." },
      { type: "vocab", word: "fight – fought – fought", meaning: "đánh nhau, chiến đấu", example: "They fought for their rights." },
      { type: "vocab", word: "keep – kept – kept", meaning: "giữ", example: "She kept all my letters." },
      { type: "vocab", word: "sleep – slept – slept", meaning: "ngủ", example: "I slept for ten hours." },
      { type: "vocab", word: "feel – felt – felt", meaning: "cảm thấy", example: "I felt tired after work." },
      { type: "vocab", word: "leave – left – left", meaning: "rời đi", example: "He left the office at six." },
      { type: "vocab", word: "meet – met – met", meaning: "gặp", example: "We met at university." },
      { type: "vocab", word: "send – sent – sent", meaning: "gửi", example: "I sent you an email." },
      { type: "vocab", word: "spend – spent – spent", meaning: "tiêu, dành (thời gian)", example: "I spent all my money." },
      { type: "vocab", word: "build – built – built", meaning: "xây", example: "This house was built in 1990." },
      { type: "vocab", word: "lose – lost – lost", meaning: "mất, thua", example: "I've lost my keys." },
      { type: "vocab", word: "make – made – made", meaning: "làm, tạo ra", example: "She made a cake for me." },
      { type: "vocab", word: "pay – paid – paid", meaning: "trả tiền", example: "Have you paid the bill?" },
      { type: "vocab", word: "say – said – said", meaning: "nói", example: "He said he was busy." },
      { type: "vocab", word: "sell – sold – sold", meaning: "bán", example: "They sold their car." },
      { type: "vocab", word: "tell – told – told", meaning: "kể, bảo", example: "She told me the truth." },
      { type: "vocab", word: "find – found – found", meaning: "tìm thấy", example: "I found my wallet under the bed." },
      { type: "vocab", word: "have – had – had", meaning: "có", example: "We had a great time." },
      { type: "vocab", word: "hear – heard – heard", meaning: "nghe", example: "Have you heard the news?" },
      { type: "vocab", word: "stand – stood – stood", meaning: "đứng", example: "We stood in the rain for an hour." },
      { type: "vocab", word: "understand – understood – understood", meaning: "hiểu", example: "I understood everything." },

      { type: "heading", text: "Nhóm 3: V3 thêm -n hoặc -en" },
      { type: "vocab", word: "take – took – taken", meaning: "lấy, cầm", example: "Who has taken my pen?" },
      { type: "vocab", word: "give – gave – given", meaning: "cho, tặng", example: "He has given me a lot of help." },
      { type: "vocab", word: "eat – ate – eaten", meaning: "ăn", example: "Have you eaten yet?" },
      { type: "vocab", word: "see – saw – seen", meaning: "nhìn thấy", example: "I've never seen snow." },
      { type: "vocab", word: "write – wrote – written", meaning: "viết", example: "She has written three books." },
      { type: "vocab", word: "speak – spoke – spoken", meaning: "nói (một ngôn ngữ)", example: "English is spoken all over the world." },
      { type: "vocab", word: "break – broke – broken", meaning: "làm vỡ", example: "My phone screen is broken." },
      { type: "vocab", word: "choose – chose – chosen", meaning: "chọn", example: "Have you chosen a dish?" },
      { type: "vocab", word: "forget – forgot – forgotten", meaning: "quên", example: "I've forgotten his name." },
      { type: "vocab", word: "know – knew – known", meaning: "biết", example: "I've known her for ten years." },
      { type: "vocab", word: "drive – drove – driven", meaning: "lái xe", example: "Have you ever driven in Germany?" },
      { type: "vocab", word: "get – got – got (Mỹ: gotten)", meaning: "nhận được, trở nên", example: "I got your message." },

      { type: "heading", text: "Nhóm 4: Đổi nguyên âm i – a – u" },
      { type: "vocab", word: "begin – began – begun", meaning: "bắt đầu", example: "The film has already begun." },
      { type: "vocab", word: "drink – drank – drunk", meaning: "uống", example: "I drank too much coffee today." },
      { type: "vocab", word: "sing – sang – sung", meaning: "hát", example: "She sang at my wedding." },
      { type: "vocab", word: "swim – swam – swum", meaning: "bơi", example: "I have never swum in the sea." },
      { type: "vocab", word: "ring – rang – rung", meaning: "reo, gọi điện", example: "The phone rang twice." },

      { type: "heading", text: "Bốn động từ quan trọng nhất phải thuộc lòng" },
      { type: "vocab", word: "be – was/were – been", meaning: "thì, là, ở", example: "I have been to Hanoi twice." },
      { type: "vocab", word: "go – went – gone", meaning: "đi", example: "She has gone to work. (đã đi và chưa về)" },
      { type: "vocab", word: "do – did – done", meaning: "làm", example: "Have you done your homework?" },
      { type: "vocab", word: "come – came – come", meaning: "đến", example: "Spring has come." },

      { type: "heading", text: "Cách học để không quên" },
      { type: "list", items: [
        "Mỗi ngày học một nhóm nhỏ 5–8 từ, không học cả bảng một lúc.",
        "Đọc to cả ba dạng như một bài hát: \"buy, bought, bought\".",
        "Đặt một câu về chính bạn với V2: \"Yesterday I bought…\".",
        "Ôn lại sau 1 ngày, 3 ngày và 7 ngày.",
      ] },
      { type: "quote", text: "Học theo nhóm, nói thành nhịp, và đặt câu về chính mình: ba thứ giúp động từ bất quy tắc ở lại trong đầu." },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: "viet-email-cong-viec-bang-tieng-anh",
    title: "Viết email công việc bằng tiếng Anh: khung 5 phần và 30 mẫu câu",
    emoji: "✉️",
    summary: "Khung email 5 phần dùng được cho mọi tình huống ở công ty: hỏi thông tin, nhắc việc, xin lỗi, gửi tài liệu. Kèm mẫu câu trang trọng và thân mật.",
    tags: ["Giao tiếp", "Kinh nghiệm"],
    date: "15/11/2026",
    readingTime: "7 phút đọc",
    content: [
      { type: "paragraph", text: "Email là kỹ năng tiếng Anh bạn dùng nhiều nhất khi đi làm, và cũng là nơi sai sót bị nhìn thấy rõ nhất. Tin tốt là email công việc rất \"công thức\": nắm khung 5 phần và vài chục mẫu câu là bạn viết được hầu hết mọi email." },

      { type: "heading", text: "Khung 5 phần" },
      { type: "list", items: [
        "1. Lời chào (Greeting)",
        "2. Câu mở đầu, nói lý do viết (Opening)",
        "3. Nội dung chính, ngắn gọn (Body)",
        "4. Đề nghị hành động tiếp theo (Call to action)",
        "5. Lời kết và chữ ký (Closing)",
      ] },

      { type: "heading", text: "1. Lời chào" },
      { type: "vocab", word: "Dear Mr Smith, / Dear Ms Lee,", meaning: "Kính gửi ông Smith / bà Lee (trang trọng)", example: "Dùng khi viết lần đầu hoặc cho người cấp trên, khách hàng." },
      { type: "vocab", word: "Hi Anna, / Hello team,", meaning: "Chào Anna / Chào cả nhóm (thân mật)", example: "Dùng với đồng nghiệp bạn làm việc thường xuyên." },
      { type: "paragraph", text: "Không biết tên người nhận thì viết \"Dear Hiring Manager,\" hoặc \"Dear Sir or Madam,\". Tránh \"Dear Sir,\" vì người nhận có thể là nữ." },

      { type: "heading", text: "2. Câu mở đầu" },
      { type: "vocab", word: "I'm writing to ask about…", meaning: "Tôi viết email này để hỏi về…", example: "I'm writing to ask about the delivery date." },
      { type: "vocab", word: "I hope you're doing well.", meaning: "Hy vọng anh/chị vẫn khỏe.", example: "Câu mở đầu lịch sự, dùng được với hầu hết mọi người." },
      { type: "vocab", word: "Thank you for your email.", meaning: "Cảm ơn email của anh/chị.", example: "Thank you for your quick reply." },
      { type: "vocab", word: "Following our call yesterday,…", meaning: "Tiếp theo cuộc gọi hôm qua,…", example: "Following our call yesterday, I've attached the updated plan." },

      { type: "heading", text: "3. Nội dung chính" },
      { type: "vocab", word: "Please find attached…", meaning: "Tôi đính kèm…", example: "Please find attached the report for October." },
      { type: "vocab", word: "Could you please…?", meaning: "Anh/chị có thể… được không?", example: "Could you please check the numbers on page 3?" },
      { type: "vocab", word: "Just a quick reminder that…", meaning: "Tôi nhắc nhẹ là…", example: "Just a quick reminder that the deadline is Friday." },
      { type: "vocab", word: "I'm afraid that…", meaning: "E rằng… (báo tin không vui)", example: "I'm afraid that the meeting has to be postponed." },
      { type: "vocab", word: "I apologise for…", meaning: "Tôi xin lỗi vì…", example: "I apologise for the late reply." },

      { type: "heading", text: "4. Đề nghị hành động" },
      { type: "vocab", word: "Please let me know if…", meaning: "Hãy cho tôi biết nếu…", example: "Please let me know if you have any questions." },
      { type: "vocab", word: "I look forward to hearing from you.", meaning: "Tôi mong nhận được phản hồi.", example: "Lưu ý: hearing (V-ing), không phải hear." },
      { type: "vocab", word: "Could you get back to me by…?", meaning: "Anh/chị phản hồi giúp tôi trước… được không?", example: "Could you get back to me by Wednesday?" },

      { type: "heading", text: "5. Lời kết" },
      { type: "vocab", word: "Best regards, / Kind regards,", meaning: "Trân trọng (an toàn cho mọi tình huống)", example: "Best regards,\nHuy Nguyen" },
      { type: "vocab", word: "Best, / Thanks,", meaning: "Thân (thân mật, với đồng nghiệp)", example: "Thanks,\nHuy" },

      { type: "heading", text: "Một email mẫu hoàn chỉnh" },
      { type: "callout", emoji: "📧", text: "Subject: Updated project timeline\n\nHi Anna,\n\nI hope you're doing well. Following our meeting this morning, please find attached the updated timeline for the website project.\n\nThe main change is that the payment page will go live on 25 November instead of 18 November.\n\nCould you please share this with the marketing team? Let me know if you have any questions.\n\nBest regards,\nTrang" },

      { type: "heading", text: "Lỗi người Việt hay mắc" },
      { type: "compare", leftLabel: "Chưa đúng", left: "I look forward to hear from you.", rightLabel: "Đúng", right: "I look forward to hearing from you." },
      { type: "compare", leftLabel: "Chưa đúng", left: "Please kindly help me check it.", rightLabel: "Tự nhiên hơn", right: "Could you please check it?" },
      { type: "compare", leftLabel: "Chưa đúng", left: "I send you the file.", rightLabel: "Đúng", right: "I've attached the file. / Please find the file attached." },
      { type: "paragraph", text: "Thêm một mẹo: dòng tiêu đề (Subject) nên nói rõ nội dung, ví dụ \"Invoice for October\" thay vì \"Hello\" hay \"Question\". Người nhận đọc tiêu đề trước khi quyết định có mở email ngay hay không." },
      { type: "quote", text: "Email tốt là email ngắn: một lý do, một nội dung chính, một việc cần người nhận làm." },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: "cach-doc-so-ngay-thang-gia-tien",
    title: "Cách đọc số, ngày tháng, giờ và giá tiền trong tiếng Anh",
    emoji: "🔢",
    summary: "Số điện thoại, năm sinh, ngày tháng, giờ giấc và giá tiền đọc khác nhau thế nào. Phần nghe TOEIC và đời sống hằng ngày đều dùng đến.",
    tags: ["Từ vựng", "TOEIC"],
    date: "16/11/2026",
    readingTime: "6 phút đọc",
    content: [
      { type: "paragraph", text: "Bạn biết đếm từ 1 đến 100, nhưng khi nghe \"twenty-twenty-six\" hay \"oh-one-seven-six\" thì vẫn khựng lại? Mỗi loại số trong tiếng Anh có cách đọc riêng. Bài này gom tất cả vào một chỗ." },

      { type: "heading", text: "Thirteen hay thirty? Nghe trọng âm" },
      { type: "paragraph", text: "Đây là bẫy kinh điển trong phần nghe TOEIC. Số -teen nhấn ở cuối, số -ty nhấn ở đầu và âm t cuối thường nhẹ hơn." },
      { type: "compare", leftLabel: "13–19: nhấn cuối", left: "thir-TEEN, fif-TEEN, eigh-TEEN", rightLabel: "30, 50, 80: nhấn đầu", right: "THIR-ty, FIF-ty, EIGH-ty" },

      { type: "heading", text: "Số lớn" },
      { type: "vocab", word: "1,250", meaning: "one thousand, two hundred and fifty", example: "Người Mỹ thường bỏ \"and\": one thousand two hundred fifty." },
      { type: "vocab", word: "3,500,000", meaning: "three point five million / three and a half million", example: "The city has about three and a half million people." },
      { type: "paragraph", text: "Lưu ý: tiếng Anh dùng dấu phẩy để tách hàng nghìn và dấu chấm cho số thập phân, ngược với tiếng Việt. 2.5 đọc là \"two point five\"." },

      { type: "heading", text: "Năm" },
      { type: "vocab", word: "1998", meaning: "nineteen ninety-eight", example: "Tách thành hai cặp số." },
      { type: "vocab", word: "2005", meaning: "two thousand and five", example: "Những năm 2001–2009 thường đọc theo kiểu này." },
      { type: "vocab", word: "2026", meaning: "twenty twenty-six", example: "Cũng có thể đọc two thousand and twenty-six." },

      { type: "heading", text: "Ngày tháng" },
      { type: "paragraph", text: "Ngày luôn đọc bằng số thứ tự: first, second, third, fourth… twenty-first. Anh và Mỹ viết khác nhau, rất dễ nhầm." },
      { type: "compare", leftLabel: "Anh-Anh: ngày/tháng", left: "5/3/2026 = 5 March. Đọc: the fifth of March", rightLabel: "Anh-Mỹ: tháng/ngày", right: "3/5/2026 = March 5. Đọc: March fifth" },
      { type: "callout", emoji: "💡", text: "Khi viết cho người nước ngoài, ghi tên tháng bằng chữ (5 March 2026) để không ai hiểu nhầm." },

      { type: "heading", text: "Giờ" },
      { type: "vocab", word: "7:00", meaning: "seven o'clock", example: "The shop opens at seven o'clock." },
      { type: "vocab", word: "7:15", meaning: "seven fifteen / a quarter past seven", example: "Cách đầu dễ hơn và luôn đúng." },
      { type: "vocab", word: "7:30", meaning: "seven thirty / half past seven", example: "Cẩn thận: người Anh nói \"half eight\" là 8:30, còn \"halb acht\" trong tiếng Đức lại là 7:30." },
      { type: "vocab", word: "7:45", meaning: "seven forty-five / a quarter to eight", example: "The train leaves at a quarter to eight." },
      { type: "paragraph", text: "a.m. là buổi sáng (trước 12 giờ trưa), p.m. là buổi chiều tối. 12 giờ trưa là noon, 12 giờ đêm là midnight." },

      { type: "heading", text: "Giá tiền" },
      { type: "vocab", word: "$4.50", meaning: "four dollars fifty / four fifty", example: "That's four fifty, please." },
      { type: "vocab", word: "€19.99", meaning: "nineteen euros ninety-nine / nineteen ninety-nine", example: "Euro không thêm s cũng được chấp nhận: nineteen euro ninety-nine." },
      { type: "vocab", word: "£1.20", meaning: "one pound twenty", example: "A coffee costs one pound twenty." },

      { type: "heading", text: "Số điện thoại" },
      { type: "paragraph", text: "Đọc từng chữ số một. Số 0 thường đọc là \"oh\". Hai số giống nhau liền nhau có thể nói \"double\": 0176 2255 đọc là \"oh-one-seven-six, double two, double five\"." },

      { type: "heading", text: "Phân số và phần trăm" },
      { type: "list", items: [
        "1/2: a half · 1/3: a third · 1/4: a quarter · 3/4: three quarters",
        "25%: twenty-five percent",
        "0.5%: zero point five percent (hoặc nought point five, Anh-Anh)",
      ] },
      { type: "quote", text: "Tập đọc to mọi con số bạn gặp trong ngày: giá trên hóa đơn, giờ trên đồng hồ, ngày trên lịch. Một tuần là quen." },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  {
    slug: "luyen-nghe-tieng-anh-cho-nguoi-moi",
    title: "Luyện nghe tiếng Anh cho người mới: phương pháp 4 bước với một đoạn audio",
    emoji: "🎧",
    summary: "Nghe nhiều mà không tiến bộ là vì nghe thụ động. Phương pháp 4 bước giúp bạn khai thác hết một đoạn audio ngắn và cải thiện cả nói lẫn phát âm.",
    tags: ["Phương pháp", "Mất gốc"],
    date: "17/11/2026",
    readingTime: "6 phút đọc",
    content: [
      { type: "paragraph", text: "\"Cứ bật tiếng Anh lên nghe cả ngày là giỏi.\" Đây là lời khuyên phổ biến nhưng không hiệu quả với người mới. Nếu bạn chỉ hiểu dưới 70% nội dung, não sẽ coi đó là tiếng ồn và không học được gì. Thay vào đó, hãy nghe ít nhưng nghe kỹ." },

      { type: "heading", text: "Chọn đúng đoạn audio" },
      { type: "list", items: [
        "Dài 1–3 phút. Ngắn để có thể nghe lại nhiều lần.",
        "Có lời thoại (transcript) để đối chiếu.",
        "Hiểu được khoảng 60–80% khi đọc transcript.",
        "Chủ đề bạn quan tâm, để bạn muốn nghe tiếp.",
      ] },
      { type: "paragraph", text: "Các đoạn hội thoại trong mục Hội thoại tình huống trên Apple English đáp ứng đủ các điều kiện này: ngắn, có lời thoại và có bản dịch." },

      { type: "heading", text: "Bước 1: Nghe lấy ý chính (không nhìn chữ)" },
      { type: "paragraph", text: "Nghe 2 lần. Chỉ cần trả lời: Ai đang nói? Ở đâu? Chuyện gì đang xảy ra? Đừng dừng lại ở từ không hiểu." },

      { type: "heading", text: "Bước 2: Nghe chép chính tả (dictation)" },
      { type: "paragraph", text: "Nghe từng câu, dừng lại và viết ra những gì bạn nghe được. Câu nào khó thì nghe lại tối đa 3 lần. Bước này chậm nhưng cho bạn thấy chính xác mình đang nghe sót ở đâu: âm cuối, từ nối, hay từ vựng chưa biết." },

      { type: "heading", text: "Bước 3: Đối chiếu với transcript" },
      { type: "paragraph", text: "So bản bạn chép với lời thoại gốc. Gạch chân chỗ sai và tự hỏi vì sao sai:" },
      { type: "list", items: [
        "Không biết từ đó → thêm vào sổ từ vựng.",
        "Biết từ nhưng không nhận ra khi nghe → bạn đang phát âm từ đó sai trong đầu.",
        "Các từ dính vào nhau → học hiện tượng nối âm.",
      ] },
      { type: "compare", leftLabel: "Viết trên giấy", left: "What do you want to do?", rightLabel: "Nghe thực tế", right: "Wha-da-ya wanna do?" },

      { type: "heading", text: "Bước 4: Nói đuổi (shadowing)" },
      { type: "paragraph", text: "Bật lại audio và nói theo ngay sau người nói, chậm hơn khoảng nửa giây, như cái bóng. Bắt chước cả ngữ điệu, chỗ ngắt và trọng âm. Lúc đầu nhìn transcript, sau đó tập không nhìn." },
      { type: "callout", emoji: "🎙️", text: "Ghi âm lần shadowing cuối cùng và so với bản gốc. Phần lớn người học bất ngờ khi thấy mình tiến bộ rõ chỉ sau một buổi." },

      { type: "heading", text: "Lịch luyện 20 phút mỗi ngày" },
      { type: "list", items: [
        "Ngày 1: Bước 1 và 2 với một đoạn mới (15 phút) + ôn từ mới (5 phút).",
        "Ngày 2: Bước 3 và 4 với đoạn hôm qua.",
        "Ngày 3: Shadowing lại đoạn cũ, rồi bắt đầu đoạn mới.",
        "Cuối tuần: nghe lại tất cả các đoạn trong tuần, không nhìn chữ.",
      ] },
      { type: "quote", text: "Một đoạn audio nghe kỹ 10 lần có giá trị hơn 10 đoạn chỉ nghe lướt một lần." },
    ],
  },
];
