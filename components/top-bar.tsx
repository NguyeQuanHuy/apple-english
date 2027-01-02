"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, Moon, Sparkles, Sun, Menu, X, ChevronDown, Search, BookOpen, Target, Languages, Gamepad2, BarChart2, FileText, Home, GraduationCap, BookOpenText, MessagesSquare, SpellCheck, Compass, PencilRuler, Headphones, AudioLines, Bot, MonitorPlay, PenLine } from "lucide-react";
import { useTheme } from "./theme-provider";
import { UserMenu } from "./UserMenu";
import { LogoMark } from "./logo";
import { SkinButton } from "./skin-picker";
import { useProgress } from "@/lib/store";
import { SearchButton } from "./search-box";
import { AI_READY } from "@/lib/ai-client";
import { useEffect, useRef, useState } from "react";
import { VoiceToggle } from "./coach-voice";

type NavItem = { href: string; label: string; desc?: string; Icon: typeof Home };

const SKILLS: NavItem[] = [
  { href: "/learn/grammar", label: "Ngữ pháp", desc: "Công thức, ví dụ, lỗi hay gặp", Icon: PencilRuler },
  { href: "/learn/topics", label: "Từ vựng", desc: "20 chủ đề đời sống", Icon: Languages },
  { href: "/learn/toeic/listening", label: "Nghe", desc: "Câu hỏi và câu đáp", Icon: Headphones },
  { href: "/learn/talk", label: "Nói", desc: "Hội thoại nhập vai", Icon: MessagesSquare },
  ...(AI_READY ? [{ href: "/learn/chat", label: "Trò chuyện với AI", desc: "Nói tự do, được sửa câu", Icon: Bot }] : []),
  { href: "/learn/video", label: "Học qua video", desc: "Phụ đề Anh Việt cho YouTube", Icon: MonitorPlay },
  { href: "/learn/reading", label: "Đọc", desc: "Truyện ngắn có dịch", Icon: BookOpenText },
  { href: "/learn/pronunciation", label: "Phát âm", desc: "12 bài luyện âm khó", Icon: AudioLines },
  { href: "/learn/mistakes", label: "Lỗi sai hay gặp", desc: "50 lỗi của người Việt", Icon: SpellCheck },
  { href: "/games", label: "Mini games", desc: "Mỗi ván khoảng 1 phút", Icon: Gamepad2 },
];
const COURSES: NavItem[] = [
  { href: "/learn/beginner", label: "Lộ trình mất gốc", Icon: BookOpen },
  { href: "/learn/toeic", label: "Luyện TOEIC", Icon: Target },
  { href: "/learn/ielts", label: "Luyện IELTS", Icon: PenLine },
  { href: "/learn/school", label: "Học sinh lớp 3–12", Icon: GraduationCap },
];
const OTHER: NavItem[] = [
  { href: "/", label: "Trang chủ", Icon: Home },
  { href: "/level-test", label: "Kiểm tra trình độ", Icon: Compass },
  { href: "/dashboard", label: "Tiến độ của tôi", Icon: BarChart2 },
  { href: "/blog", label: "Bài viết", Icon: FileText },
];
const TOP = [
  { href: "/learn/beginner", label: "Lộ trình" },
  { href: "/learn/video", label: "Video" },
  { href: "/learn/toeic", label: "TOEIC" },
  { href: "/learn/school", label: "Học sinh" },
  { href: "/blog", label: "Bài viết" },
  { href: "/level-test", label: "Thử trình độ" },
];

function SkillsMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  const active = pathname === "/learn" || SKILLS.some((s) => s.href !== "/learn/video" && pathname.startsWith(s.href));
  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className={`inline-flex items-center gap-1 px-2.5 xl:px-3 py-2 rounded-xl text-[15px] font-semibold whitespace-nowrap transition-colors ${active || open ? "text-navy-900 bg-navy-900/[0.06] dark:text-white dark:bg-white/10" : "text-navy-500 hover:text-navy-900 dark:text-paper-200 dark:hover:text-white"}`}>
        Kỹ năng <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul className="absolute left-0 top-full mt-2 w-[34rem] grid grid-cols-2 gap-1 p-3 rounded-2xl bg-white dark:bg-navy-900 border border-navy-900/10 dark:border-white/15 shadow-[0_24px_60px_-20px_rgba(21,32,51,0.45)]">
          {SKILLS.map(({ href, label, desc, Icon }) => (
            <li key={href}>
              <Link href={href} onClick={() => setOpen(false)} className="flex items-start gap-3 p-3 rounded-xl hover:bg-navy-900/[0.04] dark:hover:bg-white/5">
                <Icon className="w-5 h-5 mt-0.5 text-apple-500 flex-shrink-0" />
                <span><span className="block font-bold text-navy-900 dark:text-white">{label}</span><span className="block text-sm text-navy-500 dark:text-paper-200">{desc}</span></span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-apple-500" aria-label="Apple English, về trang chủ">
      <LogoMark size={40} className="flex-shrink-0" />
      <span className="font-display text-[20px] font-extrabold whitespace-nowrap tracking-[-0.03em] text-navy-900 dark:text-white">
        Apple English
      </span>
    </Link>
  );
}

export function TopBar() {
  const { theme, toggle, skin } = useTheme();
  const pathname = usePathname() || "/";
  const xp = useProgress((s) => s.xp);
  const streak = useProgress((s) => s.streak);
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => setMenuOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : href === "/learn/toeic" && pathname.startsWith("/learn/toeic/listening") ? false : pathname.startsWith(href));

  return (
    <>
      <header className="sticky top-0 z-40 backdrop-blur-md bg-[rgb(var(--bg)/0.85)] border-b border-navy-900/[0.07] dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <Logo />
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Điều hướng chính">
            <SkillsMenu pathname={pathname} />
            {TOP.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={isActive(n.href) ? "page" : undefined}
                className={`${n.href === "/blog" || n.href === "/level-test" ? "hidden xl:block" : ""} px-2.5 xl:px-3 py-2 rounded-xl text-[15px] font-semibold whitespace-nowrap transition-colors ${
                  isActive(n.href)
                    ? "text-navy-900 bg-navy-900/[0.06] dark:text-white dark:bg-white/10"
                    : "text-navy-500 hover:text-navy-900 dark:text-paper-200 dark:hover:text-white"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-0.5 sm:gap-1.5">
            <SearchButton className="p-2 rounded-xl text-navy-700 dark:text-paper-100 hover:bg-navy-900/5 dark:hover:bg-white/10 transition-colors"><Search className="w-[19px] h-[19px]" /></SearchButton>
            {mounted && (
              <>
                <span className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-sm font-bold text-apple-600 dark:text-apple-500 bg-apple-50 dark:bg-apple-500/15" title={`${streak} ngày học liên tiếp`}>
                  <Flame className="w-4 h-4" fill="currentColor" /> {streak}
                </span>
                <span className="hidden 2xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-sm font-bold text-amber-700 dark:text-hl-300 bg-hl-200/70 dark:bg-hl-300/15" title={`${xp} XP tích luỹ`}>
                  <Sparkles className="w-4 h-4" /> {xp}
                </span>
              </>
            )}
            <UserMenu />
            <SkinButton className="hidden sm:inline-flex p-2 rounded-xl text-navy-500 dark:text-paper-200 hover:bg-navy-900/5 dark:hover:bg-white/10 transition-colors" />
            <VoiceToggle className="hidden sm:inline-flex p-2 rounded-xl text-navy-500 dark:text-paper-200 hover:bg-navy-900/5 dark:hover:bg-white/10 transition-colors" />
            {skin !== "ai" && <button onClick={toggle} aria-label={theme === "light" ? "Bật giao diện tối" : "Bật giao diện sáng"} className="p-2 rounded-xl text-navy-500 dark:text-paper-200 hover:bg-navy-900/5 dark:hover:bg-white/10 transition-colors">
              {theme === "light" ? <Moon className="w-[18px] h-[18px]" /> : <Sun className="w-[18px] h-[18px]" />}
            </button>}
            <button onClick={() => setMenuOpen(true)} className="lg:hidden p-2 rounded-xl text-navy-700 dark:text-paper-100 hover:bg-navy-900/5 dark:hover:bg-white/10 transition-colors" aria-label="Mở menu">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-navy-900/40 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <div className="relative w-[18rem] max-w-[85vw] h-full bg-white dark:bg-navy-900 shadow-2xl flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between px-5 h-16 border-b border-navy-900/[0.07] dark:border-white/10">
              <Logo />
              <button onClick={() => setMenuOpen(false)} className="p-2 rounded-xl hover:bg-navy-900/5 dark:hover:bg-white/10" aria-label="Đóng menu">
                <X className="w-5 h-5" />
              </button>
            </div>
            {mounted && (
              <div className="grid grid-cols-2 gap-3 px-5 py-4 border-b border-navy-900/[0.07] dark:border-white/10">
                <div className="rounded-xl bg-apple-50 dark:bg-apple-500/15 p-3">
                  <p className="text-lg font-extrabold text-apple-600 dark:text-apple-500">{streak} ngày</p>
                  <p className="text-xs text-navy-500 dark:text-paper-200">học liên tiếp</p>
                </div>
                <div className="rounded-xl bg-hl-200/70 dark:bg-hl-300/15 p-3">
                  <p className="text-lg font-extrabold text-amber-700 dark:text-hl-300">{xp} XP</p>
                  <p className="text-xs text-navy-500 dark:text-paper-200">tích luỹ</p>
                </div>
              </div>
            )}
            <nav className="flex-1 px-3 py-3 space-y-0.5">
              {[{ title: "", items: OTHER }, { title: "Kỹ năng", items: SKILLS }, { title: "Khoá học", items: COURSES }].map((g) => (
                <div key={g.title || "main"} className="pb-3">
                  {g.title && <p className="px-3 pt-2 pb-1 text-sm font-semibold text-navy-400">{g.title}</p>}
              {g.items.map(({ href, label, Icon }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive(href) ? "page" : undefined}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[15px] font-semibold transition-colors ${
                    isActive(href) ? "bg-apple-50 text-apple-600 dark:bg-apple-500/15 dark:text-apple-500" : "text-navy-700 dark:text-paper-100 hover:bg-navy-900/[0.04] dark:hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-[18px] h-[18px]" />
                  {label}
                </Link>
              ))}
                </div>
              ))}
              <VoiceToggle label className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[15px] font-semibold text-navy-700 dark:text-paper-100 hover:bg-navy-900/[0.04] dark:hover:bg-white/5" />
              <SkinButton label className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[15px] font-semibold text-navy-700 dark:text-paper-100 hover:bg-navy-900/[0.04] dark:hover:bg-white/5" />
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
