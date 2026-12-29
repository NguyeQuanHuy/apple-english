/** Graded short readings (A1 → B1), written for Apple English. Each sentence carries its Vietnamese meaning. */

import { READINGS_MORE } from "./readings-more";

export type ReadingSentence = { en: string; vi: string };
/** `w` is the word or phrase exactly as it appears in the text. */
export type ReadingWord = { w: string; vi: string; note?: string };
export type ReadingQuestion = { prompt: string; options: string[]; correctIndex: number; explain: string };
export type Reading = {
  id: string;
  level: "A1" | "A2" | "B1";
  title: string;
  titleEn: string;
  summary: string;
  paragraphs: ReadingSentence[][];
  words: ReadingWord[];
  questions: ReadingQuestion[];
};

const s = (en: string, vi: string): ReadingSentence => ({ en, vi });

const BASE: Reading[] = [
  // ───────── A1 ─────────
  {
    id: "morning",
    level: "A1",
    title: "Buổi sáng của Lan",
    titleEn: "Lan's morning",
    summary: "Một buổi sáng bình thường, trừ chuyện chiếc điện thoại.",
    paragraphs: [
      [
        s("Lan is a nurse in Da Nang.", "Lan là y tá ở Đà Nẵng."),
        s("She gets up at half past five every day.", "Ngày nào cô cũng dậy lúc năm rưỡi."),
        s("She drinks a glass of water and opens the window.", "Cô uống một cốc nước rồi mở cửa sổ."),
        s("The street is quiet at this time.", "Giờ này đường phố yên tĩnh."),
      ],
      [
        s("At six o'clock, she eats breakfast with her mother.", "Sáu giờ, cô ăn sáng cùng mẹ."),
        s("They usually have noodles.", "Hai mẹ con thường ăn mì."),
        s("Her mother talks a lot, but Lan is still sleepy.", "Mẹ nói rất nhiều, còn Lan vẫn buồn ngủ."),
      ],
      [
        s("Today Lan cannot find her phone.", "Hôm nay Lan không tìm thấy điện thoại."),
        s("She looks under the bed, in the kitchen and in her bag.", "Cô tìm dưới gầm giường, trong bếp và trong túi."),
        s("Her mother calls the number.", "Mẹ cô gọi vào số đó."),
        s("They hear music from the fridge!", "Hai người nghe tiếng nhạc phát ra từ tủ lạnh!"),
        s("The phone is next to the milk.", "Chiếc điện thoại nằm cạnh hộp sữa."),
        s("Lan laughs and goes to work.", "Lan bật cười rồi đi làm."),
      ],
    ],
    words: [
      { w: "nurse", vi: "y tá" },
      { w: "half past five", vi: "năm giờ rưỡi", note: "half past + giờ = giờ đó 30 phút" },
      { w: "quiet", vi: "yên tĩnh", note: "Đừng nhầm với quite (khá là)" },
      { w: "sleepy", vi: "buồn ngủ" },
      { w: "looks under", vi: "nhìn/tìm bên dưới" },
      { w: "fridge", vi: "tủ lạnh" },
      { w: "next to", vi: "bên cạnh" },
    ],
    questions: [
      { prompt: "What is Lan's job?", options: ["She is a teacher.", "She is a cook.", "She is a nurse."], correctIndex: 2, explain: "Câu đầu tiên: \"Lan is a nurse in Da Nang.\"" },
      { prompt: "What do Lan and her mother usually have for breakfast?", options: ["Noodles", "Bread", "Rice"], correctIndex: 0, explain: "\"They usually have noodles.\" Ở đây have nghĩa là ăn." },
      { prompt: "Where is the phone?", options: ["Under the bed", "In the fridge", "In her bag"], correctIndex: 1, explain: "Tiếng nhạc phát ra từ tủ lạnh, điện thoại nằm cạnh hộp sữa. Dưới gầm giường và trong túi là những chỗ cô đã tìm nhưng không thấy." },
      { prompt: "How do they find the phone?", options: ["They call the number.", "They ask a friend.", "They clean the house."], correctIndex: 0, explain: "\"Her mother calls the number.\" Nhờ vậy hai người nghe thấy tiếng nhạc." },
    ],
  },
  {
    id: "market",
    level: "A1",
    title: "Đi chợ với bà",
    titleEn: "At the market with Grandma",
    summary: "Nam tưởng đi chợ dễ lắm, cho đến khi bà để cậu mua cá.",
    paragraphs: [
      [
        s("It is Sunday morning.", "Sáng Chủ nhật."),
        s("Nam goes to the market with his grandmother.", "Nam đi chợ với bà."),
        s("The market is busy and noisy.", "Chợ đông và ồn ào."),
        s("There are red tomatoes, green vegetables and yellow bananas.", "Có cà chua đỏ, rau xanh và chuối vàng."),
      ],
      [
        s("Grandma wants to buy a fish.", "Bà muốn mua một con cá."),
        s("\"You can choose it,\" she says.", "\"Cháu chọn đi,\" bà nói."),
        s("Nam points to a big fish.", "Nam chỉ vào một con cá to."),
        s("\"How much is this?\" he asks.", "\"Con này bao nhiêu ạ?\" cậu hỏi."),
        s("It is very expensive, but Nam says, \"Okay!\"", "Giá rất đắt, nhưng Nam nói: \"Được ạ!\""),
      ],
      [
        s("Grandma smiles and shakes her head.", "Bà mỉm cười, lắc đầu."),
        s("She talks to the seller for two minutes.", "Bà nói chuyện với người bán hai phút."),
        s("Now the fish is cheaper, and they have free onions too.", "Giờ con cá rẻ hơn, hai bà cháu còn được cho thêm hành."),
        s("\"Next week, you try again,\" Grandma says.", "\"Tuần sau cháu thử lại nhé,\" bà nói."),
      ],
    ],
    words: [
      { w: "busy", vi: "đông đúc, nhộn nhịp", note: "Nói về người thì busy là bận rộn" },
      { w: "noisy", vi: "ồn ào" },
      { w: "choose", vi: "chọn" },
      { w: "points to", vi: "chỉ vào" },
      { w: "expensive", vi: "đắt" },
      { w: "shakes her head", vi: "lắc đầu", note: "Gật đầu là nod" },
      { w: "seller", vi: "người bán hàng" },
      { w: "free", vi: "miễn phí" },
    ],
    questions: [
      { prompt: "When do they go to the market?", options: ["On Saturday evening", "On Sunday morning", "On Monday morning"], correctIndex: 1, explain: "\"It is Sunday morning.\"" },
      { prompt: "What does Nam say about the price?", options: ["He says it is too expensive.", "He asks for free onions.", "He says okay."], correctIndex: 2, explain: "Giá rất đắt nhưng Nam vẫn nói \"Okay!\". Người mặc cả là bà." },
      { prompt: "What happens after Grandma talks to the seller?", options: ["The fish is cheaper.", "They buy two fish.", "They go home with no fish."], correctIndex: 0, explain: "\"Now the fish is cheaper, and they have free onions too.\"" },
      { prompt: "\"Next week, you try again.\" What does Grandma want Nam to do?", options: ["Cook the fish", "Practise buying things", "Stay at home"], correctIndex: 1, explain: "Câu này phải suy ra: Nam mua chưa khéo nên bà muốn cậu tập lại lần sau." },
    ],
  },
  {
    id: "new-flat",
    level: "A1",
    title: "Căn phòng mới",
    titleEn: "My new room",
    summary: "Một email ngắn gửi bạn: phòng nhỏ, hàng xóm lạ, và con mèo.",
    paragraphs: [
      [
        s("Hi Mai,", "Chào Mai,"),
        s("I have a new room!", "Mình có phòng mới rồi!"),
        s("It is small, but I like it.", "Phòng nhỏ nhưng mình thích."),
        s("There is a bed, a desk and a big window.", "Có một cái giường, một cái bàn và một cửa sổ lớn."),
        s("There isn't a sofa, so my friends sit on the floor.", "Không có sofa nên bạn mình ngồi dưới sàn."),
      ],
      [
        s("The kitchen is on the first floor.", "Bếp ở tầng một."),
        s("I share it with three other students.", "Mình dùng chung với ba sinh viên khác."),
        s("They are from Spain, India and Korea.", "Họ đến từ Tây Ban Nha, Ấn Độ và Hàn Quốc."),
        s("We cook together on Fridays.", "Thứ Sáu hằng tuần cả bọn nấu ăn cùng nhau."),
      ],
      [
        s("There is one more person here: Mochi.", "Ở đây còn một \"người\" nữa: Mochi."),
        s("He is orange, he has four legs and he sleeps on my desk.", "Cậu ấy màu cam, có bốn chân và ngủ trên bàn mình."),
        s("He is not my cat, but he visits me every day.", "Không phải mèo của mình, nhưng ngày nào nó cũng ghé."),
        s("Come and see us soon!", "Sớm đến thăm bọn mình nhé!"),
        s("Hoa", "Hoa"),
      ],
    ],
    words: [
      { w: "desk", vi: "bàn học, bàn làm việc" },
      { w: "so", vi: "vì vậy, nên" },
      { w: "floor", vi: "sàn nhà; cũng là tầng nhà", note: "sit on the floor = ngồi dưới sàn, the first floor = tầng một (kiểu Mỹ; ở Anh là tầng hai)" },
      { w: "share", vi: "dùng chung, chia sẻ" },
      { w: "together", vi: "cùng nhau" },
      { w: "visits", vi: "ghé thăm" },
    ],
    questions: [
      { prompt: "What does Hoa NOT have in her room?", options: ["A desk", "A sofa", "A window"], correctIndex: 1, explain: "\"There isn't a sofa.\" Câu hỏi có chữ NOT nên chọn thứ không có." },
      { prompt: "How many students use the kitchen?", options: ["Three", "Five", "Four"], correctIndex: 2, explain: "Hoa dùng chung với ba sinh viên khác: 3 + Hoa = 4. Con số 3 trong bài là bẫy." },
      { prompt: "What do they do on Fridays?", options: ["They cook together.", "They clean the house.", "They go to Spain."], correctIndex: 0, explain: "\"We cook together on Fridays.\" On Fridays = các ngày thứ Sáu." },
      { prompt: "Who is Mochi?", options: ["A student from Korea", "Hoa's brother", "A cat"], correctIndex: 2, explain: "Màu cam, bốn chân, và \"He is not my cat, but he visits me\"." },
    ],
  },
  {
    id: "rain",
    level: "A1",
    title: "Chiếc ô màu xanh",
    titleEn: "The blue umbrella",
    summary: "Trời mưa, một chiếc ô, hai người lạ.",
    paragraphs: [
      [
        s("It is raining hard.", "Trời đang mưa to."),
        s("Tuan is standing at the bus stop.", "Tuấn đang đứng ở trạm xe buýt."),
        s("He has a blue umbrella.", "Cậu có một chiếc ô màu xanh."),
        s("An old woman is standing near him.", "Một bà cụ đang đứng gần cậu."),
        s("She doesn't have an umbrella, and her coat is wet.", "Bà không có ô, áo khoác thì ướt."),
      ],
      [
        s("\"Please take my umbrella,\" Tuan says.", "\"Bà cầm ô của cháu đi ạ,\" Tuấn nói."),
        s("\"My house is near here. I can run.\"", "\"Nhà cháu gần đây. Cháu chạy được.\""),
        s("\"Thank you! You are very kind,\" she says.", "\"Cảm ơn cháu! Cháu tốt bụng quá,\" bà nói."),
        s("Tuan runs home in the rain.", "Tuấn chạy về nhà dưới mưa."),
      ],
      [
        s("A week later, Tuan starts a new job in a small bakery.", "Một tuần sau, Tuấn bắt đầu công việc mới ở một tiệm bánh nhỏ."),
        s("There is a blue umbrella by the door.", "Có một chiếc ô màu xanh cạnh cửa."),
        s("The owner comes out and smiles.", "Bà chủ bước ra và mỉm cười."),
        s("\"I know you,\" she says.", "\"Bà biết cháu,\" bà nói."),
      ],
    ],
    words: [
      { w: "raining hard", vi: "mưa to", note: "Không nói \"rain big\"" },
      { w: "bus stop", vi: "trạm xe buýt" },
      { w: "umbrella", vi: "cái ô, cái dù" },
      { w: "wet", vi: "ướt" },
      { w: "kind", vi: "tốt bụng" },
      { w: "bakery", vi: "tiệm bánh mì, bánh ngọt" },
      { w: "owner", vi: "chủ (cửa hàng, nhà)" },
    ],
    questions: [
      { prompt: "Why is the woman's coat wet?", options: ["She doesn't have an umbrella.", "She is at the beach.", "It is a new coat."], correctIndex: 0, explain: "\"She doesn't have an umbrella, and her coat is wet.\"" },
      { prompt: "How does Tuan go home?", options: ["By bus", "By taxi", "He runs."], correctIndex: 2, explain: "\"Tuan runs home in the rain.\" Cậu đứng ở trạm xe buýt nhưng không đi xe buýt." },
      { prompt: "When does Tuan start his new job?", options: ["The next day", "A week later", "A month later"], correctIndex: 1, explain: "\"A week later, Tuan starts a new job…\"" },
      { prompt: "Who is the owner of the bakery?", options: ["Tuan's mother", "The old woman", "The bus driver"], correctIndex: 1, explain: "Bài không nói thẳng. Hai manh mối: chiếc ô màu xanh cạnh cửa, và câu \"I know you\"." },
    ],
  },
  // ───────── A2 ─────────
  {
    id: "wrong-train",
    level: "A2",
    title: "Lên nhầm tàu",
    titleEn: "The wrong train",
    summary: "Chuyến đi đầu tiên một mình của Minh ở Đức không như kế hoạch.",
    paragraphs: [
      [
        s("Last Saturday, Minh wanted to visit a friend in Leipzig.", "Thứ Bảy tuần trước, Minh muốn đi thăm một người bạn ở Leipzig."),
        s("It was his first trip alone in Germany, so he arrived at the station thirty minutes early.", "Đây là chuyến đi một mình đầu tiên của anh ở Đức nên anh đến ga sớm ba mươi phút."),
        s("He bought a coffee, found platform 4 and got on the train.", "Anh mua cà phê, tìm sân ga số 4 rồi lên tàu."),
      ],
      [
        s("After twenty minutes, he heard an announcement.", "Hai mươi phút sau, anh nghe loa thông báo."),
        s("He didn't understand everything, but he heard the word \"Würzburg\".", "Anh không hiểu hết, nhưng nghe được chữ \"Würzburg\"."),
        s("Würzburg was in the opposite direction!", "Würzburg ở hướng ngược lại!"),
        s("The platform had changed, but Minh hadn't looked at the screen again.", "Sân ga đã đổi, nhưng Minh không nhìn lại bảng điện tử."),
      ],
      [
        s("He felt nervous, but he asked the woman next to him for help.", "Anh lo lắng, nhưng vẫn hỏi người phụ nữ ngồi bên."),
        s("She showed him an app and wrote down the next connection.", "Cô chỉ cho anh một ứng dụng và ghi lại chuyến tàu nối tiếp theo."),
        s("Minh got off at the next stop and waited an hour.", "Minh xuống ở ga kế tiếp và đợi một tiếng."),
      ],
      [
        s("He reached Leipzig two hours late.", "Anh đến Leipzig trễ hai tiếng."),
        s("His friend laughed and said, \"Everybody does that once.\"", "Bạn anh cười và nói: \"Ai cũng bị một lần như thế.\""),
        s("Now Minh always checks the screen twice.", "Giờ Minh luôn xem bảng điện tử hai lần."),
      ],
    ],
    words: [
      { w: "alone", vi: "một mình" },
      { w: "platform", vi: "sân ga" },
      { w: "got on", vi: "lên (tàu, xe buýt, máy bay)", note: "Với ô tô, taxi dùng get in" },
      { w: "announcement", vi: "thông báo (qua loa)" },
      { w: "opposite direction", vi: "hướng ngược lại" },
      { w: "nervous", vi: "lo lắng, hồi hộp" },
      { w: "connection", vi: "chuyến tàu/xe nối tiếp" },
      { w: "got off", vi: "xuống (tàu, xe buýt)" },
    ],
    questions: [
      { prompt: "Why did Minh get on the wrong train?", options: ["He arrived at the station late.", "The platform had changed.", "His friend gave him the wrong time."], correctIndex: 1, explain: "\"The platform had changed, but Minh hadn't looked at the screen again.\" Anh đến sớm 30 phút chứ không trễ." },
      { prompt: "How did he know there was a problem?", options: ["He heard the name of another city.", "He saw the screen on the platform.", "A ticket inspector told him."], correctIndex: 0, explain: "Anh nghe được chữ \"Würzburg\" trong thông báo, thành phố ở hướng ngược lại." },
      { prompt: "What did the woman do?", options: ["She bought him a new ticket.", "She called his friend.", "She wrote down the next connection."], correctIndex: 2, explain: "\"She showed him an app and wrote down the next connection.\"" },
      { prompt: "What does \"Everybody does that once\" mean here?", options: ["Many people make this mistake.", "Everybody visits Leipzig once.", "Minh must never travel alone."], correctIndex: 0, explain: "\"That\" chỉ việc lên nhầm tàu. Bạn anh đang an ủi: ai cũng từng nhầm như vậy." },
    ],
  },
  {
    id: "night-class",
    level: "A2",
    title: "Lớp học lúc chín giờ tối",
    titleEn: "The nine o'clock class",
    summary: "Chị Hạnh bán hàng cả ngày. Chín giờ tối, chị mở sách.",
    paragraphs: [
      [
        s("Hanh is forty-two and sells clothes in Ho Chi Minh City.", "Chị Hạnh bốn mươi hai tuổi, bán quần áo ở Thành phố Hồ Chí Minh."),
        s("Many tourists come to her shop, but for years she could only say \"hello\" and \"cheap\".", "Nhiều khách du lịch ghé cửa hàng, nhưng suốt nhiều năm chị chỉ nói được \"hello\" và \"cheap\"."),
        s("If they asked a question, she used a calculator and her hands.", "Khách hỏi gì, chị dùng máy tính và hai bàn tay."),
      ],
      [
        s("One day, a customer asked for a bigger size.", "Một hôm, một vị khách hỏi cỡ lớn hơn."),
        s("Hanh had it, but she didn't understand, so the customer left.", "Chị có cỡ đó, nhưng chị không hiểu, thế là khách bỏ đi."),
        s("That evening, she decided to learn English.", "Tối đó, chị quyết định học tiếng Anh."),
      ],
      [
        s("She didn't have time for a school.", "Chị không có thời gian đến trường."),
        s("Instead, she studied at nine o'clock every night, for only fifteen minutes.", "Thay vào đó, chị học lúc chín giờ mỗi tối, chỉ mười lăm phút."),
        s("She learned three sentences a day and used them in the shop the next morning.", "Mỗi ngày chị học ba câu và dùng ngay ở cửa hàng sáng hôm sau."),
        s("At first she made a lot of mistakes, but nobody was angry.", "Lúc đầu chị sai rất nhiều, nhưng chẳng ai giận."),
      ],
      [
        s("After six months, she can explain sizes, colours and prices.", "Sau sáu tháng, chị giải thích được cỡ, màu và giá."),
        s("Last week, a woman from Canada stayed for half an hour, just to chat.", "Tuần trước, một phụ nữ Canada nán lại nửa tiếng chỉ để trò chuyện."),
        s("Hanh still has the calculator, but now it stays in the drawer.", "Chị vẫn giữ chiếc máy tính, nhưng giờ nó nằm trong ngăn kéo."),
      ],
    ],
    words: [
      { w: "tourists", vi: "khách du lịch" },
      { w: "calculator", vi: "máy tính bỏ túi" },
      { w: "customer", vi: "khách hàng" },
      { w: "decided to", vi: "quyết định (làm gì)", note: "decide to + động từ nguyên mẫu" },
      { w: "Instead", vi: "thay vào đó" },
      { w: "At first", vi: "lúc đầu", note: "Khác với first (đầu tiên, thứ nhất)" },
      { w: "made a lot of mistakes", vi: "mắc nhiều lỗi", note: "Dùng make a mistake, không dùng do" },
      { w: "drawer", vi: "ngăn kéo" },
    ],
    questions: [
      { prompt: "Why did the customer leave the shop?", options: ["The clothes were too expensive.", "Hanh didn't understand the question.", "Hanh didn't have a bigger size."], correctIndex: 1, explain: "\"Hanh had it, but she didn't understand, so the customer left.\" Chị có cỡ đó, chỉ là không hiểu câu hỏi." },
      { prompt: "How did Hanh study?", options: ["Three hours every Sunday", "At a language school", "Fifteen minutes every night"], correctIndex: 2, explain: "Chị không có thời gian đến trường nên học 15 phút lúc 9 giờ mỗi tối." },
      { prompt: "What did she do with the new sentences?", options: ["She used them at work.", "She wrote them on the wall.", "She taught them to her children."], correctIndex: 0, explain: "\"…used them in the shop the next morning.\" Học xong dùng ngay là lý do chị nhớ được." },
      { prompt: "Why does the calculator stay in the drawer now?", options: ["It is broken.", "She doesn't need it to talk to customers.", "She sold the shop."], correctIndex: 1, explain: "Trước đây chị phải dùng máy tính để \"nói\" giá. Giờ chị nói được bằng tiếng Anh nên không cần nữa." },
    ],
  },
  {
    id: "lost-wallet",
    level: "A2",
    title: "Chiếc ví trên ghế đá",
    titleEn: "The wallet on the bench",
    summary: "Phúc nhặt được một chiếc ví. Bên trong có tiền, và một bức ảnh cũ.",
    paragraphs: [
      [
        s("Phuc was walking home through the park when he saw a brown wallet on a bench.", "Phúc đang đi bộ về nhà qua công viên thì thấy một chiếc ví nâu trên ghế đá."),
        s("There was nobody around.", "Xung quanh không có ai."),
        s("Inside, he found some money, a library card and an old photo of two boys with a kite.", "Bên trong có ít tiền, một thẻ thư viện và tấm ảnh cũ chụp hai cậu bé với con diều."),
      ],
      [
        s("There was a name on the card, but no phone number.", "Trên thẻ có tên nhưng không có số điện thoại."),
        s("Phuc was tired and hungry, but the library was still open.", "Phúc vừa mệt vừa đói, nhưng thư viện vẫn còn mở cửa."),
        s("He took the wallet there, and the librarian called the owner.", "Cậu mang chiếc ví đến đó, cô thủ thư gọi cho chủ ví."),
      ],
      [
        s("Twenty minutes later, an old man hurried in.", "Hai mươi phút sau, một ông cụ vội vã bước vào."),
        s("He didn't count the money.", "Ông không đếm tiền."),
        s("He took out the photo first and held it with both hands.", "Ông lấy tấm ảnh ra trước tiên và cầm bằng cả hai tay."),
        s("\"This is my brother,\" he said. \"It's the only picture I have of us.\"", "\"Đây là em trai tôi,\" ông nói. \"Đây là tấm hình duy nhất tôi có của hai anh em.\""),
      ],
      [
        s("He wanted to give Phuc some money, but Phuc said no.", "Ông muốn biếu Phúc ít tiền nhưng Phúc từ chối."),
        s("So the man taught him to make a kite instead.", "Thế là ông dạy cậu làm diều."),
      ],
    ],
    words: [
      { w: "wallet", vi: "ví tiền" },
      { w: "bench", vi: "ghế dài, ghế đá" },
      { w: "nobody around", vi: "không có ai xung quanh" },
      { w: "kite", vi: "con diều" },
      { w: "librarian", vi: "thủ thư" },
      { w: "hurried in", vi: "vội vã bước vào" },
      { w: "count", vi: "đếm" },
      { w: "both hands", vi: "cả hai tay" },
    ],
    questions: [
      { prompt: "What was NOT in the wallet?", options: ["A phone number", "A library card", "A photo"], correctIndex: 0, explain: "\"There was a name on the card, but no phone number.\"" },
      { prompt: "Why did Phuc go to the library?", options: ["To borrow a book", "To meet the old man for lunch", "To find the owner of the wallet"], correctIndex: 2, explain: "Manh mối duy nhất là thẻ thư viện, nên cậu mang ví đến đó để tìm chủ." },
      { prompt: "What was most important to the old man?", options: ["The money", "The photo", "The card"], correctIndex: 1, explain: "Ông không đếm tiền mà lấy tấm ảnh ra trước tiên, vì đó là tấm duy nhất ông có của hai anh em." },
      { prompt: "How did the man thank Phuc?", options: ["He gave him some money.", "He taught him to make a kite.", "He bought him dinner."], correctIndex: 1, explain: "Phúc không nhận tiền, nên ông dạy cậu làm diều. \"Instead\" = thay vì cho tiền." },
    ],
  },
  {
    id: "phone-free",
    level: "A2",
    title: "Một ngày không điện thoại",
    titleEn: "A day without my phone",
    summary: "Trang cất điện thoại 24 giờ và ghi lại chuyện gì xảy ra.",
    paragraphs: [
      [
        s("My screen time last week was six hours a day.", "Tuần trước mỗi ngày mình nhìn màn hình sáu tiếng."),
        s("I was shocked, so I gave my phone to my sister for one day.", "Mình choáng, nên đưa điện thoại cho em gái giữ một ngày."),
      ],
      [
        s("The morning was the hardest part.", "Buổi sáng là lúc khó nhất."),
        s("I reached for my phone about twenty times, but it wasn't there.", "Mình với tay tìm điện thoại chừng hai mươi lần, nhưng nó không ở đó."),
        s("I couldn't check the weather, so I looked out of the window.", "Không xem được thời tiết, mình nhìn ra cửa sổ."),
        s("I also got lost on the way to a new café and had to ask three people.", "Mình còn bị lạc trên đường đến quán cà phê mới, phải hỏi ba người."),
      ],
      [
        s("In the afternoon, something changed.", "Đến chiều, có gì đó thay đổi."),
        s("I read sixty pages of a book, and I cooked lunch without watching a video.", "Mình đọc được sáu mươi trang sách và nấu bữa trưa mà không xem video."),
        s("I noticed that my father sings when he waters the plants.", "Mình để ý thấy bố hay hát khi tưới cây."),
        s("He has probably done it for years.", "Có lẽ bố làm vậy nhiều năm rồi."),
      ],
      [
        s("I won't give up my phone, because I need it for work.", "Mình sẽ không bỏ điện thoại, vì cần cho công việc."),
        s("But every Sunday morning, it now stays in my sister's room.", "Nhưng giờ cứ sáng Chủ nhật, nó nằm ở phòng em gái mình."),
      ],
    ],
    words: [
      { w: "screen time", vi: "thời gian nhìn màn hình" },
      { w: "shocked", vi: "sốc, choáng" },
      { w: "reached for", vi: "với tay lấy" },
      { w: "got lost", vi: "bị lạc" },
      { w: "noticed", vi: "để ý thấy, nhận ra" },
      { w: "waters the plants", vi: "tưới cây", note: "water ở đây là động từ" },
      { w: "probably", vi: "có lẽ" },
      { w: "give up", vi: "từ bỏ" },
    ],
    questions: [
      { prompt: "Why did the writer do this?", options: ["Her phone was broken.", "She used her phone too much.", "Her sister needed a phone."], correctIndex: 1, explain: "Sáu tiếng mỗi ngày làm cô choáng: \"I was shocked, so I gave my phone to my sister\"." },
      { prompt: "What was difficult for her?", options: ["Reading a book", "Cooking lunch", "Finding a new café"], correctIndex: 2, explain: "Cô bị lạc và phải hỏi ba người. Đọc sách và nấu ăn là những việc cô làm được vào buổi chiều." },
      { prompt: "What did she learn about her father?", options: ["He sings when he waters the plants.", "He doesn't like phones.", "He started gardening that day."], correctIndex: 0, explain: "\"I noticed that my father sings…\" và có lẽ ông đã làm vậy nhiều năm, chỉ là cô không để ý." },
      { prompt: "What does she do now?", options: ["She has no phone.", "She uses her phone only at work.", "She spends Sunday mornings without it."], correctIndex: 2, explain: "Cô không bỏ hẳn, chỉ để điện thoại ở phòng em gái mỗi sáng Chủ nhật." },
    ],
  },
  // ───────── B1 ─────────
  {
    id: "first-presentation",
    level: "B1",
    title: "Bài thuyết trình đầu tiên",
    titleEn: "My first presentation",
    summary: "Slide hỏng, tay run, và điều sếp nói sau đó.",
    paragraphs: [
      [
        s("Two months after I joined the company, my manager asked me to present our project to a client in English.", "Hai tháng sau khi tôi vào công ty, sếp nhờ tôi trình bày dự án cho khách hàng bằng tiếng Anh."),
        s("I said yes immediately and regretted it five minutes later.", "Tôi nhận lời ngay và năm phút sau thì hối hận."),
        s("I spent the whole weekend writing a script and learning it by heart.", "Tôi dành cả cuối tuần viết kịch bản rồi học thuộc lòng."),
      ],
      [
        s("On Monday, everything went well until the third slide.", "Thứ Hai, mọi thứ suôn sẻ cho đến slide thứ ba."),
        s("Suddenly the projector stopped working, and I forgot the next sentence.", "Máy chiếu bỗng dưng hỏng, và tôi quên mất câu tiếp theo."),
        s("The room was silent for what felt like an hour.", "Cả phòng im lặng, tôi thấy dài như một tiếng đồng hồ."),
        s("I took a deep breath and said, \"I'm sorry, let me explain this in simple words.\"", "Tôi hít một hơi sâu và nói: \"Xin lỗi, để tôi giải thích bằng những từ đơn giản.\""),
      ],
      [
        s("I drew the idea on the whiteboard instead.", "Tôi vẽ ý tưởng lên bảng trắng."),
        s("My grammar wasn't perfect, but the clients leaned forward and started asking questions.", "Ngữ pháp của tôi không hoàn hảo, nhưng khách hàng nhổm người tới và bắt đầu đặt câu hỏi."),
        s("The meeting, which was supposed to last thirty minutes, took over an hour.", "Cuộc họp dự kiến ba mươi phút đã kéo dài hơn một tiếng."),
      ],
      [
        s("Afterwards, I expected my manager to be disappointed.", "Sau đó, tôi cứ nghĩ sếp sẽ thất vọng."),
        s("Instead, she told me that the first two slides had sounded like a recording, but the whiteboard had sounded like me.", "Thay vào đó, chị bảo hai slide đầu nghe như băng ghi âm, còn phần bảng trắng mới nghe ra là tôi."),
        s("I still prepare carefully, but I no longer memorise every word.", "Tôi vẫn chuẩn bị kỹ, nhưng không còn học thuộc từng chữ."),
      ],
    ],
    words: [
      { w: "regretted", vi: "hối hận" },
      { w: "learning it by heart", vi: "học thuộc lòng" },
      { w: "projector", vi: "máy chiếu" },
      { w: "took a deep breath", vi: "hít một hơi thật sâu" },
      { w: "leaned forward", vi: "nghiêng người về phía trước (tỏ ra chú ý)" },
      { w: "was supposed to", vi: "đáng lẽ, được dự kiến là" },
      { w: "disappointed", vi: "thất vọng" },
      { w: "no longer", vi: "không còn… nữa" },
    ],
    questions: [
      { prompt: "How did the writer prepare for the presentation?", options: ["By memorising a script", "By practising with a colleague", "By drawing on a whiteboard"], correctIndex: 0, explain: "\"writing a script and learning it by heart\" = viết kịch bản và học thuộc. Learn by heart = memorise." },
      { prompt: "What did the writer do when the projector stopped?", options: ["Ended the meeting early", "Asked the manager to continue", "Explained the idea in simpler language"], correctIndex: 2, explain: "\"let me explain this in simple words\", rồi vẽ lên bảng." },
      { prompt: "What suggests that the clients were interested?", options: ["They praised the slides.", "They asked questions and stayed longer.", "They signed a contract."], correctIndex: 1, explain: "Họ nhổm người tới, đặt câu hỏi, và cuộc họp dài gấp đôi dự kiến. Bài không nhắc đến hợp đồng." },
      { prompt: "What did the manager mean by \"sounded like a recording\"?", options: ["The writer spoke too loudly.", "The writer didn't sound natural.", "Somebody had recorded the meeting."], correctIndex: 1, explain: "Nghe như băng ghi âm = đọc thuộc lòng, thiếu tự nhiên. Đối lại với \"sounded like me\"." },
    ],
  },
  {
    id: "sleep-memory",
    level: "B1",
    title: "Vì sao ngủ giúp bạn nhớ từ",
    titleEn: "Why sleep helps you remember words",
    summary: "Thức khuya học thêm một tiếng chưa chắc đã lời.",
    paragraphs: [
      [
        s("Many students stay up late before an exam, hoping to learn a little more.", "Nhiều học sinh thức khuya trước kỳ thi, mong học thêm được chút nữa."),
        s("Unfortunately, this often has the opposite effect.", "Tiếc là việc này thường phản tác dụng."),
        s("Your brain doesn't switch off when you sleep; it keeps working on what you learned during the day.", "Bộ não không tắt khi bạn ngủ; nó vẫn tiếp tục xử lý những gì bạn học ban ngày."),
      ],
      [
        s("Researchers believe that sleep helps move new information into long-term memory.", "Các nhà nghiên cứu cho rằng giấc ngủ giúp chuyển thông tin mới vào trí nhớ dài hạn."),
        s("If you sleep too little, new words may disappear before they have been stored properly.", "Nếu ngủ quá ít, từ mới có thể biến mất trước khi được lưu lại đàng hoàng."),
        s("Being tired also makes it harder to concentrate the next day, so you lose twice.", "Mệt mỏi còn khiến bạn khó tập trung hôm sau, thế là thiệt hai lần."),
      ],
      [
        s("What does this mean for language learners?", "Điều này có ý nghĩa gì với người học ngôn ngữ?"),
        s("First, a short review before bed is worth trying, as long as it doesn't keep you awake.", "Thứ nhất, ôn nhanh trước khi ngủ là cách đáng thử, miễn là nó không làm bạn mất ngủ."),
        s("Second, spreading your study over several days works better than one long session.", "Thứ hai, chia việc học ra nhiều ngày hiệu quả hơn một buổi học dài."),
        s("Ten words a day for a week will usually beat seventy words on Sunday night.", "Mỗi ngày mười từ trong một tuần thường thắng bảy mươi từ vào tối Chủ nhật."),
      ],
      [
        s("So the next time you are tempted to study until two in the morning, close the book.", "Vậy lần tới, khi bạn định học đến hai giờ sáng, hãy gấp sách lại."),
        s("Going to bed might be the most useful thing you do that night.", "Đi ngủ có khi là việc có ích nhất bạn làm tối hôm đó."),
      ],
    ],
    words: [
      { w: "stay up late", vi: "thức khuya" },
      { w: "opposite effect", vi: "tác dụng ngược" },
      { w: "switch off", vi: "tắt" },
      { w: "long-term memory", vi: "trí nhớ dài hạn" },
      { w: "concentrate", vi: "tập trung" },
      { w: "as long as", vi: "miễn là" },
      { w: "spreading", vi: "dàn trải, chia đều ra" },
      { w: "tempted to", vi: "bị cám dỗ, muốn (làm điều không nên)" },
    ],
    questions: [
      { prompt: "What is the main idea of the text?", options: ["Exams are too difficult for students.", "Sleep is part of effective learning.", "People should study only at night."], correctIndex: 1, explain: "Cả bài xoay quanh một ý: ngủ giúp ghi nhớ, nên thức khuya học là lỗ." },
      { prompt: "\"So you lose twice.\" What are the two losses?", options: ["Time and money", "Books and words", "Weaker memory and poorer concentration"], correctIndex: 2, explain: "Thiệt thứ nhất: từ mới chưa kịp lưu. Thiệt thứ hai (từ khoá \"also\"): hôm sau khó tập trung." },
      { prompt: "Which plan would the writer recommend?", options: ["Ten words every day", "Seventy words on Sunday", "A long session until 2 a.m."], correctIndex: 0, explain: "\"Ten words a day for a week will usually beat seventy words on Sunday night.\" Beat = thắng, hơn." },
      { prompt: "What does the writer say about reviewing before bed?", options: ["It is dangerous.", "It is useful if you can still sleep.", "It should replace sleep."], correctIndex: 1, explain: "\"as long as it doesn't keep you awake\" = miễn là không làm bạn mất ngủ." },
    ],
  },
  {
    id: "coffee-shop",
    level: "B1",
    title: "Quán cà phê không wifi",
    titleEn: "The café without wifi",
    summary: "Ai cũng bảo quán sẽ đóng cửa trong ba tháng.",
    paragraphs: [
      [
        s("When Duc opened his café in Hue, he made an unusual decision: there would be no wifi.", "Khi mở quán cà phê ở Huế, Đức có một quyết định lạ: quán sẽ không có wifi."),
        s("His friends thought he was crazy.", "Bạn bè nghĩ anh điên."),
        s("\"You'll be closed within three months,\" one of them warned.", "\"Chưa đầy ba tháng là đóng cửa thôi,\" một người cảnh báo."),
      ],
      [
        s("At the beginning, they seemed to be right.", "Ban đầu, có vẻ họ nói đúng."),
        s("Customers walked in, asked for the password and walked out again.", "Khách bước vào, hỏi mật khẩu rồi lại bước ra."),
        s("Duc nearly gave in, but he couldn't afford to change his mind, because he had already spent his savings on something else: books and board games.", "Đức suýt bỏ cuộc, nhưng anh không có tiền để đổi ý, vì đã dồn tiền tiết kiệm vào thứ khác: sách và trò chơi cờ bàn."),
      ],
      [
        s("Then a local teacher started bringing her students on Wednesday evenings.", "Rồi một cô giáo gần đó bắt đầu dẫn học trò đến vào tối thứ Tư."),
        s("They played games, talked loudly and ordered plenty of cake.", "Họ chơi cờ, nói cười rôm rả và gọi rất nhiều bánh."),
        s("They posted photos when they got home, and other people became curious.", "Về nhà họ đăng ảnh, và những người khác tò mò."),
        s("By the end of the year, it was hard to find a free table at weekends.", "Đến cuối năm, cuối tuần rất khó tìm được bàn trống."),
      ],
      [
        s("Duc is often asked whether he planned it all.", "Người ta hay hỏi Đức có tính trước mọi chuyện không."),
        s("\"Honestly, the internet was just too expensive,\" he admits.", "\"Nói thật, chỉ là tiền internet đắt quá,\" anh thú nhận."),
        s("\"But I'm glad I couldn't pay for it.\"", "\"Nhưng tôi mừng là hồi đó mình không trả nổi.\""),
      ],
    ],
    words: [
      { w: "unusual", vi: "khác thường" },
      { w: "warned", vi: "cảnh báo" },
      { w: "gave in", vi: "chịu thua, nhượng bộ" },
      { w: "couldn't afford", vi: "không đủ tiền, không kham nổi" },
      { w: "savings", vi: "tiền tiết kiệm" },
      { w: "plenty of", vi: "rất nhiều" },
      { w: "curious", vi: "tò mò" },
      { w: "admits", vi: "thừa nhận" },
    ],
    questions: [
      { prompt: "What happened when the café first opened?", options: ["It was full every weekend.", "Many customers left because there was no wifi.", "Duc added wifi after a month."], correctIndex: 1, explain: "\"Customers walked in, asked for the password and walked out again.\"" },
      { prompt: "What had Duc spent his savings on?", options: ["Books and board games", "Advertising", "A coffee machine"], correctIndex: 0, explain: "Câu dài nhất đoạn 2, phần sau dấu hai chấm: \"books and board games\"." },
      { prompt: "How did the café become popular?", options: ["A newspaper wrote about it.", "Duc lowered his prices.", "Students shared photos of their evenings there."], correctIndex: 2, explain: "Học trò của cô giáo đăng ảnh, người khác tò mò rồi tìm đến." },
      { prompt: "Why did Duc really choose to have no wifi?", options: ["He wanted people to talk more.", "It cost too much.", "The teacher advised him."], correctIndex: 1, explain: "Cú lật ở cuối bài: \"the internet was just too expensive\". Đáp án đầu nghe hợp lý nhưng bài không nói vậy." },
    ],
  },
  {
    id: "going-home",
    level: "B1",
    title: "Về nhà sau ba năm",
    titleEn: "Going home after three years",
    summary: "Quê nhà vẫn ở đó. Chỉ là cả hai bên đều đã khác.",
    paragraphs: [
      [
        s("I had imagined my first trip home for three years.", "Suốt ba năm tôi đã hình dung chuyến về nhà đầu tiên."),
        s("In my head, everything in Vietnam was exactly as I had left it.", "Trong đầu tôi, mọi thứ ở Việt Nam vẫn y như lúc tôi đi."),
        s("The real country, of course, hadn't waited for me.", "Đất nước thật thì dĩ nhiên đâu có đợi tôi."),
      ],
      [
        s("The noodle shop on our corner had turned into a phone store.", "Quán mì đầu ngõ đã thành cửa hàng điện thoại."),
        s("My little cousin, who used to follow me everywhere, was now taller than me and too shy to talk.", "Đứa em họ ngày trước đi đâu cũng bám theo tôi, giờ cao hơn tôi và ngại không dám nói chuyện."),
        s("Even I had changed: I waited for the traffic to stop before crossing the road, and my mother laughed until she cried.", "Ngay cả tôi cũng khác: tôi đợi xe dừng hẳn mới sang đường, và mẹ tôi cười chảy nước mắt."),
      ],
      [
        s("For the first few days, I felt like a guest in my own house.", "Mấy ngày đầu, tôi thấy mình như khách trong chính nhà mình."),
        s("Then one night the power went out.", "Rồi một tối, mất điện."),
        s("We sat outside in the dark, sharing a watermelon, while my father told the same old stories.", "Cả nhà ngồi ngoài hiên trong bóng tối, chia nhau quả dưa hấu, còn bố kể lại mấy chuyện cũ rích."),
        s("I knew every word, and I didn't want him to stop.", "Tôi thuộc từng chữ, và tôi không muốn bố dừng lại."),
      ],
      [
        s("People often ask me which country feels like home.", "Người ta hay hỏi tôi thấy nước nào giống nhà hơn."),
        s("I used to think I had to choose.", "Trước đây tôi nghĩ mình phải chọn."),
        s("Now I think home is wherever somebody saves you the sweetest piece of watermelon.", "Giờ tôi nghĩ nhà là nơi có người để dành cho bạn miếng dưa ngọt nhất."),
      ],
    ],
    words: [
      { w: "imagined", vi: "tưởng tượng, hình dung" },
      { w: "turned into", vi: "biến thành" },
      { w: "used to follow", vi: "từng hay đi theo (giờ không còn)", note: "used to + động từ: thói quen trong quá khứ" },
      { w: "shy", vi: "ngại ngùng, nhút nhát" },
      { w: "guest", vi: "khách" },
      { w: "the power went out", vi: "mất điện" },
      { w: "wherever", vi: "bất cứ nơi nào" },
      { w: "saves you", vi: "để dành cho bạn", note: "save còn nghĩa là cứu, tiết kiệm, lưu" },
    ],
    questions: [
      { prompt: "What had the writer expected before the trip?", options: ["That nothing at home had changed", "That the family had moved", "That the trip would be boring"], correctIndex: 0, explain: "\"everything in Vietnam was exactly as I had left it\" = vẫn y như lúc đi." },
      { prompt: "Why did the writer's mother laugh?", options: ["Her son or daughter told a joke.", "The writer waited for the traffic to stop.", "The cousin was too tall."], correctIndex: 1, explain: "Ở Việt Nam ít ai đợi xe dừng hẳn mới sang đường. Người viết đã quen kiểu ở nước ngoài." },
      { prompt: "What changed the writer's feelings?", options: ["Buying a new phone", "Visiting the noodle shop", "An evening outside with the family"], correctIndex: 2, explain: "Sau vài ngày thấy mình như khách, tối mất điện ngồi cùng gia đình đã thay đổi cảm giác đó." },
      { prompt: "What does \"home\" mean to the writer at the end?", options: ["The country where you were born", "A place where someone cares about you", "The place where you work"], correctIndex: 1, explain: "Miếng dưa ngọt nhất được để dành là hình ảnh của sự quan tâm. Nhà gắn với người, không gắn với nước nào." },
    ],
  },
];

/** Ordered A1 → B1, so "next" always moves on in difficulty. */
export const READINGS: Reading[] = [...BASE, ...READINGS_MORE].sort((x, y) => x.level.localeCompare(y.level));

export const getReading = (id: string) => READINGS.find((r) => r.id === id);
export const readingKey = (id: string) => `read-${id}`;
export const readingWordCount = (r: Reading) =>
  r.paragraphs.flat().reduce((n, x) => n + x.en.split(/\s+/).length, 0);
