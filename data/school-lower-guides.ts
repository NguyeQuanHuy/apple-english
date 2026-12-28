import type { SchoolGuide, SchoolQuiz } from "./school-types";

/** Shorthand: question, options, index of the right one, explanation. Options are shuffled when shown. */
const q = (prompt: string, options: string[], correctIndex: number, explain: string): SchoolQuiz => ({ prompt, options, correctIndex, explain });

// THCS: cách làm từng dạng bài, bài đọc và câu luyện thêm. Khoá là "lớp-bài". Hiện có đủ lớp 6–9.
export const LOWER_GUIDES: Record<string, { guide: SchoolGuide; more: SchoolQuiz[] }> = {
  "6-u1": {
    guide: {
      steps: [
        { do: "Tìm từ chỉ thời gian.", why: "every day, usually, on Mondays chỉ thói quen. now, at the moment, Look!, Listen! chỉ việc đang diễn ra." },
        { do: "Chọn thì.", why: "Thói quen dùng hiện tại đơn. Đang diễn ra dùng hiện tại tiếp diễn." },
        { do: "Nhìn chủ ngữ rồi chia động từ.", why: "Hiện tại đơn: he/she/it thêm s hoặc es. Tiếp diễn: I am, he/she/it is, you/we/they are + V-ing." },
        { do: "Kiểm tra đã đủ am/is/are chưa.", why: "Thiếu am/is/are trước V-ing là lỗi nhiều bạn mắc nhất." },
      ],
      worked: {
        question: "\"Be quiet! The baby ___ (sleep).\"",
        think: ["Be quiet! (Trật tự nào!) cho biết việc đang xảy ra ngay lúc này.", "Vậy dùng hiện tại tiếp diễn: am/is/are + V-ing.", "The baby là một em bé, số ít, nên dùng is."],
        answer: "Be quiet! The baby is sleeping.",
      },
      traps: [
        { wrong: "She is go to school every day.", right: "She goes to school every day.", why: "Thói quen thì không có is, chỉ thêm es vào go." },
        { wrong: "They playing football now.", right: "They are playing football now.", why: "V-ing phải có am/is/are đứng trước." },
      ],
      reading: {
        title: "My first week",
        text: "My name is An and I am in Grade 6. My new school is big and it has a green gate. We wear a uniform from Monday to Friday. I have five lessons every morning. My favourite subject is Science because we do experiments. It is break time now. My classmates are playing in the yard, but I am sitting in the library. I am writing a letter to my old teacher.",
        vi: "Mình tên là An, học lớp 6. Trường mới của mình rộng và có cổng màu xanh lá. Chúng mình mặc đồng phục từ thứ Hai đến thứ Sáu. Sáng nào mình cũng học năm tiết. Môn mình thích nhất là Khoa học vì được làm thí nghiệm. Bây giờ là giờ ra chơi. Các bạn đang chơi ngoài sân, còn mình đang ngồi trong thư viện. Mình đang viết thư cho cô giáo cũ.",
        questions: [
          q("Why does An like Science?", ["It is easy.", "They do experiments.", "The teacher is funny.", "It is short."], 1, "Sau because: we do experiments."),
          q("Where is An now?", ["In the yard", "In the library", "In the classroom", "At home"], 1, "I am sitting in the library. Các bạn khác mới ở ngoài sân (yard)."),
          q("What is An doing?", ["Playing", "Doing an experiment", "Writing a letter", "Reading a book"], 2, "I am writing a letter to my old teacher."),
        ],
      },
    },
    more: [
      q("My sister ___ to school by bike every morning.", ["go", "goes", "is going", "going"], 1, "every morning → hiện tại đơn; my sister số ít → goes."),
      q("It's 9 p.m. I ___ my homework at the moment.", ["do", "does", "am doing", "doing"], 2, "at the moment → hiện tại tiếp diễn: am doing."),
      q("___ they studying in the library now?", ["Do", "Does", "Are", "Is"], 2, "Có studying và now → câu hỏi tiếp diễn; they → Are."),
      q("You need a ___ to draw a circle in Maths.", ["compass", "uniform", "timetable", "library"], 0, "Vẽ hình tròn cần com-pa → compass."),
    ],
  },
  "6-u2": {
    guide: {
      steps: [
        { do: "Tìm danh từ đứng sau there is/are.", why: "Danh từ này quyết định dùng is hay are." },
        { do: "Xem số ít hay số nhiều.", why: "a, an, one và danh từ không đếm được đi với is. Số từ hai trở lên, some + danh từ có s đi với are." },
        { do: "Hình dung vị trí của hai đồ vật.", why: "Vẽ nhanh ra nháp: ở trong là in, ở trên mặt là on, ở dưới là under." },
        { do: "Có and giữa hai vật thì nghĩ đến between.", why: "between A and B = ở giữa A và B." },
      ],
      worked: {
        question: "\"There ___ (be) some books ___ the shelf.\"",
        think: ["Danh từ là some books, có s nên là số nhiều: are.", "Sách nằm trên mặt kệ, chạm vào kệ.", "Ở trên bề mặt thì dùng on."],
        answer: "There are some books on the shelf.",
      },
      traps: [
        { wrong: "There are a table in the room.", right: "There is a table in the room.", why: "a table là số ít." },
        { wrong: "There have two beds.", right: "There are two beds.", why: "Nói \"có cái gì ở đâu\" dùng there is/are, không dùng there have." },
      ],
      reading: {
        title: "Grandma's little house",
        text: "My grandma lives in a small house near the river. There are only three rooms: a living room, a bedroom and a kitchen. The kitchen is my favourite place. There is an old wooden table in the middle and a fridge next to the door. Grandma keeps her cookies in a blue box on the fridge, so I need a chair to get them! Behind the house, there is a garden with four mango trees.",
        vi: "Bà mình sống trong ngôi nhà nhỏ gần sông. Nhà chỉ có ba phòng: phòng khách, phòng ngủ và bếp. Bếp là nơi mình thích nhất. Ở giữa có cái bàn gỗ cũ và có tủ lạnh cạnh cửa ra vào. Bà để bánh quy trong chiếc hộp xanh trên nóc tủ lạnh, nên mình phải dùng ghế mới lấy được! Sau nhà có khu vườn với bốn cây xoài.",
        questions: [
          q("How many rooms are there in the house?", ["Two", "Three", "Four", "Five"], 1, "There are only three rooms. Số four là số cây xoài."),
          q("Where are the cookies?", ["In the fridge", "Under the table", "In a box on the fridge", "Behind the house"], 2, "in a blue box on the fridge: trên nóc tủ lạnh, không phải trong tủ lạnh."),
          q("What is behind the house?", ["A river", "A garden", "A kitchen", "A school"], 1, "Behind the house, there is a garden."),
        ],
      },
    },
    more: [
      q("___ there a TV in your bedroom?", ["Are", "Is", "Do", "Has"], 1, "a TV là số ít → Is there…?"),
      q("There ___ any chairs in the kitchen.", ["isn't", "aren't", "don't", "hasn't"], 1, "any chairs là số nhiều, câu phủ định → aren't."),
      q("The clock is ___ the wall.", ["on", "in", "under", "between"], 0, "Đồng hồ treo trên tường → on the wall."),
      q("I put my clothes in the ___.", ["fridge", "sofa", "wardrobe", "kitchen"], 2, "Quần áo để trong tủ quần áo → wardrobe."),
    ],
  },
  "6-u3": {
    guide: {
      steps: [
        { do: "Nhìn từ sau chỗ trống.", why: "Chỉ có tính từ (kind, tall) thì dùng be. Có danh từ (hair, eyes) thì dùng have/has." },
        { do: "Chia theo chủ ngữ.", why: "he/she và tên một người đi với is hoặc has. they và hai người trở lên đi với are hoặc have." },
        { do: "Có nhiều tính từ thì xếp thứ tự.", why: "Kích thước, độ dài đứng trước. Rồi đến kiểu dáng, màu sắc. Danh từ đứng cuối: long straight black hair." },
        { do: "Kiểm tra số nhiều của danh từ.", why: "eyes có s vì có hai mắt. hair không có s." },
      ],
      worked: {
        question: "Viết câu: \"Linh / big / brown / eyes\"",
        think: ["Có danh từ eyes nên dùng have/has.", "Linh là một người nên dùng has.", "Kích thước big đứng trước màu brown."],
        answer: "Linh has big brown eyes.",
      },
      traps: [
        { wrong: "She is long hair.", right: "She has long hair.", why: "hair là danh từ nên dùng has." },
        { wrong: "He has tall.", right: "He is tall.", why: "tall là tính từ nên dùng is." },
      ],
      reading: {
        title: "My best friend, Bao",
        text: "Bao is my best friend. He is short and thin, and he has curly black hair. When we met in Grade 1, he was very shy. He never put up his hand in class. Then he joined the drama club. Now he is confident and funny, and he can make everybody laugh. Bao is also kind. When I forget my lunch, he always gives me half of his.",
        vi: "Bảo là bạn thân nhất của mình. Bạn ấy thấp, gầy, có mái tóc đen xoăn. Hồi mới gặp ở lớp 1, Bảo rất nhút nhát, chẳng bao giờ giơ tay trong lớp. Rồi bạn ấy tham gia câu lạc bộ kịch. Giờ Bảo tự tin, vui tính và có thể làm mọi người cười. Bảo còn tốt bụng nữa. Khi mình quên mang bữa trưa, bạn ấy luôn chia cho mình một nửa.",
        questions: [
          q("What does Bao look like?", ["Tall with straight hair", "Short with curly hair", "Tall and strong", "Short with brown hair"], 1, "He is short and thin, and he has curly black hair."),
          q("What helped Bao become confident?", ["The drama club", "His teacher", "The football team", "His lunch"], 0, "Then he joined the drama club. Now he is confident."),
          q("How do we know Bao is kind?", ["He makes people laugh.", "He puts up his hand.", "He shares his lunch.", "He is thin."], 2, "Câu ngay sau kind nêu ví dụ: he always gives me half of his (lunch)."),
        ],
      },
    },
    more: [
      q("My friends ___ very funny.", ["is", "are", "has", "have"], 1, "funny là tính từ, my friends số nhiều → are."),
      q("The twins ___ blue eyes.", ["is", "are", "has", "have"], 3, "blue eyes là danh từ, the twins số nhiều → have."),
      q("She has ___.", ["short brown hair", "brown short hair", "hair short brown", "short hair brown"], 0, "Độ dài trước, màu sắc sau, danh từ cuối: short brown hair."),
      q("Nam always gets good marks. He is very ___.", ["shy", "clever", "curly", "short"], 1, "Luôn được điểm cao → thông minh: clever."),
    ],
  },
  "6-u4": {
    guide: {
      steps: [
        { do: "Tìm than hoặc the.", why: "Có than là so sánh hơn. Có the trước chỗ trống, hoặc in the world, in my class, là so sánh nhất." },
        { do: "Đếm âm tiết của tính từ.", why: "Một âm tiết như long, high, big thì thêm er hoặc est." },
        { do: "Viết đúng chính tả.", why: "big → bigger, hot → hotter: gấp đôi phụ âm cuối. large → larger: chỉ thêm r." },
        { do: "Nhớ từ đặc biệt.", why: "good → better → the best. bad → worse → the worst." },
      ],
      worked: {
        question: "\"Today is ___ (hot) than yesterday.\"",
        think: ["Có than nên là so sánh hơn.", "hot có một âm tiết nên thêm er.", "hot có một nguyên âm + một phụ âm cuối nên gấp đôi t: hotter."],
        answer: "Today is hotter than yesterday.",
      },
      traps: [
        { wrong: "This river is more long than that one.", right: "This river is longer than that one.", why: "Tính từ ngắn thêm er, không dùng more." },
        { wrong: "It is highest mountain in Viet Nam.", right: "It is the highest mountain in Viet Nam.", why: "So sánh nhất phải có the." },
      ],
      reading: {
        title: "Into the cave",
        text: "Son Doong is in Quang Binh. It is the largest cave in the world. A local man, Ho Khanh, found it when he was looking for a place to hide from the rain. Inside the cave, there is a river and even a small forest with tall trees. Visitors must walk and climb for several days, so they need strong legs. Only a small number of people can visit it each year. This rule helps to protect the cave.",
        vi: "Sơn Đoòng nằm ở Quảng Bình. Đây là hang động lớn nhất thế giới. Một người dân địa phương, ông Hồ Khanh, tìm thấy nó khi đang tìm chỗ trú mưa. Trong hang có một dòng sông và cả một khu rừng nhỏ với cây cao. Du khách phải đi bộ và leo trèo vài ngày nên cần đôi chân khoẻ. Mỗi năm chỉ một số ít người được vào thăm. Quy định này giúp bảo vệ hang.",
        questions: [
          q("Why was Ho Khanh looking for a place?", ["To sleep", "To hide from the rain", "To find gold", "To swim"], 1, "a place to hide from the rain."),
          q("What can you find inside the cave?", ["A desert", "A village", "A river and a forest", "An island"], 2, "there is a river and even a small forest."),
          q("Why can only a few people visit each year?", ["To protect the cave", "It is too expensive to open.", "It is too dark.", "There is no road."], 0, "This rule helps to protect the cave: This rule chỉ câu ngay trước."),
        ],
      },
    },
    more: [
      q("An elephant is ___ than a horse.", ["heavy", "heavier", "heaviest", "more heavy"], 1, "Tính từ tận cùng y đổi thành ier: heavier than."),
      q("Minh is ___ student in my class.", ["taller", "tallest", "the tallest", "tall"], 2, "in my class → so sánh nhất, cần the: the tallest."),
      q("My mark is bad, but his mark is ___.", ["badder", "worse", "worst", "more bad"], 1, "bad → worse khi so sánh hai điểm."),
      q("Land with water all around it is an ___.", ["island", "desert", "mountain", "cave"], 0, "Vùng đất có nước bao quanh → island."),
    ],
  },
  "7-u1": {
    guide: {
      steps: [
        { do: "Khoanh động từ chỉ sở thích.", why: "like, love, enjoy, hate, dislike là tín hiệu để dùng V-ing." },
        { do: "Thêm ing cho động từ phía sau.", why: "Chỉ động từ thứ nhất chia theo chủ ngữ: She likes swimming." },
        { do: "Viết đúng chính tả.", why: "make → making: bỏ e. swim → swimming: gấp đôi m. play → playing: giữ nguyên." },
        { do: "Với câu hỏi, trả lời bằng trợ động từ.", why: "Do you like…? trả lời Yes, I do. Không trả lời Yes, I like." },
      ],
      worked: {
        question: "\"My brother ___ (enjoy) ___ (take) photos.\"",
        think: ["Động từ thứ nhất là enjoy. My brother số ít nên thêm s: enjoys.", "Sau enjoy luôn là V-ing.", "take tận cùng bằng e nên bỏ e rồi thêm ing: taking."],
        answer: "My brother enjoys taking photos.",
      },
      traps: [
        { wrong: "I enjoy to read comics.", right: "I enjoy reading comics.", why: "enjoy không đi với to V." },
        { wrong: "She like swim.", right: "She likes swimming.", why: "Thiếu s ở like và thiếu ing ở swim." },
      ],
      reading: {
        title: "Paper animals",
        text: "Thu started doing origami when she was in hospital two years ago. A nurse gave her some coloured paper and showed her how to make a bird. Thu loved it. She made a bird every day until she went home. Now she can make more than fifty different animals. On Saturdays, she teaches origami to small children at the same hospital. \"Paper is cheap and light,\" she says, \"and it makes people smile.\"",
        vi: "Thu bắt đầu gấp giấy khi nằm viện hai năm trước. Một cô y tá cho em ít giấy màu và chỉ cách gấp con chim. Thu rất thích. Mỗi ngày em gấp một con chim cho đến khi ra viện. Giờ em gấp được hơn năm mươi con vật khác nhau. Thứ Bảy, em dạy các bé gấp giấy ở chính bệnh viện đó. \"Giấy rẻ và nhẹ,\" em nói, \"và nó làm mọi người mỉm cười.\"",
        questions: [
          q("Who taught Thu to make a paper bird?", ["Her mother", "A doctor", "A nurse", "A child"], 2, "A nurse gave her some coloured paper and showed her how to make a bird."),
          q("What does Thu do on Saturdays?", ["She teaches children.", "She buys paper.", "She stays in bed.", "She visits a zoo."], 0, "On Saturdays, she teaches origami to small children."),
          q("How many different animals can Thu make now?", ["Two", "Exactly fifty", "More than fifty", "More than a hundred"], 2, "more than fifty different animals."),
        ],
      },
    },
    more: [
      q("They love ___ in the park at weekends.", ["skate", "skating", "skates", "skated"], 1, "love + V-ing → skating."),
      q("Does your father like ___ fish?", ["catching", "catches", "caught", "catch"], 0, "like + V-ing → catching."),
      q("My cousin ___ getting up early.", ["dislike", "dislikes", "disliking", "is dislike"], 1, "My cousin số ít → dislikes."),
      q("My grandfather grows flowers. His hobby is ___.", ["jogging", "painting", "gardening", "skating"], 2, "Trồng hoa → làm vườn: gardening."),
    ],
  },
  "7-u2": {
    guide: {
      steps: [
        { do: "Hỏi: đếm từng cái được không?", why: "one apple, two apples: đếm được. Không nói one water, two waters: không đếm được." },
        { do: "Câu muốn nói nhiều hơn hay ít hơn?", why: "Nhiều hơn thì dùng more cho cả hai loại, không phải nghĩ thêm." },
        { do: "Ít hơn thì chọn fewer hoặc less.", why: "fewer + danh từ số nhiều có s. less + danh từ không đếm được." },
        { do: "Nhớ nhóm không đếm được hay gặp.", why: "water, milk, sugar, salt, rice, meat, food, time, money, homework." },
      ],
      worked: {
        question: "\"Eat ___ salt and ___ hamburgers to stay healthy.\" (less / fewer)",
        think: ["salt (muối) không đếm từng cái được nên dùng less.", "hamburgers có s, đếm được nên dùng fewer.", "Kiểm tra nghĩa: ăn ít muối và ít hamburger để khoẻ. Hợp lý."],
        answer: "Eat less salt and fewer hamburgers to stay healthy.",
      },
      traps: [
        { wrong: "Drink less soft drinks.", right: "Drink fewer soft drinks.", why: "drinks có s là đếm được nên dùng fewer." },
        { wrong: "I have many homeworks.", right: "I have a lot of homework.", why: "homework không đếm được, không thêm s." },
      ],
      reading: {
        title: "Duc's new habits",
        text: "Last year, Duc felt tired all the time. He stayed up late to play games, ate junk food for breakfast and never did exercise. His doctor gave him three simple rules: sleep eight hours, eat more vegetables and move for thirty minutes a day. The first two weeks were hard. Then Duc began to cycle to school with a friend. Now he has more energy, and he still plays games, but only at weekends.",
        vi: "Năm ngoái, Đức lúc nào cũng mệt. Em thức khuya chơi game, ăn sáng bằng đồ ăn vặt và không bao giờ tập thể dục. Bác sĩ cho em ba quy tắc đơn giản: ngủ tám tiếng, ăn nhiều rau hơn và vận động ba mươi phút mỗi ngày. Hai tuần đầu rất khó. Rồi Đức bắt đầu đạp xe đi học cùng một người bạn. Giờ em có nhiều năng lượng hơn, vẫn chơi game nhưng chỉ vào cuối tuần.",
        questions: [
          q("Why was Duc tired?", ["He worked too hard.", "He had bad habits.", "He was very old.", "He cycled too much."], 1, "Câu sau liệt kê thói quen xấu: stayed up late, ate junk food, never did exercise."),
          q("Which is NOT one of the doctor's rules?", ["Sleep eight hours", "Eat more vegetables", "Stop playing games", "Move thirty minutes a day"], 2, "Ba quy tắc trong bài không có việc bỏ chơi game."),
          q("How does Duc go to school now?", ["By bus", "By bike", "On foot", "By car"], 1, "Duc began to cycle to school: cycle = đi xe đạp."),
        ],
      },
    },
    more: [
      q("We should spend ___ time on our phones.", ["fewer", "less", "many", "few"], 1, "time không đếm được → less."),
      q("There are ___ calories in an apple than in a cake.", ["less", "fewer", "much", "little"], 1, "calories có s, đếm được → fewer."),
      q("You look tired. You should get ___ sleep.", ["more", "fewer", "many", "a few"], 0, "Mệt nên cần ngủ nhiều hơn → more."),
      q("Don't ___. You have to get up at six.", ["do exercise", "stay up late", "eat vegetables", "drink water"], 1, "Phải dậy lúc sáu giờ → đừng thức khuya."),
    ],
  },
  "7-u3": {
    guide: {
      steps: [
        { do: "Tìm mốc thời gian đã kết thúc.", why: "yesterday, last week, in 2020, ago thì dùng quá khứ đơn, dừng ở đây." },
        { do: "Nếu không có, tìm dấu hiệu của hiện tại hoàn thành.", why: "ever, never, already, yet, so far, since, for." },
        { do: "Viết have/has + V3.", why: "he/she/it dùng has. V3 của động từ bất quy tắc phải học thuộc: go – went – gone, give – gave – given." },
        { do: "Chọn since hay for.", why: "since + mốc bắt đầu (since 2020). for + khoảng thời gian (for three years)." },
      ],
      worked: {
        question: "\"We ___ (not finish) the project yet.\"",
        think: ["yet ở cuối câu phủ định là dấu hiệu hiện tại hoàn thành.", "Chủ ngữ We nên dùng have, phủ định là haven't.", "V3 của finish là finished."],
        answer: "We haven't finished the project yet.",
      },
      traps: [
        { wrong: "I have visited Hue last summer.", right: "I visited Hue last summer.", why: "last summer là mốc đã kết thúc nên dùng quá khứ đơn." },
        { wrong: "She has worked here since two years.", right: "She has worked here for two years.", why: "two years là khoảng thời gian nên dùng for." },
      ],
      reading: {
        title: "Books on wheels",
        text: "Three years ago, a group of students in Nghe An found that the children in a mountain village had no library. They asked people in the city to donate old books. Then they put the books on an old motorbike cart and drove to the village every month. Since then, they have collected more than two thousand books. The children have even started to write their own stories. The group hopes to buy a small van next year.",
        vi: "Ba năm trước, một nhóm học sinh ở Nghệ An biết trẻ em ở một bản miền núi không có thư viện. Các bạn xin người ở thành phố tặng sách cũ. Rồi các bạn chất sách lên một chiếc xe kéo cũ và chở lên bản mỗi tháng. Từ đó đến nay, các bạn đã quyên được hơn hai nghìn cuốn sách. Bọn trẻ còn bắt đầu tự viết truyện. Nhóm hy vọng năm sau mua được một chiếc xe tải nhỏ.",
        questions: [
          q("What was the problem in the village?", ["There was no school.", "There was no library.", "There was no road.", "There were no children."], 1, "the children in a mountain village had no library."),
          q("How often did they go to the village?", ["Every day", "Every week", "Every month", "Every year"], 2, "drove to the village every month."),
          q("What do they want to do next year?", ["Buy a van", "Build a library", "Write stories", "Stop the project"], 0, "The group hopes to buy a small van next year."),
        ],
      },
    },
    more: [
      q("I ___ never ___ blood before.", ["have / donated", "has / donated", "did / donate", "am / donating"], 0, "never … before → hiện tại hoàn thành; I → have donated."),
      q("They ___ 50 trees yesterday.", ["have planted", "planted", "plant", "has planted"], 1, "yesterday → quá khứ đơn."),
      q("He has been a volunteer ___ 2021.", ["for", "since", "in", "ago"], 1, "2021 là mốc bắt đầu → since."),
      q("We visit ___ in a care home every month.", ["the elderly", "the charity", "the clean", "the donate"], 0, "Viện dưỡng lão có người cao tuổi → the elderly."),
    ],
  },
  "7-u4": {
    guide: {
      steps: [
        { do: "Hỏi: hai ý hợp nhau hay trái nhau?", why: "Trái nhau thì although, though, however, but. Hợp nhau theo nguyên nhân, kết quả thì because, so." },
        { do: "Nhìn dấu câu.", why: "Có dấu chấm ở trước và dấu phẩy ngay sau chỗ trống thì dùng However." },
        { do: "Hai mệnh đề trong cùng một câu thì dùng Although.", why: "Although đứng trước ý bất ngờ: Although it was cold, he swam." },
        { do: "Không dùng Although và but trong cùng một câu.", why: "Tiếng Việt nói \"mặc dù… nhưng\", tiếng Anh chỉ dùng một từ." },
      ],
      worked: {
        question: "Nối câu: \"The film was old. It was very exciting.\" (Although)",
        think: ["Phim cũ mà lại hấp dẫn: hai ý trái nhau.", "Although đứng trước ý thứ nhất: Although the film was old.", "Thêm dấu phẩy rồi viết ý thứ hai. Không thêm but."],
        answer: "Although the film was old, it was very exciting.",
      },
      traps: [
        { wrong: "Although he is rich, but he isn't happy.", right: "Although he is rich, he isn't happy.", why: "Đã có although thì bỏ but." },
        { wrong: "The film was long, however I liked it.", right: "The film was long. However, I liked it.", why: "However mở đầu câu mới và có dấu phẩy theo sau." },
      ],
      reading: {
        title: "A film made at school",
        text: "Last term, Class 7A made a ten-minute film about plastic waste. Quan was the director and Nhi wrote the plot. Although they had no money for a camera, they used a teacher's phone. Filming took three weekends because it rained twice. At first, the actors laughed every time they spoke. However, the final film was serious and moving. It won second prize in a city competition, and the class spent the money on new recycling bins.",
        vi: "Học kỳ trước, lớp 7A làm một bộ phim mười phút về rác thải nhựa. Quân làm đạo diễn, Nhi viết cốt truyện. Dù không có tiền mua máy quay, các bạn dùng điện thoại của một thầy cô. Quay phim mất ba cuối tuần vì trời mưa hai lần. Lúc đầu, cứ nói là các diễn viên lại cười. Tuy nhiên, bộ phim hoàn chỉnh nghiêm túc và cảm động. Phim giành giải nhì cuộc thi cấp thành phố, và lớp dùng tiền thưởng mua thùng rác tái chế mới.",
        questions: [
          q("What was the film about?", ["Plastic waste", "A teacher's phone", "The rain", "A competition"], 0, "a ten-minute film about plastic waste."),
          q("Why did filming take three weekends?", ["The camera broke.", "It rained twice.", "The director was ill.", "The actors were late."], 1, "Sau because: it rained twice."),
          q("What did the class do with the prize money?", ["Bought a camera", "Had a party", "Bought recycling bins", "Gave it to the teacher"], 2, "spent the money on new recycling bins."),
        ],
      },
    },
    more: [
      q("___ the actor is young, he is very famous.", ["However", "Although", "So", "But"], 1, "Trẻ mà rất nổi tiếng, hai mệnh đề trong một câu → Although."),
      q("I stayed at home ___ the tickets were too expensive.", ["although", "however", "because", "so"], 2, "Vé đắt là lý do ở nhà → because."),
      q("Although it rained, ___.", ["but we went out", "we went out", "however we went out", "so we went out"], 1, "Đã có Although thì không thêm but, however hay so."),
      q("The film made us laugh a lot. It was a ___.", ["horror film", "documentary", "comedy", "plot"], 2, "Phim làm cười → phim hài: comedy."),
    ],
  },
  "8-u1": {
    guide: {
      steps: [
        { do: "Khoanh động từ thứ nhất.", why: "Nó quyết định dạng của động từ thứ hai." },
        { do: "Nhớ hai nhóm bằng mẹo nghĩa.", why: "Nhóm to V thường hướng tới tương lai: want, plan, hope, decide. Nhóm V-ing thường nói về việc đang có: enjoy, finish, avoid, mind." },
        { do: "Gặp would like thì dùng to V.", why: "would like = want. Đừng nhầm với like + V-ing." },
        { do: "Gặp prefer thì nhìn cả câu.", why: "prefer V-ing to V-ing: thích làm việc này hơn việc kia." },
      ],
      worked: {
        question: "\"Would you like ___ (go) to the cinema tonight?\"",
        think: ["Có would like chứ không phải like.", "would like = muốn, thuộc nhóm to V.", "Vậy điền to go. Câu này là lời mời."],
        answer: "Would you like to go to the cinema tonight?",
      },
      traps: [
        { wrong: "I want going home.", right: "I want to go home.", why: "want + to V." },
        { wrong: "She prefers reading than watching TV.", right: "She prefers reading to watching TV.", why: "prefer đi với to, không đi với than." },
      ],
      reading: {
        title: "A weekend without a phone",
        text: "Phuong spent five hours a day on her phone. One Friday, her aunt invited her to a challenge: no phone until Monday. On Saturday morning, Phuong felt bored and checked her empty pocket every ten minutes. In the afternoon, she decided to repair an old chair with her aunt. On Sunday, she cycled around the lake with her cousins. When she turned on her phone on Monday, there were eighty messages. \"None of them was important,\" she said.",
        vi: "Phương dành năm tiếng mỗi ngày cho điện thoại. Một thứ Sáu nọ, dì rủ em tham gia thử thách: không điện thoại đến thứ Hai. Sáng thứ Bảy, Phương thấy chán và cứ mười phút lại sờ vào túi áo trống không. Buổi chiều, em quyết định cùng dì sửa một chiếc ghế cũ. Chủ nhật, em đạp xe quanh hồ với các anh chị em họ. Khi mở điện thoại hôm thứ Hai, có tám mươi tin nhắn. \"Chẳng tin nào quan trọng cả,\" em nói.",
        questions: [
          q("How long was the challenge?", ["One day", "One weekend", "One week", "One month"], 1, "Từ thứ Sáu đến thứ Hai, tức là một cuối tuần. Tên bài cũng cho biết: A weekend without a phone."),
          q("What did Phuong do on Saturday afternoon?", ["She cycled.", "She repaired a chair.", "She read messages.", "She slept."], 1, "In the afternoon, she decided to repair an old chair."),
          q("What did Phuong learn?", ["Her phone was broken.", "Her friends were angry.", "She did not miss anything important.", "Cycling is dangerous."], 2, "None of them was important: tám mươi tin nhắn mà không có tin nào quan trọng."),
        ],
      },
    },
    more: [
      q("Do you mind ___ me with this DIY project?", ["help", "to help", "helping", "helped"], 2, "mind + V-ing."),
      q("They hope ___ the competition.", ["winning", "to win", "win", "won"], 1, "hope + to V."),
      q("I'd like ___ a new hobby this summer.", ["start", "starting", "to start", "started"], 2, "I'd like = I would like + to V."),
      q("At weekends, we usually ___ with friends at the mall.", ["hang out", "hang up", "hang on", "hang over"], 0, "hang out with friends = đi chơi với bạn."),
    ],
  },
  "8-u2": {
    guide: {
      steps: [
        { do: "Hỏi: từ cần điền bổ nghĩa cho cái gì?", why: "Cho danh từ hoặc đứng sau be thì dùng tính từ. Cho động từ thường (run, drive, work) thì dùng trạng từ." },
        { do: "Đổi tính từ sang trạng từ.", why: "slow → slowly, careful → carefully. fast, hard, early, late giữ nguyên." },
        { do: "Chuyển sang so sánh hơn.", why: "Trạng từ có ly thì thêm more. fast, hard, early, late thì thêm er." },
        { do: "Nhớ hai từ đặc biệt.", why: "well → better, badly → worse." },
      ],
      worked: {
        question: "\"Please speak ___ (slow). I can't understand you.\"",
        think: ["Từ cần điền bổ nghĩa cho động từ speak nên phải là trạng từ: slowly.", "Người nói muốn nghe chậm hơn bây giờ, tức là so sánh hơn.", "slowly có đuôi ly nên thêm more."],
        answer: "Please speak more slowly.",
      },
      traps: [
        { wrong: "He drives more careful than me.", right: "He drives more carefully than me.", why: "Bổ nghĩa cho drives nên cần trạng từ." },
        { wrong: "She works hardlier than us.", right: "She works harder than us.", why: "Trạng từ của hard vẫn là hard. hardly có nghĩa khác: hầu như không." },
      ],
      reading: {
        title: "Two mornings",
        text: "In Ha Noi, Kien wakes up to the noise of motorbikes. In his grandparents' village, he wakes up to the sound of chickens. Every summer, he spends a month there. During the harvest, everybody gets up earlier than usual, and Kien helps to carry rice home. The work is hard, but he sleeps more deeply than in the city. The village is not very convenient, because the nearest supermarket is ten kilometres away. Kien does not care. \"The stars are better here,\" he says.",
        vi: "Ở Hà Nội, Kiên thức dậy vì tiếng xe máy. Ở làng của ông bà, em thức dậy vì tiếng gà. Hè nào em cũng về đó một tháng. Vào mùa gặt, ai cũng dậy sớm hơn thường lệ, và Kiên giúp mang lúa về nhà. Việc vất vả nhưng em ngủ sâu hơn ở thành phố. Làng không tiện lợi lắm vì siêu thị gần nhất cách mười cây số. Kiên không bận tâm. \"Sao ở đây đẹp hơn,\" em nói.",
        questions: [
          q("What wakes Kien up in the village?", ["Motorbikes", "Chickens", "His grandparents", "The stars"], 1, "he wakes up to the sound of chickens. Motorbikes là ở Hà Nội."),
          q("Why is the village not convenient?", ["The supermarket is far away.", "There is no electricity.", "The work is hard.", "It is noisy."], 0, "because the nearest supermarket is ten kilometres away."),
          q("How does Kien feel about the village?", ["He finds it boring.", "He is afraid of it.", "He likes it.", "He wants to leave early."], 2, "Kien does not care (về sự bất tiện) và khen The stars are better here."),
        ],
      },
    },
    more: [
      q("The bus arrived ___ than we expected.", ["late", "later", "more late", "latest"], 1, "late là trạng từ ngắn → later than."),
      q("Children in the village play ___ than those in the city.", ["free", "more freely", "freelier", "most freely"], 1, "Bổ nghĩa cho play → trạng từ freely → more freely."),
      q("I did ___ in this test than in the last one. I only got 4 marks.", ["badly", "worse", "bad", "worst"], 1, "badly → worse khi so sánh hơn."),
      q("There is no noise here. It is very ___.", ["vast", "convenient", "peaceful", "crowded"], 2, "Không có tiếng ồn → yên bình: peaceful."),
    ],
  },
  "8-u3": {
    guide: {
      steps: [
        { do: "Tìm mệnh đề có If.", why: "If có thể ở đầu hoặc giữa câu. Đánh dấu mệnh đề nào là điều kiện, mệnh đề nào là kết quả." },
        { do: "Vế If: hiện tại đơn.", why: "Nhớ thêm s hoặc es với he/she/it, phủ định dùng don't/doesn't." },
        { do: "Vế kết quả: will hoặc won't + V.", why: "Dịch thử để biết kết quả là khẳng định hay phủ định." },
        { do: "Dấu phẩy.", why: "If đứng đầu câu thì có dấu phẩy ở giữa. If ở giữa câu thì không cần." },
      ],
      worked: {
        question: "\"If she ___ (not hurry), she ___ (miss) the bus.\"",
        think: ["Vế có If là she not hurry: dùng hiện tại đơn, phủ định với she là doesn't hurry.", "Vế còn lại là kết quả nên dùng will.", "Dịch: nếu không nhanh lên, cô ấy sẽ lỡ xe. Kết quả là khẳng định: will miss."],
        answer: "If she doesn't hurry, she will miss the bus.",
      },
      traps: [
        { wrong: "If it will rain, we will stay home.", right: "If it rains, we will stay home.", why: "Không dùng will trong vế If." },
        { wrong: "If he study hard, he will pass.", right: "If he studies hard, he will pass.", why: "Quên chia động từ với he." },
      ],
      reading: {
        title: "The river behind the market",
        text: "Ten years ago, children swam in the river behind Tan Market. Today the water is black and smells bad, because people throw rubbish into it. In May, students from the local school put a net across the river. In one week, it caught two hundred kilograms of waste. They showed photos of it at a village meeting, and many adults were surprised. The village now has a new rule: if someone throws rubbish into the river, they will have to join the next clean-up.",
        vi: "Mười năm trước, trẻ em bơi ở con sông sau chợ Tân. Giờ nước đen và hôi vì người ta vứt rác xuống. Tháng Năm, học sinh trường địa phương giăng một tấm lưới ngang sông. Trong một tuần, lưới giữ lại hai trăm ki-lô-gam rác. Các bạn cho xem ảnh ở cuộc họp làng, nhiều người lớn ngạc nhiên. Giờ làng có quy định mới: nếu ai vứt rác xuống sông, người đó sẽ phải tham gia buổi dọn dẹp kế tiếp.",
        questions: [
          q("Why is the river dirty?", ["People throw rubbish into it.", "Children swim in it.", "It doesn't rain.", "The net is broken."], 0, "because people throw rubbish into it."),
          q("What did the students use to collect the waste?", ["A boat", "A net", "Their hands", "A machine"], 1, "put a net across the river."),
          q("What will happen if someone throws rubbish into the river?", ["They will pay money.", "They will leave the village.", "They will have to help clean up.", "Nothing will happen."], 2, "they will have to join the next clean-up."),
        ],
      },
    },
    more: [
      q("If he ___ the light on, he will waste electricity.", ["leave", "leaves", "will leave", "left"], 1, "Vế If dùng hiện tại đơn; he → leaves."),
      q("We ___ animals if we protect the forests.", ["save", "will save", "saved", "saving"], 1, "Vế kết quả → will save."),
      q("If you don't water the plants, they ___.", ["die", "won't die", "will die", "died"], 2, "Không tưới thì cây sẽ chết → will die."),
      q("Walking to school helps to ___ air pollution.", ["reduce", "pollute", "cut down trees", "increase"], 0, "Đi bộ giúp giảm ô nhiễm → reduce."),
    ],
  },
  "8-u4": {
    guide: {
      steps: [
        { do: "Hỏi: đây là lời khuyên hay bắt buộc?", why: "Lời khuyên dùng should. Quy định, luật, phong tục bắt buộc dùng have to." },
        { do: "Câu phủ định: không nên hay không cần?", why: "shouldn't là không nên làm. don't have to là không cần, làm cũng được." },
        { do: "Tìm lý do trong câu bên cạnh.", why: "It's free, It's Sunday gợi ý không cần. It's rude, It's dangerous gợi ý không nên." },
        { do: "Chia have to theo chủ ngữ.", why: "he/she/it dùng has to, phủ định là doesn't have to. should thì không đổi." },
      ],
      worked: {
        question: "\"Tomorrow is Sunday. Hoa ___ get up early.\" (shouldn't / doesn't have to)",
        think: ["Lý do: mai là Chủ nhật, không phải đi học.", "Dậy sớm có xấu không? Không. Chỉ là không cần.", "Không cần thì dùng don't have to, với Hoa là doesn't have to."],
        answer: "Tomorrow is Sunday. Hoa doesn't have to get up early.",
      },
      traps: [
        { wrong: "She have to help her mum.", right: "She has to help her mum.", why: "she đi với has to." },
        { wrong: "You should to respect old people.", right: "You should respect old people.", why: "Sau should là động từ nguyên mẫu, không có to." },
      ],
      reading: {
        title: "Emma's first Tet",
        text: "Emma is from Canada. This year, she celebrated Tet with her friend Trang's family. Before they went, Trang gave her some advice. \"You should wear bright colours,\" she said, \"and you shouldn't sweep the floor on the first day, because people believe you will sweep the luck away.\" At dinner, Emma waited until the grandparents started eating. She was surprised when they gave her a red envelope. \"I didn't have to do anything,\" she laughed. \"I just said Happy New Year!\"",
        vi: "Emma đến từ Canada. Năm nay em ăn Tết cùng gia đình bạn Trang. Trước khi đến, Trang dặn vài điều. \"Cậu nên mặc màu tươi sáng,\" Trang nói, \"và không nên quét nhà ngày mùng Một, vì mọi người tin là sẽ quét mất may mắn.\" Lúc ăn tối, Emma đợi ông bà bắt đầu ăn trước. Em ngạc nhiên khi được tặng phong bao đỏ. \"Mình chẳng phải làm gì cả,\" em cười. \"Mình chỉ nói Chúc mừng năm mới thôi!\"",
        questions: [
          q("Why shouldn't people sweep the floor on the first day?", ["The floor is clean.", "They believe it sweeps away luck.", "It makes noise.", "They are too tired."], 1, "because people believe you will sweep the luck away."),
          q("When did Emma start eating?", ["Before everyone", "After the grandparents started", "At midnight", "After the children finished"], 1, "Emma waited until the grandparents started eating."),
          q("What did the grandparents give Emma?", ["A red envelope", "A new dress", "A cake", "A flower"], 0, "they gave her a red envelope: phong bao lì xì."),
        ],
      },
    },
    more: [
      q("My brother ___ wear a uniform. His school doesn't have one.", ["has to", "doesn't have to", "shouldn't", "should"], 1, "Trường không có đồng phục → không cần mặc."),
      q("You ___ point at people. It's impolite.", ["should", "have to", "shouldn't", "don't have to"], 2, "Bất lịch sự → không nên: shouldn't."),
      q("Drivers ___ stop at a red light. It's the law.", ["have to", "should to", "don't have to", "has to"], 0, "Luật → bắt buộc; Drivers số nhiều → have to."),
      q("At Tet, families remember their ___ and put food on the altar.", ["ancestors", "customs", "festivals", "manners"], 0, "Thắp hương, bày cỗ để tưởng nhớ tổ tiên → ancestors."),
    ],
  },
  "9-u1": {
    guide: {
      steps: [
        { do: "Đọc cả câu và đoán nghĩa còn thiếu bằng tiếng Việt.", why: "Biết mình cần nghĩa \"chăm sóc\" hay \"từ chối\" thì chọn nhanh hơn dịch từng đáp án." },
        { do: "Nhìn từ đứng sau chỗ trống.", why: "look after + người, turn down + lời mời, find out + thông tin. Tân ngữ gợi ý cụm động từ." },
        { do: "Nhớ nghĩa cả cụm, không dịch từng chữ.", why: "look là nhìn, after là sau, nhưng look after là chăm sóc." },
        { do: "Chia động từ theo thì và chủ ngữ.", why: "Chỉ động từ thay đổi, giới từ giữ nguyên: looks after, looked after." },
      ],
      worked: {
        question: "\"Lan was offered a job in the city, but she ___ it ___ to stay in her village.\" (turn down / set up)",
        think: ["but báo hiệu ý ngược lại: được mời làm việc nhưng ở lại làng. Nghĩa cần điền là từ chối.", "turn down = từ chối, set up = thành lập. Chọn turn down.", "Chuyện trong quá khứ (was offered) nên turn chia thành turned. it là đại từ nên phải đứng giữa: turned it down."],
        answer: "She turned it down to stay in her village.",
      },
      traps: [
        { wrong: "The music is loud. Please turn down it.", right: "The music is loud. Please turn it down.", why: "Với cụm tách được, đại từ it/them phải đứng giữa động từ và trạng từ." },
        { wrong: "She looks her grandmother after.", right: "She looks after her grandmother.", why: "look after không tách được." },
      ],
      reading: {
        title: "The last lantern maker",
        text: "Mr Hai is seventy and makes paper lanterns in a craft village near Hoi An. His grandfather set up the family workshop in 1930. Twenty years ago, almost every house in the village made lanterns, but many workshops closed down because young people moved to the city. Last year, his granddaughter started to post videos of his work online. Now visitors from many countries come to learn how to make a lantern. Mr Hai is happy that the craft will be passed down.",
        vi: "Ông Hải bảy mươi tuổi, làm đèn lồng giấy ở một làng nghề gần Hội An. Ông nội của ông lập xưởng gia đình năm 1930. Hai mươi năm trước, gần như nhà nào trong làng cũng làm đèn lồng, nhưng nhiều xưởng đã đóng cửa vì người trẻ lên thành phố. Năm ngoái, cháu gái ông bắt đầu đăng video công việc của ông lên mạng. Giờ khách từ nhiều nước đến học làm đèn lồng. Ông Hải vui vì nghề sẽ được truyền lại.",
        questions: [
          q("Who set up the workshop?", ["Mr Hai", "Mr Hai's grandfather", "Mr Hai's granddaughter", "A visitor"], 1, "His grandfather set up the family workshop in 1930. Cẩn thận: grandfather và granddaughter viết gần giống nhau."),
          q("Why did many workshops close down?", ["Lanterns were too cheap.", "Visitors stopped coming.", "Young people moved to the city.", "There was no paper."], 2, "Tìm closed down, ngay sau có because: young people moved to the city."),
          q("How did the granddaughter help?", ["She posted videos online.", "She gave him money.", "She moved to the city.", "She built a hotel."], 0, "his granddaughter started to post videos of his work online."),
        ],
      },
    },
    more: [
      q("He ___ the invitation because he was busy.", ["set up", "turned down", "looked after", "passed down"], 1, "Bận nên từ chối lời mời → turned down."),
      q("The old cinema ___ last year, and now it is a supermarket.", ["closed down", "found out", "looked after", "passed down"], 0, "Rạp không còn hoạt động nữa → closed down."),
      q("These skills are important. We must pass ___ to our children.", ["down them", "them down", "they down", "down"], 1, "Đại từ them đứng giữa: pass them down."),
      q("We were late because we were stuck in a ___.", ["craft village", "skyscraper", "traffic jam", "attraction"], 2, "be stuck in a traffic jam = bị kẹt xe."),
    ],
  },
  "9-u2": {
    guide: {
      steps: [
        { do: "Chọn said hay told.", why: "Có người nghe ngay sau thì dùng told (told me). Không có thì dùng said." },
        { do: "Đổi đại từ theo người nói và người nghe.", why: "\"I\" là người nói, \"you\" là người nghe. Xác định hai người này trước khi viết." },
        { do: "Lùi thì một bậc.", why: "am/is → was, are → were, do → did, will → would, can → could, have done → had done." },
        { do: "Đổi từ chỉ thời gian, nơi chốn.", why: "now → then, today → that day, tomorrow → the next day, yesterday → the day before, here → there." },
      ],
      worked: {
        question: "Viết lại: \"I will call you tomorrow,\" Minh said to Hoa. → Minh told ___.",
        think: ["told cần người nghe đứng ngay sau: Minh told Hoa.", "I là Minh nên đổi thành he. you là Hoa nên đổi thành her.", "will lùi thành would, tomorrow đổi thành the next day."],
        answer: "Minh told Hoa that he would call her the next day.",
      },
      traps: [
        { wrong: "She said me that she was tired.", right: "She told me that she was tired.", why: "Sau said không đặt người nghe trực tiếp. Có thể viết said to me." },
        { wrong: "He said that he will come.", right: "He said that he would come.", why: "Động từ said ở quá khứ thì bài thi yêu cầu lùi will thành would." },
      ],
      reading: {
        title: "Talking helps",
        text: "Before the final exams, Khanh could not sleep. He studied until two in the morning and drank a lot of coffee. One day, he fell asleep in class. His teacher did not shout at him. She told him that everybody felt anxious sometimes and asked him about his timetable. Together they made a new plan: two hours of study in the evening, a short walk and bed at ten thirty. After two weeks, Khanh said that he felt much better.",
        vi: "Trước kỳ thi cuối kỳ, Khánh không ngủ được. Em học đến hai giờ sáng và uống nhiều cà phê. Một hôm, em ngủ gật trong lớp. Cô giáo không mắng em. Cô nói rằng ai cũng có lúc lo lắng và hỏi em về thời gian biểu. Hai cô trò cùng lập kế hoạch mới: buổi tối học hai tiếng, đi bộ một chút và đi ngủ lúc mười rưỡi. Sau hai tuần, Khánh nói em thấy khá hơn nhiều.",
        questions: [
          q("What happened to Khanh in class?", ["He failed an exam.", "He fell asleep.", "He drank coffee.", "He shouted."], 1, "One day, he fell asleep in class."),
          q("What did the teacher do?", ["She shouted at him.", "She called his parents.", "She helped him make a plan.", "She gave him more homework."], 2, "Together they made a new plan. Chữ shout có trong bài nhưng đi với did not, đó là bẫy."),
          q("How many hours does Khanh study in the evening in the new plan?", ["One", "Two", "Three", "Ten"], 1, "two hours of study in the evening."),
        ],
      },
    },
    more: [
      q("\"I am reading now.\" → Mai said that she ___ then.", ["is reading", "was reading", "reads", "has read"], 1, "am reading lùi thành was reading; now → then."),
      q("My mother ___ me that dinner was ready.", ["said", "told", "spoke", "talked"], 1, "Có người nghe me đứng ngay sau → told."),
      q("\"We will visit you tomorrow.\" → They said they would visit us ___.", ["tomorrow", "the next day", "yesterday", "that day"], 1, "tomorrow → the next day."),
      q("Can you give me some ___ about my timetable?", ["advices", "advice", "advise", "an advice"], 1, "advice là danh từ không đếm được, không thêm s và không dùng an. advise là động từ."),
    ],
  },
  "9-u3": {
    guide: {
      steps: [
        { do: "Hỏi: thực tế bây giờ là gì?", why: "Câu ước luôn trái với thực tế. I wish I had a car nghĩa là tôi không có xe." },
        { do: "Lùi động từ về quá khứ đơn.", why: "have → had, live → lived, can → could, am/is/are → were." },
        { do: "Đảo khẳng định và phủ định khi viết lại câu.", why: "Thực tế I don't have thì ước I had. Thực tế It is hot thì ước it weren't hot." },
        { do: "Chia wish theo chủ ngữ.", why: "I/we/they wish, he/she wishes. Chỉ động từ phía sau mới lùi thì." },
      ],
      worked: {
        question: "Viết lại: \"I'm sorry I can't go with you.\" → I wish ___.",
        think: ["Thực tế: tôi không thể đi cùng bạn.", "Điều ước trái lại: tôi có thể đi. Vậy bỏ phủ định.", "can lùi thành could."],
        answer: "I wish I could go with you.",
      },
      traps: [
        { wrong: "I wish I can fly.", right: "I wish I could fly.", why: "Sau wish phải lùi thì: can → could." },
        { wrong: "I wish I didn't have a sister. (thực tế: không có chị gái và muốn có)", right: "I wish I had a sister.", why: "Thực tế phủ định thì câu ước là khẳng định." },
      ],
      reading: {
        title: "A trip that went wrong",
        text: "Last summer, Vy's family booked a package tour to Phu Quoc. When they arrived, the hotel was full because the travel company had made a mistake. They waited for three hours in the lobby. Finally, the manager found them a small guest house near a fishing village. There was no swimming pool, but the owner took them out on his boat and cooked fresh fish. \"I wish we could go back tomorrow,\" says Vy. It was the best holiday she has ever had.",
        vi: "Mùa hè năm ngoái, gia đình Vy đặt tour trọn gói đi Phú Quốc. Khi họ đến nơi, khách sạn hết phòng vì công ty du lịch nhầm lẫn. Họ đợi ba tiếng ở sảnh. Cuối cùng người quản lý tìm cho họ một nhà nghỉ nhỏ gần làng chài. Ở đó không có hồ bơi, nhưng chủ nhà chở họ ra khơi bằng thuyền và nấu cá tươi. \"Ước gì ngày mai nhà mình được quay lại,\" Vy nói. Đó là kỳ nghỉ tuyệt nhất Vy từng có.",
        questions: [
          q("What was the problem when they arrived?", ["The weather was bad.", "The hotel was full.", "The boat was broken.", "They lost their bags."], 1, "When they arrived, the hotel was full."),
          q("Where did they stay in the end?", ["In the hotel lobby", "In a small guest house", "On a boat", "At a friend's house"], 1, "in the end = Finally: the manager found them a small guest house."),
          q("How does Vy feel about the holiday?", ["She hated it.", "She was bored.", "She loved it.", "She was angry with the owner."], 2, "It was the best holiday she has ever had. Tên bài nói wrong nhưng kết thúc lại vui."),
        ],
      },
    },
    more: [
      q("It's raining. I wish it ___ raining.", ["isn't", "weren't", "won't be", "doesn't"], 1, "Thực tế đang mưa nên ước không mưa → weren't."),
      q("My sister ___ she lived near the sea.", ["wish", "wishes", "wishing", "is wish"], 1, "Chủ ngữ số ít → wishes."),
      q("\"I don't know his address.\" → I wish I ___ his address.", ["knew", "know", "didn't know", "have known"], 0, "Đảo phủ định thành khẳng định và lùi thì → knew."),
      q("Our ___ says we will visit the museum on Tuesday morning.", ["souvenir", "accommodation", "itinerary", "tourist"], 2, "Lịch trình ghi ngày giờ đi đâu → itinerary."),
    ],
  },
  "9-u4": {
    guide: {
      steps: [
        { do: "Hỏi: chủ ngữ làm hay được/bị làm?", why: "Edison làm việc phát minh: chủ động. Bóng đèn được phát minh: bị động." },
        { do: "Xác định thì.", why: "every year, sự thật chung là hiện tại đơn. last year, in 1990, ago là quá khứ đơn." },
        { do: "Chia be theo thì và chủ ngữ mới.", why: "am/is/are ở hiện tại, was/were ở quá khứ. Nhìn chủ ngữ mới, không nhìn chủ ngữ cũ." },
        { do: "Đổi động từ chính sang V3, thêm by nếu cần.", why: "Bỏ by people, by them, by someone vì không có thông tin mới." },
      ],
      worked: {
        question: "Đổi sang bị động: \"Students designed these robots in 2024.\"",
        think: ["Đưa tân ngữ these robots lên làm chủ ngữ.", "in 2024 và designed cho biết quá khứ đơn. these robots số nhiều nên dùng were.", "design đổi thành designed. Người làm là students, có ý nghĩa nên giữ by students."],
        answer: "These robots were designed by students in 2024.",
      },
      traps: [
        { wrong: "The house was build in 1990.", right: "The house was built in 1990.", why: "build, built, built: sau was cần V3." },
        { wrong: "The accident was happened last night.", right: "The accident happened last night.", why: "happen không có tân ngữ nên không có dạng bị động." },
      ],
      reading: {
        title: "A glove that speaks",
        text: "In 2023, two students from Can Tho wanted to help their neighbour, who cannot speak. They built a special glove with small sensors. When the neighbour makes a sign with her hand, the glove sends it to a phone and the phone says the word aloud. The first glove was made from old toys and cost less than 500,000 dong. It could only understand twenty words. The second one knows more than two hundred, and it is now used in three schools.",
        vi: "Năm 2023, hai học sinh ở Cần Thơ muốn giúp cô hàng xóm không nói được. Các em làm một chiếc găng tay đặc biệt gắn cảm biến nhỏ. Khi cô ra dấu bằng tay, găng gửi tín hiệu đến điện thoại và điện thoại đọc to từ đó. Chiếc găng đầu tiên làm từ đồ chơi cũ, tốn chưa đến 500.000 đồng, và chỉ hiểu hai mươi từ. Chiếc thứ hai biết hơn hai trăm từ và hiện được dùng ở ba trường học.",
        questions: [
          q("Why did the students build the glove?", ["To win a prize", "To help their neighbour", "To sell it to schools", "To play with it"], 1, "wanted to help their neighbour, who cannot speak."),
          q("What was the first glove made from?", ["Old phones", "Old toys", "New sensors only", "Paper"], 1, "The first glove was made from old toys: cũng là một câu bị động."),
          q("The word \"one\" in \"The second one\" refers to ___.", ["a school", "a phone", "a glove", "a word"], 2, "Câu trước nói The first glove, nên The second one là chiếc găng thứ hai."),
        ],
      },
    },
    more: [
      q("Rice ___ in the Mekong Delta.", ["grows by", "is grown", "is grew", "are grown"], 1, "grow, grew, grown. Rice không đếm được → is grown."),
      q("The new phone ___ last month.", ["is launched", "was launched", "were launched", "launches"], 1, "last month, chủ ngữ số ít → was launched."),
      q("\"They clean the classrooms every day.\" → The classrooms ___ every day.", ["are cleaned", "is cleaned", "were cleaned", "clean"], 0, "Hiện tại đơn, chủ ngữ mới số nhiều → are cleaned."),
      q("A dishwasher is a ___ that washes plates and cups.", ["launch", "device", "village", "pressure"], 1, "Máy rửa bát là một thiết bị → device."),
    ],
  },
};
