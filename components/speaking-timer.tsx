"use client";
import { useEffect, useRef, useState } from "react";
import { Mic, RotateCcw, Square } from "lucide-react";
import { playVoice, stopVoice } from "@/lib/voice";

const PREP = 60;
const TALK = 120;
type Stage = "idle" | "prep" | "talk" | "done";
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** One minute to prepare, two minutes to talk, as in Part 2. The recording stays in the browser. */
export function SpeakingTimer({ points }: { points: string[] }) {
  const [stage, setStage] = useState<Stage>("idle");
  const [left, setLeft] = useState(PREP);
  const [url, setUrl] = useState<string | null>(null);
  const [micOff, setMicOff] = useState(false);
  const [spoke, setSpoke] = useState(0);
  const [notes, setNotes] = useState("");
  const rec = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const urlRef = useRef<string | null>(null);
  const alive = useRef(true);
  const endAt = useRef(0);

  const release = () => {
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
  };
  const clearUrl = () => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
    setUrl(null);
  };
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      stopVoice();
      if (rec.current?.state === "recording") rec.current.stop();
      release();
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, []);

  const startTalk = () => {
    stopVoice();
    window.speechSynthesis?.cancel();
    if (stream.current) {
      try {
        const chunks: Blob[] = [];
        const r = new MediaRecorder(stream.current);
        r.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
        r.onstop = () => {
          release();
          if (!alive.current || !chunks.length) return;
          urlRef.current = URL.createObjectURL(new Blob(chunks, { type: r.mimeType }));
          setUrl(urlRef.current);
        };
        r.start();
        rec.current = r;
      } catch {
        release();
        setMicOff(true);
      }
    }
    endAt.current = Date.now() + TALK * 1000;
    setLeft(TALK);
    setStage("talk");
  };
  const finish = () => {
    setSpoke(Math.min(TALK, Math.max(0, TALK - Math.ceil((endAt.current - Date.now()) / 1000))));
    if (rec.current?.state === "recording") rec.current.stop();
    rec.current = null;
    setStage("done");
  };

  // Counts against the clock, so a phone that sleeps the tab does not stretch the time.
  useEffect(() => {
    if (stage !== "prep" && stage !== "talk") return;
    let live = true;
    const id = setInterval(() => {
      const s = Math.max(0, Math.ceil((endAt.current - Date.now()) / 1000));
      setLeft(s);
      if (s > 0) return;
      clearInterval(id);
      if (stage === "talk") return finish();
      // The cue plays before recording starts, so it is not on the learner's recording.
      playVoice("het-gio").then(() => { if (live) startTalk(); });
    }, 250);
    return () => {
      live = false;
      clearInterval(id);
    };
  }, [stage]);

  const start = async () => {
    clearUrl();
    setMicOff(false);
    try {
      if (!("MediaRecorder" in window)) throw new Error("no recorder");
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!alive.current) return s.getTracks().forEach((t) => t.stop());
      stream.current = s;
    } catch {
      setMicOff(true);
    }
    if (!alive.current) return;
    endAt.current = Date.now() + PREP * 1000;
    setLeft(PREP);
    setStage("prep");
    playVoice("chuan-bi");
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10 p-5 sm:p-6">
      {stage === "idle" && (
        <>
          <p className="text-[17px] leading-relaxed text-navy-700 dark:text-paper-100 mb-5">1 phút chuẩn bị, rồi nói tối đa 2 phút. Cho phép dùng micro thì nói xong bạn nghe lại được giọng mình. Bản ghi chỉ nằm trên máy bạn và mất khi bạn rời trang.</p>
          <button type="button" onClick={start} className="btn-bump-ember"><Mic className="w-5 h-5" /> Bắt đầu chuẩn bị</button>
        </>
      )}
      {(stage === "prep" || stage === "talk") && (
        <>
          <div className="flex items-end justify-between gap-4 mb-4">
            <p className="font-bold text-lg text-navy-900 dark:text-white" role="status">{stage === "prep" ? "Chuẩn bị" : stream.current ? "Đang nói và ghi âm" : "Đang nói"}</p>
            <p className="font-display text-5xl font-extrabold tabular-nums leading-none text-navy-900 dark:text-white">{clock(left)}</p>
          </div>
          <div className="h-2 rounded-full bg-navy-900/10 dark:bg-white/15 overflow-hidden mb-5" aria-hidden="true">
            <div className={`h-full ${stage === "prep" ? "bg-navy-400" : "bg-apple-500"}`} style={{ width: `${(left / (stage === "prep" ? PREP : TALK)) * 100}%` }} />
          </div>
          {stage === "prep" ? (
            <>
              <label className="block font-bold text-navy-900 dark:text-white mb-2" htmlFor="cue-notes">Ghi vài từ khoá, đừng viết cả câu</label>
              <textarea id="cue-notes" value={notes} onChange={(e) => setNotes(e.target.value)} rows={4} placeholder={points.join("\n")} lang="en" className="w-full rounded-xl border-2 border-navy-900/10 dark:border-white/15 bg-white dark:bg-navy-900 p-3 text-[17px] text-navy-900 dark:text-white placeholder:text-navy-400 focus:outline-none focus:border-apple-500 mb-4" />
              <button type="button" onClick={startTalk} className="btn-bump-teal">Xong rồi, nói luôn</button>
            </>
          ) : (
            <>
              {notes.trim() && <p lang="en" className="whitespace-pre-wrap text-lg leading-relaxed text-navy-900 dark:text-paper-50 mb-5">{notes}</p>}
              <button type="button" onClick={finish} className="btn-bump-teal"><Square className="w-4 h-4" /> Nói xong</button>
            </>
          )}
          {micOff && <p className="mt-4 text-navy-500 dark:text-paper-200">Không dùng được micro nên lượt này không ghi âm. Bạn vẫn nói theo đồng hồ được.</p>}
        </>
      )}
      {stage === "done" && (
        <div role="status">
          <p className="font-display text-2xl font-extrabold text-navy-900 dark:text-white mb-2">Bạn đã nói {clock(spoke)}</p>
          <p className="text-[17px] leading-relaxed text-navy-700 dark:text-paper-100 mb-4">
            {spoke >= 60 ? "Đủ dài rồi. Giờ xem bài mẫu bên dưới và chọn một cụm từ để dùng cho lượt sau." : "Cố nói ít nhất 1 phút. Hết ý thì kể thêm một chuyện cụ thể, hoặc nói vì sao bạn nhớ chuyện đó."}
          </p>
          {url && <audio controls src={url} className="w-full mb-4" aria-label="Nghe lại bài nói của bạn" />}
          <button type="button" onClick={start} className="btn-bump-ghost"><RotateCcw className="w-4 h-4" /> Nói lại lần nữa</button>
        </div>
      )}
    </div>
  );
}
