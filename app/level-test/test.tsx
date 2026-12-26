"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import { BANDS, PASS, PLACEMENT, PLACEMENT_KEY, type Band } from "@/data/placement";
import { useProgress } from "@/lib/store";

const RESULT: Record<Band | "done", { title: string; desc: string; href: string; cta: string }> = {
  A0: { title: "Bắt đầu từ con số 0", desc: "Bạn cần làm lại từ nền: chữ cái, chào hỏi, động từ to be. Lộ trình mất gốc sinh ra cho đúng trường hợp này.", href: "/learn/beginner", cta: "Vào lộ trình mất gốc" },
  A1: { title: "Bạn nên học mức A1", desc: "Bạn đã biết chào hỏi và câu cơ bản. Giờ cần chắc các thì đơn giản và nói được chuyện hằng ngày.", href: "/learn/level/a1", cta: "Xem bài mức A1" },
  A2: { title: "Bạn nên học mức A2", desc: "Nền tảng đã có. Tiếp theo là so sánh, câu điều kiện, hiện tại hoàn thành và các tình huống đi lại, mua sắm.", href: "/learn/level/a2", cta: "Xem bài mức A2" },
  B1: { title: "Bạn nên học mức B1", desc: "Bạn dùng được tiếng Anh trong nhiều tình huống. Giờ luyện câu phức, giao tiếp công việc và đọc bài dài hơn.", href: "/learn/level/b1", cta: "Xem bài mức B1" },
  done: { title: "Bạn đã vượt mức B1", desc: "Bạn qua hết các mức trong bài này. Phần hợp với bạn nhất ở đây là luyện TOEIC và các bài đọc B1.", href: "/learn/toeic", cta: "Vào luyện TOEIC" },
};

type Log = { band: Band; i: number; picked: number | null };

