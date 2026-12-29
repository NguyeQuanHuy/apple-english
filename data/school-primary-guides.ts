import type { SchoolGuide, SchoolQuiz } from "./school-types";

/** Shorthand: question, options, index of the right one, explanation. Options are shuffled when shown. */
const q = (prompt: string, options: string[], correctIndex: number, explain: string): SchoolQuiz => ({ prompt, options, correctIndex, explain });

// Tiểu học: hướng dẫn bằng câu ngắn, bài đọc chỉ dùng mẫu câu đã học. Khoá là "lớp-bài".
export const PRIMARY_GUIDES: Record<string, { guide: SchoolGuide; more: SchoolQuiz[] }> = {
  "3-u1": {
    guide: {
      steps: [
        { do: "Đọc câu hỏi và tìm từ quan trọng.", why: "Thấy name là hỏi tên. Thấy How are you là hỏi thăm sức khoẻ." },
        { do: "Chọn mẫu câu trả lời.", why: "Hỏi tên: I'm Lan. Hỏi thăm: I'm fine, thank you." },
        { do: "Đọc to cả câu hỏi và câu trả lời.", why: "Nghe thuận tai là em đã ghép đúng." },
      ],
      worked: {
        question: "Bạn mới hỏi em: \"What's your name?\" Em trả lời thế nào?",
        think: ["Trong câu có từ name. Bạn đang hỏi tên.", "Mẫu trả lời là My name's … hoặc I'm …", "Em thay tên của mình vào, ví dụ Lan."],
        answer: "My name's Lan.",
      },
      traps: [
        { wrong: "What your name?", right: "What's your name?", why: "Em nhớ có 's sau What." },
        { wrong: "I fine.", right: "I'm fine.", why: "Phải là I'm, không phải I." },
      ],
      reading: {
        title: "A new friend",
        text: "Hello! My name's Nam. This is my friend. Her name's Mai. Mai is new in my school. Our teacher is Miss Hoa. \"Hello, Mai. How are you?\" says Miss Hoa. \"I'm fine, thank you,\" says Mai.",
        vi: "Xin chào! Mình tên là Nam. Đây là bạn mình. Bạn ấy tên là Mai. Mai mới đến trường mình. Cô giáo của chúng mình là cô Hoa. \"Chào Mai. Em khoẻ không?\" cô Hoa nói. \"Em khoẻ ạ, em cảm ơn cô,\" Mai nói.",
        questions: [
          q("Who is new in the school?", ["Nam", "Mai", "Miss Hoa"], 1, "Trong bài có câu: Mai is new in my school."),
          q("Who is the teacher?", ["Miss Hoa", "Mai", "Nam"], 0, "Trong bài có câu: Our teacher is Miss Hoa."),
          q("How is Mai?", ["She is five.", "She is fine.", "She is a teacher."], 1, "Mai nói: I'm fine, thank you."),
        ],
      },
    },
    more: [
      q("Hello! ___ Nam.", ["I'm", "You", "Is", "How"], 0, "Giới thiệu tên mình: I'm + tên."),
      q("___ are you? — I'm fine, thanks.", ["What", "How", "Who", "Where"], 1, "Hỏi thăm sức khoẻ: How are you?"),
      q("Lần đầu gặp bạn mới, em nói:", ["Goodbye!", "Nice to meet you.", "Thank you.", "I'm ten."], 1, "Nice to meet you nghĩa là rất vui được gặp bạn."),
      q("\"Bạn\" (người bạn) tiếng Anh là:", ["friend", "teacher", "name", "hello"], 0, "friend = bạn."),
    ],
  },
  "3-u2": {
    guide: {
      steps: [
        { do: "Xem đồ vật ở gần hay ở xa.", why: "Ở gần dùng This. Ở xa dùng That." },
        { do: "Nhìn chữ cái đầu của đồ vật.", why: "Bắt đầu bằng a, e, i, o, u thì dùng an. Các chữ khác dùng a." },
        { do: "Trả lời câu hỏi Is this…?", why: "Đúng thì nói Yes, it is. Sai thì nói No, it isn't." },
      ],
      worked: {
        question: "Em cầm cục tẩy trên tay. Em nói thế nào? (eraser)",
        think: ["Cục tẩy ở trên tay em, tức là ở gần. Em dùng This is.", "eraser bắt đầu bằng chữ e.", "Vì vậy em dùng an."],
        answer: "This is an eraser.",
      },
      traps: [
        { wrong: "This is a eraser.", right: "This is an eraser.", why: "eraser bắt đầu bằng e nên dùng an." },
        { wrong: "This is pen.", right: "This is a pen.", why: "Em đừng quên chữ a." },
      ],
      reading: {
        title: "In my school bag",
        text: "This is my school bag. It is big. I have a book, a ruler and two pencils in my bag. That is an eraser on the desk. Is it my eraser? No, it isn't. It is Lan's eraser. \"Here you are, Lan!\" \"Thank you!\"",
        vi: "Đây là cặp sách của mình. Nó to. Trong cặp mình có một quyển sách, một cái thước và hai cái bút chì. Kia là một cục tẩy trên bàn. Có phải tẩy của mình không? Không phải. Đó là tẩy của Lan. \"Của bạn đây, Lan!\" \"Cảm ơn bạn!\"",
        questions: [
          q("How many pencils are in the bag?", ["One", "Two", "Three"], 1, "Trong bài có: two pencils."),
          q("Where is the eraser?", ["In the bag", "On the desk", "On the chair"], 1, "Trong bài có: an eraser on the desk."),
          q("Whose eraser is it? (Tẩy của ai?)", ["Lan's", "The teacher's", "Nam's"], 0, "Trong bài có: It is Lan's eraser."),
        ],
      },
    },
    more: [
      q("___ is my book. (Quyển sách ở xa em)", ["This", "That", "A", "An"], 1, "Ở xa dùng That."),
      q("Is that a ruler? — No, it ___.", ["is", "isn't", "am", "are"], 1, "Trả lời No thì dùng it isn't."),
      q("This is ___ orange pen.", ["a", "an", "two", "is"], 1, "orange bắt đầu bằng o nên dùng an."),
      q("Em dùng gì để kẻ đường thẳng?", ["a ruler", "an eraser", "a book", "a school bag"], 0, "ruler = thước kẻ."),
    ],
  },
  "3-u3": {
    guide: {
      steps: [
        { do: "Tìm từ colour hay How many.", why: "colour là hỏi màu. How many là hỏi có bao nhiêu." },
        { do: "Hỏi màu thì trả lời It's + màu.", why: "Ví dụ: It's blue." },
        { do: "Đếm số lượng rồi thêm s.", why: "Một cái: one pen. Từ hai cái: two pens." },
      ],
      worked: {
        question: "Trên bàn có 4 quyển sách. Bạn hỏi: \"How many books?\"",
        think: ["How many là hỏi có bao nhiêu.", "Em đếm: 4, tiếng Anh là four.", "Bốn quyển là nhiều hơn một, nên book thêm s."],
        answer: "Four books.",
      },
      traps: [
        { wrong: "I have two pen.", right: "I have two pens.", why: "Từ hai cái trở lên phải thêm s." },
        { wrong: "It's a red.", right: "It's red.", why: "Nói màu thì không có a." },
      ],
      reading: {
        title: "Balloons",
        text: "Look at my balloons! I have five balloons. Two balloons are red. One balloon is blue. Two balloons are yellow. Oh no! One red balloon flies away. Now I have four balloons. Goodbye, balloon!",
        vi: "Nhìn bóng bay của mình này! Mình có năm quả bóng. Hai quả màu đỏ. Một quả màu xanh dương. Hai quả màu vàng. Ôi không! Một quả bóng đỏ bay mất rồi. Giờ mình có bốn quả. Tạm biệt bóng nhé!",
        questions: [
          q("How many blue balloons are there?", ["One", "Two", "Five"], 0, "Trong bài có: One balloon is blue."),
          q("What colour is the balloon that flies away?", ["Blue", "Yellow", "Red"], 2, "Trong bài có: One red balloon flies away."),
          q("How many balloons are there now?", ["Three", "Four", "Five"], 1, "Trong bài có: Now I have four balloons."),
        ],
      },
    },
    more: [
      q("What colour ___ your bag?", ["is", "are", "am", "do"], 0, "your bag là một cái nên dùng is."),
      q("How ___ books? — Five books.", ["colour", "many", "old", "are"], 1, "Hỏi số lượng: How many."),
      q("The sky is ___. (Bầu trời ngày nắng)", ["red", "green", "blue", "yellow"], 2, "Trời nắng đẹp có màu xanh dương: blue."),
      q("five + five = ___", ["four", "ten", "two", "seven"], 1, "5 + 5 = 10, tiếng Anh là ten."),
    ],
  },
  "3-u4": {
    guide: {
      steps: [
        { do: "Xem người đó là nam hay nữ.", why: "Nam: He's. Nữ: She's." },
        { do: "Nói người đó là ai.", why: "He's my father. She's my mother." },
        { do: "Hỏi tuổi thì trả lời bằng số.", why: "How old is she? She's eight." },
      ],
      worked: {
        question: "Bạn chỉ vào ảnh bà của em và hỏi: \"Who's this?\"",
        think: ["Bà là nữ nên em dùng She's.", "Bà tiếng Anh là grandmother.", "Bà của em thì thêm my."],
        answer: "She's my grandmother.",
      },
      traps: [
        { wrong: "He's my sister.", right: "She's my sister.", why: "sister là chị hoặc em gái nên dùng She's." },
        { wrong: "How old are your brother?", right: "How old is your brother?", why: "your brother là một người nên dùng is." },
      ],
      reading: {
        title: "A family photo",
        text: "This is a photo of my family. This is my father. He's tall. This is my mother. She's a teacher. This is my brother, Ben. He's five. And who's that? That's my grandfather. He's sleeping!",
        vi: "Đây là ảnh gia đình mình. Đây là bố mình. Bố cao. Đây là mẹ mình. Mẹ là giáo viên. Đây là em trai mình, Ben. Em năm tuổi. Còn kia là ai? Đó là ông mình. Ông đang ngủ!",
        questions: [
          q("Who is a teacher?", ["The father", "The mother", "The grandfather"], 1, "Trong bài có: This is my mother. She's a teacher."),
          q("How old is Ben?", ["Four", "Five", "Ten"], 1, "Trong bài có: He's five."),
          q("Who is sleeping?", ["Ben", "The mother", "The grandfather"], 2, "Trong bài có: That's my grandfather. He's sleeping!"),
        ],
      },
    },
    more: [
      q("___ this? — She's my sister.", ["What's", "Who's", "How's", "Where's"], 1, "Hỏi người dùng Who's."),
      q("This is my father. ___ tall.", ["She's", "He's", "I'm", "They"], 1, "father là nam nên dùng He's."),
      q("How old is he? — He's ___.", ["fine", "my brother", "nine", "red"], 2, "Hỏi tuổi nên trả lời bằng số: nine."),
      q("Bố của bố em, tiếng Anh gọi là:", ["father", "brother", "grandfather", "grandmother"], 2, "Đó là ông: grandfather."),
    ],
  },
  "4-u1": {
    guide: {
      steps: [
        { do: "Tìm từ day hay time.", why: "day là hỏi thứ. time là hỏi giờ." },
        { do: "Trả lời bằng It's.", why: "It's Monday. It's seven o'clock." },
        { do: "Chọn on, in hay at.", why: "on + thứ, in + buổi, at + giờ." },
      ],
      worked: {
        question: "\"I have English ___ Tuesday ___ the morning.\"",
        think: ["Tuesday là một thứ trong tuần nên dùng on.", "the morning là một buổi nên dùng in."],
        answer: "I have English on Tuesday in the morning.",
      },
      traps: [
        { wrong: "in Sunday", right: "on Sunday", why: "Thứ trong tuần đi với on." },
        { wrong: "It's o'clock seven.", right: "It's seven o'clock.", why: "Số đứng trước o'clock." },
      ],
      reading: {
        title: "Tom's week",
        text: "Tom is a busy boy. On Monday, he has Music. On Wednesday, he plays football. On Saturday, he helps his mother in the kitchen. Today is Sunday. It's ten o'clock in the morning. Where is Tom? He is in bed!",
        vi: "Tom là một cậu bé bận rộn. Thứ Hai, cậu có môn Nhạc. Thứ Tư, cậu đá bóng. Thứ Bảy, cậu giúp mẹ trong bếp. Hôm nay là Chủ nhật. Bây giờ là mười giờ sáng. Tom đâu rồi? Cậu đang nằm trên giường!",
        questions: [
          q("When does Tom play football?", ["On Monday", "On Wednesday", "On Saturday"], 1, "Trong bài có: On Wednesday, he plays football."),
          q("What does Tom do on Saturday?", ["He helps his mother.", "He has Music.", "He goes to school."], 0, "Trong bài có: On Saturday, he helps his mother in the kitchen."),
          q("Where is Tom now?", ["In the kitchen", "At school", "In bed"], 2, "Câu cuối: He is in bed!"),
        ],
      },
    },
    more: [
      q("What ___ is it today? — It's Friday.", ["time", "day", "name", "old"], 1, "Hỏi thứ dùng What day."),
      q("School starts ___ seven o'clock.", ["on", "in", "at", "of"], 2, "Trước giờ dùng at."),
      q("We don't go to school ___ Sunday.", ["on", "in", "at", "to"], 0, "Trước thứ dùng on."),
      q("Ngày trước thứ Năm là:", ["Monday", "Wednesday", "Friday", "Sunday"], 1, "Trước Thursday là Wednesday (thứ Tư)."),
    ],
  },
  "4-u2": {
    guide: {
      steps: [
        { do: "Xem câu hỏi về nghề hay nơi làm việc.", why: "What … do? hỏi nghề. Where … work? hỏi nơi làm." },
        { do: "Trả lời nghề: He's/She's a + nghề.", why: "Em nhớ có a trước tên nghề." },
        { do: "Trả lời nơi làm: He/She works in…", why: "work thêm s vì he, she là một người." },
      ],
      worked: {
        question: "\"What does your mother do?\" (nurse)",
        think: ["Câu hỏi có What và do nên hỏi về nghề.", "mother là nữ nên dùng She's.", "Trước nurse có a."],
        answer: "She's a nurse.",
      },
      traps: [
        { wrong: "She's nurse.", right: "She's a nurse.", why: "Tên nghề phải có a ở trước." },
        { wrong: "He work in a hospital.", right: "He works in a hospital.", why: "He đi với works." },
      ],
      reading: {
        title: "Night workers",
        text: "It is night. Linh is sleeping. Her father is not sleeping. He is a driver. He drives a big bus. Her aunt is not sleeping. She is a nurse. She works in a hospital. In the morning, they come home. \"Good morning, Dad!\" says Linh. \"Good night, Linh!\" says Dad.",
        vi: "Trời đã tối. Linh đang ngủ. Bố Linh không ngủ. Bố là tài xế. Bố lái một chiếc xe buýt to. Cô của Linh cũng không ngủ. Cô là y tá. Cô làm ở bệnh viện. Buổi sáng, họ về nhà. \"Chào buổi sáng bố!\" Linh nói. \"Chúc Linh ngủ ngon!\" bố nói.",
        questions: [
          q("What does Linh's father do?", ["He's a doctor.", "He's a driver.", "He's a farmer."], 1, "Trong bài có: He is a driver."),
          q("Where does Linh's aunt work?", ["In a school", "On a bus", "In a hospital"], 2, "Trong bài có: She works in a hospital."),
          q("Why does Dad say \"Good night\" in the morning?", ["He is going to sleep.", "He is going to work.", "He is angry."], 0, "Bố làm việc cả đêm nên buổi sáng bố mới đi ngủ."),
        ],
      },
    },
    more: [
      q("Where ___ your uncle work?", ["do", "does", "is", "are"], 1, "your uncle là một người nên dùng does."),
      q("My father is a farmer. He ___ on a farm.", ["work", "works", "working", "is work"], 1, "He đi với works."),
      q("I want to ___ a teacher.", ["be", "am", "is", "are"], 0, "want to + be: muốn trở thành."),
      q("A ___ helps sick people.", ["driver", "farmer", "doctor", "worker"], 2, "Người giúp người bệnh là bác sĩ: doctor."),
    ],
  },
  "4-u3": {
    guide: {
      steps: [
        { do: "Xem có làm được hay không.", why: "Làm được dùng can. Không làm được dùng can't." },
        { do: "Viết động từ giữ nguyên.", why: "Sau can không thêm s, không thêm to." },
        { do: "Câu hỏi thì đưa Can lên đầu.", why: "Can you swim? Trả lời Yes, I can hoặc No, I can't." },
      ],
      worked: {
        question: "Chim cánh cụt biết bơi nhưng không biết bay. \"A penguin ___ swim, but it ___ fly.\"",
        think: ["Bơi được nên chỗ thứ nhất là can.", "Không bay được nên chỗ thứ hai là can't."],
        answer: "A penguin can swim, but it can't fly.",
      },
      traps: [
        { wrong: "She can sings.", right: "She can sing.", why: "Sau can động từ không thêm s." },
        { wrong: "I can to swim.", right: "I can swim.", why: "Sau can không có to." },
      ],
      reading: {
        title: "The talent show",
        text: "Today is the talent show. Hoa can sing. Minh can play the guitar. Peter can dance. \"What can you do, An?\" asks the teacher. An is sad. \"I can't sing and I can't dance,\" he says. Then the lights go out! It is dark. An can fix the lights! Everybody is happy.",
        vi: "Hôm nay có buổi biểu diễn tài năng. Hoa biết hát. Minh biết chơi ghi-ta. Peter biết nhảy. \"Em làm được gì, An?\" cô giáo hỏi. An buồn. \"Em không biết hát, em cũng không biết nhảy,\" An nói. Rồi đèn tắt! Trời tối om. An biết sửa đèn! Mọi người đều vui.",
        questions: [
          q("What can Minh do?", ["He can sing.", "He can dance.", "He can play the guitar."], 2, "Trong bài có: Minh can play the guitar."),
          q("Can An dance?", ["Yes, he can.", "No, he can't.", "Yes, he is."], 1, "An nói: I can't dance."),
          q("How does An help?", ["He fixes the lights.", "He sings a song.", "He calls his mother."], 0, "Trong bài có: An can fix the lights!"),
        ],
      },
    },
    more: [
      q("___ you ride a bike? — No, I can't.", ["Do", "Can", "Are", "Is"], 1, "Câu trả lời có can't nên câu hỏi bắt đầu bằng Can."),
      q("Fish can ___.", ["swims", "swim", "swimming", "to swim"], 1, "Sau can giữ nguyên động từ: swim."),
      q("My baby sister is one. She ___ cook.", ["can", "can't", "is", "does"], 1, "Em bé một tuổi không nấu ăn được: can't."),
      q("\"Đi xe đạp\" tiếng Anh là:", ["ride a bike", "play the guitar", "swim", "sing"], 0, "ride a bike = đi xe đạp."),
    ],
  },
  "4-u4": {
    guide: {
      steps: [
        { do: "Tìm từ eat hay drink.", why: "eat là ăn, chọn món ăn. drink là uống, chọn đồ uống." },
        { do: "Trả lời bằng I'd like.", why: "I'd like some rice nghe lịch sự hơn I want rice." },
        { do: "Mời thì trả lời lịch sự.", why: "Muốn thì nói Yes, please. Không muốn thì nói No, thank you." },
      ],
      worked: {
        question: "\"What would you like to drink?\" (milk / bread)",
        think: ["Câu hỏi có drink nên hỏi đồ uống.", "milk là sữa, uống được. bread là bánh mì, để ăn.", "Em trả lời bằng I'd like some."],
        answer: "I'd like some milk.",
      },
      traps: [
        { wrong: "I like some milk, please.", right: "I'd like some milk, please.", why: "Muốn xin món gì thì nói I'd like, có 'd." },
        { wrong: "What would you likes?", right: "What would you like?", why: "Sau would you giữ nguyên like." },
      ],
      reading: {
        title: "Lunch for a cat",
        text: "Mimi is a cat. \"What would you like to eat, Mimi?\" asks Lan. \"Would you like some bread?\" Mimi looks away. \"Would you like some rice?\" Mimi closes her eyes. Then Dad opens the fridge. Mimi runs to him. \"Oh!\" says Lan. \"You'd like some fish!\"",
        vi: "Mimi là một chú mèo. \"Mimi muốn ăn gì nào?\" Lan hỏi. \"Em ăn bánh mì không?\" Mimi quay đi. \"Em ăn cơm không?\" Mimi nhắm mắt. Rồi bố mở tủ lạnh. Mimi chạy đến chỗ bố. \"À!\" Lan nói. \"Em muốn ăn cá!\"",
        questions: [
          q("Who is Mimi?", ["A girl", "A cat", "A teacher"], 1, "Câu đầu tiên: Mimi is a cat."),
          q("Who opens the fridge?", ["Lan", "Mimi", "Dad"], 2, "Trong bài có: Dad opens the fridge."),
          q("What would Mimi like?", ["Bread", "Rice", "Fish"], 2, "Câu cuối: You'd like some fish!"),
        ],
      },
    },
    more: [
      q("What would you like to ___? — I'd like some juice.", ["eat", "drink", "sing", "do"], 1, "juice là nước ép nên dùng drink."),
      q("Would you like some chicken? — No, ___.", ["please", "thank you", "I am", "it isn't"], 1, "Từ chối lịch sự: No, thank you."),
      q("What's ___ favourite food? — It's noodles.", ["you", "your", "I", "she"], 1, "Trước favourite food cần your: món yêu thích của bạn."),
      q("Từ nào là đồ uống?", ["rice", "chicken", "milk", "bread"], 2, "milk = sữa, là đồ uống."),
    ],
  },
  "5-u1": {
    guide: {
      steps: [
        { do: "Nhìn chủ ngữ.", why: "I, you, we, they: động từ giữ nguyên. he, she, it hoặc tên một người: thêm s hoặc es." },
        { do: "Chọn s hay es.", why: "go → goes, watch → watches, do → does. Các từ khác thường thêm s: gets, plays." },
        { do: "Đặt always, usually, often, never đúng chỗ.", why: "Các từ này đứng trước động từ: She always gets up early." },
      ],
      worked: {
        question: "Sắp xếp: \"never / My brother / late / gets up\"",
        think: ["Chủ ngữ đứng đầu: My brother.", "never đứng trước động từ gets up.", "late (muộn) đứng cuối câu."],
        answer: "My brother never gets up late.",
      },
      traps: [
        { wrong: "She go to school at seven.", right: "She goes to school at seven.", why: "She đi với goes." },
        { wrong: "I brush always my teeth.", right: "I always brush my teeth.", why: "always đứng trước brush." },
      ],
      reading: {
        title: "The rooster",
        text: "Grandpa has a rooster. His name is King. King always gets up at five o'clock. He usually sings very loudly. Then Grandpa gets up and has breakfast. But on Sundays, Grandpa wants to sleep. So on Saturday night, he often puts King in a dark box. King thinks it is night, and he never sings in the box!",
        vi: "Ông có một con gà trống. Tên nó là King. King luôn dậy lúc năm giờ. Nó thường gáy rất to. Rồi ông dậy và ăn sáng. Nhưng Chủ nhật, ông muốn ngủ. Vì vậy tối thứ Bảy, ông thường cho King vào một cái hộp tối. King tưởng là ban đêm và không bao giờ gáy trong hộp!",
        questions: [
          q("What time does King get up?", ["At five", "At six", "At seven"], 0, "Trong bài có: King always gets up at five o'clock."),
          q("When does Grandpa want to sleep more?", ["On Mondays", "On Saturdays", "On Sundays"], 2, "Trong bài có: on Sundays, Grandpa wants to sleep."),
          q("Why doesn't King sing in the box?", ["He is hungry.", "He thinks it is night.", "He is ill."], 1, "Trong bài có: King thinks it is night."),
        ],
      },
    },
    more: [
      q("My mother always ___ breakfast at half past six.", ["have", "has", "having", "haves"], 1, "My mother số ít → has."),
      q("They ___ TV in the evening.", ["watch", "watches", "watching", "is watch"], 0, "They thì động từ giữ nguyên → watch."),
      q("Tom doesn't like fish. He ___ eats it.", ["always", "usually", "never", "often"], 2, "Không thích cá nên không bao giờ ăn → never."),
      q("I ___ before I go to bed.", ["brush my teeth", "get up", "have breakfast", "go to school"], 0, "Trước khi đi ngủ thì đánh răng → brush my teeth."),
    ],
  },
  "5-u2": {
    guide: {
      steps: [
        { do: "Tìm từ chỉ thời gian đã qua.", why: "yesterday, last summer, last week cho biết việc đã xong." },
        { do: "Đổi động từ sang quá khứ.", why: "Nhiều từ thêm ed: visit → visited. Một số phải thuộc: go → went, see → saw, buy → bought." },
        { do: "Có did hoặc didn't thì động từ trở về nguyên mẫu.", why: "Did you go? I didn't go. Không nói Did you went." },
      ],
      worked: {
        question: "\"Yesterday, we ___ (see) an elephant, but we ___ (not see) a tiger.\"",
        think: ["Yesterday là hôm qua nên dùng quá khứ đơn.", "Chỗ thứ nhất: see đổi thành saw.", "Chỗ thứ hai có not: dùng didn't, rồi giữ nguyên see."],
        answer: "Yesterday, we saw an elephant, but we didn't see a tiger.",
      },
      traps: [
        { wrong: "Did you went to the beach?", right: "Did you go to the beach?", why: "Đã có Did thì dùng go." },
        { wrong: "I buyed a hat.", right: "I bought a hat.", why: "buy là từ đặc biệt, đổi thành bought." },
      ],
      reading: {
        title: "Grandma and the sea",
        text: "Last summer, my family went to Nha Trang. My grandma was seventy years old, and it was her first time at the sea. She took off her shoes and walked into the water. Then she sat down and laughed. We swam, took photos and ate fresh fish. On the last day, Grandma bought a small bottle. She put some sand in it. \"Now the sea lives in my house,\" she said.",
        vi: "Hè năm ngoái, gia đình mình đi Nha Trang. Bà mình bảy mươi tuổi, và đó là lần đầu bà ra biển. Bà cởi giày và bước xuống nước. Rồi bà ngồi xuống và cười. Cả nhà bơi, chụp ảnh và ăn cá tươi. Ngày cuối, bà mua một cái lọ nhỏ. Bà cho ít cát vào đó. \"Giờ biển sống trong nhà bà rồi,\" bà nói.",
        questions: [
          q("Where did they go?", ["To Nha Trang", "To Ha Long Bay", "To Hue"], 0, "Câu đầu tiên: my family went to Nha Trang."),
          q("What was special about the trip for Grandma?", ["It was her birthday.", "It was her first time at the sea.", "She learned to swim."], 1, "Trong bài có: it was her first time at the sea."),
          q("What did Grandma put in the bottle?", ["Water", "A fish", "Sand"], 2, "Trong bài có: She put some sand in it."),
        ],
      },
    },
    more: [
      q("Yesterday, my mum ___ me a new book.", ["buy", "buys", "bought", "buying"], 2, "Yesterday → quá khứ. buy → bought."),
      q("We ___ go to school last Sunday.", ["don't", "didn't", "doesn't", "aren't"], 1, "last Sunday → quá khứ, phủ định dùng didn't."),
      q("Where ___ you go last weekend?", ["do", "are", "did", "does"], 2, "last weekend → câu hỏi quá khứ dùng did."),
      q("She ___ in the sea every day last summer.", ["swim", "swam", "swims", "swimming"], 1, "last summer → swim đổi thành swam."),
    ],
  },
  "5-u3": {
    guide: {
      steps: [
        { do: "Hỏi: đây là kế hoạch hay lời đoán?", why: "Kế hoạch đã định dùng be going to. Đoán (I think…) dùng will." },
        { do: "Với going to, chọn am, is hay are.", why: "I am, he/she/it is, you/we/they are." },
        { do: "Viết động từ nguyên mẫu ở sau.", why: "going to visit, will rain. Không thêm s, không thêm ing." },
      ],
      worked: {
        question: "\"My parents bought a tent. We ___ (camp) this weekend.\"",
        think: ["Bố mẹ đã mua lều, tức là đã có kế hoạch. Dùng be going to.", "Chủ ngữ là We nên dùng are.", "Sau going to giữ nguyên camp."],
        answer: "We are going to camp this weekend.",
      },
      traps: [
        { wrong: "I going to visit my grandma.", right: "I'm going to visit my grandma.", why: "Thiếu am." },
        { wrong: "It will rains.", right: "It will rain.", why: "Sau will giữ nguyên động từ." },
      ],
      reading: {
        title: "Two weeks without a phone",
        text: "This summer, Duy is going to stay in the countryside with his grandparents for two weeks. There is no internet in their house. \"I will be so bored!\" says Duy. His grandpa smiles. \"On Monday, we are going to catch fish. On Tuesday, we are going to make a kite. On Wednesday, we are going to pick mangoes.\" Duy thinks for a minute. \"Can I stay for three weeks?\" he asks.",
        vi: "Hè này, Duy sẽ ở quê với ông bà hai tuần. Nhà ông bà không có internet. \"Con sẽ chán lắm!\" Duy nói. Ông mỉm cười. \"Thứ Hai, ông cháu mình sẽ đi bắt cá. Thứ Ba, mình sẽ làm diều. Thứ Tư, mình sẽ hái xoài.\" Duy nghĩ một phút. \"Cháu ở ba tuần được không ạ?\" cậu hỏi.",
        questions: [
          q("Why does Duy think he will be bored?", ["There is no internet.", "He doesn't like fish.", "His friends are there."], 0, "Trong bài có: There is no internet in their house."),
          q("What are they going to do on Tuesday?", ["Catch fish", "Make a kite", "Pick mangoes"], 1, "Trong bài có: On Tuesday, we are going to make a kite."),
          q("How does Duy feel at the end?", ["He is angry.", "He wants to go home.", "He wants to stay longer."], 2, "Duy xin ở ba tuần thay vì hai tuần, tức là muốn ở lâu hơn."),
        ],
      },
    },
    more: [
      q("What ___ you going to do this weekend?", ["is", "are", "am", "do"], 1, "you đi với are."),
      q("I'm going to ___ my relatives in Hue.", ["visit", "visits", "visiting", "visited"], 0, "Sau going to giữ nguyên động từ → visit."),
      q("I think our team ___ win.", ["is", "will", "are", "going"], 1, "I think là lời đoán → will."),
      q("You can swim and play with sand at the ___.", ["museum", "beach", "school", "market"], 1, "Bơi và chơi cát ở bãi biển → beach."),
    ],
  },
  "5-u4": {
    guide: {
      steps: [
        { do: "Tìm xem bạn bị đau ở đâu.", why: "headache đau đầu, toothache đau răng, fever sốt." },
        { do: "Nghĩ xem việc đó tốt hay không tốt.", why: "Tốt cho sức khoẻ dùng should. Không tốt dùng shouldn't." },
        { do: "Viết động từ nguyên mẫu sau should.", why: "should drink, shouldn't eat. Không thêm s, không thêm to." },
      ],
      worked: {
        question: "\"I have a cold.\" Em khuyên bạn thế nào? (drink warm water / go swimming)",
        think: ["Bạn bị cảm lạnh.", "Uống nước ấm là tốt: should drink warm water.", "Đi bơi thì không tốt: shouldn't go swimming."],
        answer: "You should drink warm water. You shouldn't go swimming.",
      },
      traps: [
        { wrong: "I have headache.", right: "I have a headache.", why: "Em nhớ có a." },
        { wrong: "You should to rest.", right: "You should rest.", why: "Sau should không có to." },
      ],
      reading: {
        title: "Ben's toothache",
        text: "Ben has a toothache. \"What's the matter?\" asks his mum. \"Nothing!\" says Ben. He doesn't want to go to the dentist. At dinner, there is chocolate cake. Ben doesn't eat it. Now Mum knows. The next day, the dentist looks at Ben's teeth. \"You should brush your teeth twice a day,\" she says, \"and you shouldn't eat sweets at night.\" It takes only ten minutes, and it doesn't hurt.",
        vi: "Ben bị đau răng. \"Con sao vậy?\" mẹ hỏi. \"Không sao ạ!\" Ben nói. Cậu không muốn đi nha sĩ. Bữa tối có bánh sô-cô-la. Ben không ăn. Giờ thì mẹ biết rồi. Hôm sau, cô nha sĩ xem răng cho Ben. \"Con nên đánh răng hai lần một ngày,\" cô nói, \"và không nên ăn kẹo buổi tối.\" Chỉ mất mười phút, và chẳng đau chút nào.",
        questions: [
          q("What's the matter with Ben?", ["He has a headache.", "He has a toothache.", "He has a fever."], 1, "Câu đầu tiên: Ben has a toothache."),
          q("How does Mum know?", ["Ben tells her.", "The dentist calls her.", "Ben doesn't eat the cake."], 2, "Ben không ăn bánh sô-cô-la nên mẹ đoán ra."),
          q("What shouldn't Ben do?", ["Eat sweets at night", "Brush his teeth", "Go to the dentist"], 0, "Nha sĩ nói: you shouldn't eat sweets at night."),
        ],
      },
    },
    more: [
      q("I have ___ fever.", ["a", "an", "two", "is"], 0, "have a fever = bị sốt."),
      q("You are tired. You should ___.", ["rest", "rests", "to rest", "resting"], 0, "Sau should giữ nguyên động từ → rest."),
      q("He has a headache. He ___ watch TV all day.", ["should", "shouldn't", "can", "is"], 1, "Đau đầu thì không nên xem TV cả ngày → shouldn't."),
      q("What's the ___ with you? — I have a cold.", ["name", "colour", "matter", "time"], 2, "Hỏi bị làm sao: What's the matter?"),
    ],
  },
};
