import type { SchoolQuiz } from "./school-types";

/** Self-written IELTS practice. Not taken from real papers, and samples carry no band score. */
export type QA = { q: string; vi: string; a: string };
export type IeltsWord = { en: string; vi: string };
export type SpeakingTopic = {
  id: string;
  title: string;
  titleEn: string;
  part1: QA[];
  cue: { task: string; taskVi: string; points: string[]; sample: string[]; outline: string[] };
  part3: QA[];
  words: IeltsWord[];
  tip: string;
};
export type WritingLesson = {
  id: string;
  title: string;
  titleEn: string;
  /** How to recognise the type from the prompt. */
  spot: string;
  prompt: string;
  promptVi: string;
  steps: string[];
  essay: { role: string; text: string; note: string }[];
  phrases: IeltsWord[];
  traps: string[];
  quiz: SchoolQuiz[];
};

export const SPEAKING: SpeakingTopic[] = [
  {
    id: "hometown", title: "Quê hương", titleEn: "Hometown",
    part1: [
      { q: "Where is your hometown?", vi: "Quê bạn ở đâu?", a: "I come from Hue, a small city in central Vietnam. It's best known for its old royal palace and its spicy noodle soup." },
      { q: "What do you like most about it?", vi: "Bạn thích điều gì nhất ở đó?", a: "I'd say the pace of life. People aren't in a hurry, and you can cycle along the river without worrying too much about traffic." },
      { q: "Has it changed much in recent years?", vi: "Những năm gần đây nơi đó có thay đổi nhiều không?", a: "Yes, quite a lot. There are far more cafés and hotels than when I was a child, mainly because of tourism. The old part of the city still looks the same, though." },
    ],
    cue: {
      task: "Describe a place in your hometown that you enjoy visiting.",
      taskVi: "Miêu tả một nơi ở quê mà bạn thích đến.",
      points: ["where it is", "how often you go there", "what you do there", "and explain why you enjoy visiting it"],
      outline: ["Nơi nào: bờ sông, cách nhà 10 phút", "Bao lâu một lần: gần như mỗi cuối tuần", "Làm gì: đi bộ, uống trà, nói chuyện với bố", "Vì sao: yên tĩnh, gắn với tuổi thơ"],
      sample: [
        "I'd like to talk about the riverside path in my hometown. It's only about ten minutes from my parents' house, so I've been going there for as long as I can remember.",
        "These days I work in another city, but whenever I come home, I go there almost every weekend, usually early in the morning before it gets too hot.",
        "I don't do anything special. I walk for about half an hour, and then I sit at a small tea stall with my father. He isn't very talkative at home, but for some reason he always has stories to tell when we're by the water.",
        "I think I enjoy it for two reasons. First, it's peaceful. There are no cars, so all you hear is birds and a few boats. Second, it reminds me of my childhood, because my father taught me to ride a bike on that path. So even though it looks quite ordinary, it means a lot to me.",
      ],
    },
    part3: [
      { q: "Why do many young people leave their hometowns?", vi: "Vì sao nhiều người trẻ rời quê?", a: "Mostly for work, I think. Big cities offer better-paid jobs and a wider choice of universities. That said, some people are now moving back, because they can work online and life at home is cheaper." },
      { q: "Is it better to grow up in the city or in the countryside?", vi: "Lớn lên ở thành phố hay nông thôn thì tốt hơn?", a: "It depends on what you value. Children in the city have better schools, whereas children in the countryside have more space and freedom. If I had to choose, I'd say a small town offers a bit of both." },
    ],
    words: [
      { en: "the pace of life", vi: "nhịp sống" }, { en: "be best known for", vi: "nổi tiếng nhất vì" }, { en: "for as long as I can remember", vi: "từ khi tôi biết nhớ đến giờ" },
      { en: "ordinary", vi: "bình thường" }, { en: "a wider choice of", vi: "nhiều lựa chọn hơn về" }, { en: "that said", vi: "tuy vậy" },
    ],
    tip: "Part 1 trả lời 2–3 câu là đủ: trả lời thẳng, rồi thêm một lý do hoặc một ví dụ.",
  },
  {
    id: "person", title: "Một người bạn ngưỡng mộ", titleEn: "A person you admire",
    part1: [
      { q: "Do you spend a lot of time with your family?", vi: "Bạn có dành nhiều thời gian cho gia đình không?", a: "Not as much as I'd like to. I work during the week, but we always have dinner together on Sundays, and nobody is allowed to use their phone." },
      { q: "Who are you closest to in your family?", vi: "Trong nhà bạn thân với ai nhất?", a: "Probably my older sister. We're only two years apart, so we shared a room growing up and we still tell each other almost everything." },
      { q: "Are you similar to your parents?", vi: "Bạn có giống bố mẹ không?", a: "In some ways. I'm patient like my mother, but I'm afraid I also have my father's habit of being late." },
    ],
    cue: {
      task: "Describe a person you admire.",
      taskVi: "Miêu tả một người bạn ngưỡng mộ.",
      points: ["who this person is", "how you know them", "what they are like", "and explain why you admire them"],
      outline: ["Ai: cô Lan, giáo viên tiếng Anh cũ", "Quen thế nào: dạy tôi ba năm cấp hai", "Tính cách: nghiêm nhưng công bằng, hài hước", "Vì sao: dạy thêm miễn phí, không bỏ cuộc với học sinh yếu"],
      sample: [
        "The person I'd like to talk about is Ms Lan, who was my English teacher at secondary school. She taught me for three years, and we're still in touch.",
        "At first I was a little afraid of her, because she was quite strict about homework. But after a few weeks I realised she was also very fair, and she had a great sense of humour. She used to act out new words in front of the class, which made us laugh but also helped us remember them.",
        "What I admire most is that she never gave up on weak students, and I was one of them. I failed my first English test, and instead of telling me off, she offered to help me after class. She did that twice a week for a whole year, and she never asked for any money.",
        "Thanks to her, I not only passed the subject but actually started to enjoy it. I honestly don't think I'd be sitting here speaking English today if I hadn't met her. That's why I look up to her so much.",
      ],
    },
    part3: [
      { q: "What kinds of people do young people admire today?", vi: "Ngày nay người trẻ ngưỡng mộ kiểu người nào?", a: "Many of them look up to singers, athletes or people they follow online. I don't see that as a bad thing, as long as they admire the hard work behind the success and not just the fame." },
      { q: "Should famous people be role models?", vi: "Người nổi tiếng có nên làm gương không?", a: "To some extent, yes, because children copy what they see. However, I don't think it's fair to expect them to be perfect. Parents and teachers have a much bigger influence in the long run." },
    ],
    words: [
      { en: "look up to sb", vi: "ngưỡng mộ ai" }, { en: "strict but fair", vi: "nghiêm nhưng công bằng" }, { en: "never give up on sb", vi: "không bao giờ bỏ mặc ai" },
      { en: "tell sb off", vi: "mắng ai" }, { en: "a role model", vi: "tấm gương" }, { en: "in the long run", vi: "về lâu dài" },
    ],
    tip: "Khi tả người, mỗi tính từ nên kèm một chuyện cụ thể. \"She's kind\" chưa đủ, hãy kể cô ấy đã làm gì.",
  },
  {
    id: "technology", title: "Công nghệ", titleEn: "Technology",
    part1: [
      { q: "How often do you use your phone?", vi: "Bạn dùng điện thoại bao lâu một lần?", a: "More often than I should, to be honest. I check it first thing in the morning and I use it for work, maps and paying for things." },
      { q: "What was the last app you downloaded?", vi: "Ứng dụng gần nhất bạn tải là gì?", a: "It was an app for learning vocabulary. I use it on the bus, so I don't waste time scrolling through social media." },
      { q: "Could you live without the internet for a week?", vi: "Bạn có sống được một tuần không có mạng không?", a: "I think so, as long as I was on holiday. At work it would be impossible, because everything we do is online." },
    ],
    cue: {
      task: "Describe a piece of technology that you find useful.",
      taskVi: "Miêu tả một thiết bị công nghệ mà bạn thấy hữu ích.",
      points: ["what it is", "when you got it", "how you use it", "and explain why you find it useful"],
      outline: ["Cái gì: máy đọc sách điện tử", "Khi nào: hai năm trước, quà sinh nhật", "Dùng thế nào: đọc trên xe buýt, tra từ mới", "Vì sao: nhẹ, không thông báo, đọc được nhiều hơn"],
      sample: [
        "I'm going to talk about my e-reader, which is a small device for reading digital books. My brother gave it to me for my birthday two years ago.",
        "To be honest, I wasn't very excited at first, because I already had a phone and I thought I could read on that. But now I use it nearly every day, mostly on the bus to work and for about twenty minutes before I go to sleep.",
        "The feature I like best is the dictionary. When I'm reading in English and I come across a word I don't know, I just touch it and the meaning appears. It also saves the word, so I can go over the whole list at the weekend.",
        "The main reason I find it so useful is that it does only one thing. There are no messages and no videos, so nothing distracts me. Before I had it, I read maybe two books a year, and last year I finished fifteen. It's also very light, which means I can carry hundreds of books in my bag without noticing.",
      ],
    },
    part3: [
      { q: "Has technology made people less sociable?", vi: "Công nghệ có làm con người ít giao tiếp hơn không?", a: "In a way, yes. You often see families in restaurants all looking at their phones. On the other hand, technology helps people stay in touch with relatives abroad, so I'd say it depends on how we use it." },
      { q: "Will teachers be replaced by computers one day?", vi: "Một ngày nào đó máy tính có thay giáo viên không?", a: "I doubt it. Computers are good at giving information and checking answers, but they can't really notice when a child is sad or losing confidence. They're more likely to support teachers than replace them." },
    ],
    words: [
      { en: "first thing in the morning", vi: "việc đầu tiên vào buổi sáng" }, { en: "come across", vi: "tình cờ gặp" }, { en: "go over", vi: "xem lại, ôn lại" },
      { en: "distract", vi: "làm mất tập trung" }, { en: "stay in touch with", vi: "giữ liên lạc với" }, { en: "I doubt it", vi: "tôi không nghĩ vậy" },
    ],
    tip: "Cần thêm vài giây suy nghĩ thì nói \"To be honest\" hoặc \"Let me think\", đừng im lặng. Dùng một hai lần thôi, lặp nhiều nghe như học thuộc.",
  },
  {
    id: "food", title: "Ăn uống", titleEn: "Food",
    part1: [
      { q: "What kind of food do you like?", vi: "Bạn thích món ăn kiểu gì?", a: "I'm a big fan of noodle soup, especially in the morning. I also like trying food from other countries, as long as it isn't too sweet." },
      { q: "Do you prefer eating at home or eating out?", vi: "Bạn thích ăn ở nhà hay ăn ngoài?", a: "At home during the week, because it's cheaper and healthier. At weekends I like going out with friends, mainly for the chat and not just the food." },
      { q: "Can you cook?", vi: "Bạn có biết nấu ăn không?", a: "I can cook a few simple dishes, such as fried rice and sour soup. I'm not great at it, but nobody has complained so far." },
    ],
    cue: {
      task: "Describe a meal that you remember well.",
      taskVi: "Miêu tả một bữa ăn mà bạn nhớ mãi.",
      points: ["when and where you had it", "who you were with", "what you ate", "and explain why you remember it well"],
      outline: ["Khi nào, ở đâu: đêm giao thừa ba năm trước, nhà bà", "Với ai: cả nhà, mười lăm người", "Ăn gì: bánh chưng, gà luộc, canh măng", "Vì sao: lần đầu đủ mặt sau nhiều năm, tự tay gói bánh"],
      sample: [
        "I'd like to tell you about a dinner I had three years ago on Lunar New Year's Eve, at my grandmother's house in the countryside.",
        "There were about fifteen of us, including my uncle's family, who had flown back from abroad. It was the first time in six years that everyone had been in the same room, so we had to put two tables together.",
        "We had all the traditional dishes: boiled chicken, bamboo shoot soup and, of course, sticky rice cakes filled with pork and beans. My cousins and I had helped to wrap the cakes the day before. Mine looked terrible, to be honest, but my grandmother insisted on eating it first and said it was the best one.",
        "I've had better food in restaurants since then, but I remember that meal because of the people. We stayed at the table until midnight, telling old stories and laughing. My grandmother hardly said a word. She just looked at everybody and smiled. I think that was the moment I understood how important family is to her, and to me as well.",
      ],
    },
    part3: [
      { q: "Why is fast food so popular?", vi: "Vì sao đồ ăn nhanh phổ biến như vậy?", a: "Mainly because it saves time. People who work long hours don't feel like cooking, and fast food is cheap and easy to find. The problem is that it often becomes a habit." },
      { q: "Should schools teach children how to cook?", vi: "Trường học có nên dạy trẻ nấu ăn không?", a: "Definitely. If children learn to cook simple meals, they're more likely to eat well as adults. It also teaches them useful skills such as planning and working as a team." },
    ],
    words: [
      { en: "be a big fan of", vi: "rất thích" }, { en: "insist on doing", vi: "nhất quyết làm gì" }, { en: "a traditional dish", vi: "món truyền thống" },
      { en: "hardly say a word", vi: "gần như không nói gì" }, { en: "not feel like cooking", vi: "không muốn nấu ăn" }, { en: "be more likely to", vi: "có khả năng cao sẽ" },
    ],
    tip: "Món Việt không cần dịch tên thật chuẩn. Nói tên rồi giải thích ngắn: \"bún bò, which is a spicy beef noodle soup\".",
  },
  {
    id: "travel", title: "Du lịch", titleEn: "Travel",
    part1: [
      { q: "Do you like travelling?", vi: "Bạn có thích đi du lịch không?", a: "Yes, very much, although I can only afford one or two short trips a year. I usually go somewhere with mountains, because I like cool weather." },
      { q: "Do you prefer travelling alone or with others?", vi: "Bạn thích đi một mình hay đi cùng người khác?", a: "With one or two close friends. Travelling alone is a bit lonely for me, but big groups take ages to decide anything." },
      { q: "Which country would you like to visit?", vi: "Bạn muốn đến nước nào?", a: "I'd love to go to Japan one day. I'm interested in its food, and I've heard the trains are incredibly punctual." },
    ],
    cue: {
      task: "Describe a trip that did not go as planned.",
      taskVi: "Miêu tả một chuyến đi không diễn ra như dự tính.",
      points: ["where you were going", "who you went with", "what went wrong", "and explain how you felt about it"],
      outline: ["Đi đâu: Đà Lạt, cuối tuần", "Với ai: hai bạn đại học", "Chuyện gì: xe hỏng giữa đường, mất phòng", "Cảm thấy: lúc đầu bực, sau thấy là kỷ niệm đẹp"],
      sample: [
        "I'm going to describe a weekend trip to Da Lat that I took with two friends from university about four years ago.",
        "The plan was simple: take the night bus, arrive at six in the morning and go hiking. Unfortunately, the bus broke down at about two o'clock, in the middle of nowhere. We waited by the side of the road for almost four hours until another bus picked us up.",
        "By the time we arrived, it was nearly noon, and it was pouring with rain. To make matters worse, the guesthouse had given our room to somebody else, because we hadn't called to say we would be late.",
        "I was exhausted and, to be honest, quite angry. But then the owner felt sorry for us and let us stay in her own family's spare room. She cooked us hot soup, and we ended up playing cards with her children all evening. We never went hiking at all. Looking back, it's one of my favourite trips, and it taught me that things can turn out well even when nothing goes to plan. These days I always phone ahead, though.",
      ],
    },
    part3: [
      { q: "What are the benefits of tourism for local people?", vi: "Du lịch có lợi gì cho người địa phương?", a: "The most obvious one is jobs. Hotels, restaurants and guides all depend on visitors. Tourism can also encourage a town to look after its old buildings. The downside is that prices often go up for the people who live there." },
      { q: "Do people learn much from travelling?", vi: "Người ta có học được nhiều từ việc đi du lịch không?", a: "They can, if they're curious. Talking to local people teaches you far more than taking photos of famous places. If you never leave the hotel, though, you probably won't learn very much." },
    ],
    words: [
      { en: "break down", vi: "hỏng máy" }, { en: "in the middle of nowhere", vi: "giữa nơi đồng không mông quạnh" }, { en: "to make matters worse", vi: "tệ hơn nữa là" },
      { en: "end up doing", vi: "rốt cuộc lại làm gì" }, { en: "looking back", vi: "giờ nghĩ lại" }, { en: "the downside is", vi: "mặt trái là" },
    ],
    tip: "Kể chuyện đã qua thì giữ thì quá khứ từ đầu đến cuối. Việc xảy ra trước nữa thì dùng had + V3: \"we hadn't called\".",
  },
  {
    id: "work-study", title: "Học tập và công việc", titleEn: "Study and work",
    part1: [
      { q: "Do you work or are you a student?", vi: "Bạn đi làm hay đang đi học?", a: "I'm in my final year at university, studying accounting. I also work part-time in a bookshop, so my weeks are pretty full." },
      { q: "Why did you choose that subject?", vi: "Vì sao bạn chọn ngành đó?", a: "I've always been good with numbers, and my aunt is an accountant, so I had a fairly clear idea of what the job involves." },
      { q: "When do you study best?", vi: "Bạn học tốt nhất vào lúc nào?", a: "Early in the morning, without a doubt. The house is quiet and my mind is fresh. After ten at night, I read the same line five times." },
    ],
    cue: {
      task: "Describe a skill you would like to learn.",
      taskVi: "Miêu tả một kỹ năng bạn muốn học.",
      points: ["what the skill is", "how you would learn it", "how difficult it would be", "and explain why you would like to learn it"],
      outline: ["Kỹ năng gì: nói trước đám đông", "Học thế nào: câu lạc bộ, tự quay video", "Khó ở đâu: run, nói quá nhanh", "Vì sao: cần cho công việc, muốn tự tin hơn"],
      sample: [
        "The skill I'd really like to learn is public speaking. I don't mean making speeches to thousands of people. I'd just like to be able to stand up in a meeting and explain my ideas clearly.",
        "I think the best way to learn would be to join a speaking club. There's one near my university that meets every Thursday, and members take turns giving short talks. I could also record myself at home and watch the videos, even though that sounds a bit painful.",
        "It wouldn't be easy for me. Whenever I have to speak in front of a group, my heart beats faster and I start talking too quickly. I've also got a habit of looking at the floor, so I'd need to work on that as well.",
        "But I believe it would be worth the effort. Last year I had a good idea for a group project, but I was too nervous to present it, so somebody else did, and the message got lost. I don't want that to happen again when I start my career. Besides, I think being able to speak well would make me more confident in everyday life, not just at work.",
      ],
    },
    part3: [
      { q: "Which skills will be most important in the future?", vi: "Kỹ năng nào sẽ quan trọng nhất trong tương lai?", a: "I'd say the ability to keep learning. Jobs are changing so quickly that what you study today may be out of date in ten years. Communication will matter too, because that's harder for machines to copy." },
      { q: "Is it better to learn from a teacher or from experience?", vi: "Học từ thầy cô hay từ trải nghiệm thì tốt hơn?", a: "Ideally, a mixture of the two. A teacher can save you from making basic mistakes, but you only really understand something once you've done it yourself. Driving is a good example." },
    ],
    words: [
      { en: "without a doubt", vi: "chắc chắn rồi" }, { en: "take turns doing", vi: "thay phiên nhau làm gì" }, { en: "work on sth", vi: "rèn, cải thiện điều gì" },
      { en: "be worth the effort", vi: "đáng công sức" }, { en: "out of date", vi: "lỗi thời" }, { en: "ideally", vi: "lý tưởng nhất là" },
    ],
    tip: "Đề có \"would like to\" là chuyện chưa xảy ra, nên dùng would: \"It would be\", \"I could join\". Đừng chuyển sang will giữa chừng.",
  },
];

