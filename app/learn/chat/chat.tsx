"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Languages, Lightbulb, Mic, RotateCcw, Send, Square, Volume2, VolumeX } from "lucide-react";
import { CHAT_LEVELS, MAX_CHARS, SCENARIOS, type ChatLevel, type Scenario } from "@/data/chat";
import { AuthModal } from "@/components/AuthModal";
import { SpeakButton } from "@/components/SpeakButton";
import { AI_ERRORS, AI_READY, postAi } from "@/lib/ai-client";
import { isRecognitionSupported, listen, speak } from "@/lib/audio";
import { supabase } from "@/lib/supabase";
import { useProgress } from "@/lib/store";

type Fix = { better: string; why: string };
type Msg = { role: "user" | "assistant"; text: string; vi?: string; fix?: Fix | null };
type Reply = { reply: string; replyVi: string; fix: Fix | null; hints: string[]; left: number };

function Setup({ level, setLevel, onStart }: { level: ChatLevel; setLevel: (l: ChatLevel) => void; onStart: (s: Scenario) => void }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 md:pt-14 pb-24 md:pb-12">
      <header className="max-w-3xl mb-10">
        <h1 className="font-display font-extrabold text-navy-900 dark:text-white text-[38px] sm:text-[48px] lg:text-[56px] leading-[1.1] tracking-[-0.025em] mb-4 [text-wrap:balance]">Nói tiếng Anh với AI, sai thì được sửa.</h1>
        <p className="text-lg text-navy-500 dark:text-paper-200 max-w-[38rem]">Gõ hoặc bấm micro để nói. AI đáp lại đúng trình độ của bạn, viết lại câu cho tự nhiên và giải thích bằng tiếng Việt.</p>
      </header>

      {!AI_READY && (
        <div className="mb-10 rounded-2xl bg-hl-200/70 dark:bg-hl-300/15 p-5 sm:p-6">
          <p className="font-bold text-navy-900 dark:text-white mb-1">Phần này sắp mở</p>
          <p className="text-navy-700 dark:text-paper-100">Trong lúc chờ, bạn luyện nói với <Link href="/learn/talk" className="font-bold text-apple-600 dark:text-apple-500 hover:underline">hội thoại nhập vai</Link> nhé, dùng được ngay.</p>
        </div>
      )}

      <fieldset className="mb-10">
        <legend className="font-display text-2xl font-extrabold text-navy-900 dark:text-white mb-3">Trình độ của bạn</legend>
        <div className="flex flex-wrap gap-2">
          {CHAT_LEVELS.map((l) => (
            <button key={l.id} aria-pressed={level === l.id} onClick={() => setLevel(l.id)} className={`px-5 py-2.5 rounded-xl font-bold transition-colors ${level === l.id ? "bg-navy-900 text-white dark:bg-white dark:text-navy-900" : "bg-navy-900/[0.05] dark:bg-white/10 text-navy-700 dark:text-paper-100 hover:bg-navy-900/10"}`}>
              {l.id} <span className="font-semibold opacity-75">{l.name}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white mb-3">Chọn một tình huống</h2>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {SCENARIOS.map((s) => (
          <li key={s.id}>
            <button disabled={!AI_READY} onClick={() => onStart(s)} className="group w-full h-full text-left rounded-2xl border-2 border-navy-900/[0.08] dark:border-white/10 bg-white dark:bg-navy-900 p-5 enabled:hover:border-apple-500 transition-colors disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-apple-500">
              <span className="flex items-center justify-between gap-3 font-bold text-lg text-navy-900 dark:text-white mb-1">{s.title}<ArrowRight className="w-4 h-4 text-navy-400 group-enabled:group-hover:translate-x-0.5 transition-transform" /></span>
              <span className="block text-navy-500 dark:text-paper-200">{s.desc}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-navy-500 dark:text-paper-200 max-w-[42rem]">Tin nhắn được gửi tới AI Claude của Anthropic để trả lời, nên đừng nhập thông tin riêng tư. AI đôi khi sửa sai, bạn nên hỏi lại thầy cô nếu thấy lạ. Mỗi ngày có 30 lượt, cần đăng nhập.</p>
    </div>
  );
}

function Bubble({ m }: { m: Msg }) {
  const [showVi, setShowVi] = useState(false);
  const mine = m.role === "user";
  return (
    <li className={`flex flex-col ${mine ? "items-end" : "items-start"}`}>
      <div className={`max-w-[88%] sm:max-w-[78%] rounded-2xl px-4 py-3 ${mine ? "rounded-br-md bg-apple-500 text-white" : "rounded-bl-md bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10 text-navy-900 dark:text-white"}`}>
        <p className="text-[17px] leading-relaxed whitespace-pre-wrap break-words">{m.text}</p>
        {showVi && m.vi && <p lang="vi" className="mt-2 pt-2 border-t border-navy-900/10 dark:border-white/10 text-[15px] text-navy-500 dark:text-paper-200">{m.vi}</p>}
      </div>
      {!mine && (
        <div className="flex items-center gap-2 mt-1.5">
          <SpeakButton text={m.text} size="sm" />
          {m.vi && <button onClick={() => setShowVi((v) => !v)} aria-pressed={showVi} className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-500 dark:text-paper-200 hover:text-navy-900 dark:hover:text-white"><Languages className="w-4 h-4" /> {showVi ? "Ẩn nghĩa" : "Xem nghĩa"}</button>}
        </div>
      )}
      {mine && m.fix && (
        <div className="max-w-[88%] sm:max-w-[78%] mt-2 rounded-2xl bg-leaf-50 dark:bg-leaf-500/15 px-4 py-3">
          <p className="flex items-start gap-2 font-bold text-leaf-700 dark:text-leaf-500"><span className="flex-1">{m.fix.better}</span><SpeakButton text={m.fix.better} size="sm" className="flex-shrink-0" /></p>
          {m.fix.why && <p className="text-[15px] text-navy-700 dark:text-paper-100 mt-1">{m.fix.why}</p>}
        </div>
      )}
      {mine && m.fix === null && <p className="mt-1 text-sm font-semibold text-leaf-700 dark:text-leaf-500">Câu này ổn rồi</p>}
    </li>
  );
}

export function Chat() {
  const placement = useProgress((s) => s.testScores.placement);
  const addXp = useProgress((s) => s.addXp);
  const [level, setLevel] = useState<ChatLevel>("A1");
  const [scene, setScene] = useState<Scenario | null>(null);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [hints, setHints] = useState<string[]>([]);
  const [showHints, setShowHints] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [left, setLeft] = useState<number | null>(null);
  const [voice, setVoice] = useState(false);
  const [live, setLive] = useState(false);
  const [canTalk, setCanTalk] = useState(false);
  const [login, setLogin] = useState(false);
  const [review, setReview] = useState(false);
  const mic = useRef<{ stop: () => void } | null>(null);
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const chatId = useRef(0); // replies from a conversation that was left are dropped

  useEffect(() => {
    setCanTalk(isRecognitionSupported());
    return () => {
      mic.current?.stop();
      window.speechSynthesis?.cancel();
    };
  }, []);
  useEffect(() => {
    if (placement) setLevel(placement.score >= 3 ? "B1" : placement.score === 2 ? "A2" : "A1");
  }, [placement]);
  useEffect(() => {
    if (msgs.length > 1 || busy) end.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [msgs, busy, error, showHints]);
  // Close the sign-in window by itself once the learner is in
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((e) => {
      if (e === "SIGNED_IN") {
        setLogin(false);
        setError((x) => (x === "login" ? "" : x));
      }
    });
    return () => data.subscription.unsubscribe();
  }, []);

  function start(s: Scenario) {
    chatId.current++;
    setScene(s);
    setMsgs([{ role: "assistant", text: s.opener, vi: s.openerVi }]);
    setHints(s.hints);
    setShowHints(false);
    setReview(false);
    setBusy(false);
    setError("");
    setDraft("");
    window.scrollTo({ top: 0 });
    if (voice) speak(s.opener);
  }

  function leave() {
    chatId.current++;
    mic.current?.stop();
    window.speechSynthesis?.cancel();
    setLive(false);
    setScene(null);
  }

  async function send(text: string) {
    const clean = text.trim();
    if (!clean || busy || !scene) return;
    mic.current?.stop();
    setLive(false);
    const id = chatId.current;
    const next: Msg[] = [...msgs, { role: "user", text: clean }];
    setMsgs(next);
    setDraft("");
    setShowHints(false);
    setError("");
    setBusy(true);
    try {
      const r = await postAi<Reply>("/api/chat", { level, scenario: scene.id, messages: next.map(({ role, text }) => ({ role, text })) });
      if (id !== chatId.current) return;
      setMsgs([...next.slice(0, -1), { role: "user", text: clean, fix: r.fix }, { role: "assistant", text: r.reply, vi: r.replyVi }]);
      setHints(r.hints);
      setLeft(r.left);
      addXp(2);
      if (voice) speak(r.reply);
    } catch (e) {
      if (id !== chatId.current) return;
      // Put the sentence back in the box so nothing typed is lost
      setMsgs(msgs);
      setDraft(clean);
      const code = e instanceof Error ? e.message : "failed";
      setError(code);
      if (code === "login") setLogin(true);
    } finally {
      if (id === chatId.current) {
        setBusy(false);
        input.current?.focus({ preventScroll: true });
      }
    }
  }

  function toggleMic() {
    if (live) {
      mic.current?.stop();
      return setLive(false);
    }
    window.speechSynthesis?.cancel();
    setError("");
    setLive(true);
    mic.current = listen({
      onResult: (t) => {
        setLive(false);
        setDraft((d) => (d ? `${d} ${t}` : t).slice(0, MAX_CHARS));
        input.current?.focus({ preventScroll: true });
      },
      onError: (err) => {
        setLive(false);
        if (err !== "aborted") setError("mic");
      },
    });
  }

  if (!scene) return <Setup level={level} setLevel={setLevel} onStart={start} />;

  const fixes = msgs.filter((m) => m.fix);
  const said = msgs.filter((m) => m.role === "user").length;

  if (review)
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-24 md:pb-12">
        <h1 className="font-display text-3xl sm:text-[42px] font-extrabold tracking-[-0.02em] text-navy-900 dark:text-white mb-2">Bạn đã nói {said} câu</h1>
        <p className="text-lg text-navy-500 dark:text-paper-200 mb-8">{fixes.length ? `${fixes.length} câu nên nói lại cho tự nhiên hơn. Bấm loa để nghe rồi đọc theo.` : "Không có câu nào cần sửa. Thử tăng trình độ xem sao!"}</p>
        <ul className="space-y-3 mb-8">
          {fixes.map((m, i) => (
            <li key={i} className="rounded-2xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10 p-5">
              <p className="text-navy-500 dark:text-paper-200 mb-1">Bạn nói: {m.text}</p>
              <p className="flex items-start gap-3 text-[17px] font-bold text-leaf-700 dark:text-leaf-500"><span className="flex-1">{m.fix!.better}</span><SpeakButton text={m.fix!.better} size="sm" className="flex-shrink-0" /></p>
              {m.fix!.why && <p className="text-[15px] text-navy-700 dark:text-paper-100 mt-1.5">{m.fix!.why}</p>}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => setReview(false)} className="btn-bump-ghost"><ArrowLeft className="w-4 h-4" /> Nói tiếp</button>
          <button onClick={() => start(scene)} className="btn-bump-ghost"><RotateCcw className="w-4 h-4" /> Làm lại tình huống</button>
          <button onClick={leave} className="btn-bump-ember">Tình huống khác</button>
        </div>
      </div>
    );

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-6 min-h-[calc(100dvh-4rem)] flex flex-col">
      <div className="flex items-center gap-3 pb-4 border-b border-navy-900/10 dark:border-white/10">
        <button onClick={leave} aria-label="Chọn tình huống khác" className="p-2 -ml-2 rounded-xl text-navy-700 dark:text-paper-100 hover:bg-navy-900/5 dark:hover:bg-white/10"><ArrowLeft className="w-5 h-5" /></button>
        <div className="flex-1 min-w-0">
          <h1 className="font-bold text-navy-900 dark:text-white truncate">{scene.title}</h1>
          <p className="text-sm text-navy-500 dark:text-paper-200">AI · mức {level}{left !== null && ` · còn ${left} lượt hôm nay`}</p>
        </div>
        <button onClick={() => { setVoice(!voice); if (voice) window.speechSynthesis?.cancel(); }} aria-pressed={voice} className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold ${voice ? "bg-apple-50 text-apple-600 dark:bg-apple-500/20 dark:text-apple-500" : "text-navy-500 dark:text-paper-200 hover:bg-navy-900/5 dark:hover:bg-white/10"}`}>
          {voice ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />} <span className="hidden sm:inline">Tự đọc</span>
        </button>
        {said > 0 && <button onClick={() => { window.speechSynthesis?.cancel(); setReview(true); window.scrollTo({ top: 0 }); }} disabled={busy} className="px-3 py-2 rounded-xl text-sm font-bold bg-navy-900 text-white dark:bg-white dark:text-navy-900 disabled:opacity-40">Xem lại</button>}
      </div>

      <ol className="flex-1 space-y-5 py-6" aria-live="polite">
        {msgs.map((m, i) => <Bubble key={i} m={m} />)}
        {busy && (
          <li className="flex items-center gap-1.5 w-fit rounded-2xl rounded-bl-md bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10 px-4 py-4">
            <span className="sr-only">AI đang trả lời</span>
            {[0, 1, 2].map((d) => <span key={d} className="w-2 h-2 rounded-full bg-navy-400 animate-pulse" style={{ animationDelay: `${d * 180}ms` }} />)}
          </li>
        )}
      </ol>

      <div className="sticky bottom-[4.25rem] md:bottom-0 bg-[rgb(var(--bg))] pt-2 pb-3">
        {error && (
          <p role="alert" className="mb-2 rounded-xl bg-err-50 dark:bg-err-500/15 text-err-700 dark:text-err-500 px-4 py-2.5 text-[15px]">
            {error === "mic" ? "Chưa nghe được. Kiểm tra quyền dùng micro rồi thử lại, hoặc gõ câu của bạn." : AI_ERRORS[error] ?? AI_ERRORS.failed}
            {error === "login" && <button onClick={() => setLogin(true)} className="ml-2 font-bold underline">Đăng nhập</button>}
          </p>
        )}
        {showHints && (
          <div className="mb-2 flex flex-wrap gap-2">
            {hints.map((h) => <button key={h} onClick={() => { setDraft(h); setShowHints(false); input.current?.focus(); }} className="text-left px-3.5 py-2 rounded-xl bg-hl-200/70 dark:bg-hl-300/15 font-semibold text-[15px] text-navy-900 dark:text-white">{h}</button>)}
          </div>
        )}
        <form onSubmit={(e) => { e.preventDefault(); send(draft); }} className="flex items-end gap-1.5 rounded-2xl border-2 border-navy-900/15 dark:border-white/20 bg-white dark:bg-navy-900 p-1.5 focus-within:border-apple-500">
          {hints.length > 0 && <button type="button" onClick={() => setShowHints((v) => !v)} aria-pressed={showHints} aria-label="Gợi ý câu trả lời" title="Gợi ý câu trả lời" className="w-11 h-11 grid place-items-center rounded-xl text-navy-500 dark:text-paper-200 hover:bg-navy-900/5 dark:hover:bg-white/10 flex-shrink-0"><Lightbulb className="w-5 h-5" /></button>}
          <textarea
            ref={input} rows={1} value={draft} maxLength={MAX_CHARS} onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(draft); } }}
            placeholder={live ? "Đang nghe…" : "Viết bằng tiếng Anh…"} aria-label="Tin nhắn của bạn"
            className="flex-1 min-w-0 max-h-32 min-h-[2.75rem] resize-none bg-transparent px-2 py-2.5 text-[17px] leading-6 text-navy-900 dark:text-white outline-none placeholder:text-navy-400 [field-sizing:content]"
          />
          {canTalk && <button type="button" onClick={toggleMic} aria-label={live ? "Dừng nghe" : "Nói bằng micro"} className={`w-11 h-11 grid place-items-center rounded-xl flex-shrink-0 ${live ? "bg-err-500 text-white orb-live" : "text-navy-500 dark:text-paper-200 hover:bg-navy-900/5 dark:hover:bg-white/10"}`}>{live ? <Square className="w-4 h-4" fill="currentColor" /> : <Mic className="w-5 h-5" />}</button>}
          <button type="submit" disabled={busy || !draft.trim()} aria-label="Gửi" className="w-11 h-11 grid place-items-center rounded-xl bg-apple-500 hover:bg-apple-600 text-white disabled:opacity-35 flex-shrink-0"><Send className="w-5 h-5" /></button>
        </form>
        <div ref={end} />
      </div>
      {login && <AuthModal onClose={() => setLogin(false)} />}
    </div>
  );
}
