"use client";
import { useEffect, useRef } from "react";

export type Player = {
  getCurrentTime(): number;
  seekTo(s: number, allowSeekAhead: boolean): void;
  playVideo(): void;
  pauseVideo(): void;
  setPlaybackRate(r: number): void;
  getVideoData?(): { title?: string };
  destroy(): void;
};
type YTApi = { Player: new (el: HTMLElement, o: object) => Player };
declare global {
  interface Window {
    YT?: Partial<YTApi>;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let api: Promise<YTApi> | null = null;
function loadApi(): Promise<YTApi> {
  if (window.YT?.Player) return Promise.resolve(window.YT as YTApi);
  api ??= new Promise<YTApi>((ok, fail) => {
    window.onYouTubeIframeAPIReady = () => ok(window.YT as YTApi);
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.onerror = () => {
      api = null;
      s.remove();
      fail(new Error("load"));
    };
    document.head.appendChild(s);
  });
  return api;
}

/** YouTube's own player. Reports the time about five times a second while mounted. */
export function YouTubePlayer({ id, captions, onReady, onTime, onError }: { id: string; captions: boolean; onReady: (p: Player) => void; onTime: (t: number) => void; onError: (kind: "embed" | "load") => void }) {
  const box = useRef<HTMLDivElement>(null);
  const cc = useRef(captions); // read once per video: changing it would restart playback
  cc.current = captions;
  const cb = useRef({ onReady, onTime, onError });
  cb.current = { onReady, onTime, onError };
  useEffect(() => {
    let dead = false;
    let player: Player | null = null;
    let timer: ReturnType<typeof setInterval> | undefined;
    // YouTube replaces the element it is given, so hand it one React doesn't own
    const el = document.createElement("div");
    box.current?.replaceChildren(el);
    loadApi().then(
      (YT) => {
        if (dead) return;
        player = new YT.Player(el, {
          videoId: id,
          host: "https://www.youtube-nocookie.com",
          width: "100%",
          height: "100%",
          playerVars: { playsinline: 1, rel: 0, hl: "vi", ...(cc.current ? { cc_load_policy: 1, cc_lang_pref: "en" } : {}), origin: window.location.origin },
          events: {
            onReady: () => {
              if (dead || !player) return;
              cb.current.onReady(player);
              timer = setInterval(() => player && cb.current.onTime(player.getCurrentTime()), 200);
            },
            onError: () => !dead && cb.current.onError("embed"),
          },
        });
      },
      () => !dead && cb.current.onError("load"),
    );
    return () => {
      dead = true;
      clearInterval(timer);
      try {
        player?.destroy();
      } catch {}
      box.current?.replaceChildren();
    };
  }, [id]);
  return <div ref={box} className="aspect-video w-full rounded-2xl overflow-hidden bg-navy-900 [&>iframe]:w-full [&>iframe]:h-full" />;
}