export const WRITING: WritingLesson[] = [
  {
    id: "opinion", title: "Nêu ý kiến", titleEn: "Opinion essay",
    spot: "Đề hỏi \"To what extent do you agree or disagree?\" hoặc \"Do you agree or disagree?\"",
    prompt: "Some people believe that university students should be required to do unpaid community work as part of their course. To what extent do you agree or disagree?",
    promptVi: "Có người cho rằng sinh viên đại học nên bắt buộc làm việc cộng đồng không lương như một phần của khoá học. Bạn đồng ý hay không đồng ý đến mức nào?",
    steps: [
      "Gạch chân ý chính và giới hạn của đề: university students, required, unpaid community work.",
      "Chọn một phía trong 2 phút. Không cần là ý bạn tin nhất, chỉ cần là ý bạn có hai lý do rõ.",
      "Mở bài 2 câu: viết lại đề bằng lời của bạn, rồi nói thẳng bạn đồng ý hay không và vì sao.",
      "Mỗi đoạn thân bài một lý do: câu chủ đề, giải thích, ví dụ cụ thể, rồi chốt lại.",
      "Kết bài nhắc lại quan điểm bằng từ khác, không thêm ý mới. Để dành 3–4 phút soát lỗi.",
    ],
    essay: [
      { role: "Mở bài", note: "Câu 1 viết lại đề. Câu 2 trả lời thẳng và báo trước hai lý do.", text: "It is sometimes argued that all university students should have to spend part of their course doing community work without pay. I largely agree with this view, because such work gives students practical skills and a better understanding of the society they live in." },
      { role: "Thân bài 1", note: "Lý do 1: kỹ năng. Có ví dụ cụ thể, không nói chung chung.", text: "The main benefit is that community work develops abilities which are difficult to learn in a lecture hall. Students who help in a care home or teach children at weekends have to communicate clearly, solve small problems and work with people of all ages. For example, a computer science student who shows elderly people how to use a smartphone soon learns to explain technical ideas in simple language. Employers often complain that graduates lack exactly this kind of skill, so the experience is likely to help students when they look for a job." },
      { role: "Thân bài 2", note: "Lý do 2: hiểu xã hội. Câu đầu có \"In addition\" để nối với đoạn trước.", text: "In addition, this kind of work introduces young people to lives that are very different from their own. Many students come from comfortable families and spend most of their time with friends of a similar age. Helping at a food bank or in a poor rural school can change the way they think about issues such as poverty. As a result, they may become more responsible citizens, and some may even continue to volunteer after they graduate." },
      { role: "Nhượng bộ", note: "Thừa nhận một điểm của phía bên kia, rồi đưa cách giải quyết. Hợp với \"largely agree\".", text: "Admittedly, some students already have part-time jobs and little free time. However, this problem can be solved if the number of hours is small and the work counts towards their final result." },
      { role: "Kết bài", note: "Nhắc lại quan điểm bằng từ khác, không thêm lý do mới.", text: "In conclusion, I believe that a limited amount of compulsory community work would be good for both students and society, provided that universities organise it sensibly." },
    ],
    phrases: [
      { en: "It is sometimes argued that …", vi: "Có ý kiến cho rằng …" }, { en: "I largely agree with this view", vi: "Tôi phần lớn đồng ý với quan điểm này" }, { en: "The main benefit is that …", vi: "Lợi ích chính là …" },
      { en: "As a result, …", vi: "Kết quả là …" }, { en: "Admittedly, … However, …", vi: "Đúng là … Tuy nhiên, …" }, { en: "provided that …", vi: "với điều kiện là …" },
    ],
    traps: ["Mở bài nói đồng ý, kết bài lại nói \"cả hai đều đúng\".", "Chép nguyên câu đề vào mở bài. Phần chép lại không được tính vào số từ.", "Nói \"many benefits\" mà không kể rõ lợi ích nào."],
    quiz: [
      { prompt: "Câu nào trả lời thẳng câu hỏi \"To what extent do you agree?\"", options: ["There are many opinions about this topic.", "I completely disagree, because cost is not the real problem.", "This essay will discuss the topic in detail.", "Nowadays this is a very hot topic."], correctIndex: 1, explain: "Chỉ câu này cho biết bạn đứng về phía nào và vì sao." },
      { prompt: "Chọn từ nối đúng: \"Public transport is cheap. ___, many people still prefer to drive.\"", options: ["Therefore", "However", "For example", "In addition"], correctIndex: 1, explain: "Hai câu trái ý nhau nên dùng However." },
      { prompt: "Câu kết bài nào tốt nhất?", options: ["In conclusion, another advantage is that it saves money.", "In conclusion, I still hold the view that the benefits are greater than the costs.", "In conclusion, I hope you like my essay.", "In conclusion, what do you think?"], correctIndex: 1, explain: "Kết bài nhắc lại quan điểm. \"Another advantage\" là ý mới, không nên để ở kết bài." },
      { prompt: "Chọn câu đúng ngữ pháp.", options: ["Students should be require to help.", "Students should be required to help.", "Students should required to help.", "Students should be required help."], correctIndex: 1, explain: "Bị động với should: should be + V3, và require đi với to V." },
    ],
  },
  {
    id: "discussion", title: "Bàn luận hai quan điểm", titleEn: "Discussion essay",
    spot: "Đề ghi \"Discuss both views and give your own opinion.\"",
    prompt: "Some people think children should start learning a foreign language at primary school. Others believe they should wait until secondary school. Discuss both views and give your own opinion.",
    promptVi: "Có người nghĩ trẻ nên học ngoại ngữ từ tiểu học. Người khác cho rằng nên đợi đến trung học. Hãy bàn cả hai quan điểm và nêu ý kiến của bạn.",
    steps: [
      "Kiểm tra đề đòi ba việc: quan điểm A, quan điểm B, và ý kiến của bạn. Thiếu một việc là mất điểm.",
      "Với mỗi quan điểm, ghi ra một lý do chính và một ví dụ.",
      "Mở bài: nêu có hai quan điểm, rồi nói luôn bạn nghiêng về bên nào.",
      "Thân bài 1 viết về quan điểm bạn không chọn. Thân bài 2 viết về quan điểm bạn chọn.",
      "Ghi rõ ý của ai: \"Some people feel\", \"Supporters of this view say\", còn ý của mình thì \"In my view\".",
    ],
    essay: [
      { role: "Mở bài", note: "Nêu cả hai quan điểm, rồi cho biết bạn chọn bên nào.", text: "People have different ideas about the best age to begin studying a foreign language. While some argue that secondary school is early enough, I believe that children gain more if they start at primary school." },
      { role: "Thân bài 1", note: "Quan điểm bạn không chọn. Trình bày công bằng, không chê.", text: "Those who prefer a later start usually point to the pressure on young children. Pupils in the first years of school are still learning to read and write in their own language, and adding another one may confuse them or leave less time for basic subjects such as maths. Older students, by contrast, already understand how grammar works and can study in a more organised way. It is also true that many primary schools do not have enough trained language teachers, so early lessons are sometimes of poor quality." },
      { role: "Thân bài 2", note: "Quan điểm bạn chọn, kèm \"In my view\" để tách ý của mình.", text: "On the other hand, there are strong reasons for beginning early. Young children are good at copying sounds, and they are less afraid of making mistakes than teenagers. If they meet a new language through songs, games and stories, they often develop natural pronunciation and a positive attitude to learning. They also have more years to practise. A child who starts at seven will have had about five years of contact with the language before reaching secondary school. In my view, this advantage is more important than the risk of confusion, which is small when lessons are short and enjoyable." },
      { role: "Kết bài", note: "Tóm hai phía trong một câu, rồi chốt ý của bạn.", text: "In conclusion, although older students may learn grammar faster, I think that primary school is the better time to start, as long as the lessons suit the age of the children and are taught by properly trained teachers. Schools that cannot offer this should first invest in their staff." },
    ],
    phrases: [
      { en: "While some argue that …, I believe that …", vi: "Trong khi có người cho rằng …, tôi tin rằng …" }, { en: "Those who prefer … usually point to …", vi: "Những người ủng hộ … thường nêu ra …" }, { en: "by contrast", vi: "ngược lại" },
      { en: "On the other hand, …", vi: "Mặt khác, …" }, { en: "In my view, …", vi: "Theo tôi, …" }, { en: "as long as …", vi: "miễn là …" },
    ],
    traps: ["Chỉ bàn một phía, hoặc quên nêu ý kiến của mình.", "Để ý kiến riêng lẫn vào đoạn nói về người khác, người đọc không biết đâu là ý của bạn.", "Đoạn bạn chọn lại ngắn hơn hẳn đoạn kia."],
    quiz: [
      { prompt: "Đề ghi \"Discuss both views and give your own opinion\". Bài viết phải có gì?", options: ["Chỉ ý kiến của bạn", "Chỉ hai quan điểm", "Hai quan điểm và ý kiến của bạn", "Một quan điểm và một giải pháp"], correctIndex: 2, explain: "Đề đòi cả ba phần. Thiếu một phần là chưa trả lời hết đề." },
      { prompt: "Cụm nào cho biết đây là ý của người khác, không phải của bạn?", options: ["In my view,", "I am convinced that", "Supporters of this idea claim that", "Personally, I feel that"], correctIndex: 2, explain: "\"Supporters claim\" nghĩa là những người ủng hộ cho rằng." },
      { prompt: "Chọn từ đúng: \"___ older students learn faster, younger ones have better pronunciation.\"", options: ["Despite", "While", "However", "Because of"], correctIndex: 1, explain: "While + mệnh đề (chủ ngữ + động từ). Despite và because of đi với danh từ." },
      { prompt: "Câu nào có lỗi?", options: ["Some people prefer a later start.", "Others believe in an early start.", "Another people disagree.", "Other people disagree."], correctIndex: 2, explain: "Another đi với danh từ số ít. People là số nhiều nên phải là other people." },
    ],
  },
  {
    id: "problem-solution", title: "Vấn đề và giải pháp", titleEn: "Problem and solution essay",
    spot: "Đề hỏi \"What problems does this cause? What can be done?\" hoặc \"What are the causes and solutions?\"",
    prompt: "In many cities, traffic is getting worse every year. What problems does this cause, and what can be done to solve them?",
    promptVi: "Ở nhiều thành phố, giao thông mỗi năm một tệ hơn. Điều này gây ra những vấn đề gì và có thể làm gì để giải quyết?",
    steps: [
      "Đọc kỹ đề hỏi gì: problems và solutions, hay causes và solutions. Hai đề khác nhau.",
      "Ghi hai vấn đề, rồi ghi giải pháp tương ứng cho từng vấn đề.",
      "Mở bài: nêu hiện tượng, rồi báo trước bài sẽ nói về vấn đề và cách giải quyết.",
      "Thân bài 1 viết vấn đề và hậu quả. Thân bài 2 viết giải pháp, nói rõ ai làm và làm thế nào.",
      "Kiểm tra lại: giải pháp có chữa đúng vấn đề bạn vừa nêu không?",
    ],
    essay: [
      { role: "Mở bài", note: "Nêu hiện tượng, rồi trả lời ngắn cả hai câu hỏi.", text: "Roads in many large cities are becoming more crowded every year. This leads to serious health and economic problems, but the situation can be improved if governments invest in public transport and discourage people from driving." },
      { role: "Thân bài 1", note: "Hai vấn đề, mỗi vấn đề có hậu quả cụ thể.", text: "The most serious effect of heavy traffic is air pollution. Thousands of engines running in slow queues produce harmful gases, and people who live near main roads are more likely to suffer from breathing problems. Traffic also costs a great deal of time and money. Workers who spend two hours a day in their cars arrive tired and have less time for their families, while companies lose money because deliveries are late. In an emergency, blocked roads can even cost lives, since ambulances cannot get through." },
      { role: "Thân bài 2", note: "Mỗi giải pháp nói rõ ai làm, làm gì và vì sao có tác dụng.", text: "There are several ways to deal with these problems. First, city governments should build reliable and affordable public transport. If buses and trains are frequent, clean and cheaper than driving, many people will be happy to leave their cars at home. Second, drivers could be charged a fee for entering the city centre at busy times, and the money could be used to improve bus services. Finally, employers can help by allowing staff to work from home once or twice a week or to start at different hours. This would cost very little and would quickly reduce the number of vehicles on the road at rush hour." },
      { role: "Kết bài", note: "Tóm lại vấn đề và giải pháp, không thêm giải pháp mới.", text: "In conclusion, heavy traffic damages both people's health and the economy. I believe that better public transport, together with charges for drivers and more flexible working hours, would make cities much more pleasant places to live." },
    ],
    phrases: [
      { en: "This leads to …", vi: "Điều này dẫn tới …" }, { en: "The most serious effect of … is …", vi: "Hậu quả nghiêm trọng nhất của … là …" }, { en: "be more likely to suffer from", vi: "dễ mắc phải … hơn" },
      { en: "There are several ways to deal with …", vi: "Có vài cách để giải quyết …" }, { en: "discourage sb from doing", vi: "khiến ai không muốn làm gì" }, { en: "together with", vi: "cùng với" },
    ],
    traps: ["Nêu vấn đề ô nhiễm nhưng giải pháp lại nói về chuyện khác.", "Giải pháp chung chung như \"people should be more aware\" mà không nói làm bằng cách nào.", "Liệt kê năm sáu ý, ý nào cũng chỉ một câu."],
    quiz: [
      { prompt: "Giải pháp nào cụ thể nhất?", options: ["The government should do something.", "People should be more aware of the problem.", "Cities could charge drivers a fee at busy times.", "Everyone must try harder."], correctIndex: 2, explain: "Câu này nói rõ ai làm, làm gì và khi nào." },
      { prompt: "Chọn dạng đúng: \"High fees discourage people ___ into the centre.\"", options: ["to drive", "from driving", "drive", "for driving"], correctIndex: 1, explain: "discourage somebody from doing something." },
      { prompt: "Chọn từ đúng: \"Traffic has a negative ___ on people's health.\"", options: ["affect", "effect", "effective", "affection"], correctIndex: 1, explain: "Have an effect on. Effect thường là danh từ, affect là động từ." },
      { prompt: "Đề hỏi \"What are the causes of this problem and what solutions can you suggest?\" Thân bài 1 nên viết gì?", options: ["Hậu quả của vấn đề", "Nguyên nhân của vấn đề", "Ưu điểm và nhược điểm", "Ý kiến của người khác"], correctIndex: 1, explain: "Đề hỏi causes là nguyên nhân, khác với problems hay effects." },
    ],
  },
  {
    id: "advantages", title: "Lợi và hại", titleEn: "Advantages and disadvantages essay",
    spot: "Đề hỏi \"Do the advantages outweigh the disadvantages?\" hoặc \"What are the advantages and disadvantages?\"",
    prompt: "More and more people are working from home instead of in an office. Do the advantages of this development outweigh the disadvantages?",
    promptVi: "Ngày càng nhiều người làm việc ở nhà thay vì ở văn phòng. Lợi ích của xu hướng này có lớn hơn bất lợi không?",
    steps: [
      "Nhìn xem đề có chữ outweigh không. Có thì phải nói rõ bên nào nặng hơn, không chỉ liệt kê.",
      "Ghi hai lợi và hai hại, rồi chọn bên nặng hơn.",
      "Mở bài: nêu xu hướng, rồi trả lời luôn bên nào lớn hơn.",
      "Viết một đoạn cho bên nhẹ hơn, một đoạn cho bên nặng hơn.",
      "Trong đoạn cuối hoặc kết bài, giải thích vì sao bên kia ít quan trọng hơn, ví dụ vì có cách khắc phục.",
    ],
    essay: [
      { role: "Mở bài", note: "Nêu xu hướng và trả lời câu hỏi outweigh ngay.", text: "Working from home has become common in many jobs over the past few years. Although this trend has some drawbacks, I am convinced that the benefits for both workers and companies are greater." },
      { role: "Thân bài 1", note: "Bên nhẹ hơn viết trước, kèm cách khắc phục ở cuối đoạn.", text: "The main disadvantage is that people who work at home can feel lonely. In an office, colleagues chat over lunch and help each other with small problems, and this contact is hard to replace with video calls. New employees in particular may find it difficult to learn how the company works. Another drawback is that the line between work and private life becomes less clear, so some people answer emails late into the evening. However, these problems can be reduced if staff come to the office once or twice a week and managers respect fixed working hours." },
      { role: "Thân bài 2", note: "Bên nặng hơn: dài và cụ thể hơn đoạn trước.", text: "The advantages, on the other hand, are both large and immediate. Most importantly, employees no longer waste hours travelling. Someone who used to spend ninety minutes a day on the bus gains more than seven hours a week, which can be used for rest, exercise or family. Working from home also gives people more choice about where they live, as they do not need an expensive flat near the city centre. Companies benefit as well, because they can rent smaller offices and hire talented people from other regions. Finally, fewer journeys mean less traffic and cleaner air, which is good for everyone." },
      { role: "Kết bài", note: "Nhắc lại bên nào lớn hơn và vì sao.", text: "In conclusion, while loneliness and longer working days are real concerns, they can be managed with sensible rules. For this reason, I believe that the time and money saved by working from home clearly outweigh the disadvantages." },
    ],
    phrases: [
      { en: "Although this trend has some drawbacks, …", vi: "Dù xu hướng này có vài bất lợi, …" }, { en: "Another drawback is that …", vi: "Một bất lợi khác là …" }, { en: "Most importantly, …", vi: "Quan trọng nhất là …" },
      { en: "benefit from", vi: "được lợi từ" }, { en: "clearly outweigh", vi: "rõ ràng lớn hơn" }, { en: "For this reason, …", vi: "Vì lý do này, …" },
    ],
    traps: ["Đề có outweigh mà bài chỉ liệt kê lợi và hại rồi dừng.", "Viết \"Although …, but …\". Tiếng Anh chỉ dùng một trong hai từ.", "Hai đoạn dùng lại cùng một ý, chỉ đổi chiều."],
    quiz: [
      { prompt: "\"The advantages outweigh the disadvantages\" nghĩa là gì?", options: ["Lợi và hại bằng nhau", "Lợi lớn hơn hại", "Hại lớn hơn lợi", "Không có hại nào"], correctIndex: 1, explain: "Outweigh là nặng hơn, quan trọng hơn." },
      { prompt: "Câu nào đúng?", options: ["Although it is cheap, but it is slow.", "Although it is cheap, it is slow.", "Although cheap is it, it is slow.", "It is cheap, although but slow."], correctIndex: 1, explain: "Đã có although thì bỏ but." },
      { prompt: "Từ nào cùng nghĩa với disadvantage?", options: ["benefit", "drawback", "advance", "feature"], correctIndex: 1, explain: "Drawback là điểm bất lợi. Dùng xen kẽ để khỏi lặp từ." },
      { prompt: "Chọn dạng đúng: \"Employees no longer waste hours ___.\"", options: ["to travel", "travel", "travelling", "travelled"], correctIndex: 2, explain: "waste time doing something." },
    ],
  },
];

export const getSpeaking = (id: string) => SPEAKING.find((t) => t.id === id);
export const getWriting = (id: string) => WRITING.find((t) => t.id === id);
export const essayWords = (w: WritingLesson) => w.essay.map((p) => p.text).join(" ").split(/\s+/).length;
