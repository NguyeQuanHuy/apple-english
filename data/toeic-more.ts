import type { ToeicQuestion, ToeicTest } from "./toeic";

type Q = [question: string, options: string[], correctIndex: number, explain: string];

/** Numbers the questions "t4-1", "t4-2"… and attaches the shared passage. */
const build = (test: number, groups: { part: number; passage?: string; qs: Q[] }[]): ToeicQuestion[] => {
  let n = 0;
  return groups.flatMap((g) =>
    g.qs.map(([question, options, correctIndex, explain]) => ({ id: `t${test}-${++n}`, part: g.part, passage: g.passage, question, options, correctIndex, explain })),
  );
};

const MOVE = `To: All staff
From: Karen Doyle, Office Manager
Subject: Moving to the new building

Dear colleagues,

Our new office on Baker Street is almost ready, and we will be moving (1) ___ the weekend of June 14. Before Friday, June 13, please (2) ___ your personal items in the boxes provided. Each box must be labeled clearly with your name and department. (3) ___ If you need extra boxes, contact Sam at the front desk.

The moving company will transport all furniture and desktop computers. (4) ___, laptops should be taken home with you.

Thank you for your cooperation.`;

const DESK = `Dear Mr. Patel,

Thank you for your recent order from Lakeside Furniture. (5) ___, the oak desk you selected is currently out of stock. We expect new desks to arrive (6) ___ two weeks.

You may wait for the desk, choose a similar product, or request a full refund. (7) ___

We apologize for any (8) ___ this may cause and would like to offer you a 10% discount on your next purchase.

Sincerely,
Lakeside Furniture Customer Service`;

const WATER = `NOTICE TO ALL RESIDENTS
Greenfield Apartments

The water supply will be turned off on Wednesday, May 8, from 9:00 A.M. to 1:00 P.M. so that workers can replace an old pipe in the basement.

We recommend that you store enough drinking water the evening before. The swimming pool will remain closed until Thursday morning. The elevators will operate as usual.

If you have questions, please call the building office at extension 12.`;

const BAKERY = `Local Bakery Goes Digital

RIVERTON — When Maria Lopez opened her bakery twelve years ago, customers lined up at the door every morning. Last year, however, sales began to fall as more people worked from home. Instead of closing the shop, Lopez launched an online ordering service with same-day delivery.

Within six months, online orders accounted for nearly half of her income. She has since hired three drivers and plans to open a second kitchen in the spring.

"I was afraid of technology," Lopez said. "Now I can't imagine the business without it."`;

const JOB = `JOB OPENING: Front Desk Assistant, Harbor View Hotel

Requirements:
• At least one year of experience in customer service
• Good spoken English; a second language is an advantage
• Available to work on weekends

To apply, send your résumé by September 20. Interviews will be held on September 27 and 28.

────────────

From: Linh Pham
To: Harbor View Hotel
Date: September 18
Subject: Front Desk Assistant

Dear Hiring Manager,

I am writing to apply for the front desk position. I have worked at a café for two years, where I serve customers from many countries. I speak English and Vietnamese, and I can work any day of the week.

I will be out of town on September 27, but I am free all day on September 28. My résumé is attached.

Sincerely,
Linh Pham`;

const PHONES = `To: Customer service team
Subject: New phone system

Starting Monday, October 6, we will be using a new phone system. It is easy to use and (11) ___ us to record calls for training purposes.

A short training session will be held on Thursday at 3 P.M. in Room 204. (12) ___ Those who cannot attend should inform (13) ___ supervisor as soon as possible.

A user guide is also available online. We ask that you read it (14) ___ before the session.`;

const CHAT = `Dana Reed (10:02 A.M.): Hi, Omar. Are you still at the airport?
Omar Aziz (10:04 A.M.): Yes. My flight to Chicago has been delayed by three hours.
Dana Reed (10:05 A.M.): Then you'll miss the client lunch.
Omar Aziz (10:06 A.M.): I'm afraid so. Could you ask Priya to go instead? She knows the project well.
Dana Reed (10:09 A.M.): She says that's no problem. She'll need your slides, though.
Omar Aziz (10:10 A.M.): I'll send them right away.`;

const LIBRARY = `CRESTLINE LIBRARY
Meeting Room Policy

• Rooms may be reserved up to 30 days in advance.
• Each reservation is limited to two hours.
• Food is not permitted. Drinks with lids are allowed.
• If your group is more than 15 minutes late, the room may be given to others.
• To cancel, please call at least 24 hours before your reservation.`;

