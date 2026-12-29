import type { Reading, ReadingQuestion, ReadingSentence, ReadingWord } from "./readings";

const s = (en: string, vi: string): ReadingSentence => ({ en, vi });
const w = (word: string, vi: string, note?: string): ReadingWord => ({ w: word, vi, ...(note ? { note } : {}) });
const q = (prompt: string, options: string[], correctIndex: number, explain: string): ReadingQuestion => ({ prompt, options, correctIndex, explain });

export const READINGS_MORE: Reading[] = [
  // ───────── A1 ─────────
  {
    id: "birthday-cake", level: "A1", title: "Chiếc bánh sinh nhật", titleEn: "The birthday cake",
    summary: "Hai anh em làm bánh tặng mẹ, và có một nguyên liệu bị nhầm.",
    paragraphs: [
      [
        s("Today is Mum's birthday.", "Hôm nay là sinh nhật mẹ."),
        s("Tom and his sister Anna want to make a cake.", "Tom và em gái Anna muốn làm một chiếc bánh."),
        s("Mum is at work, so they have three hours.", "Mẹ đang đi làm nên hai anh em có ba tiếng."),
      ],
      [
        s("They put eggs, flour and milk in a big bowl.", "Hai anh em cho trứng, bột mì và sữa vào một cái tô lớn."),
        s("Anna adds some sugar from a white box.", "Anna thêm đường từ một chiếc hộp trắng."),
        s("The cake looks beautiful.", "Chiếc bánh trông rất đẹp."),
      ],
      [
        s("In the evening, Mum eats the first piece.", "Buổi tối, mẹ ăn miếng đầu tiên."),
        s("Her face is very strange.", "Mặt mẹ trông rất lạ."),
        s("\"Is it good?\" Anna asks.", "\"Bánh ngon không mẹ?\" Anna hỏi."),
        s("Tom looks at the white box and reads the word: SALT.", "Tom nhìn chiếc hộp trắng và đọc chữ: MUỐI."),
        s("Mum drinks two glasses of water and laughs.", "Mẹ uống hai cốc nước rồi bật cười."),
        s("\"It is the best birthday,\" she says.", "\"Đây là sinh nhật tuyệt nhất,\" mẹ nói."),
      ],
    ],
    words: [
      w("birthday", "sinh nhật"), w("flour", "bột mì", "Đọc giống hệt flower (bông hoa)"), w("bowl", "cái tô"),
      w("adds", "thêm vào"), w("piece", "miếng", "a piece of cake = một miếng bánh"), w("strange", "lạ"), w("SALT", "muối"),
    ],
    questions: [
      q("Why do they make a cake?", ["It is Anna's birthday.", "It is Mum's birthday.", "They are hungry."], 1, "Câu đầu tiên: \"Today is Mum's birthday.\""),
      q("What is really in the white box?", ["Sugar", "Flour", "Salt"], 2, "Anna tưởng là đường, nhưng Tom đọc trên hộp chữ SALT."),
      q("How does Mum feel at the end?", ["Happy", "Angry", "Tired"], 0, "Mẹ cười và nói \"It is the best birthday.\""),
      q("What does Mum drink?", ["Two glasses of milk", "Two glasses of water", "A cup of tea"], 1, "\"Mum drinks two glasses of water\" vì bánh quá mặn."),
    ],
  },
  {
    id: "bus-stop", level: "A1", title: "Người bạn ở trạm xe buýt", titleEn: "The friend at the bus stop",
    summary: "Sáng nào họ cũng gặp nhau nhưng chưa bao giờ nói chuyện.",
    paragraphs: [
      [
        s("Mai takes the number 8 bus to work.", "Mai đi làm bằng xe buýt số 8."),
        s("Every morning, she sees an old man at the bus stop.", "Sáng nào cô cũng thấy một ông cụ ở trạm xe."),
        s("He wears a brown hat and reads a newspaper.", "Ông đội mũ nâu và đọc báo."),
        s("They never talk.", "Hai người chưa bao giờ nói chuyện."),
      ],
      [
        s("One day, it is very cold.", "Một hôm, trời rất lạnh."),
        s("Mai does not have her gloves.", "Mai không mang găng tay."),
        s("The old man opens his bag and gives her a hot sweet potato.", "Ông cụ mở túi và đưa cho cô một củ khoai lang nóng."),
        s("\"It is good for cold hands,\" he says.", "\"Cái này tốt cho tay lạnh lắm,\" ông nói."),
      ],
      [
        s("Now they talk every morning.", "Giờ sáng nào họ cũng nói chuyện."),
        s("His name is Mr Binh, and he visits his wife in hospital every day.", "Ông tên Bình, và ngày nào ông cũng vào viện thăm vợ."),
        s("On Friday, Mai brings some flowers.", "Thứ Sáu, Mai mang theo ít hoa."),
        s("\"These are for your wife,\" she says.", "\"Hoa này tặng bà ạ,\" cô nói."),
      ],
    ],
    words: [
      w("bus stop", "trạm xe buýt"), w("newspaper", "báo giấy"), w("gloves", "găng tay", "Một đôi: a pair of gloves"),
      w("sweet potato", "khoai lang"), w("visits", "đến thăm"), w("in hospital", "nằm viện", "Người bệnh nằm viện: in hospital, không có the"), w("brings", "mang đến"),
    ],
    questions: [
      q("What does the old man do at the bus stop?", ["He sells sweet potatoes.", "He reads a newspaper.", "He sleeps."], 1, "\"He wears a brown hat and reads a newspaper.\""),
      q("Why does he give Mai a sweet potato?", ["Her hands are cold.", "She is hungry.", "It is her birthday."], 0, "Trời lạnh, Mai không có găng tay. Ông nói: \"It is good for cold hands.\""),
      q("Where is Mr Binh's wife?", ["At home", "At work", "In hospital"], 2, "\"he visits his wife in hospital every day.\""),
      q("Who are the flowers for?", ["Mr Binh's wife", "Mai's mother", "The bus driver"], 0, "\"These are for your wife.\""),
    ],
  },
  // ───────── A2 ─────────
  {
    id: "secret-recipe", level: "A2", title: "Công thức bí mật của bà", titleEn: "Grandma's secret recipe",
    summary: "Phở của bà ngon nhất phố. Cả nhà muốn biết vì sao.",
    paragraphs: [
      [
        s("My grandmother sold pho for forty years.", "Bà tôi bán phở suốt bốn mươi năm."),
        s("People came from the other side of the city to eat at her small shop.", "Người ta từ bên kia thành phố đến ăn ở quán nhỏ của bà."),
        s("When they asked about her recipe, she always smiled and said, \"It's a secret.\"", "Khi họ hỏi công thức, bà luôn cười và nói: \"Bí mật.\""),
      ],
      [
        s("Last year, she decided to stop working.", "Năm ngoái, bà quyết định nghỉ làm."),
        s("My cousin wanted to keep the shop open, so he asked her to teach him.", "Anh họ tôi muốn giữ quán nên nhờ bà dạy."),
        s("He bought a notebook and got ready to write everything down.", "Anh mua một quyển sổ và sẵn sàng ghi lại mọi thứ."),
        s("For a week, he watched her cook from three in the morning.", "Suốt một tuần, anh xem bà nấu từ ba giờ sáng."),
      ],
      [
        s("On the last day, he looked at his notes and was confused.", "Ngày cuối, anh nhìn lại ghi chép và thấy khó hiểu."),
        s("There was nothing special in them.", "Chẳng có gì đặc biệt trong đó."),
        s("\"Grandma, what is the secret?\" he asked.", "\"Bà ơi, bí mật là gì vậy?\" anh hỏi."),
        s("\"You saw it every day,\" she answered.", "\"Ngày nào cháu cũng thấy mà,\" bà đáp."),
        s("\"I taste the soup ten times before I open the door.\"", "\"Bà nếm nước dùng mười lần trước khi mở cửa.\""),
      ],
    ],
    words: [
      w("recipe", "công thức nấu ăn", "Đọc là /ˈresəpi/, ba âm tiết"), w("secret", "bí mật"), w("decided to", "quyết định làm gì", "decide + to V"),
      w("write everything down", "ghi lại tất cả"), w("confused", "bối rối, khó hiểu"), w("special", "đặc biệt"), w("taste", "nếm"),
    ],
    questions: [
      q("What did Grandma say when people asked about her recipe?", ["She told them everything.", "She said it was a secret.", "She sold it to them."], 1, "\"she always smiled and said, 'It's a secret.'\""),
      q("Why did the cousin want to learn?", ["He wanted to keep the shop open.", "He wanted to write a book.", "He was hungry."], 0, "\"My cousin wanted to keep the shop open\"."),
      q("Why was he confused?", ["He lost his notebook.", "He woke up too late.", "He found nothing special in his notes."], 2, "\"There was nothing special in them.\" them chỉ các ghi chép."),
      q("What is Grandma's real secret?", ["An expensive ingredient", "She checks the taste many times.", "A very old pot"], 1, "Bí quyết là sự cẩn thận: bà nếm mười lần trước khi mở cửa."),
    ],
  },
  {
    id: "marathon-last", level: "A2", title: "Người về cuối cùng", titleEn: "The last runner",
    summary: "Cuộc chạy đã kết thúc từ lâu, nhưng vẫn còn một người trên đường.",
    paragraphs: [
      [
        s("Hung started running because his doctor told him to lose weight.", "Hùng bắt đầu chạy bộ vì bác sĩ bảo anh giảm cân."),
        s("At first, he could only run for two minutes.", "Lúc đầu, anh chỉ chạy được hai phút."),
        s("After a year, he signed up for a ten-kilometre race.", "Sau một năm, anh đăng ký một cuộc chạy mười cây số."),
      ],
      [
        s("The race was harder than he expected.", "Cuộc đua khó hơn anh tưởng."),
        s("The weather was hot, and other runners passed him one by one.", "Trời nóng, và những người khác lần lượt vượt qua anh."),
        s("After seven kilometres, there was nobody behind him.", "Sau bảy cây số, phía sau anh không còn ai."),
        s("He wanted to give up and call a taxi.", "Anh muốn bỏ cuộc và gọi taxi."),
      ],
      [
        s("Then a little girl on the street shouted, \"You're still running!\"", "Rồi một bé gái bên đường hét lên: \"Chú vẫn đang chạy kìa!\""),
        s("Hung thought about her words.", "Hùng nghĩ về câu nói đó."),
        s("She was right.", "Cô bé nói đúng."),
        s("Forty minutes after the winner, he crossed the finish line.", "Bốn mươi phút sau người về nhất, anh băng qua vạch đích."),
        s("The organisers were already putting the chairs away, but his family was still there, and they were cheering.", "Ban tổ chức đang dọn ghế, nhưng gia đình anh vẫn ở đó và đang reo hò."),
      ],
    ],
    words: [
      w("lose weight", "giảm cân", "Trái nghĩa: gain weight / put on weight"), w("signed up for", "đăng ký tham gia"), w("race", "cuộc đua"),
      w("one by one", "lần lượt từng người"), w("give up", "bỏ cuộc"), w("finish line", "vạch đích"), w("cheering", "reo hò cổ vũ"),
    ],
    questions: [
      q("Why did Hung start running?", ["To win a race", "Because of his doctor's advice", "To make friends"], 1, "\"because his doctor told him to lose weight\"."),
      q("What did he want to do after seven kilometres?", ["Give up", "Run faster", "Drink coffee"], 0, "\"He wanted to give up and call a taxi.\""),
      q("What made him continue?", ["A phone call", "The winner", "A little girl's words"], 2, "Cô bé hét \"You're still running!\", anh nghĩ về câu đó và chạy tiếp."),
      q("Who was waiting at the finish line?", ["Nobody", "His family", "His doctor"], 1, "\"his family was still there, and they were cheering.\""),
    ],
  },
  // ───────── B1 ─────────
  {
    id: "learning-to-say-no", level: "B1", title: "Học cách nói không", titleEn: "Learning to say no",
    summary: "Vy luôn nói \"được\" với mọi người, cho đến một tuần quá tải.",
    paragraphs: [
      [
        s("Vy had a reputation for being helpful.", "Vy nổi tiếng là người hay giúp đỡ."),
        s("If a colleague needed someone to stay late, Vy stayed.", "Nếu đồng nghiệp cần người ở lại muộn, Vy ở lại."),
        s("If a friend was moving house, Vy carried boxes.", "Nếu bạn chuyển nhà, Vy khuân thùng."),
        s("She was proud of it, but she was also exhausted.", "Cô tự hào về điều đó, nhưng cũng kiệt sức."),
      ],
      [
        s("In October, she agreed to four different things in the same week.", "Vào tháng Mười, cô nhận lời bốn việc khác nhau trong cùng một tuần."),
        s("She did all of them badly and forgot her own sister's birthday.", "Việc nào cô cũng làm dở, và quên cả sinh nhật em gái."),
        s("That evening, her sister asked a simple question: \"When you say yes to everyone, who are you saying no to?\"", "Tối đó, em gái hỏi một câu đơn giản: \"Khi chị nói được với tất cả mọi người, chị đang nói không với ai?\""),
      ],
      [
        s("Vy began with small steps.", "Vy bắt đầu bằng những bước nhỏ."),
        s("Instead of answering immediately, she said, \"Let me check my calendar.\"", "Thay vì trả lời ngay, cô nói: \"Để mình xem lại lịch đã.\""),
        s("This gave her time to decide honestly.", "Câu này cho cô thời gian để quyết định một cách thành thật."),
        s("To her surprise, most people accepted her answer without any problem.", "Cô ngạc nhiên vì hầu hết mọi người chấp nhận câu trả lời mà không có vấn đề gì."),
      ],
      [
        s("She still helps people, but she chooses when.", "Cô vẫn giúp mọi người, nhưng cô chọn lúc nào."),
        s("Because of that, her yes means more than it used to.", "Nhờ vậy, tiếng \"được\" của cô có giá trị hơn trước."),
      ],
    ],
    words: [
      w("reputation", "danh tiếng, tiếng tăm", "have a reputation for + V-ing"), w("colleague", "đồng nghiệp"), w("exhausted", "kiệt sức", "Mạnh hơn very tired"),
      w("agreed to", "đồng ý, nhận lời"), w("Instead of", "thay vì", "instead of + V-ing"), w("honestly", "một cách thành thật"),
      w("To her surprise", "điều khiến cô ngạc nhiên là"), w("used to", "trước đây từng"),
    ],
    questions: [
      q("What was the result of Vy's busy week in October?", ["She lost her job.", "She did things badly and forgot a birthday.", "She moved house."], 1, "\"She did all of them badly and forgot her own sister's birthday.\""),
      q("What did her sister's question suggest?", ["Vy was ignoring herself and her family.", "Vy should help more people.", "Vy should find a new job."], 0, "Nói \"được\" với người khác tức là nói \"không\" với bản thân và gia đình. Đây là ý suy ra, không viết thẳng trong bài."),
      q("Why did Vy say \"Let me check my calendar\"?", ["She had a bad memory.", "She wanted time to think.", "She was going on holiday."], 1, "\"This gave her time to decide honestly.\""),
      q("How did most people react?", ["They were angry.", "They stopped talking to her.", "They accepted it."], 2, "\"most people accepted her answer without any problem.\""),
    ],
  },
  {
    id: "repair-cafe", level: "B1", title: "Quán cà phê sửa đồ", titleEn: "The repair café",
    summary: "Một nơi bạn mang đồ hỏng đến, và ra về với nhiều hơn một món đồ đã sửa.",
    paragraphs: [
      [
        s("On the first Saturday of every month, the community centre fills with broken things.", "Thứ Bảy đầu tiên mỗi tháng, trung tâm cộng đồng đầy những món đồ hỏng."),
        s("There are lamps that don't light up, trousers with holes and a radio older than most of the visitors.", "Có những chiếc đèn không sáng, quần bị thủng và một chiếc radio già hơn hầu hết khách đến."),
        s("Volunteers sit behind long tables with their tools, and the repairs are free.", "Các tình nguyện viên ngồi sau những dãy bàn dài với đồ nghề, và việc sửa chữa là miễn phí."),
      ],
      [
        s("There is only one rule: the owner has to stay and watch.", "Chỉ có một quy định: chủ món đồ phải ở lại và xem."),
        s("\"We are not a shop,\" explains Mr Long, a retired electrician.", "\"Chúng tôi không phải cửa hàng,\" ông Long, một thợ điện đã nghỉ hưu, giải thích."),
        s("\"If I fix your lamp, you have one lamp. If I show you how, you can fix the next one yourself.\"", "\"Nếu tôi sửa đèn cho bạn, bạn có một cái đèn. Nếu tôi chỉ bạn cách sửa, cái sau bạn tự sửa được.\""),
      ],
      [
        s("Not everything can be saved.", "Không phải thứ gì cũng cứu được."),
        s("Some modern products are glued together, so they are almost impossible to open.", "Một số sản phẩm hiện đại được dán kín nên gần như không thể mở ra."),
        s("Even so, about two thirds of the items leave the room working.", "Dù vậy, khoảng hai phần ba số đồ rời khỏi phòng trong tình trạng dùng được."),
      ],
      [
        s("What people talk about most, however, is not the repairs.", "Tuy nhiên, điều mọi người nhắc đến nhiều nhất không phải là việc sửa đồ."),
        s("It is the tea, the conversations and the neighbours they had never met before.", "Đó là trà, những cuộc trò chuyện và những người hàng xóm họ chưa từng gặp."),
      ],
    ],
    words: [
      w("community centre", "trung tâm cộng đồng"), w("tools", "dụng cụ, đồ nghề"), w("retired", "đã nghỉ hưu"), w("electrician", "thợ điện"),
      w("glued together", "dán dính lại với nhau"), w("Even so", "dù vậy", "Nối hai ý trái ngược, đứng đầu câu"), w("two thirds", "hai phần ba", "Phân số: tử số + mẫu số dạng thứ tự"), w("items", "món đồ"),
    ],
    questions: [
      q("What is the rule at the repair café?", ["You must pay first.", "You must stay and watch.", "You must bring your own tools."], 1, "\"the owner has to stay and watch.\""),
      q("Why does Mr Long want owners to watch?", ["So they can learn to repair things", "So they don't get bored", "So nothing is stolen"], 0, "\"If I show you how, you can fix the next one yourself.\""),
      q("Why are some modern products hard to repair?", ["They are too old.", "They are too heavy.", "They are glued together."], 2, "\"glued together, so they are almost impossible to open\"."),
      q("What do visitors value most?", ["The free lamps", "Meeting and talking to people", "The long tables"], 1, "Đoạn cuối: trà, trò chuyện và những người hàng xóm mới quen."),
    ],
  },
];
