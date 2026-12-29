/** Full mock paper in the graduation-exam format used since 2025: 40 questions, 50 minutes. Written for Apple English, not a real paper. */

export type ExamQuestion = { n: number; prompt: string; options: string[]; correctIndex: number; explain: string };
export type ExamGroup = { id: string; name: string; instruction: string; passage?: string; questions: ExamQuestion[] };

type Q = [prompt: string, options: string[], correctIndex: number, explain: string];
const group = (id: string, first: number, name: string, instruction: string, passage: string | undefined, qs: Q[]): ExamGroup => ({
  id, name, instruction, passage,
  questions: qs.map(([prompt, options, correctIndex, explain], i) => ({ n: first + i, prompt, options, correctIndex, explain })),
});

export const EXAM_MINUTES = 50;
export const EXAM_KEY = "thpt-mock-1";

export const EXAM: ExamGroup[] = [
  group("quang-cao", 1, "Điền từ vào quảng cáo", "Read the advertisement and choose the best option for each blank.",
`GREEN PEDAL: BIKE SHARING FOR STUDENTS

Tired of traffic jams? Green Pedal offers a (1) ___ way to travel around the city. With more than 200 stations, you can pick up a bike near your home and (2) ___ it at any station near your school.

Students (3) ___ sign up before March 31 will receive a 30% discount. Our app, (4) ___ in both Vietnamese and English, shows you the nearest station in seconds.

We are committed (5) ___ keeping every bike safe and clean. If you have any problems, our staff will (6) ___ care of them within an hour.

Join us today and breathe easier!`, [
    ["Chỗ trống (1)", ["convenience", "conveniently", "convenient", "conveniences"], 2, "Đứng giữa a và danh từ way nên cần tính từ: convenient (tiện lợi)."],
    ["Chỗ trống (2)", ["return", "borrow", "repair", "lend"], 0, "Lấy xe ở gần nhà rồi trả xe ở gần trường → return (trả lại)."],
    ["Chỗ trống (3)", ["which", "whom", "whose", "who"], 3, "Thay cho Students (người) và làm chủ ngữ của sign up → who."],
    ["Chỗ trống (4)", ["which available", "available", "is available", "availability"], 1, "Câu đã có động từ chính shows, nên phần giữa hai dấu phẩy chỉ bổ nghĩa cho app. Rút gọn của which is available → available."],
    ["Chỗ trống (5)", ["to", "with", "for", "in"], 0, "Cụm be committed to + V-ing = cam kết làm gì."],
    ["Chỗ trống (6)", ["make", "do", "take", "have"], 2, "Cụm cố định take care of = lo liệu, xử lý, chăm sóc."],
  ]),
  group("to-roi", 7, "Điền từ vào tờ rơi", "Read the leaflet and choose the best option for each blank.",
`TIPS FOR A HEALTHIER SCREEN LIFE

Many teenagers spend several hours a day on their phones. (7) ___ this habit seems harmless, it can affect sleep and concentration. Here is what you can do:

• Set a time limit. (8) ___ apps can remind you when it is time to stop.
• Keep your phone (9) ___ your bedroom at night. You will fall asleep faster.
• Replace one hour of scrolling with (10) ___ activity, such as cycling or cooking.
• Talk to friends face to face. Real conversations help you build strong (11) ___.

Remember: the goal is not to give (12) ___ your phone completely but to use it wisely.`, [
    ["Chỗ trống (7)", ["Despite", "Although", "Because", "In spite of"], 1, "Hai ý trái nhau: tưởng vô hại nhưng có ảnh hưởng. Phía sau là mệnh đề nên dùng Although. Despite và In spite of đi với cụm danh từ."],
    ["Chỗ trống (8)", ["Much", "Every", "A little", "Some"], 3, "apps là danh từ đếm được số nhiều → Some. Much và A little đi với không đếm được, Every đi với số ít."],
    ["Chỗ trống (9)", ["out of", "in front of", "on top of", "because of"], 0, "Để điện thoại ngoài phòng ngủ thì mới dễ ngủ → out of."],
    ["Chỗ trống (10)", ["other", "others", "another", "the others"], 2, "activity là danh từ số ít đếm được → another. other đi với danh từ số nhiều hoặc không đếm được."],
    ["Chỗ trống (11)", ["reservations", "relationships", "requirements", "receipts"], 1, "build strong relationships = xây dựng các mối quan hệ bền chặt."],
    ["Chỗ trống (12)", ["in", "off", "out", "up"], 3, "give up = từ bỏ. give in = nhượng bộ, give out = phân phát."],
  ]),
  group("sap-xep", 13, "Sắp xếp câu", "Choose the best arrangement to make a meaningful conversation, letter or paragraph.", undefined, [
    ["a. Minh: I joined a coding club. It was hard but fun.\nb. Anna: Hi, Minh! What did you do this summer?\nc. Anna: That sounds great! Can I join too?", ["a – b – c", "b – a – c", "c – a – b", "b – c – a"], 1, "b chào và hỏi nên mở đầu. a trả lời câu hỏi đó. c khen (That sounds great) sau khi nghe câu trả lời."],
    ["a. Assistant: Of course. What size do you need?\nb. Customer: Medium, please. And do you have it in blue?\nc. Customer: Excuse me, can I try on this shirt?\nd. Assistant: Yes, here you are. The fitting room is on the left.\ne. Customer: Thank you very much.", ["c – d – b – a – e", "a – c – b – d – e", "c – b – a – e – d", "c – a – b – d – e"], 3, "c mở đầu bằng Excuse me. a hỏi cỡ, b trả lời Medium và hỏi màu, d trả lời Yes (có màu xanh), e cảm ơn."],
    ["Dear Emma,\na. First, I'd love to show you the old town, which is beautiful in the evening.\nb. I was so happy to hear that you are coming to Hoi An in July!\nc. Let me know when your bus arrives so that I can meet you at the station.\nd. After that, we could take a cooking class together.\ne. Here are a few ideas for your trip.\nSee you soon,\nLinh", ["b – e – a – d – c", "b – a – e – c – d", "e – b – d – a – c", "c – b – e – a – d"], 0, "b nêu lý do viết thư. e giới thiệu các ý tưởng, rồi First (a), After that (d). c dặn dò trước khi kết thư."],
    ["a. However, she soon realized that the other students made mistakes too.\nb. When Thao moved to a new school, she was afraid of speaking in class.\nc. By the end of the year, she had become one of the most active speakers.\nd. She worried that everyone would laugh at her pronunciation.\ne. So she began to raise her hand once a day.", ["b – a – d – e – c", "d – b – a – c – e", "b – d – a – e – c", "b – e – d – a – c"], 2, "b nêu tên nhân vật nên mở đầu. d giải thích nỗi sợ. However (a) chuyển ý, So (e) là hành động, By the end of the year (c) là kết quả."],
    ["a. For example, some restaurants now offer smaller portions.\nb. In conclusion, small changes by both businesses and families can make a big difference.\nc. Food waste has become a serious problem in many cities.\nd. At home, people can help by planning meals before they go shopping.\ne. To deal with this, many businesses are changing the way they work.", ["c – a – e – d – b", "c – e – a – d – b", "e – a – c – d – b", "c – d – e – b – a"], 1, "c nêu vấn đề. e có this chỉ vấn đề đó. a là ví dụ về businesses. d chuyển sang gia đình. b có In conclusion nên đứng cuối."],
  ]),
  group("dien-cau", 18, "Điền cụm từ hoặc câu còn thiếu", "Read the passage and choose the best option for each blank.",
`Urban beekeeping, the practice of keeping bees in cities, (18) ___. In the past, many people believed that bees could only survive in the countryside. However, city parks and balconies often have many kinds of flowers, (19) ___.

Beekeepers in cities usually place their hives on rooftops, (20) ___. This also keeps the bees away from busy streets.

The benefits go beyond honey. (21) ___, vegetables and fruit trees in nearby gardens produce more. Some schools have also started their own hives. Taking care of bees teaches students responsibility. (22) ___.`, [
    ["Chỗ trống (18)", ["which has become popular in recent years", "becoming popular in recent years", "has become popular in recent years", "to become popular in recent years"], 2, "Câu có chủ ngữ Urban beekeeping nhưng chưa có động từ chính. Chỉ has become là động từ chia thì đứng được ở đây."],
    ["Chỗ trống (19)", ["which provide bees with food for much of the year", "that provide bees with food for much of the year", "provide bees with food for much of the year", "they provide bees with food for much of the year"], 0, "Câu đã đủ, sau dấu phẩy cần mệnh đề quan hệ với which. that không đứng sau dấu phẩy; hai đáp án còn lại nối câu sai."],
    ["Chỗ trống (20)", ["which people rarely go", "that people rarely go", "where rarely go people", "where people rarely go"], 3, "rooftops là nơi chốn, people rarely go đã đủ nghĩa → where, theo trật tự chủ ngữ + trạng từ + động từ."],
    ["Chỗ trống (21)", ["In spite of the work of the bees", "Thanks to the work of the bees", "Instead of the work of the bees", "Without the work of the bees"], 1, "Rau và cây ăn quả cho nhiều hơn là nhờ ong → Thanks to. Ba đáp án kia làm câu ngược nghĩa."],
    ["Chỗ trống (22)", ["Therefore, bees should be removed from schools", "Honey is more expensive than sugar", "It also helps them understand where their food comes from", "Most students prefer mathematics to science"], 2, "Câu trước nói nuôi ong dạy học sinh tính trách nhiệm. also nối thêm một lợi ích nữa, them chỉ students."],
  ]),
  group("doc-1", 23, "Đọc hiểu bài 1", "Read the passage and answer the questions.",
`[1] In 2019, a small library in the town of Elm Creek faced a difficult choice. Fewer people were borrowing books every year, and the council was thinking about closing it. Instead of giving up, the librarian, Rosa Kim, asked visitors a simple question: "What do you need that you cannot afford?"

[2] The answers surprised her. People did not ask for more books. They wanted drills, sewing machines, camping tents and cake tins, things they needed only once or twice a year. Within months, Rosa had turned one room into a "library of things". Local families donated items they no longer used, and volunteers checked that everything was safe.

[3] Today, members can borrow over 900 objects with the same card they use for books. The idea saves money, but it also reduces waste. According to Rosa, one electric drill has been borrowed 160 times. "Imagine if each of those people had bought a new one," she says.

[4] The project has brought unexpected benefits too. While waiting for a tool, many visitors pick up a novel, and book loans have risen by a third. Other towns have now copied the model, and the council no longer talks about closing the library.`, [
    ["Which of the following is NOT mentioned as something people wanted?", ["Sewing machines", "Camping tents", "Cake tins", "Bicycles"], 3, "Đoạn 2 liệt kê drills, sewing machines, camping tents, cake tins. Không có bicycles."],
    ["The word \"afford\" in paragraph 1 is closest in meaning to ___.", ["remember to bring", "have enough money to buy", "know how to use", "want to throw away"], 1, "afford = đủ tiền mua. Thử thay vào câu: bạn cần thứ gì mà không đủ tiền mua?"],
    ["The word \"they\" in paragraph 2 (\"items they no longer used\") refers to ___.", ["local families", "volunteers", "items", "visitors"], 0, "Ai không còn dùng những món đồ đó? Người tặng chúng: Local families."],
    ["The word \"unexpected\" in paragraph 4 is OPPOSITE in meaning to ___.", ["surprising", "valuable", "predictable", "strange"], 2, "unexpected = bất ngờ. Trái nghĩa là predictable (đoán trước được). surprising là đồng nghĩa, một bẫy hay gặp."],
    ["Which of the following best paraphrases the sentence \"Fewer people were borrowing books every year\"?", ["The library bought fewer books every year.", "People borrowed only one book every year.", "The number of people borrowing books was falling each year.", "Few people had ever borrowed a book."], 2, "Fewer … every year = con số giảm dần qua từng năm. Chủ thể là số người mượn, không phải số sách."],
    ["Which of the following is TRUE according to the passage?", ["Volunteers checked that the items were safe.", "Members need a special card to borrow objects.", "Rosa bought all 900 objects herself.", "The council has closed the library."], 0, "Đoạn 2: volunteers checked that everything was safe. Đoạn 3 nói dùng chung một thẻ (the same card)."],
    ["In which paragraph does the writer mention a question that Rosa asked?", ["Paragraph 4", "Paragraph 3", "Paragraph 2", "Paragraph 1"], 3, "Câu hỏi \"What do you need that you cannot afford?\" nằm ở cuối đoạn 1."],
    ["In which paragraph does the writer explain how the project affected book borrowing?", ["Paragraph 1", "Paragraph 4", "Paragraph 2", "Paragraph 3"], 1, "Đoạn 4: book loans have risen by a third (lượt mượn sách tăng một phần ba)."],
  ]),
  group("doc-2", 31, "Đọc hiểu bài 2", "Read the passage and answer the questions.",
`[1] Not long ago, learning a skill usually meant sitting in a classroom. Now a person with a phone can study cooking, coding or Korean from a bus seat. Short online courses, often called micro-courses, divide a subject into lessons of five to ten minutes. [I] They have become especially popular among young workers who have little free time.

[2] Supporters argue that small lessons suit the way memory works. [II] When learners meet an idea several times over many days, they tend to remember it longer than when they study it once for several hours. Micro-courses also lower the fear of starting: almost anyone can find ten minutes.

[3] Critics, on the other hand, warn that short lessons can create a false sense of progress. Finishing fifty videos about the guitar is not the same as playing a song. [III] Complex skills demand long periods of deep practice, and they often require feedback from a teacher. Moreover, many learners sign up with enthusiasm but drop out within the first two weeks.

[4] The most sensible view may lie somewhere in between. Micro-courses work well as a door into a subject or as a daily review, but they should not replace practice. [IV] Learners who get the best results tend to combine them with real tasks: cooking the dish, writing the program or having the conversation.`, [
    ["Where in the passage does the following sentence best fit?\n\"In other words, watching is not doing.\"", ["[I]", "[II]", "[III]", "[IV]"], 2, "In other words diễn đạt lại ý ngay trước: xem năm mươi video không giống với việc chơi được một bài → [III]."],
    ["The word \"divide\" in paragraph 1 could be best replaced by ___.", ["separate", "collect", "explain", "repeat"], 0, "divide … into = chia thành → separate."],
    ["The word \"They\" in paragraph 1 refers to ___.", ["classrooms", "young workers", "minutes", "micro-courses"], 3, "Thứ trở nên phổ biến với người đi làm trẻ là các khoá học ngắn: micro-courses, chủ ngữ của câu trước."],
    ["According to paragraph 2, people remember an idea longer when they ___.", ["study it once for several hours", "meet it several times over many days", "learn it from a teacher in a classroom", "are afraid of forgetting it"], 1, "Tìm từ khoá remember it longer: meet an idea several times over many days. Đáp án đầu là vế bị so sánh kém hơn."],
    ["The word \"demand\" in paragraph 3 is closest in meaning to ___.", ["refuse", "offer", "need", "reduce"], 2, "Kỹ năng phức tạp đòi hỏi thời gian luyện dài → need. Câu sau cũng dùng require, cùng nghĩa."],
    ["Which of the following best summarises paragraph 3?", ["Playing the guitar is the hardest skill to learn online.", "Short lessons may make learners feel they have improved more than they really have.", "Teachers give better feedback in online courses.", "Most learners finish their courses within two weeks."], 1, "Ý chính nằm ở câu đầu đoạn: a false sense of progress. Đáp án cuối sai vì bài nói bỏ học (drop out) trong hai tuần."],
    ["Which problem of micro-courses is NOT mentioned in paragraph 3?", ["High costs", "Lack of deep practice", "Learners dropping out", "A false sense of progress"], 0, "Đoạn 3 không nhắc đến chi phí. Ba ý còn lại đều có."],
    ["Which of the following best paraphrases \"The most sensible view may lie somewhere in between\"?", ["Nobody has a sensible view of micro-courses.", "Micro-courses should be taken between classes.", "Supporters are more sensible than critics.", "The most reasonable opinion is probably a balance of both sides."], 3, "in between = ở giữa hai bên, tức là dung hoà ý của người ủng hộ và người phê bình. sensible = reasonable."],
    ["What can be inferred from the passage?", ["Micro-courses will soon replace all schools.", "Older workers never take micro-courses.", "Someone who also practises will probably learn more than someone who only watches.", "Learning Korean is easier than learning to code."], 2, "Đoạn 4: người đạt kết quả tốt nhất kết hợp khoá học với việc thật. Ba đáp án kia đi xa hơn điều bài cho phép kết luận."],
    ["Which of the following best summarises the passage?", ["Micro-courses are a useful starting point, but they work best together with real practice.", "Micro-courses are a waste of time for busy workers.", "Classrooms are no longer necessary because of mobile phones.", "Memory improves when lessons are longer."], 0, "Tóm tắt phải có cả hai mặt: có ích khi bắt đầu hoặc ôn lại, và cần thực hành."],
  ]),
];

export const EXAM_TOTAL = EXAM.reduce((n, g) => n + g.questions.length, 0);
