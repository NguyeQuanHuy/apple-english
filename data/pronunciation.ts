/** Pronunciation lessons for sounds Vietnamese speakers often miss. IPA follows British dictionaries. */
export type PronWord = { en: string; ipa: string; vi: string };
export type PronPair = [PronWord, PronWord];
export type PronLesson = {
  id: string;
  group: "vowel" | "consonant" | "ending";
  title: string;
  /** One plain sentence: what goes wrong and why. */
  problem: string;
  steps: string[];
  check: string;
  pairs: PronPair[];
  sentences: { en: string; vi: string }[];
};

export const PRON_GROUPS: { id: PronLesson["group"]; title: string; desc: string }[] = [
  { id: "vowel", title: "Nguyên âm", desc: "Dài hay ngắn, miệng mở nhiều hay ít" },
  { id: "consonant", title: "Phụ âm", desc: "Những âm tiếng Việt không có hoặc đọc khác" },
  { id: "ending", title: "Âm cuối, cụm âm và trọng âm", desc: "Phần hay bị bỏ quên nhất khi nói" },
];

type Row = [en: string, ipa: string, vi: string];
const pair = (a: Row, b: Row): PronPair => [{ en: a[0], ipa: a[1], vi: a[2] }, { en: b[0], ipa: b[1], vi: b[2] }];

