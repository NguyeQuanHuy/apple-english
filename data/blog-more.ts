import type { BlogPost } from "./blog.d";

// Bài viết đăng từ cuối tháng 12/2026.
export const BLOG_MORE: BlogPost[] = [
  {
    slug: "loi-chuc-nam-moi-bang-tieng-anh",
    title: "Lời chúc năm mới và Tết bằng tiếng Anh: gửi ai, nói thế nào",
    emoji: "🎉",
    summary: "Những lời chúc ngắn gọn, tự nhiên cho gia đình, bạn bè, thầy cô, sếp và khách hàng, kèm cách kể về Tết cho bạn nước ngoài.",
    tags: ["Giao tiếp", "Từ vựng"],
    date: "28/12/2026",
    content: [
      { type: "paragraph", text: "Câu \"Happy New Year\" thì ai cũng biết. Nhưng nhắn cho sếp, cho thầy cô hay cho một người bạn thân thì nên viết khác nhau. Bài này xếp lời chúc theo người nhận để bạn chọn nhanh." },
      { type: "callout", emoji: "💡", text: "Khi chúc, viết Happy New Year, không có a. Có a là khi nằm trong câu: Have a happy new year." },

      { type: "heading", text: "Chúc gia đình và bạn bè" },
      { type: "vocab", word: "Happy New Year!", meaning: "Chúc mừng năm mới!", example: "Happy New Year! I hope we see each other more this year." },
      { type: "vocab", word: "Wishing you health and happiness.", meaning: "Chúc bạn sức khoẻ và hạnh phúc.", example: "Wishing you health and happiness in the new year." },
      { type: "vocab", word: "Here's to a great year!", meaning: "Chúc cho một năm thật tuyệt! (thường nói khi nâng ly)", example: "Here's to a great year with great friends!" },
      { type: "vocab", word: "I hope all your dreams come true.", meaning: "Mong mọi ước mơ của bạn thành hiện thực.", example: "Happy New Year! I hope all your dreams come true." },

      { type: "heading", text: "Chúc thầy cô" },
      { type: "vocab", word: "Thank you for everything you have taught me.", meaning: "Cảm ơn thầy cô vì mọi điều đã dạy em.", example: "Happy New Year! Thank you for everything you have taught me this year." },
      { type: "vocab", word: "I wish you and your family all the best.", meaning: "Em chúc thầy cô và gia đình mọi điều tốt đẹp nhất.", example: "I wish you and your family all the best for the new year." },

      { type: "heading", text: "Chúc sếp, đồng nghiệp, khách hàng" },
      { type: "paragraph", text: "Trong công việc, lời chúc nên ngắn, lịch sự và nhắc đến việc hợp tác. Tránh đùa và tránh nhiều biểu tượng cảm xúc." },
      { type: "vocab", word: "I wish you a successful year ahead.", meaning: "Chúc anh/chị một năm mới thành công.", example: "Happy New Year. I wish you a successful year ahead." },
      { type: "vocab", word: "It has been a pleasure working with you.", meaning: "Rất vui được làm việc cùng anh/chị.", example: "It has been a pleasure working with you this year." },
      { type: "vocab", word: "We look forward to working with you.", meaning: "Chúng tôi mong được tiếp tục hợp tác.", example: "We look forward to working with you in the new year." },

      { type: "heading", text: "Kể về Tết cho bạn nước ngoài" },
      { type: "vocab", word: "Lunar New Year", meaning: "Tết Nguyên đán", example: "Lunar New Year is the most important holiday in Vietnam." },
      { type: "vocab", word: "lucky money", meaning: "tiền lì xì", example: "Children receive lucky money in red envelopes." },
      { type: "vocab", word: "family reunion", meaning: "sum họp gia đình", example: "Tet is a time for family reunions." },
      { type: "vocab", word: "ancestor", meaning: "tổ tiên", example: "We prepare food to remember our ancestors." },
      { type: "vocab", word: "sticky rice cake", meaning: "bánh chưng, bánh tét", example: "My grandmother makes sticky rice cakes every year." },

      { type: "heading", text: "Ba lỗi hay gặp" },
      { type: "compare", leftLabel: "Chưa đúng", left: "Happy a new year!", rightLabel: "Đúng", right: "Happy New Year!" },
      { type: "compare", leftLabel: "Chưa đúng", left: "I wish you will be happy.", rightLabel: "Đúng", right: "I wish you happiness. / I hope you will be happy." },
      { type: "compare", leftLabel: "Chưa đúng", left: "We look forward to work with you.", rightLabel: "Đúng", right: "We look forward to working with you." },

      { type: "heading", text: "Một tin nhắn mẫu" },
      { type: "quote", text: "Hi Anna, Happy New Year! Thank you for helping me so much this year. I wish you and your family health and happiness. I hope we can meet again soon." },
      { type: "paragraph", text: "Thay tên và một chi tiết riêng giữa hai người vào là bạn có lời chúc của chính mình. Chi tiết riêng đó làm người nhận nhớ lâu hơn một câu chúc thật dài." },
    ],
  },
  {
    slug: "phan-biet-make-va-do",
    title: "Phân biệt make và do: quy tắc dễ nhớ và 24 cụm hay dùng",
    emoji: "🧰",
    summary: "Make hay do homework? Một quy tắc ngắn giúp bạn đoán đúng phần lớn trường hợp, cộng với danh sách cụm cần thuộc.",
    tags: ["Từ vựng", "Ngữ pháp"],
    date: "28/12/2026",
    content: [
      { type: "paragraph", text: "Tiếng Việt dùng \"làm\" cho cả làm bánh và làm bài tập. Tiếng Anh tách thành hai từ: make và do. Đó là lý do nhiều người học lâu năm vẫn nói make homework." },

      { type: "heading", text: "Quy tắc để đoán" },
      { type: "list", items: [
        "Make: tạo ra một thứ trước đó chưa có. Làm xong, bạn có sản phẩm: cái bánh, một kế hoạch, tiếng ồn.",
        "Do: thực hiện một việc, một nhiệm vụ. Làm xong, việc đó hoàn thành: bài tập, việc nhà, tập thể dục.",
      ] },
      { type: "callout", emoji: "💡", text: "Hỏi: làm xong thì có thêm cái gì mới không? Có thì nghĩ đến make. Chỉ là xong việc thì nghĩ đến do." },

      { type: "heading", text: "12 cụm với make" },
      { type: "list", items: [
        "make a cake: làm bánh",
        "make breakfast, lunch, dinner: nấu bữa sáng, trưa, tối",
        "make coffee: pha cà phê",
        "make a plan: lập kế hoạch",
        "make a decision: đưa ra quyết định",
        "make a mistake: mắc lỗi",
        "make money: kiếm tiền",
        "make friends: kết bạn",
        "make a phone call: gọi điện",
        "make a noise: gây tiếng ồn",
        "make progress: tiến bộ",
        "make the bed: dọn giường",
      ] },

      { type: "heading", text: "12 cụm với do" },
      { type: "list", items: [
        "do homework: làm bài tập về nhà",
        "do housework: làm việc nhà",
        "do the dishes: rửa bát",
        "do the laundry: giặt quần áo",
        "do the shopping: đi mua đồ",
        "do exercise: tập thể dục",
        "do a test: làm bài kiểm tra",
        "do research: nghiên cứu, tìm hiểu",
        "do business: làm ăn, kinh doanh",
        "do your best: cố hết sức",
        "do someone a favour: giúp ai một việc",
        "do well: làm tốt",
      ] },

      { type: "heading", text: "Những cụm phải thuộc lòng" },
      { type: "paragraph", text: "Quy tắc trên không đúng tuyệt đối. Make the bed không tạo ra cái giường mới mà chỉ là dọn giường. Với những cụm như vậy, bạn học cả cụm, đừng cố giải thích." },
      { type: "compare", leftLabel: "Chưa đúng", left: "I have to make my homework.", rightLabel: "Đúng", right: "I have to do my homework." },
      { type: "compare", leftLabel: "Chưa đúng", left: "He did a mistake.", rightLabel: "Đúng", right: "He made a mistake." },
      { type: "compare", leftLabel: "Chưa đúng", left: "Can you make me a favour?", rightLabel: "Đúng", right: "Can you do me a favour?" },

      { type: "heading", text: "Tự kiểm tra" },
      { type: "list", items: [
        "I need to ___ a phone call. → make",
        "She ___ exercise every morning. → does",
        "Don't ___ so much noise! → make",
        "Just ___ your best. → do",
        "We ___ a lot of new friends last summer. → made",
      ] },
      { type: "paragraph", text: "Cách nhớ tốt nhất là mỗi ngày viết ba câu thật về ngày của mình, một câu có make, một câu có do và một câu bạn từng nói sai." },
    ],
  },
  {
    slug: "used-to-be-used-to-get-used-to",
    title: "Used to, be used to, get used to: ba cấu trúc nhìn giống mà nghĩa khác hẳn",
    emoji: "🔁",
    summary: "Một cái nói về quá khứ, một cái là đã quen, một cái là đang dần quen. Cách phân biệt bằng một dấu hiệu nhỏ ngay trước used.",
    tags: ["Ngữ pháp"],
    date: "28/12/2026",
    content: [
      { type: "paragraph", text: "I used to live in Hue và I'm used to living in Hue chỉ khác nhau vài chữ. Câu đầu nghĩa là trước đây tôi sống ở Huế, giờ thì không. Câu sau nghĩa là tôi đã quen sống ở Huế." },
      { type: "callout", emoji: "🔍", text: "Nhìn ngay trước used. Không có gì: nói về quá khứ. Có am, is, are, was, were: đã quen. Có get: đang dần quen." },

      { type: "heading", text: "1. used to + V: trước đây từng" },
      { type: "paragraph", text: "Dùng cho thói quen hoặc tình trạng trong quá khứ mà nay không còn nữa." },
      { type: "list", items: [
        "I used to smoke. → Trước đây tôi hút thuốc, giờ thì bỏ rồi.",
        "There used to be a cinema here. → Trước đây ở đây có rạp phim.",
        "She didn't use to like coffee. → Trước đây cô ấy không thích cà phê.",
        "Did you use to play football? → Trước đây bạn có chơi bóng không?",
      ] },
      { type: "callout", emoji: "⚠️", text: "Sau did và didn't viết use to, không có d, vì did đã mang nghĩa quá khứ." },

      { type: "heading", text: "2. be used to + V-ing hoặc danh từ: đã quen với" },
      { type: "paragraph", text: "Ở đây to là giới từ, nên động từ phía sau phải thêm ing." },
      { type: "list", items: [
        "I'm used to getting up early. → Tôi quen dậy sớm rồi.",
        "He isn't used to cold weather. → Anh ấy không quen thời tiết lạnh.",
        "They were used to working at night. → Hồi đó họ đã quen làm đêm.",
      ] },

      { type: "heading", text: "3. get used to + V-ing hoặc danh từ: dần quen với" },
      { type: "paragraph", text: "Nhấn mạnh quá trình thay đổi, từ chưa quen đến quen." },
      { type: "list", items: [
        "I'm getting used to my new job. → Tôi đang quen dần với việc mới.",
        "You'll get used to it. → Rồi bạn sẽ quen thôi.",
        "It took me a year to get used to living abroad. → Tôi mất một năm mới quen sống ở nước ngoài.",
      ] },

      { type: "heading", text: "Lỗi hay gặp" },
      { type: "compare", leftLabel: "Chưa đúng", left: "I'm used to get up early.", rightLabel: "Đúng", right: "I'm used to getting up early." },
      { type: "compare", leftLabel: "Chưa đúng", left: "I used to living in Da Nang.", rightLabel: "Đúng", right: "I used to live in Da Nang." },
      { type: "compare", leftLabel: "Chưa đúng", left: "I use to drink tea every day. (nói về thói quen hiện tại)", rightLabel: "Đúng", right: "I usually drink tea every day." },

      { type: "heading", text: "Tự kiểm tra" },
      { type: "list", items: [
        "My grandfather ___ (be) a teacher. Now he is retired. → used to be",
        "She is from Canada, so she is used to ___ (drive) in the snow. → driving",
        "I hated the noise at first, but I ___ used to it. → got",
        "Did you ___ (have) long hair? → use to have",
      ] },
      { type: "quote", text: "I used to be afraid of speaking English. Now I'm getting used to it." },
    ],
  },
  {
    slug: "phan-biet-say-tell-speak-talk",
    title: "Say, tell, speak, talk: bốn từ đều là \"nói\", dùng sao cho đúng",
    emoji: "🗣️",
    summary: "Nhìn vào từ đứng ngay sau để chọn đúng giữa say, tell, speak và talk, kèm những cụm cố định cần nhớ.",
    tags: ["Từ vựng", "Mất gốc"],
    date: "28/12/2026",
    content: [
      { type: "paragraph", text: "Tiếng Việt chỉ cần một chữ \"nói\". Tiếng Anh có ít nhất bốn. Tin tốt là bạn không cần cảm nhận tinh tế gì cả, chỉ cần nhìn từ đứng ngay sau." },

      { type: "heading", text: "Say + lời nói" },
      { type: "paragraph", text: "Say quan tâm đến nội dung câu nói. Muốn thêm người nghe thì phải có to." },
      { type: "list", items: [
        "She said, \"I'm tired.\" → Cô ấy nói: \"Tôi mệt.\"",
        "He said that he was busy. → Anh ấy nói là anh ấy bận.",
        "What did you say to him? → Bạn đã nói gì với anh ấy?",
      ] },

      { type: "heading", text: "Tell + người nghe" },
      { type: "paragraph", text: "Tell gần nghĩa với \"kể\" và \"bảo\". Ngay sau tell thường là người nghe, không có to." },
      { type: "list", items: [
        "Tell me your name. → Cho mình biết tên bạn.",
        "She told us a funny story. → Cô ấy kể cho chúng tôi một chuyện vui.",
        "My mother told me to go home. → Mẹ bảo tôi về nhà.",
      ] },

      { type: "heading", text: "Speak + ngôn ngữ, hoặc nói trang trọng" },
      { type: "list", items: [
        "Do you speak English? → Bạn có nói tiếng Anh không?",
        "Can I speak to Mr Brown, please? → Cho tôi gặp ông Brown. (qua điện thoại)",
        "She spoke at the conference. → Cô ấy phát biểu tại hội nghị.",
      ] },

      { type: "heading", text: "Talk + to ai, about chuyện gì" },
      { type: "paragraph", text: "Talk là trò chuyện, thường có hai người trở lên và thân mật hơn speak." },
      { type: "list", items: [
        "We talked for hours. → Chúng tôi nói chuyện hàng giờ.",
        "I need to talk to you. → Tôi cần nói chuyện với bạn.",
        "They are talking about the film. → Họ đang nói về bộ phim.",
      ] },

      { type: "callout", emoji: "💡", text: "Nhớ nhanh: say something, tell someone, speak a language, talk to someone." },

      { type: "heading", text: "Cụm cố định" },
      { type: "vocab", word: "tell the truth", meaning: "nói thật", example: "Please tell the truth." },
      { type: "vocab", word: "tell a lie", meaning: "nói dối", example: "He never tells lies." },
      { type: "vocab", word: "say hello", meaning: "chào", example: "Say hello to your parents for me." },
      { type: "vocab", word: "speak up", meaning: "nói to lên", example: "Could you speak up, please? I can't hear you." },

      { type: "heading", text: "Lỗi hay gặp" },
      { type: "compare", leftLabel: "Chưa đúng", left: "She said me the answer.", rightLabel: "Đúng", right: "She told me the answer." },
      { type: "compare", leftLabel: "Chưa đúng", left: "I can talk three languages.", rightLabel: "Đúng", right: "I can speak three languages." },
      { type: "compare", leftLabel: "Chưa đúng", left: "He told that he was ill.", rightLabel: "Đúng", right: "He said that he was ill." },

      { type: "heading", text: "Tự kiểm tra" },
      { type: "list", items: [
        "Can you ___ me the time? → tell",
        "He ___ goodbye and left. → said",
        "How many languages do you ___? → speak",
        "Let's ___ about your plan. → talk",
      ] },
    ],
  },
  {
    slug: "goi-mon-nha-hang-bang-tieng-anh",
    title: "Gọi món ở nhà hàng bằng tiếng Anh: từ lúc vào cửa đến khi trả tiền",
    emoji: "🍽️",
    summary: "Các câu cần dùng theo đúng thứ tự một bữa ăn: đặt bàn, gọi món, báo dị ứng, gọi tính tiền. Có hội thoại mẫu để luyện nói.",
    tags: ["Giao tiếp", "Từ vựng"],
    date: "28/12/2026",
    content: [
      { type: "paragraph", text: "Đi ăn nhà hàng là tình huống dễ luyện nhất, vì nó luôn diễn ra theo cùng một thứ tự. Thuộc một hai câu cho mỗi bước là bạn tự lo được cả bữa." },

      { type: "heading", text: "Bước 1: Vào cửa" },
      { type: "vocab", word: "A table for two, please.", meaning: "Cho tôi một bàn hai người.", example: "Good evening. A table for two, please." },
      { type: "vocab", word: "I have a reservation.", meaning: "Tôi có đặt bàn trước.", example: "I have a reservation under the name Huy." },
      { type: "vocab", word: "Could we sit by the window?", meaning: "Chúng tôi ngồi cạnh cửa sổ được không?", example: "Could we sit by the window, please?" },

      { type: "heading", text: "Bước 2: Xem thực đơn" },
      { type: "vocab", word: "Could I see the menu, please?", meaning: "Cho tôi xem thực đơn.", example: "Could I see the menu, please?" },
      { type: "vocab", word: "What do you recommend?", meaning: "Anh/chị gợi ý món nào?", example: "It's my first time here. What do you recommend?" },
      { type: "vocab", word: "We need a few more minutes.", meaning: "Chúng tôi cần thêm vài phút.", example: "Sorry, we need a few more minutes." },

      { type: "heading", text: "Bước 3: Gọi món" },
      { type: "vocab", word: "I'd like the grilled fish, please.", meaning: "Cho tôi món cá nướng.", example: "I'd like the grilled fish and a salad, please." },
      { type: "vocab", word: "I'll have the same.", meaning: "Tôi lấy món giống vậy.", example: "That sounds good. I'll have the same." },
      { type: "compare", leftLabel: "Nghe cộc lốc", left: "I want a coffee.", rightLabel: "Lịch sự", right: "I'd like a coffee, please." },

      { type: "heading", text: "Bước 4: Dị ứng và yêu cầu riêng" },
      { type: "vocab", word: "I'm allergic to peanuts.", meaning: "Tôi bị dị ứng đậu phộng.", example: "I'm allergic to peanuts. Does this dish contain any?" },
      { type: "vocab", word: "I don't eat meat.", meaning: "Tôi không ăn thịt.", example: "I don't eat meat. Do you have any vegetarian dishes?" },
      { type: "vocab", word: "Could you make it less spicy?", meaning: "Làm bớt cay được không?", example: "Could you make it less spicy, please?" },
      { type: "callout", emoji: "⚠️", text: "Nếu bạn dị ứng nặng, hãy nói trước khi gọi món và hỏi lại lúc món được mang ra. Nên viết sẵn tên thứ bạn dị ứng ra giấy hoặc điện thoại để nhân viên đưa cho bếp." },

      { type: "heading", text: "Bước 5: Có vấn đề" },
      { type: "vocab", word: "Excuse me, I didn't order this.", meaning: "Xin lỗi, tôi không gọi món này.", example: "Excuse me, I didn't order this. I ordered the soup." },
      { type: "vocab", word: "This is a bit cold.", meaning: "Món này hơi nguội.", example: "This is a bit cold. Could you warm it up, please?" },

      { type: "heading", text: "Bước 6: Trả tiền" },
      { type: "vocab", word: "Could we have the bill, please?", meaning: "Cho chúng tôi tính tiền. (ở Mỹ thường nói check)", example: "Excuse me, could we have the bill, please?" },
      { type: "vocab", word: "Can I pay by card?", meaning: "Tôi trả bằng thẻ được không?", example: "Can I pay by card, or do you only take cash?" },
      { type: "vocab", word: "Can we pay separately?", meaning: "Chúng tôi trả riêng được không?", example: "Can we pay separately, please?" },

      { type: "heading", text: "Hội thoại mẫu" },
      { type: "list", items: [
        "Waiter: Are you ready to order?",
        "You: Yes. I'd like the chicken soup, please.",
        "Waiter: Anything to drink?",
        "You: Just water, please.",
        "Waiter: Of course. Anything else?",
        "You: No, that's all. Thank you.",
      ] },
      { type: "paragraph", text: "Đọc to đoạn này ba lần, mỗi lần đổi món ăn và đồ uống. Đến lần thứ ba bạn sẽ thấy câu bật ra mà không cần nghĩ." },
    ],
  },
  {
    slug: "thi-hien-tai-hoan-thanh",
    title: "Thì hiện tại hoàn thành: hiểu một lần, hết nhầm với quá khứ đơn",
    emoji: "🧭",
    summary: "Vì sao người Việt hay nhầm thì này, ba trường hợp dùng, cách chọn since hay for và mẹo phân biệt với quá khứ đơn.",
    tags: ["Ngữ pháp", "Mất gốc"],
    date: "28/12/2026",
    content: [
      { type: "paragraph", text: "I have lost my key và I lost my key dịch ra tiếng Việt gần như giống nhau: tôi làm mất chìa khoá. Vì vậy nhiều người thấy thì hiện tại hoàn thành mơ hồ. Thật ra nó chỉ trả lời một câu hỏi: chuyện đã qua đó liên quan gì đến bây giờ?" },
      { type: "callout", emoji: "💡", text: "Quá khứ đơn nói chuyện xảy ra KHI NÀO. Hiện tại hoàn thành nói chuyện đó ảnh hưởng gì đến HIỆN TẠI." },

      { type: "heading", text: "Công thức" },
      { type: "list", items: [
        "Khẳng định: I/you/we/they + have + V3. He/she/it + has + V3.",
        "Phủ định: haven't hoặc hasn't + V3.",
        "Câu hỏi: Have/Has + chủ ngữ + V3?",
      ] },

      { type: "heading", text: "Trường hợp 1: Vừa xảy ra, còn kết quả" },
      { type: "list", items: [
        "I have lost my key. → Giờ tôi không vào nhà được.",
        "She has just left. → Cô ấy vừa đi, giờ không có ở đây.",
        "We have already eaten. → Chúng tôi ăn rồi, giờ không đói.",
      ] },

      { type: "heading", text: "Trường hợp 2: Trải nghiệm, không nói khi nào" },
      { type: "list", items: [
        "Have you ever eaten sushi? → Bạn ăn sushi bao giờ chưa?",
        "I have been to Hue three times. → Tôi đã đến Huế ba lần.",
        "He has never seen snow. → Anh ấy chưa từng thấy tuyết.",
      ] },

      { type: "heading", text: "Trường hợp 3: Bắt đầu trong quá khứ, còn tiếp tục" },
      { type: "list", items: [
        "I have lived here for five years. → Tôi sống ở đây năm năm rồi, giờ vẫn sống.",
        "She has worked here since 2020. → Cô ấy làm ở đây từ năm 2020.",
      ] },
      { type: "compare", leftLabel: "for + khoảng thời gian", left: "for two weeks, for ten years, for a long time", rightLabel: "since + mốc bắt đầu", right: "since Monday, since 2020, since I was a child" },

      { type: "heading", text: "Phân biệt với quá khứ đơn" },
      { type: "paragraph", text: "Có mốc thời gian đã kết thúc như yesterday, last week, in 2019, two days ago thì luôn dùng quá khứ đơn." },
      { type: "compare", leftLabel: "Chưa đúng", left: "I have seen him yesterday.", rightLabel: "Đúng", right: "I saw him yesterday." },
      { type: "compare", leftLabel: "Chưa đúng", left: "I live here since 2020.", rightLabel: "Đúng", right: "I have lived here since 2020." },
      { type: "compare", leftLabel: "Chưa đúng", left: "When have you arrived?", rightLabel: "Đúng", right: "When did you arrive?" },
      { type: "paragraph", text: "Trong hội thoại, hai thì này hay đi cùng nhau: mở đầu bằng hiện tại hoàn thành, rồi hỏi chi tiết bằng quá khứ đơn." },
      { type: "list", items: [
        "A: Have you ever been to Da Lat?",
        "B: Yes, I have.",
        "A: When did you go?",
        "B: I went last summer.",
      ] },

      { type: "heading", text: "Tự kiểm tra" },
      { type: "list", items: [
        "She ___ (finish) her homework an hour ago. → finished",
        "I ___ (not see) this film yet. → haven't seen",
        "They ___ (be) married for ten years. → have been",
        "We ___ (buy) this car in 2022. → bought",
        "He has worked here ___ January. → since",
      ] },
      { type: "quote", text: "Có thời điểm đã qua thì dùng quá khứ đơn. Không có, mà còn dính đến bây giờ, thì dùng hiện tại hoàn thành." },
    ],
  },
];
