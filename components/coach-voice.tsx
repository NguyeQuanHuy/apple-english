"use client";
import { useEffect, useState } from "react";
import { Square, Volume2, VolumeX } from "lucide-react";
import { VOICE_LINES, onVoiceChange, playVoice, setVoiceOn, stopVoice, voiceOn, type VoiceId } from "@/lib/voice";

/** A line of Huy's guidance the learner can play. */
export function CoachLine({ id, className = "" }: { id: VoiceId; className?: string }) {
  const [playing, setPlaying] = useState(false);
  const press = async () => {
    if (playing) return stopVoice();
    setPlaying(true);
    await playVoice(id, { force: true });
    setPlaying(false);
  };
  return (
    <button type="button" onClick={press} aria-label={`${playing ? "Dừng" : "Nghe Huy nói"}: ${VOICE_LINES[id]}`} className={`group inline-flex items-center gap-3 min-h-11 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-apple-500 rounded-full ${className}`}>
      <span className={`w-11 h-11 rounded-full grid place-items-center flex-shrink-0 transition-colors ${playing ? "bg-apple-500 text-white" : "bg-apple-50 text-apple-600 dark:bg-apple-500/15 dark:text-apple-500 group-hover:bg-apple-500 group-hover:text-white"}`}>
        {playing ? <Square className="w-4 h-4" fill="currentColor" /> : <Volume2 className="w-5 h-5" />}
      </span>
      <span className="leading-snug text-navy-700 dark:text-paper-100"><b className="text-navy-900 dark:text-white">Huy:</b> {VOICE_LINES[id]}</span>
    </button>
  );
}

/** Turns the automatic guidance on or off. */
export function VoiceToggle({ className, label }: { className?: string; label?: boolean }) {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const read = () => setOn(voiceOn());
    read();
    return onVoiceChange(read);
  }, []);
  const Icon = on ? Volume2 : VolumeX;
  const text = on ? "Tắt giọng hướng dẫn" : "Bật giọng hướng dẫn";
  return (
    <button type="button" onClick={() => setVoiceOn(!on)} aria-label={text} title={text} className={className}>
      <Icon className="w-[18px] h-[18px]" />
      {label && text}
    </button>
  );
}