export const PRONUNCIATION: PronLesson[] = [
  {
    id: "ship-sheep", group: "vowel", title: "/ɪ/ ngắn và /iː/ dài",
    problem: "Tiếng Việt chỉ có một âm \"i\", nên ship và sheep dễ bị đọc giống hệt nhau.",
    steps: [
      "Âm /iː/ trong sheep: kéo hai khoé miệng sang hai bên như đang cười, giữ âm dài.",
      "Âm /ɪ/ trong ship: thả lỏng môi và hàm, đọc ngắn và dứt khoát, hơi ngả về phía \"ê\".",
      "Đọc luân phiên ship, sheep, ship, sheep để cảm nhận miệng thay đổi.",
    ],
    check: "Soi gương: khi đọc sheep khoé miệng kéo sang hai bên, khi đọc ship thì không.",
    pairs: [
      pair(["ship", "/ʃɪp/", "con tàu"], ["sheep", "/ʃiːp/", "con cừu"]),
      pair(["sit", "/sɪt/", "ngồi"], ["seat", "/siːt/", "chỗ ngồi"]),
      pair(["live", "/lɪv/", "sống"], ["leave", "/liːv/", "rời đi"]),
      pair(["fill", "/fɪl/", "làm đầy"], ["feel", "/fiːl/", "cảm thấy"]),
      pair(["bit", "/bɪt/", "một chút"], ["beat", "/biːt/", "đánh bại"]),
      pair(["rich", "/rɪtʃ/", "giàu"], ["reach", "/riːtʃ/", "với tới"]),
    ],
    sentences: [
      { en: "Please sit in this seat.", vi: "Mời ngồi vào ghế này." },
      { en: "I live here, but I leave tomorrow.", vi: "Tôi sống ở đây, nhưng mai tôi đi." },
      { en: "These fish are still cheap.", vi: "Mấy con cá này vẫn rẻ." },
    ],
  },
  {
    id: "bed-bad", group: "vowel", title: "/e/ và /æ/",
    problem: "Cả hai hay bị đọc thành \"e\". Nói bad mà nghe như bed thì câu đổi nghĩa.",
    steps: [
      "Âm /e/ trong bed: miệng mở vừa, gần giống \"e\" tiếng Việt, đọc ngắn.",
      "Âm /æ/ trong bad: hạ hàm xuống thấp hơn hẳn, miệng mở rộng cả ngang lẫn dọc, nghe như nằm giữa \"e\" và \"a\".",
      "Bắt đầu bằng \"e\", rồi hạ hàm dần cho đến khi thành /æ/.",
    ],
    check: "Đặt một ngón tay dưới cằm: cằm phải hạ thấp hơn khi đọc bad.",
    pairs: [
      pair(["bed", "/bed/", "cái giường"], ["bad", "/bæd/", "xấu, tệ"]),
      pair(["men", "/men/", "những người đàn ông"], ["man", "/mæn/", "người đàn ông"]),
      pair(["pen", "/pen/", "cái bút"], ["pan", "/pæn/", "cái chảo"]),
      pair(["said", "/sed/", "đã nói"], ["sad", "/sæd/", "buồn"]),
      pair(["send", "/send/", "gửi"], ["sand", "/sænd/", "cát"]),
      pair(["lend", "/lend/", "cho mượn"], ["land", "/lænd/", "đất liền"]),
    ],
    sentences: [
      { en: "The man has ten hats.", vi: "Người đàn ông có mười cái mũ." },
      { en: "She said she was sad.", vi: "Cô ấy nói cô ấy buồn." },
      { en: "I left my pen next to the pan.", vi: "Tôi để quên bút cạnh cái chảo." },
    ],
  },
  {
    id: "cut-cat", group: "vowel", title: "/ʌ/ và /æ/",
    problem: "Chữ u trong cut, cup, run không đọc là \"u\". Nhiều người đọc thành \"cút\" hoặc lẫn sang cat.",
    steps: [
      "Âm /ʌ/ trong cut: miệng mở vừa, lưỡi nằm giữa, đọc ngắn, gần giống \"ă\" pha \"ơ\".",
      "Âm /æ/ trong cat: miệng mở rộng, hàm hạ thấp, lưỡi đưa ra phía trước.",
      "Với /ʌ/ môi hoàn toàn thả lỏng, không chu ra như khi đọc \"u\".",
    ],
    check: "Khi đọc cup, nếu môi bạn tròn lại là đang đọc sai.",
    pairs: [
      pair(["cut", "/kʌt/", "cắt"], ["cat", "/kæt/", "con mèo"]),
      pair(["cup", "/kʌp/", "cái tách"], ["cap", "/kæp/", "mũ lưỡi trai"]),
      pair(["bug", "/bʌɡ/", "con bọ"], ["bag", "/bæɡ/", "cái túi"]),
      pair(["run", "/rʌn/", "chạy"], ["ran", "/ræn/", "đã chạy"]),
      pair(["fun", "/fʌn/", "niềm vui"], ["fan", "/fæn/", "cái quạt"]),
      pair(["hut", "/hʌt/", "túp lều"], ["hat", "/hæt/", "cái mũ"]),
    ],
    sentences: [
      { en: "My cat ran under the bus.", vi: "Con mèo của tôi chạy xuống gầm xe buýt." },
      { en: "There's a bug in my bag.", vi: "Có con bọ trong túi tôi." },
      { en: "Come and have some fun in the sun.", vi: "Ra đây vui chơi dưới nắng đi." },
    ],
  },
  {
    id: "pen-ben", group: "consonant", title: "/p/ bật hơi và /b/",
    problem: "Ở đầu từ, tiếng Việt ít dùng âm p nên pen hay bị đọc thành \"ben\".",
    steps: [
      "Mím hai môi, giữ hơi lại trong miệng.",
      "Với /p/: mở môi thật nhanh và đẩy một luồng hơi mạnh ra ngoài, cổ họng không rung.",
      "Với /b/: cũng mím môi rồi mở ra, nhưng rung cổ họng và hầu như không có hơi.",
    ],
    check: "Cầm một mẩu giấy trước miệng: đọc pen thì giấy phải bay, đọc Ben thì giấy gần như đứng yên.",
    pairs: [
      pair(["pen", "/pen/", "cái bút"], ["Ben", "/ben/", "tên người"]),
      pair(["pack", "/pæk/", "đóng gói"], ["back", "/bæk/", "lưng, phía sau"]),
      pair(["pie", "/paɪ/", "bánh nướng"], ["buy", "/baɪ/", "mua"]),
      pair(["pear", "/peə/", "quả lê"], ["bear", "/beə/", "con gấu"]),
      pair(["park", "/pɑːk/", "công viên"], ["bark", "/bɑːk/", "sủa"]),
      pair(["pig", "/pɪɡ/", "con lợn"], ["big", "/bɪɡ/", "to lớn"]),
    ],
    sentences: [
      { en: "Ben put the pen in his back pocket.", vi: "Ben cho cây bút vào túi sau." },
      { en: "The big pig is in the park.", vi: "Con lợn to đang ở trong công viên." },
      { en: "Please buy a pie for Peter.", vi: "Mua giúp Peter một cái bánh nhé." },
    ],
  },
  {
    id: "three-tree", group: "consonant", title: "/θ/ trong think",
    problem: "Âm này không có trong tiếng Việt, nên three hay bị đọc thành tree, thank thành tank.",
    steps: [
      "Đưa đầu lưỡi ra chạm nhẹ vào mép răng cửa trên, thấy được đầu lưỡi trong gương.",
      "Thổi hơi nhẹ qua khe giữa lưỡi và răng, cổ họng không rung.",
      "Giữ hơi kéo dài: thhhh, rồi nối vào từ: thhh-ink.",
    ],
    check: "Âm /θ/ kéo dài được, còn âm /t/ thì bật ra một cái là hết.",
    pairs: [
      pair(["three", "/θriː/", "số ba"], ["tree", "/triː/", "cái cây"]),
      pair(["thin", "/θɪn/", "gầy, mỏng"], ["tin", "/tɪn/", "hộp thiếc"]),
      pair(["thank", "/θæŋk/", "cảm ơn"], ["tank", "/tæŋk/", "cái bể, xe tăng"]),
      pair(["thick", "/θɪk/", "dày"], ["tick", "/tɪk/", "dấu tích"]),
      pair(["both", "/bəʊθ/", "cả hai"], ["boat", "/bəʊt/", "con thuyền"]),
      pair(["theme", "/θiːm/", "chủ đề"], ["team", "/tiːm/", "đội, nhóm"]),
    ],
    sentences: [
      { en: "Thank you for the three tickets.", vi: "Cảm ơn vì ba tấm vé." },
      { en: "I think both of them are thin.", vi: "Tôi nghĩ cả hai đều gầy." },
      { en: "My birthday is on Thursday the thirteenth.", vi: "Sinh nhật tôi vào thứ Năm ngày mười ba." },
    ],
  },
  {
    id: "they-day", group: "consonant", title: "/ð/ trong this, they",
    problem: "The, this, that, they là những từ dùng nhiều nhất, và hay bị đọc thành \"đờ\", \"đít\", \"đét\".",
    steps: [
      "Đặt lưỡi giống hệt âm /θ/: đầu lưỡi chạm mép răng cửa trên.",
      "Lần này rung cổ họng khi đẩy hơi qua.",
      "Không ấn chặt lưỡi vào răng, vì như vậy sẽ thành âm /d/.",
    ],
    check: "Đặt tay lên cổ: đọc /ð/ thì rung, đọc /θ/ thì không.",
    pairs: [
      pair(["they", "/ðeɪ/", "họ"], ["day", "/deɪ/", "ngày"]),
      pair(["then", "/ðen/", "sau đó"], ["den", "/den/", "hang thú"]),
      pair(["those", "/ðəʊz/", "những cái kia"], ["doze", "/dəʊz/", "ngủ gật"]),
      pair(["there", "/ðeə/", "ở đó"], ["dare", "/deə/", "dám"]),
      pair(["breathe", "/briːð/", "thở"], ["breed", "/briːd/", "giống (vật nuôi)"]),
    ],
    sentences: [
      { en: "They were there the other day.", vi: "Hôm nọ họ ở đó." },
      { en: "This is my mother and that is my brother.", vi: "Đây là mẹ tôi, kia là anh tôi." },
      { en: "Breathe in, and then breathe out.", vi: "Hít vào, rồi thở ra." },
    ],
  },
  {
    id: "she-see", group: "consonant", title: "/ʃ/ và /s/",
    problem: "Nhiều vùng ở Việt Nam đọc s và x như nhau, nên she và see dễ lẫn.",
    steps: [
      "Âm /s/ trong see: đầu lưỡi gần răng trên, môi kéo sang hai bên, hơi ra mảnh như tiếng xì.",
      "Âm /ʃ/ trong she: chu môi ra phía trước, kéo lưỡi lùi lại một chút, hơi ra rộng như khi nhắc ai đó \"suỵt\".",
      "Đọc see rồi chu môi thành she mà không dừng hơi.",
    ],
    check: "Đọc \"suỵt\" như khi bảo ai im lặng. Đó chính là âm /ʃ/.",
    pairs: [
      pair(["see", "/siː/", "nhìn thấy"], ["she", "/ʃiː/", "cô ấy"]),
      pair(["sell", "/sel/", "bán"], ["shell", "/ʃel/", "vỏ sò"]),
      pair(["sip", "/sɪp/", "nhấp một ngụm"], ["ship", "/ʃɪp/", "con tàu"]),
      pair(["sign", "/saɪn/", "biển báo, ký"], ["shine", "/ʃaɪn/", "toả sáng"]),
      pair(["save", "/seɪv/", "tiết kiệm, cứu"], ["shave", "/ʃeɪv/", "cạo râu"]),
      pair(["seat", "/siːt/", "chỗ ngồi"], ["sheet", "/ʃiːt/", "tờ giấy, ga giường"]),
    ],
    sentences: [
      { en: "She sells fresh fish.", vi: "Cô ấy bán cá tươi." },
      { en: "I saw six ships this morning.", vi: "Sáng nay tôi thấy sáu con tàu." },
      { en: "Please sign this sheet.", vi: "Vui lòng ký vào tờ này." },
    ],
  },
  {
    id: "light-night", group: "consonant", title: "/l/ và /n/",
    problem: "Người một số vùng nói lẫn l và n trong tiếng Việt, và mang theo thói quen đó sang tiếng Anh.",
    steps: [
      "Cả hai âm đều đặt đầu lưỡi vào lợi ngay sau răng cửa trên.",
      "Âm /l/: hơi thoát ra hai bên lưỡi, qua miệng.",
      "Âm /n/: cả vành lưỡi bịt kín, hơi thoát ra bằng mũi.",
    ],
    check: "Bịt mũi lại: vẫn đọc được light, nhưng night sẽ bị nghẹt.",
    pairs: [
      pair(["light", "/laɪt/", "ánh sáng, nhẹ"], ["night", "/naɪt/", "ban đêm"]),
      pair(["low", "/ləʊ/", "thấp"], ["no", "/nəʊ/", "không"]),
      pair(["line", "/laɪn/", "đường kẻ"], ["nine", "/naɪn/", "số chín"]),
      pair(["lead", "/liːd/", "dẫn dắt"], ["need", "/niːd/", "cần"]),
      pair(["lap", "/læp/", "vòng chạy, lòng (đùi)"], ["nap", "/næp/", "giấc ngủ ngắn"]),
      pair(["lock", "/lɒk/", "khoá"], ["knock", "/nɒk/", "gõ cửa"]),
    ],
    sentences: [
      { en: "I need a light at night.", vi: "Ban đêm tôi cần đèn." },
      { en: "Don't knock. The door isn't locked.", vi: "Đừng gõ. Cửa không khoá." },
      { en: "There are nine people in the line.", vi: "Có chín người đang xếp hàng." },
    ],
  },
  {
    id: "rice-rye", group: "ending", title: "Đọc rõ âm cuối",
    problem: "Tiếng Việt không bật hơi ở cuối từ, nên rice, like, meet hay bị nuốt mất âm cuối.",
    steps: [
      "Đọc phần đầu của từ như bình thường: rai.",
      "Thêm âm cuối thật nhẹ, chỉ có hơi, không kèm nguyên âm: rai-s, không phải \"rai-sờ\".",
      "Lúc mới tập, cố ý đọc âm cuối hơi quá một chút. Khi quen rồi thì giảm lại.",
    ],
    check: "Thu âm câu \"I like rice\" rồi nghe lại xem có tiếng k và s ở cuối không.",
    pairs: [
      pair(["rye", "/raɪ/", "lúa mạch đen"], ["rice", "/raɪs/", "cơm, gạo"]),
      pair(["why", "/waɪ/", "tại sao"], ["white", "/waɪt/", "màu trắng"]),
      pair(["me", "/miː/", "tôi"], ["meet", "/miːt/", "gặp"]),
      pair(["pay", "/peɪ/", "trả tiền"], ["page", "/peɪdʒ/", "trang sách"]),
      pair(["lie", "/laɪ/", "nói dối, nằm"], ["like", "/laɪk/", "thích"]),
      pair(["play", "/pleɪ/", "chơi"], ["place", "/pleɪs/", "nơi chốn"]),
    ],
    sentences: [
      { en: "I like white rice.", vi: "Tôi thích cơm trắng." },
      { en: "Let's meet at eight at my house.", vi: "Tám giờ gặp ở nhà tôi nhé." },
      { en: "Look at the last page of the book.", vi: "Xem trang cuối của quyển sách." },
    ],
  },
  {
    id: "sport-support", group: "ending", title: "Cụm phụ âm đọc liền",
    problem: "Nhiều người chèn thêm \"ơ\" vào giữa: sport thành \"sờ-po\". Nghe vậy rất dễ nhầm với support.",
    steps: [
      "Với s + phụ âm: kéo dài sss rồi vào thẳng âm sau: sss-port.",
      "Với bl, cl, dr, tr: đặt sẵn lưỡi ở âm thứ hai trước khi bật âm thứ nhất.",
      "Đếm nhịp bằng tay: sport chỉ vỗ một cái, support vỗ hai cái.",
    ],
    check: "Mỗi lần vỗ tay là một âm tiết. Nếu blow mà vỗ hai cái là đang chèn thêm âm.",
    pairs: [
      pair(["sport", "/spɔːt/", "thể thao"], ["support", "/səˈpɔːt/", "ủng hộ"]),
      pair(["blow", "/bləʊ/", "thổi"], ["below", "/bɪˈləʊ/", "bên dưới"]),
      pair(["train", "/treɪn/", "tàu hoả"], ["terrain", "/təˈreɪn/", "địa hình"]),
      pair(["claps", "/klæps/", "vỗ tay"], ["collapse", "/kəˈlæps/", "sụp đổ"]),
      pair(["prayed", "/preɪd/", "đã cầu nguyện"], ["parade", "/pəˈreɪd/", "cuộc diễu hành"]),
      pair(["drive", "/draɪv/", "lái xe"], ["derive", "/dɪˈraɪv/", "bắt nguồn"]),
    ],
    sentences: [
      { en: "The students speak Spanish at school.", vi: "Các học sinh nói tiếng Tây Ban Nha ở trường." },
      { en: "Please drive slowly on this street.", vi: "Hãy lái chậm trên con đường này." },
      { en: "Spring is a great time for sport.", vi: "Mùa xuân rất hợp để chơi thể thao." },
    ],
  },
  {
    id: "thirteen-thirty", group: "ending", title: "Trọng âm: thirteen hay thirty",
    problem: "Nghe nhầm 13 với 30 là lỗi rất hay gặp khi hỏi giá tiền, số phòng hoặc giờ giấc.",
    steps: [
      "Số có đuôi teen: nhấn mạnh phần sau và kéo dài: thir-TEEN.",
      "Số có đuôi ty: nhấn mạnh phần đầu, đuôi đọc ngắn và nhẹ: THIR-ty.",
      "Âm được nhấn thì đọc to hơn, cao hơn và dài hơn. Âm còn lại đọc lướt.",
    ],
    check: "Không chắc thì hỏi lại từng chữ số: \"One three or three zero?\"",
    pairs: [
      pair(["thirteen", "/ˌθɜːˈtiːn/", "13"], ["thirty", "/ˈθɜːti/", "30"]),
      pair(["fourteen", "/ˌfɔːˈtiːn/", "14"], ["forty", "/ˈfɔːti/", "40"]),
      pair(["fifteen", "/ˌfɪfˈtiːn/", "15"], ["fifty", "/ˈfɪfti/", "50"]),
      pair(["sixteen", "/ˌsɪkˈstiːn/", "16"], ["sixty", "/ˈsɪksti/", "60"]),
      pair(["eighteen", "/ˌeɪˈtiːn/", "18"], ["eighty", "/ˈeɪti/", "80"]),
      pair(["nineteen", "/ˌnaɪnˈtiːn/", "19"], ["ninety", "/ˈnaɪnti/", "90"]),
    ],
    sentences: [
      { en: "It costs fifteen dollars, not fifty.", vi: "Giá mười lăm đô, không phải năm mươi." },
      { en: "My room number is three eighteen.", vi: "Số phòng của tôi là ba một tám." },
      { en: "She is nineteen and her grandmother is ninety.", vi: "Cô ấy mười chín tuổi, còn bà cô ấy chín mươi." },
    ],
  },
  {
    id: "walk-walked", group: "ending", title: "Đuôi -s và -ed",
    problem: "Bỏ đuôi -s và -ed thì người nghe không biết bạn nói một hay nhiều, hôm nay hay hôm qua.",
    steps: [
      "Đuôi -ed: sau t, d đọc thành /ɪd/ (wanted). Sau p, k, s, f, sh, ch đọc là /t/ (walked). Còn lại đọc là /d/ (played).",
      "Đuôi -s: sau p, t, k, f đọc là /s/ (cats). Sau s, sh, ch, x, ge đọc thành /ɪz/ (buses). Còn lại đọc là /z/ (dogs).",
      "Nếu từ sau bắt đầu bằng nguyên âm, nối luôn: walked‿away, books‿on.",
    ],
    check: "walked chỉ có một âm tiết. Nếu bạn đọc thành \"wal-kịt\" là đang thêm một âm tiết thừa.",
    pairs: [
      pair(["walk", "/wɔːk/", "đi bộ"], ["walked", "/wɔːkt/", "đã đi bộ"]),
      pair(["play", "/pleɪ/", "chơi"], ["played", "/pleɪd/", "đã chơi"]),
      pair(["want", "/wɒnt/", "muốn"], ["wanted", "/ˈwɒntɪd/", "đã muốn"]),
      pair(["cat", "/kæt/", "một con mèo"], ["cats", "/kæts/", "nhiều con mèo"]),
      pair(["book", "/bʊk/", "một quyển sách"], ["books", "/bʊks/", "nhiều quyển sách"]),
      pair(["bus", "/bʌs/", "một chiếc xe buýt"], ["buses", "/ˈbʌsɪz/", "nhiều xe buýt"]),
    ],
    sentences: [
      { en: "We walked home and watched two films.", vi: "Chúng tôi đi bộ về nhà và xem hai bộ phim." },
      { en: "She wanted three boxes of oranges.", vi: "Cô ấy muốn ba hộp cam." },
      { en: "He plays football and his sister dances.", vi: "Anh ấy đá bóng, còn em gái anh ấy nhảy." },
    ],
  },
];

export const getPron = (id: string) => PRONUNCIATION.find((l) => l.id === id);
export const pronKey = (id: string) => `pron-${id}`;
