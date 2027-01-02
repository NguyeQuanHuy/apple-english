/** Huy's recorded Vietnamese guidance in /public/voice. English model sentences keep the browser voice. */
export const VOICE_LINES = {
  "chao-moi": "Chào bạn, mình là Huy. Chào mừng bạn đến Apple English.",
  "chao-lai": "Chào bạn quay lại. Hôm nay mình học tiếp nhé.",
  "moi-ngay": "Mỗi ngày mười phút thôi, nhưng học đều nhé.",
  "nghe-doc-theo": "Bạn nghe trước một lần, rồi đọc to theo.",
  "nghe-lai": "Nghe lại lần nữa nhé.",
  "den-luot": "Giờ đến lượt bạn nói.",
  "chon-dap-an": "Bạn chọn đáp án đúng nhé.",
  "nghe-chon-tu": "Bạn nghe kỹ, rồi chọn từ vừa nghe được.",
  "nhin-guong": "Bạn nhìn vào gương và để ý khẩu hình miệng nhé.",
  "chuan-bi": "Bạn có một phút để chuẩn bị. Ghi vài từ khoá thôi nhé.",
  "het-gio": "Hết giờ chuẩn bị rồi. Bạn bắt đầu nói đi.",
  "dung-1": "Đúng rồi!",
  "dung-2": "Chính xác, giỏi lắm!",
  "dung-3": "Tuyệt vời, tiếp tục nhé!",
  "sai-1": "Chưa đúng, không sao cả.",
  "thu-lai": "Gần đúng rồi, bạn thử lại nhé.",
  "xem-giai-thich": "Bạn xem phần giải thích rồi làm câu tiếp theo nhé.",
  "xong-tot": "Xong bài rồi, bạn làm tốt lắm!",
  "xong-on-lai": "Bài này hơi khó. Mai bạn ôn lại một lần nữa nhé.",
  "hen-mai": "Hẹn gặp lại bạn ngày mai.",
} as const;
export type VoiceId = keyof typeof VOICE_LINES;
/** ended: played to the end or could not play. off: switched off. stopped: cut short by something else. */
type Outcome = "ended" | "off" | "stopped";

const KEY = "ae-voice";
const CHANGE = "ae-voice-change";
let audio: HTMLAudioElement | null = null;
let settle: ((o: Outcome) => void) | null = null;

export function voiceOn(): boolean {
  if (typeof window === "undefined") return true;
  try { return localStorage.getItem(KEY) !== "off"; } catch { return true; }
}
export function setVoiceOn(on: boolean) {
  try { localStorage.setItem(KEY, on ? "on" : "off"); } catch { /* storage blocked */ }
  if (!on) stopVoice();
  window.dispatchEvent(new Event(CHANGE));
}
export function onVoiceChange(fn: () => void) {
  window.addEventListener(CHANGE, fn);
  window.addEventListener("storage", fn);
  return () => {
    window.removeEventListener(CHANGE, fn);
    window.removeEventListener("storage", fn);
  };
}

export function stopVoice() {
  audio?.pause();
  settle?.("stopped");
}

/** `force` plays even when guidance is off, for buttons the learner presses on purpose. */
export function playVoice(id: VoiceId, { force = false } = {}): Promise<Outcome> {
  if (typeof window === "undefined" || (!force && !voiceOn())) return Promise.resolve("off");
  stopVoice();
  window.speechSynthesis?.cancel();
  // One shared element: iOS lets it play again once a tap has started it.
  const a = (audio ??= new Audio());
  a.src = `/voice/${id}.mp3`;
  return new Promise((resolve) => {
    const finish = (o: Outcome) => {
      if (settle !== finish) return;
      settle = null;
      clearTimeout(guard);
      resolve(o);
    };
    const guard = setTimeout(() => { a.pause(); finish("ended"); }, 8000);
    settle = finish;
    a.onended = () => finish("ended");
    a.onerror = () => finish("ended");
    a.play().catch(() => finish("ended"));
  });
}

let last: VoiceId | null = null;
function pick(ids: VoiceId[]) {
  const pool = ids.filter((i) => i !== last);
  return (last = pool[Math.floor(Math.random() * pool.length)]);
}
export const voiceAnswer = (ok: boolean) => void playVoice(pick(ok ? ["dung-1", "dung-2", "dung-3"] : ["sai-1", "xem-giai-thich"]));
export const voiceRetry = () => void playVoice("thu-lai");
export const voiceResult = (good: boolean) => void playVoice(good ? "xong-tot" : "xong-on-lai");
