/** Suggested videos. Each was checked: it may play on other sites and has English subtitles. Levels follow the makers' own labels where given. */
export type Suggestion = { id: string; title: string; vi: string; by: string; secs: number };

export const SUGGESTED: { level: string; name: string; items: Suggestion[] }[] = [
  {
    level: "A1",
    name: "Mới bắt đầu",
    items: [
      { id: "v6Y05_zxoic", title: "Introducing Myself", vi: "Nghe chậm: giới thiệu bản thân", by: "English with Maria", secs: 282 },
      { id: "YGTEXtptvGM", title: "Tell Me About Yourself", vi: "Hội thoại ngắn khi mới gặp nhau", by: "Behind The Scene", secs: 188 },
      { id: "v1ZWFsz0V5U", title: "How to Introduce Yourself in British English", vi: "Chào hỏi, hỏi tên, giọng Anh", by: "Lovely English Stories", secs: 610 },
    ],
  },
  {
    level: "A2",
    name: "Sơ cấp",
    items: [
      { id: "eEgFw1A3l3o", title: "Meeting a New Friend", vi: "Trò chuyện chậm khi làm quen bạn mới", by: "Learn English with Camille", secs: 632 },
      { id: "K_Ff13P1jnU", title: "How to Order Food in English", vi: "Cách gọi món bằng tiếng Anh", by: "The English Habit", secs: 1114 },
      { id: "sJxyJ35NtUQ", title: "Airport Trip with a Teacher", vi: "Nghe chậm: tình huống ở sân bay", by: "Easy English Hub", secs: 1037 },
    ],
  },
  {
    level: "B1",
    name: "Trung cấp",
    items: [
      { id: "adFreL6VqQY", title: "Body language online", vi: "Ngôn ngữ cơ thể khi gọi video", by: "BBC Learning English", secs: 381 },
      { id: "cr2TXucwjVk", title: "People who can taste words", vi: "Những người nếm được vị của từ", by: "BBC Learning English", secs: 379 },
      { id: "gedoSfZvBgE", title: "The benefits of a good night's sleep", vi: "Vì sao ngủ đủ giúp nhớ lâu", by: "TED-Ed", secs: 345 },
    ],
  },
];
