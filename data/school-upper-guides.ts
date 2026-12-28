import type { SchoolGuide, SchoolQuiz } from "./school-types";

/** Shorthand: question, options, index of the right one, explanation. Options are shuffled when shown. */
const q = (prompt: string, options: string[], correctIndex: number, explain: string): SchoolQuiz => ({ prompt, options, correctIndex, explain });

// THPT: cách làm từng dạng bài, bài đọc và câu luyện thêm. Khoá là "lớp-bài".
export const UPPER_GUIDES: Record<string, { guide: SchoolGuide; more: SchoolQuiz[] }> = {
  "10-u1": {
    guide: {
      steps: [
        { do: "Tìm dấu hiệu trong câu hoặc câu bên cạnh.", why: "Có chuẩn bị trước (already, bought, booked) hay có thứ nhìn thấy được (Look!) thì nghiêng về be going to." },
        { do: "Hỏi: người nói quyết định lúc nào?", why: "Vừa nghĩ ra khi đang nói thì dùng will. Đã tính từ trước thì dùng be going to." },
        { do: "Nếu là dự đoán, hỏi: dựa vào đâu?", why: "Theo ý kiến riêng (I think, I'm sure) thì dùng will. Có bằng chứng trước mắt thì dùng be going to." },
        { do: "Chia be theo chủ ngữ.", why: "I am, he/she/it is, you/we/they are going to. will thì giữ nguyên." },
      ],
      worked: {
        question: "\"Mum has already bought the tickets. We ___ (visit) Grandma on Sunday.\"",
        think: ["Dấu hiệu: has already bought the tickets, tức là vé đã mua rồi.", "Quyết định có trước lúc nói, vậy dùng be going to, không dùng will.", "Chủ ngữ là We nên be chia thành are."],
        answer: "We are going to visit Grandma on Sunday.",
      },
      traps: [
        { wrong: "Look out! You will fall.", right: "Look out! You're going to fall.", why: "Nguy hiểm đang thấy trước mắt là bằng chứng ở hiện tại." },
        { wrong: "I will to help you.", right: "I will help you.", why: "Sau will là động từ nguyên mẫu, không có to." },
      ],
      reading: {
        title: "Sharing the chores",
        text: "In the Nguyen family, everyone helps at home. Mrs Nguyen is the main breadwinner, so her husband cooks dinner on weekdays. Their son, Minh, does the laundry, and his little sister sets the table. Every Sunday evening, they sit together and plan the next week. Next month, Mr Nguyen is going to start a new job, so Minh has promised to cook twice a week.",
        vi: "Trong gia đình họ Nguyễn, ai cũng phụ việc nhà. Cô Nguyễn là trụ cột kinh tế chính nên chồng cô nấu bữa tối các ngày trong tuần. Con trai họ, Minh, giặt giũ, còn em gái dọn bàn ăn. Mỗi tối Chủ nhật, cả nhà ngồi lại lên kế hoạch cho tuần sau. Tháng tới, chú Nguyễn sẽ bắt đầu công việc mới nên Minh đã hứa nấu ăn hai lần một tuần.",
        questions: [
          q("Who earns most of the money in the family?", ["Mrs Nguyen", "Mr Nguyen", "Minh", "Minh's sister"], 0, "Từ khoá earns most of the money = the main breadwinner. Bài viết: Mrs Nguyen is the main breadwinner."),
          q("What does the family do every Sunday evening?", ["They do the laundry.", "They plan the next week.", "They cook dinner together.", "They visit relatives."], 1, "Tìm Sunday evening trong bài: they sit together and plan the next week."),
          q("Why will Minh cook twice a week?", ["He wants to be a cook.", "His mother is ill.", "His father is starting a new job.", "His sister asked him."], 2, "Từ so nối nguyên nhân với kết quả: Mr Nguyen is going to start a new job, so Minh has promised to cook."),
        ],
      },
    },
    more: [
      q("\"These bags are very heavy.\" \"Wait, I ___ you.\"", ["help", "am going to help", "will help", "helped"], 2, "Đề nghị giúp đỡ nảy ra ngay lúc nói → will help."),
      q("We've booked a hotel in Hue. We ___ there for three nights.", ["will to stay", "are going to stay", "stayed", "is going to stay"], 1, "Đã đặt phòng tức là có kế hoạch trước; chủ ngữ We → are going to stay."),
      q("I promise I ___ the dishes after dinner.", ["will do", "will doing", "do", "did"], 0, "Lời hứa (promise) → will + động từ nguyên mẫu."),
      q("My father cooks and my sister ___ the laundry.", ["makes", "does", "takes", "plays"], 1, "Cụm cố định: do the laundry. Chủ ngữ số ít → does."),
    ],
  },
  "10-u2": {
    guide: {
      steps: [
        { do: "Hỏi: chủ ngữ tự làm hay bị/được làm?", why: "Cây không tự trồng, rác không tự tái chế. Nếu chủ ngữ nhận hành động thì dùng bị động." },
        { do: "Giữ nguyên động từ khuyết thiếu.", why: "can, must, should, will, may không đổi khi sang bị động." },
        { do: "Thêm be, rồi đổi động từ chính sang V3.", why: "Công thức luôn là modal + be + V3. Không dùng is/are/been." },
        { do: "Thêm by + người làm nếu cần.", why: "Bỏ by people, by them, by someone vì không thêm thông tin." },
      ],
      worked: {
        question: "Đổi sang bị động: \"We should protect endangered animals.\"",
        think: ["Tân ngữ endangered animals được đưa lên làm chủ ngữ.", "Giữ should, thêm be, đổi protect thành protected.", "by us không cần thiết nên bỏ."],
        answer: "Endangered animals should be protected.",
      },
      traps: [
        { wrong: "Plastic must recycled.", right: "Plastic must be recycled.", why: "Thiếu be là lỗi hay gặp nhất của dạng này." },
        { wrong: "Trees should be plant.", right: "Trees should be planted.", why: "Sau be phải là V3, không phải động từ nguyên mẫu." },
      ],
      reading: {
        title: "A greener school",
        text: "Last year, students at Le Loi High School noticed that their bins were always full of plastic bottles. They asked the head teacher for permission to start a green club. Now every classroom has two bins: one for paper and one for plastic. The club also believes that more trees should be planted around the playground. In only six months, the amount of rubbish at the school has fallen by half.",
        vi: "Năm ngoái, học sinh trường THPT Lê Lợi nhận thấy thùng rác của trường lúc nào cũng đầy chai nhựa. Các em xin phép hiệu trưởng lập một câu lạc bộ xanh. Giờ mỗi lớp có hai thùng rác: một cho giấy, một cho nhựa. Câu lạc bộ cũng cho rằng nên trồng thêm cây quanh sân trường. Chỉ trong sáu tháng, lượng rác của trường đã giảm một nửa.",
        questions: [
          q("What problem did the students notice?", ["There were too many trees.", "The bins were full of plastic bottles.", "The classrooms were too small.", "The club had no members."], 1, "Từ khoá noticed ở câu đầu: their bins were always full of plastic bottles."),
          q("What does the club want to do next?", ["Buy more bins", "Close the playground", "Plant more trees", "Move the school"], 2, "more trees should be planted around the playground: nên trồng thêm cây."),
          q("The phrase \"fallen by half\" is closest in meaning to ___.", ["become 50% smaller", "become twice as big", "stayed the same", "dropped on the floor"], 0, "fall by half = giảm đi một nửa, tức là còn 50%."),
        ],
      },
    },
    more: [
      q("Water ___ by turning off the tap while brushing your teeth.", ["can save", "can be saved", "can be save", "can saved"], 1, "Nước được tiết kiệm → can + be + V3."),
      q("Rubbish ___ into the river.", ["mustn't throw", "mustn't be thrown", "mustn't be threw", "mustn't thrown"], 1, "throw, threw, thrown. Bị động phủ định: mustn't be thrown."),
      q("We should ___ more public transport.", ["use", "be used", "used", "be use"], 0, "Chủ ngữ We tự làm hành động nên đây là câu chủ động: should + V."),
      q("Pandas are ___ because their habitat is disappearing.", ["sustainable", "renewable", "endangered", "harmful"], 2, "Môi trường sống biến mất nên có nguy cơ tuyệt chủng → endangered."),
    ],
  },
  "10-u3": {
    guide: {
      steps: [
        { do: "Khoanh động từ đứng trước chỗ trống.", why: "Dạng to V hay V-ing do động từ này quyết định." },
        { do: "Xếp nó vào nhóm.", why: "want, decide, hope, promise đi với to V. enjoy, avoid, finish, mind, suggest đi với V-ing." },
        { do: "Nếu là remember, forget, stop, try thì dịch nghĩa cả câu.", why: "Nhóm này đi được với cả hai dạng nhưng nghĩa khác nhau." },
        { do: "Hỏi: việc đó đã xảy ra chưa?", why: "Đã làm rồi thì remember/forget + V-ing. Còn phải làm thì + to V." },
      ],
      worked: {
        question: "\"I clearly remember ___ (lock) the door before we left.\"",
        think: ["Động từ đứng trước là remember, thuộc nhóm hai nghĩa.", "Dịch: tôi nhớ rõ là đã khoá cửa trước khi đi. Việc khoá cửa đã xảy ra.", "Việc đã làm rồi thì dùng V-ing."],
        answer: "I clearly remember locking the door before we left.",
      },
      traps: [
        { wrong: "She enjoys to work with children.", right: "She enjoys working with children.", why: "enjoy luôn đi với V-ing." },
        { wrong: "He stopped to smoke because it was bad for him.", right: "He stopped smoking because it was bad for him.", why: "Bỏ hẳn thì dùng V-ing. stopped to smoke nghĩa là dừng lại để hút thuốc." },
      ],
      reading: {
        title: "A pilot in the family",
        text: "When Lan told her classmates that she wanted to be a pilot, some of them laughed. They thought flying was a job for men. Her mother, however, encouraged her to follow her dream. Lan worked hard at maths and physics and finally won a place at a flying school. Today she flies passengers across Asia. She often visits schools to tell girls that a stereotype is not a rule.",
        vi: "Khi Lan kể với bạn cùng lớp rằng cô muốn làm phi công, vài bạn đã cười. Họ nghĩ lái máy bay là việc của đàn ông. Nhưng mẹ cô động viên cô theo đuổi ước mơ. Lan học chăm toán và vật lý, cuối cùng giành được một suất vào trường bay. Ngày nay cô chở hành khách khắp châu Á. Cô thường đến các trường học để nói với các bạn nữ rằng định kiến không phải là luật lệ.",
        questions: [
          q("Why did some classmates laugh at Lan?", ["She was bad at maths.", "They believed flying was for men.", "She was afraid of flying.", "They wanted to be pilots too."], 1, "Câu ngay sau laughed giải thích lý do: They thought flying was a job for men."),
          q("Who supported Lan?", ["Her mother", "Her classmates", "Her physics teacher", "A passenger"], 0, "Her mother, however, encouraged her. encouraged gần nghĩa với supported."),
          q("What is the main idea of the passage?", ["Flying schools are expensive.", "Girls can succeed in jobs once seen as men's.", "Maths is harder than physics.", "Travelling in Asia is easy."], 1, "Ý chính bao trùm cả bài: Lan vượt định kiến để làm phi công. Ba đáp án kia là chi tiết không có trong bài."),
        ],
      },
    },
    more: [
      q("They decided ___ equal salaries to all workers.", ["paying", "to pay", "pay", "paid"], 1, "decide + to V."),
      q("Would you mind ___ the window?", ["to open", "open", "opening", "opened"], 2, "mind + V-ing."),
      q("Please remember ___ off the lights when you leave.", ["to turn", "turning", "turn", "turned"], 0, "Việc còn phải làm → remember + to V."),
      q("We should challenge the ___ that boys don't cook.", ["salary", "workforce", "stereotype", "opportunity"], 2, "Quan niệm con trai không nấu ăn là một định kiến → stereotype."),
    ],
  },
  "10-u4": {
    guide: {
      steps: [
        { do: "Nhìn danh từ ngay trước chỗ trống.", why: "Người thì who/that, vật thì which/that." },
        { do: "Nhìn từ ngay sau chỗ trống.", why: "Theo sau là động từ: đại từ làm chủ ngữ. Theo sau là chủ ngữ + động từ: đại từ làm tân ngữ." },
        { do: "Quyết định có bỏ được đại từ hay không.", why: "Chỉ bỏ được khi nó làm tân ngữ." },
        { do: "Xoá từ bị lặp trong mệnh đề.", why: "Đại từ quan hệ đã thay cho he, it, them nên không viết lại nữa." },
      ],
      worked: {
        question: "Nối câu: \"The woman is a doctor. She helped us.\"",
        think: ["She thay cho The woman, là người, nên dùng who.", "She làm chủ ngữ của helped nên không bỏ who được.", "Đặt mệnh đề who helped us ngay sau The woman và bỏ She."],
        answer: "The woman who helped us is a doctor.",
      },
      traps: [
        { wrong: "The book which I bought it is good.", right: "The book which I bought is good.", why: "which đã thay cho the book, thêm it là thừa." },
        { wrong: "The people which work here are kind.", right: "The people who work here are kind.", why: "people là người nên không dùng which." },
      ],
      reading: {
        title: "A summer in the mountains",
        text: "Last July, twelve students from Hanoi spent three weeks in a remote area of Ha Giang. They repaired a classroom, painted the walls and taught English to local children. The nights were cold and there was no internet, but nobody complained. Before they left, the children gave them a small box of letters. \"We went there to teach,\" said Nam, the group leader, \"but we learned more than they did.\"",
        vi: "Tháng Bảy năm ngoái, mười hai học sinh Hà Nội sống ba tuần ở một vùng xa của Hà Giang. Các bạn sửa một lớp học, sơn tường và dạy tiếng Anh cho trẻ em địa phương. Ban đêm lạnh, không có internet, nhưng không ai than phiền. Trước khi đoàn về, bọn trẻ tặng một hộp thư nhỏ. \"Bọn mình đến đó để dạy,\" trưởng nhóm Nam nói, \"nhưng bọn mình học được nhiều hơn các em.\"",
        questions: [
          q("How long did the students stay in Ha Giang?", ["Two weeks", "Three weeks", "One month", "Twelve days"], 1, "spent three weeks. Số twelve trong bài là số học sinh, một bẫy thường gặp."),
          q("Which of the following is NOT mentioned?", ["Painting walls", "Teaching English", "Repairing a classroom", "Building a road"], 3, "Dạng NOT mentioned: gạch từng ý có trong bài. Chỉ Building a road không xuất hiện."),
          q("What does Nam mean at the end?", ["The children were bad students.", "The trip taught the volunteers a lot.", "He wants to be a teacher.", "They did not teach well."], 1, "we learned more than they did: các tình nguyện viên nhận lại nhiều bài học."),
        ],
      },
    },
    more: [
      q("The man ___ lives next door volunteers every weekend.", ["which", "who", "whose", "what"], 1, "The man là người, làm chủ ngữ của lives → who."),
      q("Đại từ quan hệ trong câu nào có thể lược bỏ?", ["The girl who sings is my sister.", "The car which hit us was red.", "The film that we saw was sad.", "The dog that barks is his."], 2, "Chỉ ở câu này sau that là chủ ngữ we, tức that làm tân ngữ nên bỏ được."),
      q("The clothes that we collected ___ sent to flood victims.", ["was", "were", "is", "has"], 1, "Chủ ngữ chính là The clothes (số nhiều) → were."),
      q("Everyone can ___ to society in their own way.", ["organise", "contribute", "fundraise", "achieve"], 1, "contribute to society = đóng góp cho xã hội."),
    ],
  },
  "11-u1": {
    guide: {
      steps: [
        { do: "Tìm dấu hiệu nối quá khứ với hiện tại.", why: "for, since, so far, How long, all day đều chỉ việc bắt đầu trước đây và còn liên quan đến bây giờ." },
        { do: "Hỏi: câu nói về kết quả hay quá trình?", why: "Có số lượng (three books, five times) là kết quả: have + V3. Có khoảng thời gian kéo dài thì nghiêng về have been + V-ing." },
        { do: "Loại động từ chỉ trạng thái.", why: "know, like, believe, own không dùng dạng tiếp diễn, kể cả khi có for/since." },
        { do: "Chia have/has theo chủ ngữ.", why: "he, she, it và danh từ số ít đi với has." },
      ],
      worked: {
        question: "\"I ___ (know) my best friend since Grade 6.\"",
        think: ["since Grade 6 cho biết dùng nhóm hiện tại hoàn thành.", "Có khoảng thời gian kéo dài, dễ chọn have been knowing.", "Nhưng know là động từ trạng thái nên không dùng tiếp diễn."],
        answer: "I have known my best friend since Grade 6.",
      },
      traps: [
        { wrong: "I have been reading three books this month.", right: "I have read three books this month.", why: "Có số lượng hoàn thành thì dùng have + V3." },
        { wrong: "She has lived here since ten years.", right: "She has lived here for ten years.", why: "for + khoảng thời gian, since + mốc thời gian." },
      ],
      reading: {
        title: "Three generations, one house",
        text: "Hoa lives with her parents and grandparents in Da Nang. Her grandmother gets up at five and goes to bed at nine, while Hoa often studies until midnight. They used to argue about this. Last year, they agreed on some rules: Hoa uses headphones after nine, and her grandmother knocks before entering her room. \"We have been living together for sixteen years,\" says Hoa, \"but we only started listening to each other recently.\"",
        vi: "Hoa sống cùng bố mẹ và ông bà ở Đà Nẵng. Bà dậy lúc năm giờ và đi ngủ lúc chín giờ, còn Hoa thường học đến nửa đêm. Hai bà cháu từng cãi nhau vì chuyện này. Năm ngoái, họ thống nhất vài quy định: Hoa đeo tai nghe sau chín giờ, còn bà gõ cửa trước khi vào phòng cháu. \"Cả nhà đã sống chung mười sáu năm,\" Hoa nói, \"nhưng gần đây mới bắt đầu lắng nghe nhau.\"",
        questions: [
          q("What did Hoa and her grandmother argue about?", ["Money", "Their different daily routines", "Hoa's friends", "Cooking"], 1, "They used to argue about this: this chỉ câu trước, nói về giờ giấc dậy và ngủ khác nhau."),
          q("Which rule shows respect for Hoa's privacy?", ["Hoa uses headphones after nine.", "Her grandmother knocks before entering.", "They eat together.", "Hoa studies until midnight."], 1, "Gõ cửa trước khi vào phòng là tôn trọng sự riêng tư (privacy) của Hoa."),
          q("Hoa's family is best described as ___.", ["a nuclear family", "an extended family", "a single-parent family", "a small family"], 1, "Có cả ông bà, bố mẹ và con → extended family."),
        ],
      },
    },
    more: [
      q("My parents ___ married for twenty years.", ["are", "have been", "have been being", "were being"], 1, "for twenty years, còn đúng đến nay; be không dùng tiếp diễn → have been."),
      q("It ___ since early morning, and the streets are flooded.", ["rains", "is raining", "has been raining", "rained"], 2, "Mưa kéo dài từ sáng đến giờ → has been raining."),
      q("How many times ___ that film?", ["have you seen", "have you been seeing", "do you see", "are you seeing"], 0, "How many times hỏi số lần → hiện tại hoàn thành."),
      q("My grandparents are ___; they always listen to new ideas.", ["strict", "private", "open-minded", "nuclear"], 2, "Luôn lắng nghe ý tưởng mới → cởi mở: open-minded."),
    ],
  },
  "11-u2": {
    guide: {
      steps: [
        { do: "Xác định vị trí chỗ trống.", why: "Đầu câu trước động từ chính là chủ ngữ. Ngay sau in, at, of, for, by, without là vị trí sau giới từ." },
        { do: "Cả hai vị trí này: dùng V-ing.", why: "Động từ nguyên mẫu không có to không đứng làm chủ ngữ, và sau giới từ không dùng to V." },
        { do: "Nếu V-ing làm chủ ngữ, chia động từ chính số ít.", why: "Cả cụm Eating vegetables tính là một việc, dù vegetables là số nhiều." },
        { do: "Cẩn thận với to.", why: "look forward to, be used to, object to: to là giới từ, theo sau là V-ing." },
      ],
      worked: {
        question: "\"___ (eat) too many sweets ___ (be) bad for your teeth.\"",
        think: ["Chỗ trống đầu ở vị trí chủ ngữ nên dùng Eating.", "Chủ ngữ là cả cụm Eating too many sweets, tính là một việc.", "Vậy động từ be chia số ít: is, không phải are theo sweets."],
        answer: "Eating too many sweets is bad for your teeth.",
      },
      traps: [
        { wrong: "I look forward to see you.", right: "I look forward to seeing you.", why: "to ở đây là giới từ." },
        { wrong: "Doing exercises make you strong.", right: "Doing exercises makes you strong.", why: "Chủ ngữ là Doing exercises, tính là số ít." },
      ],
      reading: {
        title: "Secrets of a long life",
        text: "Mr Tam is ninety-two and still rides his bicycle to the market. He says there is no magic secret. He eats a lot of vegetables and fish, sleeps early and never smokes. More importantly, he meets his friends every morning to do exercise and drink tea. Doctors agree that having close friends is as important as eating well. People who feel lonely are more likely to become ill.",
        vi: "Ông Tâm chín mươi hai tuổi và vẫn đạp xe ra chợ. Ông nói chẳng có bí quyết thần kỳ nào. Ông ăn nhiều rau và cá, ngủ sớm và không bao giờ hút thuốc. Quan trọng hơn, sáng nào ông cũng gặp bạn bè để tập thể dục và uống trà. Bác sĩ đồng ý rằng có bạn thân quan trọng ngang với ăn uống lành mạnh. Người cảm thấy cô đơn dễ mắc bệnh hơn.",
        questions: [
          q("What does Mr Tam do every morning?", ["He goes fishing.", "He meets his friends.", "He sees a doctor.", "He sells vegetables."], 1, "he meets his friends every morning to do exercise and drink tea."),
          q("According to doctors, having close friends is ___ eating well.", ["less important than", "as important as", "more important than", "not related to"], 1, "Bài dùng cấu trúc so sánh bằng: as important as eating well."),
          q("The word \"lonely\" is closest in meaning to ___.", ["tired", "hungry", "without company", "angry"], 2, "Câu trước nói về bạn thân, nên người lonely là người không có ai bên cạnh."),
        ],
      },
    },
    more: [
      q("She left without ___ goodbye.", ["say", "to say", "saying", "said"], 2, "Sau giới từ without → V-ing."),
      q("Getting enough sleep ___ important for teenagers.", ["are", "is", "be", "were"], 1, "Danh động từ làm chủ ngữ → số ít: is."),
      q("I'm looking forward to ___ the new gym.", ["try", "trying", "tried", "have tried"], 1, "look forward to + V-ing."),
      q("Eating a ___ means having vegetables, protein and grains.", ["balanced diet", "check-up", "life expectancy", "longevity"], 0, "Ăn đủ các nhóm chất → balanced diet."),
    ],
  },
  "11-u3": {
    guide: {
      steps: [
        { do: "Tìm mốc thời gian tương lai.", why: "at 8 p.m. tonight, this time tomorrow, in 2050." },
        { do: "Hỏi: tại đúng lúc đó, việc đang dở hay chỉ xảy ra?", why: "Đang dở dang thì dùng will be + V-ing. Chỉ xảy ra hoặc là quyết định thì dùng will + V." },
        { do: "Để ý mệnh đề với when, while, before, after.", why: "Các mệnh đề này dùng hiện tại đơn dù nói về tương lai." },
        { do: "Kiểm tra đủ ba phần: will, be, V-ing.", why: "Thiếu be là lỗi hay gặp nhất." },
      ],
      worked: {
        question: "\"Don't call me at nine tonight. I ___ (have) an online class.\"",
        think: ["Mốc: at nine tonight, một thời điểm xác định trong tương lai.", "Lúc chín giờ, lớp học đang diễn ra dở dang.", "Vậy dùng đủ ba phần: will + be + having."],
        answer: "I will be having an online class.",
      },
      traps: [
        { wrong: "This time tomorrow I will flying to Da Nang.", right: "This time tomorrow I will be flying to Da Nang.", why: "Thiếu be." },
        { wrong: "When you will arrive, I'll be cooking.", right: "When you arrive, I'll be cooking.", why: "Sau when chỉ thời gian không dùng will." },
      ],
      reading: {
        title: "A city that thinks",
        text: "In many cities, traffic lights change at fixed times, even when the road is empty. Smart cities work differently. Small sensors count the cars and send the information to a computer, which decides when the lights should change. As a result, buses arrive on time and drivers waste less fuel. However, some residents worry about privacy because cameras record them all day. Building a smart city means solving both problems.",
        vi: "Ở nhiều thành phố, đèn giao thông đổi theo giờ cố định, kể cả khi đường vắng. Thành phố thông minh thì khác. Các cảm biến nhỏ đếm số xe và gửi thông tin về máy tính, máy tính quyết định khi nào đèn đổi. Nhờ vậy xe buýt đến đúng giờ và tài xế tốn ít nhiên liệu hơn. Tuy nhiên, một số cư dân lo về quyền riêng tư vì camera ghi hình họ cả ngày. Xây một thành phố thông minh nghĩa là phải giải quyết cả hai vấn đề.",
        questions: [
          q("What decides when the lights change in a smart city?", ["A police officer", "A computer", "A fixed timetable", "The drivers"], 1, "a computer, which decides when the lights should change."),
          q("The word \"them\" in the passage refers to ___.", ["cameras", "buses", "some residents", "sensors"], 2, "cameras record them: camera ghi hình ai? Danh từ người gần nhất ở trước là some residents."),
          q("What is one disadvantage mentioned?", ["Buses are late.", "Fuel is expensive.", "People may lose privacy.", "Roads are empty."], 2, "However báo hiệu ý trái ngược, tức mặt hạn chế: some residents worry about privacy."),
        ],
      },
    },
    more: [
      q("At midnight tonight, everyone in my house ___.", ["will sleeping", "will be sleeping", "sleeps", "slept"], 1, "Đang ngủ tại một thời điểm xác định trong tương lai → will be sleeping."),
      q("I'll text you when I ___ home.", ["will get", "get", "got", "will be getting"], 1, "Sau when chỉ thời gian tương lai → hiện tại đơn."),
      q("___ you be using the computer at 7 p.m.? I need it then.", ["Do", "Are", "Will", "Have"], 2, "Câu hỏi tương lai tiếp diễn: Will + S + be + V-ing."),
      q("The buses are so ___ that I can't find a seat.", ["urban", "overcrowded", "green", "smart"], 1, "Không còn chỗ ngồi → quá đông: overcrowded."),
    ],
  },
  "11-u4": {
    guide: {
      steps: [
        { do: "Nhìn mệnh đề không có chỗ trống.", why: "Thì của mệnh đề này cho biết loại câu điều kiện." },
        { do: "Đối chiếu.", why: "will + V là loại 1, would + V là loại 2, would have + V3 là loại 3." },
        { do: "Dịch để kiểm tra: có thật không?", why: "Loại 2 là giả định trái với hiện tại: If I were rich (thực ra tôi không giàu)." },
        { do: "Chia vế If ở quá khứ đơn, be dùng were.", why: "Trong bài thi nên chọn were cho mọi chủ ngữ." },
      ],
      worked: {
        question: "\"The air would be cleaner if fewer people ___ (drive) to work.\"",
        think: ["Mệnh đề kia có would be, tức would + V: loại 2.", "Kiểm tra nghĩa: hiện nay nhiều người vẫn lái xe, nên đây là giả định trái thực tế.", "Vế If loại 2 dùng quá khứ đơn: drive thành drove."],
        answer: "The air would be cleaner if fewer people drove to work.",
      },
      traps: [
        { wrong: "If I would have time, I would help.", right: "If I had time, I would help.", why: "Không dùng would trong vế If." },
        { wrong: "If it rains tomorrow, we would stay home.", right: "If it rains tomorrow, we will stay home.", why: "Có thể xảy ra thật thì là loại 1, vế chính dùng will." },
      ],
      reading: {
        title: "When the river comes in",
        text: "Every autumn, families in Mr Phuc's village prepare for floods. Ten years ago, the water stayed for two or three days. Now it can stay for more than a week, and it arrives earlier each year. Some farmers have changed from growing rice to raising ducks, which can live with the water. \"If I were younger, I would move to the city,\" says Mr Phuc. \"But this is my home, so I have to adapt.\"",
        vi: "Mỗi mùa thu, các gia đình trong làng ông Phúc chuẩn bị cho mùa lũ. Mười năm trước, nước ở lại hai ba ngày. Giờ nước có thể ngập hơn một tuần và mỗi năm đến sớm hơn. Một số nông dân đã chuyển từ trồng lúa sang nuôi vịt, loài sống được cùng nước. \"Nếu trẻ hơn, tôi sẽ lên thành phố,\" ông Phúc nói. \"Nhưng đây là nhà tôi, nên tôi phải thích nghi.\"",
        questions: [
          q("How have the floods changed?", ["They are shorter now.", "They last longer and come earlier.", "They have stopped.", "They come in spring."], 1, "stay for more than a week và arrives earlier each year."),
          q("Why do some farmers raise ducks?", ["Ducks can live with the water.", "Rice is too cheap.", "The city needs ducks.", "Ducks are easy to sell."], 0, "Mệnh đề quan hệ which can live with the water giải thích lý do."),
          q("What can we infer about Mr Phuc?", ["He is a young man.", "He will move to the city soon.", "He is not young and plans to stay.", "He does not like his village."], 2, "If I were younger (loại 2, trái thực tế) cho biết ông không còn trẻ; this is my home cho biết ông ở lại."),
        ],
      },
    },
    more: [
      q("If we ___ more trees, the city would be cooler.", ["plant", "planted", "will plant", "had planted"], 1, "Vế chính would be → loại 2 → planted."),
      q("If she ___ here now, she would know what to do.", ["is", "were", "will be", "has been"], 1, "Giả định trái hiện tại → were."),
      q("If you heat ice, it ___.", ["melts", "melted", "would melt", "would have melted"], 0, "Sự thật luôn đúng → hai vế hiện tại đơn (loại 0)."),
      q("Coal, oil and gas are all ___.", ["droughts", "fossil fuels", "sea levels", "floods"], 1, "Than, dầu, khí đốt là nhiên liệu hoá thạch."),
    ],
  },
  "12-u1": {
    guide: {
      steps: [
        { do: "Đếm số hành động trong câu.", why: "Một hành động đã xong thì quá khứ đơn. Hai hành động thì sang bước 2." },
        { do: "Tìm hành động dài làm nền và hành động ngắn chen vào.", why: "Dài dùng was/were + V-ing, ngắn dùng quá khứ đơn." },
        { do: "Dùng while và when để kiểm tra.", why: "while thường đi với hành động dài, when thường đi với hành động ngắn." },
        { do: "Nếu các việc nối tiếp nhau, dùng quá khứ đơn hết.", why: "He opened the door, sat down and began to read." },
      ],
      worked: {
        question: "\"I ___ (walk) home when I ___ (see) an old friend.\"",
        think: ["Có hai hành động: đi bộ về nhà và gặp bạn cũ.", "Đi bộ kéo dài làm nền: was walking.", "Gặp bạn là việc ngắn chen vào, lại đứng sau when: saw."],
        answer: "I was walking home when I saw an old friend.",
      },
      traps: [
        { wrong: "I was knowing him in 2010.", right: "I knew him in 2010.", why: "know là động từ trạng thái, không dùng tiếp diễn." },
        { wrong: "When I was opening the door, the cat ran out and I was closing it.", right: "When I opened the door, the cat ran out and I closed it.", why: "Các việc nối tiếp nhau thì dùng quá khứ đơn." },
      ],
      reading: {
        title: "The girl who loved the stars",
        text: "Mai grew up in a fishing village where the nights were very dark. While her brothers were sleeping, she used to sit on the roof and count the stars. At sixteen, she wrote to a professor in Ho Chi Minh City to ask for books. He was so impressed that he sent her twenty. Mai later became the first person from her village to study astronomy abroad. Today she runs free evening classes for village children, on the same roof.",
        vi: "Mai lớn lên ở một làng chài, nơi ban đêm rất tối. Khi các anh em đang ngủ, cô thường ngồi trên mái nhà đếm sao. Năm mười sáu tuổi, cô viết thư cho một giáo sư ở Thành phố Hồ Chí Minh để xin sách. Ông ấn tượng đến mức gửi cho cô hai mươi cuốn. Sau này Mai là người đầu tiên trong làng đi du học ngành thiên văn. Ngày nay cô mở lớp buổi tối miễn phí cho trẻ em trong làng, ngay trên mái nhà năm xưa.",
        questions: [
          q("What did the professor do?", ["He visited Mai's village.", "He sent her books.", "He gave her a job.", "He ignored her letter."], 1, "he sent her twenty: twenty ở đây là twenty books, nhắc lại books ở câu trước."),
          q("The word \"impressed\" is OPPOSITE in meaning to ___.", ["amazed", "unmoved", "excited", "pleased"], 1, "impressed = bị ấn tượng. Trái nghĩa là unmoved, không có cảm xúc gì. Nhớ đọc kỹ chữ OPPOSITE."),
          q("What is the best title for the passage?", ["How to count stars", "Life in a fishing village", "From a dark roof to the stars and back", "Studying in Ho Chi Minh City"], 2, "Tiêu đề phải bao trọn câu chuyện: từ mái nhà, đi học thiên văn, rồi trở về dạy trẻ em."),
        ],
      },
    },
    more: [
      q("The phone rang while I ___ a shower.", ["had", "was having", "have", "am having"], 1, "while + hành động dài đang diễn ra → was having."),
      q("She got up, ___ breakfast and left for work.", ["was making", "made", "makes", "had been making"], 1, "Chuỗi việc nối tiếp trong quá khứ → quá khứ đơn."),
      q("They ___ football when it started to rain.", ["were playing", "played since", "are playing", "have played"], 0, "Đang chơi thì mưa xen vào → were playing."),
      q("He ___ his whole life to helping the poor.", ["admired", "devoted", "achieved", "wrote"], 1, "devote … to + V-ing = cống hiến cho."),
    ],
  },
  "12-u2": {
    guide: {
      steps: [
        { do: "Tìm dấu hiệu của quá khứ.", why: "yesterday, last year, would have + V3 ở vế kia. Giả định trái với quá khứ là loại 3." },
        { do: "Vế If: had + V3.", why: "Không dùng would have trong vế If." },
        { do: "Vế chính: would/could have + V3.", why: "have luôn giữ nguyên, không đổi thành has hay had." },
        { do: "Khi viết lại câu, đảo khẳng định và phủ định.", why: "Thực tế đã xảy ra thì giả định là không xảy ra, và ngược lại." },
      ],
      worked: {
        question: "Viết lại: \"He didn't study, so he failed the exam.\" → If he ___.",
        think: ["Chuyện đã qua nên dùng loại 3.", "Thực tế: didn't study. Đảo lại thành khẳng định: If he had studied.", "Thực tế: failed. Đảo lại thành phủ định: he wouldn't have failed."],
        answer: "If he had studied, he wouldn't have failed the exam.",
      },
      traps: [
        { wrong: "If I would have known, I would have come.", right: "If I had known, I would have come.", why: "Vế If chỉ dùng had + V3." },
        { wrong: "She would has passed.", right: "She would have passed.", why: "Sau would luôn là have, kể cả với she." },
      ],
      reading: {
        title: "Leaving the village",
        text: "Quang left his village at eighteen because there was no work. In the city he found a job in a factory, but his room was tiny and the rent took half his salary. After five years, he returned home with some savings and new skills. He opened a small furniture workshop that now employs nine people. \"If I had never gone to the city, I would never have learned this trade,\" he says. \"But I am glad I came back.\"",
        vi: "Quang rời làng năm mười tám tuổi vì không có việc làm. Ở thành phố anh tìm được việc trong nhà máy, nhưng phòng trọ chật và tiền thuê mất nửa lương. Sau năm năm, anh về quê với ít tiền tiết kiệm và tay nghề mới. Anh mở một xưởng mộc nhỏ, nay có chín người làm. \"Nếu chưa từng lên thành phố, tôi đã không học được nghề này,\" anh nói. \"Nhưng tôi mừng vì đã trở về.\"",
        questions: [
          q("Why did Quang leave his village?", ["To study", "To find work", "To join his family", "To open a workshop"], 1, "because there was no work → đi tìm việc."),
          q("Which statement is TRUE according to the passage?", ["Quang never went to the city.", "His rent was half of his salary.", "He still works in a factory.", "He employs five people."], 1, "the rent took half his salary. Five là số năm ở thành phố, còn số người làm là nine."),
          q("The word \"trade\" in the passage is closest in meaning to ___.", ["exchange", "skilled job", "price", "city"], 1, "trade có nghĩa buôn bán, nhưng ở đây nói về xưởng mộc nên nghĩa là nghề có tay nghề."),
        ],
      },
    },
    more: [
      q("If we ___ earlier, we wouldn't have missed the bus.", ["left", "had left", "have left", "would leave"], 1, "Vế chính wouldn't have missed → loại 3 → had left."),
      q("She would have got the job if she ___ better English.", ["spoke", "had spoken", "speaks", "would speak"], 1, "would have got → loại 3 → had + V3."),
      q("\"I didn't see you, so I didn't say hello.\" nghĩa là: If I had seen you, I ___ hello.", ["would say", "will say", "would have said", "said"], 2, "Đảo thành khẳng định, vế chính loại 3 → would have said."),
      q("Many people move from ___ areas to big cities to find work.", ["rural", "urban", "overloaded", "smart"], 0, "Chuyển từ nông thôn lên thành phố → rural."),
    ],
  },
  "12-u3": {
    guide: {
      steps: [
        { do: "Phân loại câu hỏi gốc.", why: "Bắt đầu bằng Do, Are, Will, Can: thêm if/whether. Bắt đầu bằng What, Where, Why, How: giữ nguyên từ để hỏi." },
        { do: "Đưa về trật tự câu kể.", why: "Chủ ngữ đứng trước động từ, bỏ do/does/did." },
        { do: "Lùi thì.", why: "do → did, is → was, will → would, can → could, did → had done." },
        { do: "Đổi ngôi và từ chỉ thời gian.", why: "you → I/he/she, my → his/her, tomorrow → the next day, here → there, now → then." },
        { do: "Bỏ dấu chấm hỏi.", why: "Câu tường thuật là câu kể." },
      ],
      worked: {
        question: "Tường thuật: \"Can you help me tomorrow?\" Lan asked Nam.",
        think: ["Bắt đầu bằng Can nên thêm if.", "you là Nam nên đổi thành he; trật tự câu kể: he could help. can lùi thành could.", "me là Lan nên đổi thành her; tomorrow đổi thành the next day."],
        answer: "Lan asked Nam if he could help her the next day.",
      },
      traps: [
        { wrong: "She asked me where did I live.", right: "She asked me where I lived.", why: "Không đảo ngữ, không dùng did." },
        { wrong: "He asked that I was tired.", right: "He asked if I was tired.", why: "Câu hỏi Yes/No dùng if/whether, không dùng that." },
      ],
      reading: {
        title: "Thirty days without plastic",
        text: "In March, Linh decided to live without single-use plastic for thirty days. The first week was the hardest. Shopkeepers were surprised and asked her why she had brought her own boxes. By the third week, she was carrying a cloth bag, a bottle and a metal spoon everywhere. She also saved money, since she no longer bought bottled water. Linh admits that she failed twice, but she says that small, regular changes matter more than being perfect.",
        vi: "Tháng Ba, Linh quyết định sống ba mươi ngày không dùng nhựa một lần. Tuần đầu khó nhất. Người bán hàng ngạc nhiên và hỏi vì sao cô mang hộp riêng. Đến tuần thứ ba, đi đâu cô cũng mang túi vải, bình nước và thìa kim loại. Cô còn tiết kiệm được tiền vì không mua nước đóng chai nữa. Linh thừa nhận đã thất bại hai lần, nhưng cô nói thay đổi nhỏ và đều đặn quan trọng hơn sự hoàn hảo.",
        questions: [
          q("Why were the shopkeepers surprised?", ["Linh had no money.", "Linh brought her own boxes.", "Linh bought too much.", "Linh was late."], 1, "asked her why she had brought her own boxes. Đây cũng là một câu tường thuật."),
          q("How did Linh save money?", ["She stopped buying bottled water.", "She sold her boxes.", "She stopped eating out.", "She worked in a shop."], 0, "since ở đây nghĩa là vì: she no longer bought bottled water."),
          q("Linh would most likely agree that ___.", ["only perfect people can live green", "small habits are worth keeping", "plastic is necessary", "thirty days is too short"], 1, "small, regular changes matter more than being perfect."),
        ],
      },
    },
    more: [
      q("\"Will you come?\" → He asked me ___.", ["if I will come", "if I would come", "would I come", "that I would come"], 1, "Yes/No → if; will → would; trật tự câu kể."),
      q("\"Where is the recycling bin?\" → She asked where the recycling bin ___.", ["is it", "was", "were", "did be"], 1, "Trật tự câu kể và lùi thì: is → was."),
      q("\"Did you turn off the lights?\" → Mum asked me if I ___ off the lights.", ["turn", "had turned", "have turned", "did turn"], 1, "Quá khứ đơn lùi thành quá khứ hoàn thành: had turned."),
      q("Glass bottles are ___; you can use them again and again.", ["single-use", "reusable", "extreme", "overloaded"], 1, "Dùng đi dùng lại được → reusable."),
    ],
  },
  "12-u4": {
    guide: {
      steps: [
        { do: "Xem có dấu phẩy không.", why: "Có dấu phẩy là mệnh đề không xác định: loại ngay that." },
        { do: "Nhìn từ ngay sau chỗ trống.", why: "Danh từ không có mạo từ (CV, experience) thì nghĩ đến whose. Động từ thì who/which." },
        { do: "Nếu phía trước là nơi chốn, xem mệnh đề sau đủ hay thiếu.", why: "Đủ chủ ngữ và tân ngữ: where. Còn thiếu: which/that." },
        { do: "which sau dấu phẩy có thể thay cho cả câu.", why: "He got the job, which made his parents happy." },
      ],
      worked: {
        question: "\"This is the company ___ my sister runs.\" Chọn where hay which?",
        think: ["the company là nơi chốn nên dễ chọn where.", "Kiểm tra mệnh đề sau: my sister runs… điều hành cái gì? Thiếu tân ngữ.", "Còn thiếu thì dùng which. Nếu là my sister works thì đã đủ, khi đó mới dùng where."],
        answer: "This is the company which my sister runs.",
      },
      traps: [
        { wrong: "Ha Noi, that is the capital, is busy.", right: "Ha Noi, which is the capital, is busy.", why: "Sau dấu phẩy không dùng that." },
        { wrong: "The man who car was stolen called the police.", right: "The man whose car was stolen called the police.", why: "Xe của người đàn ông: sở hữu thì dùng whose." },
      ],
      reading: {
        title: "A different path",
        text: "Many students think that university is the only way to a good career. Tuan, whose marks were average, chose an apprenticeship instead. He spent three days a week in a factory and two days in a vocational school. The company paid him while he was learning, which helped his family. After three years, he had a qualification, practical experience and a job offer. His advice to younger students is simple: choose the path that suits you, not the one that impresses others.",
        vi: "Nhiều học sinh nghĩ đại học là con đường duy nhất dẫn đến sự nghiệp tốt. Tuấn, có điểm số trung bình, lại chọn học nghề. Mỗi tuần anh ở nhà máy ba ngày và ở trường nghề hai ngày. Công ty trả lương trong lúc học, điều này giúp đỡ gia đình anh. Sau ba năm, anh có bằng nghề, kinh nghiệm thực tế và một lời mời làm việc. Lời khuyên của anh cho các em rất đơn giản: hãy chọn con đường hợp với mình, đừng chọn con đường để người khác nể.",
        questions: [
          q("How many days a week was Tuan at the factory?", ["Two", "Three", "Five", "Six"], 1, "three days a week in a factory and two days in a vocational school."),
          q("What does \"which\" refer to in the passage?", ["the factory", "the company", "the fact that he was paid while learning", "his family"], 2, "which sau dấu phẩy thay cho cả ý phía trước: công ty trả lương trong lúc học."),
          q("What is Tuan's advice?", ["Go to university.", "Choose what suits you.", "Work in a factory.", "Impress other people."], 1, "choose the path that suits you, not the one that impresses others."),
        ],
      },
    },
    more: [
      q("My sister, ___ works for a bank, is very busy.", ["that", "who", "whose", "which"], 1, "Có dấu phẩy, thay cho người, làm chủ ngữ → who."),
      q("I know a girl ___ father is a famous chef.", ["who", "whose", "which", "that"], 1, "father không có mạo từ, là bố của cô gái → whose."),
      q("The town ___ I grew up is near the sea.", ["which", "where", "who", "whose"], 1, "I grew up đã đủ nghĩa, nơi chốn → where."),
      q("Working well in a team is one of the most important ___.", ["interviews", "CVs", "soft skills", "salaries"], 2, "Làm việc nhóm là một kỹ năng mềm."),
    ],
  },
};
