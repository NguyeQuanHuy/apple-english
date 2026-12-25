import type { Lesson } from "./beginner-lessons";

export const EXTRA_LESSONS: Lesson[] = [
  {
    id: "b-11",
    unit: 6,
    order: 1,
    level: "A1",
    xpReward: 30,
    title: "So sánh hơn — Comparative",
    subtitle: "Bigger, faster, more beautiful...",
    steps: [
      { kind: "intro", title: "So sánh trong tiếng Anh", body: "Khi muốn nói A hơn B, ta thêm -er vào tính từ ngắn hoặc đặt more trước tính từ dài, rồi nối bằng than. Ví dụ: tall → taller, beautiful → more beautiful." },
      { kind: "vocab", items: [
        { en: "taller", vi: "cao hơn", example: "He is taller than me.", exampleVi: "Anh ấy cao hơn tôi." },
        { en: "faster", vi: "nhanh hơn", example: "Cars are faster than bicycles.", exampleVi: "Xe hơi nhanh hơn xe đạp." },
        { en: "more expensive", vi: "đắt hơn", example: "Gold is more expensive than silver.", exampleVi: "Vàng đắt hơn bạc." },
        { en: "better", vi: "tốt hơn", example: "This is better than that.", exampleVi: "Cái này tốt hơn cái kia." },
        { en: "worse", vi: "tệ hơn", example: "My English is worse than yours.", exampleVi: "Tiếng Anh của tôi tệ hơn của bạn." },
      ]},
      { kind: "grammar", title: "Quy tắc so sánh hơn", explanation: "• Tính từ 1 âm tiết: thêm -er (tall → taller). Tận cùng một nguyên âm + một phụ âm thì gấp đôi phụ âm (big → bigger, hot → hotter).\n• Tính từ 2 âm tiết tận cùng -y: đổi y thành -ier (happy → happier, easy → easier).\n• Phần lớn tính từ dài còn lại: more + tính từ (more modern, more beautiful).\n• Bất quy tắc: good → better, bad → worse, far → farther/further.", examples: [
        { en: "She is smarter than her brother.", vi: "Cô ấy thông minh hơn anh trai." },
        { en: "This phone is more modern than that one.", vi: "Điện thoại này hiện đại hơn cái kia." },
      ]},
      { kind: "grammar", title: "Lỗi hay gặp khi so sánh", explanation: "✗ She is more taller than me.\n✓ She is taller than me.\nĐã có -er thì không thêm more.\n\n✗ My house is bigger your house.\n✓ My house is bigger than your house.\nTiếng Việt nói \"to hơn nhà bạn\", tiếng Anh bắt buộc có than.\n\nMuốn nói \"hơn nhiều\", đặt much trước: much bigger, much more expensive. Không dùng very.", examples: [
        { en: "Today is much hotter than yesterday.", vi: "Hôm nay nóng hơn hôm qua nhiều." },
        { en: "Buses are cheaper than taxis.", vi: "Xe buýt rẻ hơn taxi." },
      ]},
      { kind: "fill-blank", items: [
        { sentence: "My bag is ___ than yours. (heavy)", answer: "heavier", vi: "Túi của tôi nặng hơn túi của bạn.", hint: "(đổi y thành -ier)" },
        { sentence: "Hanoi is ___ than Hoi An. (big)", answer: "bigger", vi: "Hà Nội lớn hơn Hội An.", hint: "(gấp đôi g)" },
        { sentence: "English is easier ___ Chinese for me.", answer: "than", vi: "Với tôi tiếng Anh dễ hơn tiếng Trung.", hint: "(từ nối khi so sánh)" },
      ]},
      { kind: "sentence-builder", puzzles: [
        { target: "Your phone is newer than mine.", pieces: ["Your", "phone", "is", "newer", "than", "mine."], vi: "Điện thoại của bạn mới hơn của tôi." },
        { target: "This exercise is more difficult than that one.", pieces: ["This", "exercise", "is", "more", "difficult", "than", "that", "one."], vi: "Bài tập này khó hơn bài kia." },
      ]},
      { kind: "pronounce", items: [
        { text: "bigger than", vi: "to hơn", tip: "than trong câu đọc nhẹ, gần như /ðən/, không nhấn." },
        { text: "The train is faster than the bus.", vi: "Tàu nhanh hơn xe buýt.", tip: "Nhấn vào faster và bus." },
      ]},
      { kind: "quiz", questions: [
        { prompt: "He is ___ than me. (tall)", options: ["more tall", "taller", "tallest", "tall"], correctIndex: 1 },
        { prompt: "This bag is ___ than that one. (expensive)", options: ["expensiver", "more expensive", "most expensive", "expensivest"], correctIndex: 1 },
        { prompt: "So sánh hơn của 'good' là?", options: ["gooder", "more good", "better", "best"], correctIndex: 2 },
        { prompt: "Câu nào đúng?", options: ["He is more older than me.", "He is older than me.", "He is older me.", "He is the older than me."], correctIndex: 1, explain: "Older đã là so sánh hơn, không thêm more, và phải có than." },
        { prompt: "This hotel is ___ more expensive.", options: ["very", "much", "too", "so"], correctIndex: 1, explain: "Nhấn mạnh so sánh hơn dùng much, không dùng very." },
      ]},
    ],
  },
  {
    id: "b-12",
    unit: 6,
    order: 2,
    level: "A1",
    xpReward: 30,
    title: "So sánh nhất — Superlative",
    subtitle: "The biggest, the best, the most...",
    steps: [
      { kind: "intro", title: "So sánh nhất", body: "Khi muốn nói A là nhất trong một nhóm, ta dùng the + tính từ + est, hoặc the most + tính từ." },
      { kind: "vocab", items: [
        { en: "the tallest", vi: "cao nhất", example: "She is the tallest in class.", exampleVi: "Cô ấy cao nhất lớp." },
        { en: "the fastest", vi: "nhanh nhất", example: "He is the fastest runner.", exampleVi: "Anh ấy là người chạy nhanh nhất." },
        { en: "the most beautiful", vi: "đẹp nhất", example: "This is the most beautiful city.", exampleVi: "Đây là thành phố đẹp nhất." },
        { en: "the best", vi: "tốt nhất", example: "She is the best student.", exampleVi: "Cô ấy là học sinh giỏi nhất." },
        { en: "the worst", vi: "tệ nhất", example: "This is the worst day ever.", exampleVi: "Đây là ngày tệ nhất từ trước đến nay." },
      ]},
      { kind: "grammar", title: "Cách tạo so sánh nhất", explanation: "• Tính từ ngắn: the + -est (tall → the tallest, big → the biggest, happy → the happiest).\n• Tính từ dài: the most + tính từ (the most expensive).\n• Bất quy tắc: good → the best, bad → the worst, far → the farthest.\n\nSau so sánh nhất, dùng in với nơi chốn hoặc nhóm (in the world, in my class) và of với số nhiều (of the three).\n\n✗ She is most beautiful girl in the class.\n✓ She is the most beautiful girl in the class.", examples: [
        { en: "It is the oldest house in the village.", vi: "Đó là ngôi nhà cổ nhất làng." },
        { en: "This is the best coffee in town.", vi: "Đây là cà phê ngon nhất phố." },
      ]},
      { kind: "fill-blank", items: [
        { sentence: "This is the ___ room in the hotel. (cheap)", answer: "cheapest", vi: "Đây là phòng rẻ nhất khách sạn.", hint: "(thêm -est)" },
        { sentence: "February is the ___ month. (short)", answer: "shortest", vi: "Tháng Hai là tháng ngắn nhất.", hint: "(thêm -est)" },
        { sentence: "It was the ___ film of the year. (bad)", answer: "worst", vi: "Đó là bộ phim tệ nhất năm.", hint: "(bất quy tắc)" },
        { sentence: "He is the ___ famous singer in Vietnam.", answer: "most", vi: "Anh ấy là ca sĩ nổi tiếng nhất Việt Nam.", hint: "(tính từ dài)" },
      ]},
      { kind: "sentence-builder", puzzles: [
        { target: "Summer is the hottest season of the year.", pieces: ["Summer", "is", "the", "hottest", "season", "of", "the", "year."], vi: "Mùa hè là mùa nóng nhất trong năm." },
        { target: "Who is the youngest person in your family?", pieces: ["Who", "is", "the", "youngest", "person", "in", "your", "family?"], vi: "Ai là người trẻ nhất nhà bạn?" },
      ]},
      { kind: "pronounce", items: [
        { text: "the tallest", vi: "cao nhất", tip: "Đọc rõ cụm /st/ ở cuối: tall-est." },
        { text: "It's the best restaurant in town.", vi: "Đó là nhà hàng ngon nhất phố.", tip: "best kết thúc bằng /st/, đừng nuốt mất âm t." },
      ]},
      { kind: "quiz", questions: [
        { prompt: "Mount Everest is ___ mountain. (high)", options: ["higher", "the highest", "most high", "the most high"], correctIndex: 1 },
        { prompt: "She is ___ student in class. (good)", options: ["the goodest", "the most good", "the best", "better"], correctIndex: 2 },
        { prompt: "Câu nào đúng?", options: ["He is tallest in class.", "He is the most tall in class.", "He is the tallest in class.", "He is the taller in class."], correctIndex: 2, explain: "So sánh nhất của tính từ ngắn: the + -est." },
        { prompt: "Lan is the youngest ___ the three sisters.", options: ["in", "of", "than", "at"], correctIndex: 1, explain: "Of đi với một nhóm số nhiều; in đi với nơi chốn hoặc tập thể." },
      ]},
    ],
  },
  {
    id: "b-13",
    unit: 7,
    order: 1,
    level: "A1",
    xpReward: 35,
    title: "Hiện tại tiếp diễn — Present Continuous",
    subtitle: "I am eating. She is working.",
    steps: [
      { kind: "intro", title: "Đang làm gì lúc này?", body: "Present Continuous dùng để nói về việc đang xảy ra ngay lúc nói. Công thức: am/is/are + V-ing." },
      { kind: "grammar", title: "Công thức Present Continuous", explanation: "I am + V-ing. He/She/It is + V-ing. We/You/They are + V-ing. \n\nCách thêm -ing:\n• Bình thường: work → working.\n• Tận cùng -e câm: bỏ e (make → making, write → writing).\n• Một nguyên âm + một phụ âm: gấp đôi phụ âm (run → running, sit → sitting).\n\nPhủ định thêm not sau am/is/are. Câu hỏi đảo am/is/are lên đầu: Are you working?", examples: [
        { en: "I am studying English now.", vi: "Tôi đang học tiếng Anh." },
        { en: "She is cooking dinner.", vi: "Cô ấy đang nấu cơm tối." },
        { en: "They are playing football.", vi: "Họ đang đá bóng." },
      ]},
      { kind: "fill-blank", items: [
        { sentence: "I ___ TV right now. (watch)", answer: "am watching", vi: "Tôi đang xem TV.", hint: "(am + watching)" },
        { sentence: "She ___ to music. (listen)", answer: "is listening", vi: "Cô ấy đang nghe nhạc.", hint: "(is + listening)" },
        { sentence: "They ___ in the park. (run)", answer: "are running", vi: "Họ đang chạy trong công viên.", hint: "(are + running)" },
      ]},
      { kind: "grammar", title: "Tiếp diễn hay hiện tại đơn?", explanation: "Việc lặp lại, thói quen → hiện tại đơn: I drink coffee every day.\nViệc đang diễn ra → tiếp diễn: I am drinking coffee now.\n\nMột số động từ chỉ trạng thái thường không dùng -ing: know, like, want, need, understand, believe.\n✗ I am wanting a coffee.\n✓ I want a coffee.\n\nLỗi người Việt hay mắc nhất là quên am/is/are:\n✗ She cooking.\n✓ She is cooking.", examples: [
        { en: "I usually walk to work, but today I am taking the bus.", vi: "Tôi thường đi bộ đi làm, nhưng hôm nay tôi đi xe buýt." },
        { en: "What are you doing?", vi: "Bạn đang làm gì đấy?" },
      ]},
      { kind: "sentence-builder", puzzles: [
        { target: "What are you doing now?", pieces: ["What", "are", "you", "doing", "now?"], vi: "Bây giờ bạn đang làm gì?" },
        { target: "He is not sleeping.", pieces: ["He", "is", "not", "sleeping."], vi: "Anh ấy không ngủ." },
        { target: "We are waiting for the bus.", pieces: ["We", "are", "waiting", "for", "the", "bus."], vi: "Chúng tôi đang đợi xe buýt." },
      ]},
      { kind: "pronounce", items: [
        { text: "I'm working.", vi: "Tôi đang làm việc.", tip: "-ing đọc là /ɪŋ/, không thêm âm g ở cuối." },
        { text: "She's reading a book.", vi: "Cô ấy đang đọc sách.", tip: "Nối liền: reading-a-book." },
      ]},
      { kind: "quiz", questions: [
        { prompt: "I ___ dinner now. (cook)", options: ["cook", "am cooking", "is cooking", "are cooking"], correctIndex: 1 },
        { prompt: "She ___ a book. (read)", options: ["read", "reads", "is reading", "are reading"], correctIndex: 2 },
        { prompt: "They ___ football. (play)", options: ["play", "plays", "is playing", "are playing"], correctIndex: 3 },
        { prompt: "She usually ___ tea, but today she ___ coffee.", options: ["drinks / is drinking", "is drinking / drinks", "drink / drinking", "drinks / drinks"], correctIndex: 0, explain: "Usually là thói quen → hiện tại đơn. Today… là việc tạm thời lúc này → tiếp diễn." },
        { prompt: "Câu nào đúng?", options: ["I am knowing the answer.", "I know the answer.", "I knowing the answer.", "I am know the answer."], correctIndex: 1, explain: "Know là động từ trạng thái, không dùng ở thì tiếp diễn." },
      ]},
    ],
  },
  {
    id: "b-14",
    unit: 7,
    order: 2,
    level: "A1",
    xpReward: 30,
    title: "Thì tương lai đơn — Will",
    subtitle: "Quyết định tức thì và dự đoán",
    steps: [
      { kind: "intro", title: "Nói về tương lai với Will", body: "Will dùng khi quyết định ngay lúc nói, khi dự đoán, hoặc khi hứa hẹn. Công thức: will + động từ nguyên mẫu.\n\nViệc đã lên kế hoạch từ trước thì dùng be going to: I'm going to visit Hue next month." },
      { kind: "vocab", items: [
        { en: "I will call you.", vi: "Tôi sẽ gọi cho bạn.", example: "I will call you tonight.", exampleVi: "Tôi sẽ gọi cho bạn tối nay." },
        { en: "It will rain.", vi: "Trời sẽ mưa.", example: "I think it will rain tomorrow.", exampleVi: "Tôi nghĩ ngày mai trời sẽ mưa." },
        { en: "I won't", vi: "Tôi sẽ không", example: "I won't be late.", exampleVi: "Tôi sẽ không đến muộn." },
        { en: "Will you?", vi: "Bạn có... không?", example: "Will you help me?", exampleVi: "Bạn có giúp tôi không?" },
      ]},
      { kind: "grammar", title: "Dùng will cho đúng", explanation: "Sau will luôn là động từ nguyên mẫu, cho mọi chủ ngữ.\n✗ She will goes. / She will to go.\n✓ She will go.\n\nSau when, if, before, after dùng hiện tại đơn, không dùng will:\n✗ I will call you when I will arrive.\n✓ I will call you when I arrive.\n\nNgười bản xứ thường nói tắt: I'll, you'll, she'll, won't.", examples: [
        { en: "I'll have the chicken, please.", vi: "Cho tôi món gà nhé. (quyết định ngay lúc gọi món)" },
        { en: "Don't worry, I won't tell anyone.", vi: "Đừng lo, tôi sẽ không kể với ai." },
      ]},
      { kind: "fill-blank", items: [
        { sentence: "The phone is ringing. I ___ answer it.", answer: "will", vi: "Điện thoại reo kìa. Để tôi nghe.", hint: "(quyết định ngay lúc nói)", alts: ["'ll"] },
        { sentence: "She ___ be late. She's always on time.", answer: "won't", vi: "Cô ấy sẽ không đến trễ đâu. Cô ấy luôn đúng giờ.", hint: "(will not viết tắt)", alts: ["will not"] },
        { sentence: "I will text you when I ___ home. (get)", answer: "get", vi: "Tôi sẽ nhắn bạn khi về đến nhà.", hint: "(sau when dùng hiện tại đơn)" },
      ]},
      { kind: "sentence-builder", puzzles: [
        { target: "I will help you with your homework.", pieces: ["I", "will", "help", "you", "with", "your", "homework."], vi: "Tôi sẽ giúp bạn làm bài tập." },
        { target: "Will you be at home tonight?", pieces: ["Will", "you", "be", "at", "home", "tonight?"], vi: "Tối nay bạn có ở nhà không?" },
      ]},
      { kind: "pronounce", items: [
        { text: "I'll call you.", vi: "Tôi sẽ gọi bạn.", tip: "I'll đọc gần giống aisle /aɪl/, một âm tiết." },
        { text: "I won't be late.", vi: "Tôi sẽ không trễ.", tip: "won't đọc là /woʊnt/, khác want /wɑːnt/." },
      ]},
      { kind: "quiz", questions: [
        { prompt: "I ___ help you tomorrow.", options: ["am", "was", "will", "have"], correctIndex: 2 },
        { prompt: "'Will not' viết tắt là?", options: ["willn't", "won't", "will't", "wont"], correctIndex: 1 },
        { prompt: "Dùng will khi nào?", options: ["Kể chuyện quá khứ", "Quyết định tức thì", "Mô tả hiện tại", "Hành động đã hoàn thành"], correctIndex: 1 },
        { prompt: "She ___ to the party tomorrow.", options: ["will comes", "will come", "will to come", "will coming"], correctIndex: 1, explain: "Will + động từ nguyên mẫu, không thêm -s, to hay -ing." },
        { prompt: "I'll tell him when I ___ him.", options: ["will see", "saw", "see", "seeing"], correctIndex: 2, explain: "Sau when nói về tương lai vẫn dùng hiện tại đơn." },
      ]},
    ],
  },
  {
    id: "b-15",
    unit: 8,
    order: 1,
    level: "A1",
    xpReward: 35,
    title: "Động từ khuyết thiếu — Can, Could, Should",
    subtitle: "Khả năng, phép lịch sự, lời khuyên",
    steps: [
      { kind: "intro", title: "Động từ khuyết thiếu", body: "Can = có thể (khả năng ở hiện tại). Could = có thể (lịch sự hơn, hoặc khả năng trong quá khứ). Should = nên (lời khuyên). Sau cả ba đều là động từ nguyên mẫu." },
      { kind: "grammar", title: "Can / Could / Should", explanation: "Can: I can swim. Could: I could swim when I was 5. Should: You should study more. Phủ định: cannot (can't), could not (couldn't), should not (shouldn't).", examples: [
        { en: "Can you speak English?", vi: "Bạn có thể nói tiếng Anh không?" },
        { en: "You should sleep early.", vi: "Bạn nên ngủ sớm." },
        { en: "I could not come yesterday.", vi: "Hôm qua tôi không thể đến." },
      ]},
      { kind: "grammar", title: "Ba quy tắc cần nhớ", explanation: "1. Không thêm -s: He can swim (không phải He cans swim).\n2. Không thêm to: You should go (không phải You should to go).\n3. Câu hỏi thì đảo lên đầu, không mượn do: Can you help me? (không phải Do you can help me?)\n\nMức lịch sự khi nhờ vả tăng dần: Can you…? → Could you…? → Could you please…?", examples: [
        { en: "Could you please repeat that?", vi: "Bạn làm ơn nhắc lại được không?" },
        { en: "You shouldn't drive when you are tired.", vi: "Bạn không nên lái xe khi mệt." },
      ]},
      { kind: "fill-blank", items: [
        { sentence: "___ you please open the window?", answer: "Could", vi: "Bạn làm ơn mở cửa sổ được không?", hint: "(lịch sự hơn can)", alts: ["Can", "Would", "Will"] },
        { sentence: "My sister can ___ three languages. (speak)", answer: "speak", vi: "Chị tôi nói được ba thứ tiếng.", hint: "(động từ nguyên mẫu)" },
        { sentence: "You look tired. You ___ rest.", answer: "should", vi: "Trông bạn mệt. Bạn nên nghỉ ngơi.", hint: "(lời khuyên)" },
      ]},
      { kind: "sentence-builder", puzzles: [
        { target: "Could you speak more slowly, please?", pieces: ["Could", "you", "speak", "more", "slowly,", "please?"], vi: "Bạn nói chậm hơn được không?" },
        { target: "You should not eat too much sugar.", pieces: ["You", "should", "not", "eat", "too", "much", "sugar."], vi: "Bạn không nên ăn quá nhiều đường." },
      ]},
      { kind: "pronounce", items: [
        { text: "I can swim.", vi: "Tôi biết bơi.", tip: "can trong câu khẳng định đọc lướt: /kən/." },
        { text: "I can't swim.", vi: "Tôi không biết bơi.", tip: "can't được nhấn và đọc rõ: /kænt/. Nghe độ nhấn để phân biệt." },
      ]},
      { kind: "quiz", questions: [
        { prompt: "I ___ swim very well.", options: ["can", "am", "have", "do"], correctIndex: 0 },
        { prompt: "Lời khuyên: You ___ eat more vegetables.", options: ["can", "could", "should", "will"], correctIndex: 2 },
        { prompt: "'Cannot' viết tắt là?", options: ["cant", "can't", "cant'", "ca'nt"], correctIndex: 1 },
        { prompt: "Câu nào đúng?", options: ["Do you can help me?", "Can you help me?", "Can you to help me?", "You can help me do?"], correctIndex: 1, explain: "Can tự đảo lên đầu câu, không cần do." },
        { prompt: "Câu nhờ nào lịch sự nhất?", options: ["Open the door.", "Can you open the door?", "Could you open the door, please?", "You should open the door."], correctIndex: 2, explain: "Could + please là cách nhờ lịch sự, dùng được với người lạ và cấp trên." },
      ]},
    ],
  },
  {
    id: "b-16",
    unit: 8,
    order: 2,
    level: "A2",
    xpReward: 35,
    title: "Must & Have to",
    subtitle: "Bắt buộc và cần thiết",
    steps: [
      { kind: "intro", title: "Diễn đạt sự bắt buộc", body: "Must và have to đều có nghĩa là 'phải'. Must: bắt buộc do chính mình thấy cần, hoặc do quy định. Have to: do hoàn cảnh bên ngoài bắt buộc." },
      { kind: "vocab", items: [
        { en: "must", vi: "phải (bắt buộc)", example: "You must wear a seatbelt.", exampleVi: "Bạn phải thắt dây an toàn." },
        { en: "have to", vi: "phải (do hoàn cảnh)", example: "I have to work on weekends.", exampleVi: "Tôi phải làm việc cuối tuần." },
        { en: "must not", vi: "không được phép", example: "You must not smoke here.", exampleVi: "Bạn không được hút thuốc ở đây." },
        { en: "do not have to", vi: "không cần thiết", example: "You don't have to come.", exampleVi: "Bạn không cần phải đến." },
      ]},
      { kind: "grammar", title: "Mustn't và don't have to khác nhau xa", explanation: "You mustn't tell him = Bạn không được nói với anh ấy (cấm).\nYou don't have to tell him = Bạn không cần nói với anh ấy (tuỳ bạn).\n\nHave to thay đổi theo chủ ngữ và thì, must thì không:\n• She has to work today.\n• I had to wait an hour yesterday. (quá khứ của must cũng dùng had to)\n• Do you have to go now?", examples: [
        { en: "We had to cancel the trip.", vi: "Chúng tôi đã phải huỷ chuyến đi." },
        { en: "You don't have to pay. It's free.", vi: "Bạn không cần trả tiền. Miễn phí mà." },
      ]},
      { kind: "fill-blank", items: [
        { sentence: "She ___ to get up at five every day.", answer: "has", vi: "Ngày nào cô ấy cũng phải dậy lúc năm giờ.", hint: "(have to chia theo she)" },
        { sentence: "Yesterday I ___ to work late.", answer: "had", vi: "Hôm qua tôi phải làm muộn.", hint: "(quá khứ)" },
        { sentence: "Tomorrow is a holiday, so you ___ have to go to school.", answer: "don't", vi: "Mai là ngày lễ nên con không cần đi học.", hint: "(không cần)", alts: ["do not"] },
      ]},
      { kind: "sentence-builder", puzzles: [
        { target: "You must not use your phone here.", pieces: ["You", "must", "not", "use", "your", "phone", "here."], vi: "Bạn không được dùng điện thoại ở đây." },
        { target: "Do I have to sign this form?", pieces: ["Do", "I", "have", "to", "sign", "this", "form?"], vi: "Tôi có phải ký tờ đơn này không?" },
      ]},
      { kind: "pronounce", items: [
        { text: "I have to go.", vi: "Tôi phải đi.", tip: "have to nói nhanh đọc thành /ˈhæftə/." },
        { text: "You mustn't smoke here.", vi: "Bạn không được hút thuốc ở đây.", tip: "Chữ t đầu trong mustn't câm: /ˈmʌsnt/." },
      ]},
      { kind: "quiz", questions: [
        { prompt: "Quy định của trường: Students ___ wear uniforms.", options: ["can", "must", "should not", "could"], correctIndex: 1 },
        { prompt: "'Must not' có nghĩa là?", options: ["Không cần", "Không được phép", "Không nên", "Có thể không"], correctIndex: 1 },
        { prompt: "'I don't have to go.' nghĩa là?", options: ["Tôi không được đi", "Tôi không cần phải đi", "Tôi không thể đi", "Tôi phải đi"], correctIndex: 1 },
        { prompt: "It's free. You ___ pay.", options: ["mustn't", "don't have to", "must", "have to"], correctIndex: 1, explain: "Miễn phí nên không cần trả. Mustn't sẽ thành \"không được trả\"." },
        { prompt: "Last night I ___ wait for two hours.", options: ["must", "have to", "had to", "has to"], correctIndex: 2, explain: "Must không có dạng quá khứ cho sự bắt buộc, phải dùng had to." },
      ]},
    ],
  },
  {
    id: "b-17",
    unit: 9,
    order: 1,
    level: "A2",
    xpReward: 40,
    title: "Hiện tại hoàn thành — Present Perfect",
    subtitle: "Have you ever...? I have just...",
    steps: [
      { kind: "intro", title: "Hiện tại hoàn thành", body: "Present Perfect dùng khi hành động xảy ra trong quá khứ nhưng còn liên quan đến hiện tại. Công thức: have/has + quá khứ phân từ (V3)." },
      { kind: "grammar", title: "Công thức Present Perfect", explanation: "I/We/You/They + have + V3. He/She/It + has + V3. Hay đi với: just, already, yet, ever, never. \n\nĐộng từ có quy tắc: thêm -ed. Bất quy tắc: go → gone, eat → eaten, see → seen, be → been.\n\nBeen hay gone? She has been to Japan = đã từng đến và đã về. She has gone to Japan = đã đi, giờ vẫn ở đó.", examples: [
        { en: "I have just eaten lunch.", vi: "Tôi vừa ăn trưa xong." },
        { en: "She has never been to Japan.", vi: "Cô ấy chưa bao giờ đến Nhật." },
        { en: "Have you ever tried sushi?", vi: "Bạn đã bao giờ ăn sushi chưa?" },
      ]},
      { kind: "grammar", title: "Hiện tại hoàn thành hay quá khứ đơn?", explanation: "Có mốc thời gian đã kết thúc (yesterday, last week, in 2020, ago) → quá khứ đơn.\nKhông nói rõ khi nào, hoặc còn kéo dài đến giờ → hiện tại hoàn thành.\n\n✗ I have seen him yesterday.\n✓ I saw him yesterday.\n\nFor + khoảng thời gian: for three years (được ba năm).\nSince + mốc bắt đầu: since 2023 (từ năm 2023).", examples: [
        { en: "I have lived here for three years.", vi: "Tôi sống ở đây được ba năm rồi (và vẫn đang sống)." },
        { en: "I have worked here since May.", vi: "Tôi làm ở đây từ tháng Năm." },
      ]},
      { kind: "fill-blank", items: [
        { sentence: "She has lived in Hue ___ 2019.", answer: "since", vi: "Cô ấy sống ở Huế từ năm 2019.", hint: "(mốc bắt đầu)" },
        { sentence: "I have known him ___ ten years.", answer: "for", vi: "Tôi quen anh ấy mười năm rồi.", hint: "(khoảng thời gian)" },
        { sentence: "Have you finished your homework ___?", answer: "yet", vi: "Con làm xong bài tập chưa?", hint: "(chưa, cuối câu hỏi)" },
        { sentence: "They have already ___ dinner. (eat)", answer: "eaten", vi: "Họ ăn tối rồi.", hint: "(V3 của eat)" },
      ]},
      { kind: "sentence-builder", puzzles: [
        { target: "I have never been to London.", pieces: ["I", "have", "never", "been", "to", "London."], vi: "Tôi chưa bao giờ đến London." },
        { target: "How long have you studied English?", pieces: ["How", "long", "have", "you", "studied", "English?"], vi: "Bạn học tiếng Anh bao lâu rồi?" },
      ]},
      { kind: "pronounce", items: [
        { text: "I've been there.", vi: "Tôi từng đến đó rồi.", tip: "I've đọc /aɪv/, chạm răng trên vào môi dưới để có âm v." },
        { text: "Have you ever tried it?", vi: "Bạn đã thử bao giờ chưa?", tip: "Nối have-you-ever, lên giọng ở cuối." },
      ]},
      { kind: "quiz", questions: [
        { prompt: "I ___ just finished my homework.", options: ["have", "has", "had", "am"], correctIndex: 0 },
        { prompt: "She ___ never eaten pizza.", options: ["have", "has", "had", "is"], correctIndex: 1 },
        { prompt: "Have you ever ___ sushi? (eat)", options: ["eat", "ate", "eaten", "eating"], correctIndex: 2, explain: "Sau have dùng V3: eat – ate – eaten. Ate là quá khứ đơn (V2)." },
        { prompt: "I ___ that film last week.", options: ["have seen", "saw", "seen", "has seen"], correctIndex: 1, explain: "Last week là thời điểm đã kết thúc → quá khứ đơn." },
        { prompt: "We have been friends ___ we were six.", options: ["for", "since", "from", "ago"], correctIndex: 1, explain: "Since + mốc bắt đầu, ở đây là \"khi chúng tôi sáu tuổi\"." },
      ]},
    ],
  },
  {
    id: "b-18",
    unit: 9,
    order: 2,
    level: "A2",
    xpReward: 35,
    title: "Câu bị động — Passive Voice",
    subtitle: "The letter was written by him.",
    steps: [
      { kind: "intro", title: "Câu bị động là gì?", body: "Câu bị động dùng khi hành động quan trọng hơn người làm. Công thức: am/is/are + V3 (hiện tại) hoặc was/were + V3 (quá khứ)." },
      { kind: "grammar", title: "Bị động hiện tại và quá khứ", explanation: "Chủ động: The chef cooks the food. Bị động: The food is cooked by the chef. Bị động quá khứ: The food was cooked by the chef.", examples: [
        { en: "English is spoken worldwide.", vi: "Tiếng Anh được nói trên toàn thế giới." },
        { en: "The letter was written yesterday.", vi: "Bức thư được viết hôm qua." },
        { en: "Mistakes were made.", vi: "Đã có những sai lầm xảy ra." },
      ]},
      { kind: "grammar", title: "Đổi từ chủ động sang bị động", explanation: "1. Đưa tân ngữ lên làm chủ ngữ mới.\n2. Chia be theo thì của câu gốc và theo chủ ngữ mới.\n3. Động từ chính chuyển sang V3.\n4. Thêm by + người làm nếu cần. Không biết hoặc không quan trọng thì bỏ.\n\nThey built the bridge in 1902. → The bridge was built in 1902.\n\n✗ The car was stole.\n✓ The car was stolen. (V3, không phải V2)", examples: [
        { en: "My bike was stolen last night.", vi: "Xe đạp của tôi bị lấy trộm tối qua." },
        { en: "These shoes are made in Vietnam.", vi: "Đôi giày này được sản xuất tại Việt Nam." },
      ]},
      { kind: "fill-blank", items: [
        { sentence: "This house ___ built in 1990.", answer: "was", vi: "Ngôi nhà này được xây năm 1990.", hint: "(quá khứ, số ít)" },
        { sentence: "The rooms are ___ every day. (clean)", answer: "cleaned", vi: "Các phòng được dọn mỗi ngày.", hint: "(V3)" },
        { sentence: "The song was written ___ Trinh Cong Son.", answer: "by", vi: "Bài hát được viết bởi Trịnh Công Sơn.", hint: "(bởi)" },
      ]},
      { kind: "sentence-builder", puzzles: [
        { target: "The meeting was cancelled this morning.", pieces: ["The", "meeting", "was", "cancelled", "this", "morning."], vi: "Cuộc họp bị huỷ sáng nay." },
        { target: "Rice is grown in many countries.", pieces: ["Rice", "is", "grown", "in", "many", "countries."], vi: "Lúa được trồng ở nhiều nước." },
      ]},
      { kind: "pronounce", items: [
        { text: "It was made in Vietnam.", vi: "Nó được sản xuất tại Việt Nam.", tip: "Nối made-in: /meɪdɪn/." },
        { text: "The room is cleaned every day.", vi: "Phòng được dọn mỗi ngày.", tip: "cleaned đọc là /kliːnd/, một âm tiết, không đọc \"clean-ed\"." },
      ]},
      { kind: "quiz", questions: [
        { prompt: "The cake ___ by my mother. (make - quá khứ)", options: ["make", "makes", "was made", "is made"], correctIndex: 2 },
        { prompt: "English ___ in many countries. (speak - hiện tại)", options: ["speak", "spoke", "is spoken", "was spoken"], correctIndex: 2 },
        { prompt: "The windows ___ yesterday.", options: ["was cleaned", "were cleaned", "are cleaned", "cleaned"], correctIndex: 1, explain: "Windows số nhiều và yesterday là quá khứ → were + V3." },
        { prompt: "Câu nào đúng?", options: ["The letter was wrote by Nam.", "The letter written by Nam.", "The letter was written by Nam.", "The letter is write by Nam."], correctIndex: 2, explain: "Bị động cần đủ be + V3: was written." },
      ]},
    ],
  },
  {
    id: "b-19",
    unit: 10,
    order: 1,
    level: "A2",
    xpReward: 40,
    title: "Câu điều kiện — If Clauses",
    subtitle: "If it rains, I will stay home.",
    steps: [
      { kind: "intro", title: "Câu điều kiện loại 1", body: "Dùng cho điều kiện có thể xảy ra trong tương lai. Công thức: If + hiện tại đơn, will + động từ." },
      { kind: "grammar", title: "If clause loại 1", explanation: "If + S + V (hiện tại đơn), S + will + V. Ví dụ: If it rains, I will bring an umbrella. Nếu trời mưa, tôi sẽ mang ô.", examples: [
        { en: "If I study hard, I will pass the exam.", vi: "Nếu tôi học chăm chỉ, tôi sẽ đỗ kỳ thi." },
        { en: "If you are hungry, I will cook for you.", vi: "Nếu bạn đói, tôi sẽ nấu ăn cho bạn." },
        { en: "If it is sunny, we will go to the beach.", vi: "Nếu trời nắng, chúng tôi sẽ đi biển." },
      ]},
      { kind: "sentence-builder", puzzles: [
        { target: "If it rains, I will stay home.", pieces: ["If", "it", "rains,", "I", "will", "stay", "home."], vi: "Nếu trời mưa, tôi sẽ ở nhà." },
        { target: "If you study, you will pass.", pieces: ["If", "you", "study,", "you", "will", "pass."], vi: "Nếu bạn học, bạn sẽ đỗ." },
      ]},
      { kind: "grammar", title: "Lỗi hay gặp với if", explanation: "✗ If it will rain, I will stay home.\n✓ If it rains, I will stay home.\nKhông dùng will ngay sau if trong câu loại 1.\n\nDấu phẩy: if đứng đầu câu thì có dấu phẩy, đứng giữa thì không.\n• If you hurry, you will catch the bus.\n• You will catch the bus if you hurry.\n\nUnless = if … not: Unless you hurry, you will miss the bus.", examples: [
        { en: "I won't go unless you come with me.", vi: "Tôi sẽ không đi nếu bạn không đi cùng." },
        { en: "What will you do if you miss the train?", vi: "Bạn sẽ làm gì nếu lỡ tàu?" },
      ]},
      { kind: "fill-blank", items: [
        { sentence: "If she ___ me, I will tell her. (ask)", answer: "asks", vi: "Nếu cô ấy hỏi, tôi sẽ nói.", hint: "(hiện tại đơn, ngôi she)" },
        { sentence: "If you don't leave now, you ___ be late.", answer: "will", vi: "Nếu không đi ngay, bạn sẽ trễ.", hint: "(kết quả ở tương lai)", alts: ["'ll"] },
        { sentence: "___ it is sunny tomorrow, we will go swimming.", answer: "If", vi: "Nếu mai trời nắng, chúng ta sẽ đi bơi.", hint: "(nếu)" },
      ]},
      { kind: "pronounce", items: [
        { text: "If it rains, I'll stay home.", vi: "Nếu mưa, tôi sẽ ở nhà.", tip: "Lên giọng nhẹ ở rains, nghỉ một nhịp, rồi xuống giọng ở home." },
      ]},
      { kind: "quiz", questions: [
        { prompt: "If I ___ money, I will buy a car.", options: ["have", "had", "will have", "having"], correctIndex: 0 },
        { prompt: "If it rains, she ___ bring an umbrella.", options: ["will", "would", "did", "is"], correctIndex: 0 },
        { prompt: "Câu nào đúng?", options: ["If he will come, I will be happy.", "If he comes, I will be happy.", "If he come, I will be happy.", "If he comes, I am be happy."], correctIndex: 1, explain: "Vế if dùng hiện tại đơn, he → comes; vế chính dùng will + động từ." },
        { prompt: "Unless you study, you will fail. Câu này nghĩa là gì?", options: ["Nếu bạn học, bạn sẽ trượt.", "Nếu bạn không học, bạn sẽ trượt.", "Vì bạn học nên bạn trượt.", "Bạn học nhưng vẫn trượt."], correctIndex: 1, explain: "Unless = if not." },
      ]},
    ],
  },
  {
    id: "b-20",
    unit: 10,
    order: 2,
    level: "A2",
    xpReward: 40,
    title: "Kỹ năng viết email cơ bản",
    subtitle: "Dear Sir/Madam, I am writing to...",
    steps: [
      { kind: "intro", title: "Viết email tiếng Anh", body: "Email tiếng Anh có cấu trúc rõ ràng: lời chào (Greeting), nội dung chính (Body), lời kết (Closing). Giữ giọng văn lịch sự và rõ ràng." },
      { kind: "vocab", items: [
        { en: "Dear Sir/Madam", vi: "Kính gửi Ông/Bà", example: "Dear Sir/Madam, I am writing to...", exampleVi: "Kính gửi Ông/Bà, tôi viết email này để..." },
        { en: "I am writing to", vi: "Tôi viết để", example: "I am writing to inquire about...", exampleVi: "Tôi viết để hỏi về..." },
        { en: "I would like to", vi: "Tôi muốn", example: "I would like to apply for...", exampleVi: "Tôi muốn ứng tuyển vị trí..." },
        { en: "Please find attached", vi: "Vui lòng xem tệp đính kèm", example: "Please find attached my CV.", exampleVi: "Vui lòng xem CV đính kèm." },
        { en: "Yours sincerely", vi: "Trân trọng", example: "Dear Ms. Brown, … Yours sincerely, Linh", exampleVi: "Kính gửi cô Brown, … Trân trọng, Linh" },
        { en: "I look forward to", vi: "Tôi mong chờ", example: "I look forward to hearing from you.", exampleVi: "Tôi mong nhận được hồi âm của bạn." },
      ]},
      { kind: "grammar", title: "Khung một email 5 phần", explanation: "1. Tiêu đề ngắn, rõ việc: Meeting on Friday, Question about my order.\n2. Lời chào: Dear Ms. Brown, (trang trọng) / Hi Anna, (thân mật).\n3. Lý do viết, ngay câu đầu: I am writing to ask about…\n4. Chi tiết và điều bạn muốn người nhận làm: Could you please…?\n5. Lời kết: Best regards, + tên.\n\nTheo quy tắc của Anh: biết tên người nhận thì kết bằng Yours sincerely; mở đầu bằng Dear Sir/Madam thì kết bằng Yours faithfully. Best regards an toàn trong hầu hết email công việc.\n\n✗ I look forward to hear from you.\n✓ I look forward to hearing from you.", examples: [
        { en: "I am writing to ask about the English course.", vi: "Tôi viết email để hỏi về khoá học tiếng Anh." },
        { en: "Could you please send me the price list?", vi: "Anh/chị vui lòng gửi giúp tôi bảng giá được không?" },
      ]},
      { kind: "fill-blank", items: [
        { sentence: "I am writing to ___ about the job. (hỏi)", answer: "ask", vi: "Tôi viết thư để hỏi về công việc.", hint: "(ask / inquire)", alts: ["inquire", "enquire"] },
        { sentence: "Please find ___ my CV.", answer: "attached", vi: "Vui lòng xem CV đính kèm.", hint: "(đính kèm)" },
        { sentence: "I look forward to ___ from you. (hear)", answer: "hearing", vi: "Tôi mong nhận được hồi âm của bạn.", hint: "(sau look forward to dùng V-ing)" },
      ]},
      { kind: "sentence-builder", puzzles: [
        { target: "Thank you for your quick reply.", pieces: ["Thank", "you", "for", "your", "quick", "reply."], vi: "Cảm ơn anh/chị đã trả lời nhanh." },
        { target: "Could you please send me more information?", pieces: ["Could", "you", "please", "send", "me", "more", "information?"], vi: "Anh/chị gửi thêm thông tin giúp tôi được không?" },
      ]},
      { kind: "quiz", questions: [
        { prompt: "Email trang trọng thường kết thúc bằng cụm nào?", options: ["Dear", "Hello", "Yours sincerely", "Hi there"], correctIndex: 2 },
        { prompt: "'I look forward to hearing from you' có nghĩa là?", options: ["Tôi sẽ nghe bạn", "Tôi mong nhận tin từ bạn", "Tôi đã nghe bạn", "Bạn hãy nghe tôi"], correctIndex: 1 },
        { prompt: "Phần mở đầu email gọi là?", options: ["Closing", "Body", "Greeting", "Subject"], correctIndex: 2 },
        { prompt: "Câu mở đầu nào phù hợp với email hỏi về khoá học?", options: ["Give me information now.", "I am writing to ask about your English course.", "What's up?", "You must tell me the price."], correctIndex: 1, explain: "Nêu lý do viết, giọng lịch sự. Hai câu ra lệnh nghe rất thô." },
        { prompt: "Bạn viết \"Dear Ms. Brown\". Lời kết nào hợp nhất?", options: ["See ya", "Yours sincerely", "Love", "Goodbye forever"], correctIndex: 1, explain: "Biết tên người nhận trong email trang trọng → Yours sincerely (hoặc Best regards)." },
      ]},
    ],
  },
];

export const EXTRA_PATH = [
  { unit: 6, title: "So sánh", description: "Hơn, nhất — cách mô tả và so sánh", lessonIds: ["b-11", "b-12"] },
  { unit: 7, title: "Thì tiếp diễn và tương lai", description: "Đang làm gì? Sẽ làm gì?", lessonIds: ["b-13", "b-14"] },
  { unit: 8, title: "Động từ khuyết thiếu", description: "Can, should, must — khả năng và bắt buộc", lessonIds: ["b-15", "b-16"] },
  { unit: 9, title: "Thì hoàn thành và bị động", description: "Đã làm gì? Được làm bởi ai?", lessonIds: ["b-17", "b-18"] },
  { unit: 10, title: "Điều kiện và viết email", description: "Câu điều kiện loại 1 và kỹ năng viết email", lessonIds: ["b-19", "b-20"] },
];
