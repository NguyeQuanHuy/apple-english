import { supabase } from "@/lib/supabase";

export const AI_READY = process.env.NEXT_PUBLIC_AI_READY === "1";
export const CAPTIONS_READY = process.env.NEXT_PUBLIC_CAPTIONS_READY === "1";

export const AI_ERRORS: Record<string, string> = {
  off: "Phần AI chưa được bật. Bạn quay lại sau nhé.",
  login: "Bạn cần đăng nhập để trò chuyện với AI.",
  limit: "Bạn đã dùng hết lượt AI hôm nay. Mai mình nói tiếp nhé!",
  busy: "Hôm nay có quá nhiều người dùng AI. Mai bạn quay lại nhé.",
  input: "Tin nhắn này dài quá hoặc bị trống. Bạn viết ngắn lại nhé.",
  failed: "AI chưa trả lời được. Bạn thử gửi lại nhé.",
  quota: "Lượt lấy phụ đề tự động của tháng này đã hết.",
  wait: "Bạn mở nhiều video quá nhanh. Đợi một lát rồi thử lại nhé.",
  nocaptions: "Video này không có phụ đề tiếng Anh, hoặc đang để riêng tư.",
};

/** Captions need no account, unlike the AI routes below. */
export async function postPublic<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);
  const json = await res?.json().catch(() => null);
  if (!res?.ok || !json) throw new Error(json?.error in AI_ERRORS ? json.error : "failed");
  return json as T;
}

/** POST to one of our AI routes as the signed-in learner. Throws an Error whose message is a key of AI_ERRORS. */
export async function postAi<T>(path: string, body: unknown): Promise<T> {
  const { data } = await supabase.auth.getSession();
  if (!data.session) throw new Error("login");
  let res: Response;
  try {
    res = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${data.session.access_token}` }, body: JSON.stringify(body) });
  } catch {
    throw new Error("failed");
  }
  const json = await res.json().catch(() => null);
  if (!res.ok || !json) throw new Error(json?.error in AI_ERRORS ? json.error : "failed");
  return json as T;
}
