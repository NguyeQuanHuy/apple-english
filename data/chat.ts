/** Scenarios for the AI conversation page. `role` is read by the AI only; the opening line is fixed, so starting costs nothing. */
export type ChatLevel = "A1" | "A2" | "B1";
export type Scenario = { id: string; title: string; desc: string; role: string; opener: string; openerVi: string; hints: [string, string] };

export const CHAT_LEVELS: { id: ChatLevel; name: string; style: string }[] = [
  { id: "A1", name: "Mới bắt đầu", style: "Use very short, simple sentences (at most 10 words each), present tense mostly, and the 500 most common words." },
  { id: "A2", name: "Sơ cấp", style: "Use short, clear sentences and everyday words. Past and future tenses are fine." },
  { id: "B1", name: "Trung cấp", style: "Speak naturally at an intermediate level. Use common idioms now and then." },
];

export const SCENARIOS: Scenario[] = [
  { id: "free", title: "Nói chuyện tự do", desc: "Kể về ngày hôm nay, sở thích, bất cứ gì", role: "a friendly conversation partner. Follow the learner's interests.", opener: "Hi! Nice to meet you. How was your day?", openerVi: "Chào bạn! Rất vui được gặp. Hôm nay của bạn thế nào?", hints: ["It was good, thanks. And you?", "I'm a bit tired today."] },
  { id: "cafe", title: "Gọi món ở quán", desc: "Bạn là khách, AI là nhân viên", role: "a waiter in a small café. Take the order, ask about size, food and payment.", opener: "Hello, welcome! What can I get for you today?", openerVi: "Xin chào quý khách! Hôm nay bạn dùng gì ạ?", hints: ["Can I have a coffee, please?", "What do you recommend?"] },
  { id: "interview", title: "Phỏng vấn xin việc", desc: "Bạn là ứng viên, AI là người phỏng vấn", role: "a polite job interviewer. Ask one common interview question at a time and react to the answers.", opener: "Good morning, thanks for coming in. Could you tell me a little about yourself?", openerVi: "Chào buổi sáng, cảm ơn bạn đã đến. Bạn giới thiệu một chút về mình nhé?", hints: ["My name is … and I work as …", "I'm a student and I'm studying …"] },
  { id: "travel", title: "Ở khách sạn", desc: "Bạn nhận phòng, AI là lễ tân", role: "a hotel receptionist. Handle check-in, breakfast times, wifi and small problems.", opener: "Good evening! Do you have a reservation with us?", openerVi: "Chào buổi tối! Quý khách đã đặt phòng chưa ạ?", hints: ["Yes, I have a reservation under …", "No, do you have a room for tonight?"] },
  { id: "colleague", title: "Tán gẫu với đồng nghiệp", desc: "Nói chuyện nhẹ nhàng ở chỗ làm", role: "a colleague chatting in the office kitchen. Talk about work, the weekend and plans.", opener: "Hey! Coffee break at last. How was your weekend?", openerVi: "Chào! Cuối cùng cũng tới giờ nghỉ. Cuối tuần của bạn thế nào?", hints: ["It was relaxing. I stayed at home.", "I met some friends. How about you?"] },
  { id: "shop", title: "Mua quần áo", desc: "Hỏi cỡ, màu, giá và thử đồ", role: "a shop assistant in a clothes shop. Help with sizes, colours, prices and the fitting room.", opener: "Hi there! Are you looking for anything special?", openerVi: "Chào bạn! Bạn đang tìm món gì ạ?", hints: ["I'm looking for a jacket.", "I'm just looking, thanks."] },
];

export const MAX_CHARS = 500;
export const MAX_HISTORY = 16;
