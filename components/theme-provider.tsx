"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { isSkin, type Skin } from "@/lib/skins";

type Theme = "light" | "dark";
type Ctx = { theme: Theme; toggle: () => void; skin: Skin; setSkin: (s: Skin) => void };
const ThemeCtx = createContext<Ctx>({ theme: "light", toggle: () => {}, skin: "vo", setSkin: () => {} });

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [skin, setSkin] = useState<Skin>("vo");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // SKIN_SCRIPT in the document head has already put the saved skin on <html>
    const s = document.documentElement.dataset.skin;
    if (isSkin(s)) setSkin(s);
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("theme");
    } catch {}
    setTheme(saved === "dark" || saved === "light" ? saved : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return; // don't overwrite the saved choice before it has been read
    const d = document.documentElement;
    d.classList.toggle("dark", theme === "dark" || skin === "ai"); // the "ai" skin only exists in dark
    if (skin === "vo") delete d.dataset.skin;
    else d.dataset.skin = skin;
    d.dataset.ready = "";
    save("theme", theme);
    save("skin", skin);
  }, [theme, skin, ready]);

  return (
    <ThemeCtx.Provider value={{ theme, toggle: () => setTheme((t) => (t === "light" ? "dark" : "light")), skin, setSkin }}>
      {children}
    </ThemeCtx.Provider>
  );
}

export const useTheme = () => useContext(ThemeCtx);