export function LevelTest() {
  const [stage, setStage] = useState<"intro" | "run" | "result">("intro");
  const [log, setLog] = useState<Log[]>([]);
  const [bandIdx, setBandIdx] = useState(0);
  const [i, setI] = useState(0);
  const [outcome, setOutcome] = useState<Band | "done">("A0");
  const record = useProgress((s) => s.recordTestScore);
  const addXp = useProgress((s) => s.addXp);
  const band = BANDS[bandIdx];
  const isRight = (l: Log) => l.picked === PLACEMENT[l.band][l.i].correctIndex;

  function restart() {
    setLog([]);
    setBandIdx(0);
    setI(0);
    setStage("run");
  }

  function finish(o: Band | "done") {
    setOutcome(o);
    setStage("result");
    // Stored as "how many bands were passed" so other pages can point to the right level
    record(PLACEMENT_KEY, o === "done" ? BANDS.length : BANDS.indexOf(o), BANDS.length);
    addXp(10);
  }

  function answer(picked: number | null) {
    const nextLog = [...log, { band, i, picked }];
    setLog(nextLog);
    if (i < PLACEMENT[band].length - 1) return setI(i + 1);
    const right = nextLog.filter((l) => l.band === band && isRight(l)).length;
    if (right < PASS) return finish(band);
    if (bandIdx === BANDS.length - 1) return finish("done");
    setBandIdx(bandIdx + 1);
    setI(0);
  }

  if (stage === "intro")
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 md:pt-20 pb-24">
        <h1 className="font-display font-extrabold text-navy-900 dark:text-white text-[38px] sm:text-[56px] leading-[1.1] tracking-[-0.025em] mb-5 [text-wrap:balance]">Bạn đang ở đâu với tiếng Anh?</h1>
        <p className="text-lg text-navy-500 dark:text-paper-200 mb-8 max-w-[36rem]">Trả lời từ 5 đến 20 câu, dễ trước khó sau. Bài tự dừng khi tới mức bạn cần học, rồi chỉ cho bạn chỗ bắt đầu.</p>
        <button onClick={restart} className="btn-bump-ember !px-8 !py-4">Bắt đầu kiểm tra <ArrowRight className="w-5 h-5" /></button>
        <ul className="mt-10 grid sm:grid-cols-3 gap-6 border-t border-navy-900/10 dark:border-white/10 pt-8 text-navy-700 dark:text-paper-100">
          <li><strong className="block text-navy-900 dark:text-white">Khoảng 5 phút</strong>Không bấm giờ, cứ thong thả.</li>
          <li><strong className="block text-navy-900 dark:text-white">Không biết thì nói không</strong>Đoán bừa sẽ xếp bạn vào bài quá khó.</li>
          <li><strong className="block text-navy-900 dark:text-white">Chỉ để chọn điểm bắt đầu</strong>Kết quả là ước lượng, không thay chứng chỉ.</li>
        </ul>
      </div>
    );

  if (stage === "result") {
    const r = RESULT[outcome];
    const wrong = log.filter((l) => !isRight(l));
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 md:pt-16 pb-24">
        <p className="text-navy-500 dark:text-paper-200 font-semibold mb-2">Đúng {log.length - wrong.length}/{log.length} câu</p>
        <h1 className="font-display font-extrabold text-navy-900 dark:text-white text-[38px] sm:text-[52px] leading-[1.1] tracking-[-0.025em] mb-4">{r.title}</h1>
        <p className="text-lg text-navy-700 dark:text-paper-100 mb-8 max-w-[36rem]">{r.desc}</p>
        <ol className="grid grid-cols-4 gap-2 mb-8" aria-label="Kết quả từng mức">
          {BANDS.map((b) => {
            const n = log.filter((l) => l.band === b);
            const ok = n.filter(isRight).length;
            return (
              <li key={b}>
                <span className={`block h-2.5 rounded-full mb-2 ${!n.length ? "bg-navy-900/10 dark:bg-white/10" : ok >= PASS ? "bg-leaf-500" : "bg-apple-500"}`} />
                <span className="font-bold text-navy-900 dark:text-white">{b}</span>
                <span className="block text-sm text-navy-500 dark:text-paper-200">{n.length ? `${ok}/5 đúng` : "chưa tới"}</span>
              </li>
            );
          })}
        </ol>
        <div className="flex flex-wrap gap-3">
          <Link href={r.href} className="btn-bump-ember">{r.cta} <ArrowRight className="w-4 h-4" /></Link>
          <button onClick={restart} className="btn-bump-ghost"><RotateCcw className="w-4 h-4" /> Làm lại</button>
        </div>
        {wrong.length > 0 && (
          <section className="mt-12">
            <h2 className="font-display text-2xl font-extrabold text-navy-900 dark:text-white mb-4">Những câu cần xem lại</h2>
            <ul className="space-y-3">
              {wrong.map((l) => {
                const q = PLACEMENT[l.band][l.i];
                return (
                  <li key={l.band + l.i} className="rounded-2xl bg-white dark:bg-navy-900 border border-navy-900/[0.08] dark:border-white/10 p-5">
                    <p className="font-bold text-navy-900 dark:text-white mb-2">{q.prompt}</p>
                    <p className="flex gap-2 text-navy-500 dark:text-paper-200"><X className="w-5 h-5 text-err-600 dark:text-err-500 flex-shrink-0" aria-label="Bạn chọn" /> {l.picked === null ? "Bạn chưa biết câu này" : q.options[l.picked]}</p>
                    <p className="flex gap-2 font-semibold text-leaf-700 dark:text-leaf-500"><Check className="w-5 h-5 flex-shrink-0" aria-label="Đáp án" /> {q.options[q.correctIndex]}</p>
                    <p className="mt-2 text-[15px] text-navy-700 dark:text-paper-100">{q.explain}</p>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>
    );
  }

  const q = PLACEMENT[band][i];
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-10 md:pt-16 pb-24">
      <div className="flex gap-1.5 mb-3" aria-hidden="true">
        {BANDS.map((b, bi) => (
          <span key={b} className="flex-1 h-2 rounded-full bg-navy-900/10 dark:bg-white/10 overflow-hidden">
            <span className="block h-full bg-apple-500 transition-all" style={{ width: bi < bandIdx ? "100%" : bi === bandIdx ? `${(i / 5) * 100}%` : 0 }} />
          </span>
        ))}
      </div>
      <p className="text-sm font-semibold text-navy-400 mb-8">Mức {band} · câu {i + 1}/5</p>
      <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white mb-7" aria-live="polite">{q.prompt}</h1>
      <div className="space-y-3">
        {q.options.map((o, oi) => (
          <button key={`${band}${i}${oi}`} onClick={() => answer(oi)} className="w-full text-left px-5 py-4 rounded-2xl border-2 border-navy-900/10 dark:border-white/15 bg-white dark:bg-navy-900 text-lg font-semibold text-navy-900 dark:text-white hover:border-apple-500 transition-colors">{o}</button>
        ))}
        <button onClick={() => answer(null)} className="w-full px-5 py-3 text-navy-500 dark:text-paper-200 font-semibold hover:text-navy-900 dark:hover:text-white">Mình chưa biết</button>
      </div>
    </div>
  );
}