export const TOEIC_MORE: ToeicTest[] = [
  {
    id: "toeic-mini-4",
    title: "Mini Test 4 — Part 6 điền đoạn văn",
    description: "8 câu Part 6 với một email nội bộ và một thư gửi khách hàng. Thời gian: 8 phút.",
    timeLimitSec: 8 * 60,
    questions: build(4, [
      { part: 6, passage: MOVE, qs: [
        ["Chỗ trống (1)", ["over", "among", "between", "onto"], 0, "over the weekend = trong suốt cuối tuần. between cần hai mốc (between A and B), among dùng cho nhóm từ ba trở lên."],
        ["Chỗ trống (2)", ["packed", "packing", "pack", "packs"], 2, "Sau please là câu mệnh lệnh nên dùng động từ nguyên mẫu: pack."],
        ["Chỗ trống (3)", ["The restaurant opens at noon.", "Boxes without labels may be lost.", "We hope you enjoyed the party.", "Your application has been approved."], 1, "Câu trước nói phải dán nhãn từng thùng. Câu hợp mạch là lý do: thùng không nhãn có thể bị thất lạc."],
        ["Chỗ trống (4)", ["Therefore", "For example", "Similarly", "However"], 3, "Công ty chuyển nhà sẽ chở mọi thứ, nhưng laptop thì tự mang về: hai ý trái nhau → However."],
      ] },
      { part: 6, passage: DESK, qs: [
        ["Chỗ trống (5)", ["Fortunately", "Unfortunately", "Previously", "Instead"], 1, "Hết hàng là tin không vui → Unfortunately (rất tiếc)."],
        ["Chỗ trống (6)", ["within", "since", "until", "by"], 0, "within + khoảng thời gian = trong vòng. by đi với mốc cụ thể (by Friday), since đi với mốc bắt đầu."],
        ["Chỗ trống (7)", ["Our store was founded in 1985.", "Many desks are made of wood.", "The desk was delivered yesterday.", "Please let us know which option you prefer."], 3, "Câu trước nêu ba lựa chọn, nên câu tiếp theo đề nghị khách cho biết chọn cách nào."],
        ["Chỗ trống (8)", ["convenient", "inconvenient", "inconvenience", "conveniently"], 2, "Sau any cần danh từ. apologize for any inconvenience = xin lỗi vì sự bất tiện, cụm rất hay gặp trong thư."],
      ] },
    ]),
  },
  {
    id: "toeic-mini-5",
    title: "Mini Test 5 — Part 5 nâng cao",
    description: "15 câu Part 5: thì, từ loại, liên từ, đại từ quan hệ và từ dễ nhầm. Thời gian: 8 phút.",
    timeLimitSec: 8 * 60,
    questions: build(5, [
      { part: 5, qs: [
        ["Ms. Tran ___ as head of accounting since 2019.", ["served", "serves", "has served", "is serving"], 2, "since 2019 → hiện tại hoàn thành: has served."],
        ["The new printer is considerably ___ than the previous model.", ["quiet", "quieter", "quietest", "quietly"], 1, "Có than → so sánh hơn: quieter. considerably chỉ nhấn mạnh thêm mức độ."],
        ["All travel expenses must be approved ___ advance.", ["in", "on", "at", "by"], 0, "Cụm cố định: in advance = trước, từ trước."],
        ["Employees ___ wish to attend the workshop should register by Friday.", ["which", "whose", "whom", "who"], 3, "Thay cho người và làm chủ ngữ của wish → who. whom chỉ làm tân ngữ."],
        ["___ the heavy rain, the outdoor event was a success.", ["Although", "Despite", "Because", "Even"], 1, "Phía sau là cụm danh từ the heavy rain → Despite. Although cần một mệnh đề có động từ."],
        ["The company plans to ___ its product line next year.", ["expansion", "expansive", "expand", "expanding"], 2, "plan + to + động từ nguyên mẫu → expand (mở rộng)."],
        ["The clients said that the presentation was very helpful to ___.", ["them", "they", "their", "theirs"], 0, "Sau giới từ to cần đại từ tân ngữ → them."],
        ["The number of online orders ___ increased sharply this month.", ["have", "has", "are", "being"], 1, "The number of + danh từ số nhiều tính là số ít → has. Ngược lại, a number of đi với động từ số nhiều."],
        ["Please submit your report ___ the end of the day.", ["until", "since", "by", "during"], 2, "Hạn chót → by. until chỉ hành động kéo dài đến một mốc (wait until 5)."],
        ["The technician will ___ the equipment once a month.", ["inspect", "inspection", "inspector", "inspecting"], 0, "Sau will là động từ nguyên mẫu → inspect (kiểm tra)."],
        ["The meeting was postponed ___ several managers were traveling.", ["due to", "because", "despite", "during"], 1, "Phía sau là mệnh đề several managers were traveling → because. due to, despite, during đi với cụm danh từ."],
        ["Customers who are not completely ___ may return the item within 30 days.", ["satisfy", "satisfaction", "satisfying", "satisfied"], 3, "Người có cảm giác hài lòng dùng tính từ đuôi ed: satisfied."],
        ["The hotel offers a ___ breakfast to all guests at no extra charge.", ["complimentary", "complicated", "competitive", "comparative"], 0, "at no extra charge = không tính thêm tiền → complimentary (miễn phí, tặng kèm)."],
        ["If the shipment ___ late, please notify the warehouse.", ["will arrive", "arrived", "arrives", "arriving"], 2, "Mệnh đề If nói về khả năng thật ở tương lai dùng hiện tại đơn → arrives."],
        ["Both the sales team ___ the marketing team will attend the conference.", ["or", "nor", "but", "and"], 3, "Cặp cố định: both … and …. or đi với either, nor đi với neither."],
      ] },
    ]),
  },
  {
    id: "toeic-mini-6",
    title: "Mini Test 6 — Part 7 ba dạng bài",
    description: "10 câu Part 7: thông báo, bài báo ngắn và cặp quảng cáo – email. Thời gian: 12 phút.",
    timeLimitSec: 12 * 60,
    questions: build(6, [
      { part: 7, passage: WATER, qs: [
        ["Why will the water be turned off?", ["To clean the pool", "To replace a pipe", "To repair the elevators", "To paint the basement"], 1, "\"so that workers can replace an old pipe\": so that nêu mục đích."],
        ["What are residents advised to do?", ["Use the stairs", "Stay at home", "Call the workers", "Store some water"], 3, "\"We recommend that you store enough drinking water\". Từ advised trong câu hỏi = recommend trong bài."],
        ["When will the swimming pool reopen?", ["On Wednesday morning", "On Wednesday afternoon", "On Thursday morning", "On Friday"], 2, "\"will remain closed until Thursday morning\" → mở lại sáng thứ Năm."],
      ] },
      { part: 7, passage: BAKERY, qs: [
        ["According to the article, why did sales begin to fall?", ["Prices went up.", "Another bakery opened nearby.", "More people worked from home.", "The shop was closed for repairs."], 2, "\"sales began to fall as more people worked from home\": as ở đây nghĩa là vì."],
        ["The phrase \"accounted for\" is closest in meaning to ___.", ["made up", "explained", "reduced", "waited for"], 0, "account for + tỉ lệ = chiếm (bao nhiêu phần) → made up. Nghĩa giải thích (explained) có tồn tại nhưng không hợp ngữ cảnh."],
        ["What does Ms. Lopez plan to do in the spring?", ["Hire her first driver", "Open another kitchen", "Close her shop", "Take a technology course"], 1, "\"plans to open a second kitchen in the spring\": second = another. Tài xế thì cô đã thuê rồi."],
      ] },
      { part: 7, passage: JOB, qs: [
        ["What is NOT listed as a requirement for the job?", ["Customer service experience", "Spoken English", "A university degree", "Weekend availability"], 2, "Dạng NOT: đối chiếu từng gạch đầu dòng. Không có chỗ nào nhắc đến bằng đại học."],
        ["What is suggested about Ms. Pham?", ["She meets the experience requirement.", "She applied after the deadline.", "She has worked in a hotel.", "She cannot work on Sundays."], 0, "Phải ghép hai bài: yêu cầu ít nhất một năm, cô có hai năm phục vụ khách ở quán cà phê."],
        ["When will Ms. Pham most likely be interviewed?", ["On September 18", "On September 20", "On September 27", "On September 28"], 3, "Phỏng vấn ngày 27 và 28. Ngày 27 cô đi vắng → 28. Câu này cũng cần thông tin từ cả hai bài."],
        ["What did Ms. Pham send with her e-mail?", ["A photograph", "Her résumé", "A letter from her employer", "A certificate"], 1, "\"My résumé is attached.\" attached = đính kèm."],
      ] },
    ]),
  },
  {
    id: "toeic-mini-7",
    title: "Mini Test 7 — Đề tổng hợp Reading",
    description: "20 câu gồm Part 5, 6 và 7, gần với nhịp làm bài thật. Thời gian: 17 phút.",
    timeLimitSec: 17 * 60,
    questions: build(7, [
      { part: 5, qs: [
        ["The marketing director gave a very ___ presentation.", ["impress", "impressive", "impressively", "impression"], 1, "Đứng sau very và trước danh từ presentation → tính từ: impressive."],
        ["Our office is located ___ the bank and the post office.", ["among", "across", "through", "between"], 3, "Ở giữa hai vật, có and → between."],
        ["The invoice was ___ sent to the wrong address.", ["mistake", "mistaken", "mistakenly", "mistakes"], 2, "Bổ nghĩa cho động từ was sent → trạng từ: mistakenly (do nhầm lẫn)."],
        ["Ms. Kim is looking forward to ___ with the new team.", ["working", "work", "worked", "works"], 0, "look forward to + V-ing. to ở đây là giới từ."],
        ["___ you have completed the form, return it to the front desk.", ["During", "Once", "Despite", "Next"], 1, "Once + mệnh đề = sau khi, một khi. During và Despite đi với cụm danh từ, Next không nối được hai mệnh đề."],
        ["The warehouse can hold up ___ 5,000 boxes.", ["for", "at", "with", "to"], 3, "up to + số = tối đa."],
        ["Neither of the two proposals ___ accepted yesterday.", ["was", "are", "being", "have"], 0, "Neither of + danh từ số nhiều đi với động từ số ít trong văn viết trang trọng. yesterday → was."],
        ["The store will be closed for ___ next week.", ["renovate", "renovated", "renovation", "renovates"], 2, "Sau giới từ for cần danh từ → renovation (việc sửa chữa, nâng cấp)."],
        ["This coupon is ___ until December 31.", ["value", "valid", "valuable", "validate"], 1, "valid = còn hiệu lực. valuable = có giá trị, quý giá, không hợp với until December 31."],
        ["Staff members are ___ to wear ID badges at all times.", ["require", "requiring", "requirement", "required"], 3, "be required to + V = bị yêu cầu, phải làm gì."],
      ] },
      { part: 6, passage: PHONES, qs: [
        ["Chỗ trống (11)", ["allow", "allows", "allowing", "to allow"], 1, "Chủ ngữ It, song song với is easy to use → allows. Cấu trúc allow somebody to do."],
        ["Chỗ trống (12)", ["The old phones were black.", "Customers can buy it online.", "All team members are expected to attend.", "Room 204 has four windows."], 2, "Câu sau nói về Those who cannot attend (người không dự được), nên câu trước phải nói mọi người cần tham dự."],
        ["Chỗ trống (13)", ["they", "them", "theirs", "their"], 3, "Đứng trước danh từ supervisor → tính từ sở hữu their."],
        ["Chỗ trống (14)", ["carefully", "careful", "care", "caring"], 0, "Bổ nghĩa cho động từ read → trạng từ carefully."],
      ] },
      { part: 7, passage: CHAT, qs: [
        ["What problem does Mr. Aziz have?", ["He lost his ticket.", "His flight is late.", "He does not know the project.", "He forgot to make slides."], 1, "\"My flight to Chicago has been delayed by three hours.\" delayed = late."],
        ["At 10:06 A.M., what does Mr. Aziz mean when he writes, \"I'm afraid so\"?", ["He is scared of flying.", "He is angry with the client.", "He will arrive early.", "He will not be at the lunch."], 3, "Trả lời cho \"you'll miss the client lunch\". I'm afraid so = tiếc là đúng vậy, không liên quan đến sợ."],
        ["What will Mr. Aziz most likely do next?", ["Send some files", "Call the client", "Buy a new ticket", "Meet Priya at the airport"], 0, "\"I'll send them right away.\" them = your slides."],
      ] },
      { part: 7, passage: LIBRARY, qs: [
        ["How long may a group use a meeting room?", ["15 minutes", "One hour", "Two hours", "24 hours"], 2, "\"Each reservation is limited to two hours.\" Các số khác trong bài nói về việc khác."],
        ["What is allowed in the meeting rooms?", ["Covered drinks", "Sandwiches", "Snacks", "Hot meals"], 0, "\"Drinks with lids are allowed.\" with lids = có nắp = covered. Đồ ăn thì cấm."],
        ["What may happen if a group arrives 20 minutes late?", ["It will pay a fee.", "It may lose the room.", "It will get extra time.", "It must call the office."], 1, "20 phút là hơn 15 phút → \"the room may be given to others\", tức là mất phòng."],
      ] },
    ]),
  },
];
