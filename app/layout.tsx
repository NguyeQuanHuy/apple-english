import type { Metadata, Viewport } from "next";
import { Baloo_2, Be_Vietnam_Pro, Patrick_Hand } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SKIN_SCRIPT } from "@/lib/skins";
import { SITE_URL } from "@/lib/site";
import { TopBar } from "@/components/top-bar";
import { LogoMark } from "@/components/logo";
import { ReadingProgress } from "@/components/reading-progress";
import { MobileNav } from "@/components/mobile-nav";

// Be Vietnam Pro: designed for Vietnamese diacritics. Used for both headings and body.
const sans = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});
// Patrick Hand: only for the teacher's red-pen corrections
const hand = Patrick_Hand({ subsets: ["latin", "vietnamese"], weight: "400", variable: "--font-hand", display: "swap" });
// Baloo 2: rounded headings for the "game" and "friendly" skins; only downloaded when one of them is on
const round = Baloo_2({ subsets: ["latin", "vietnamese"], weight: ["700", "800"], variable: "--font-round", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Apple English — Học tiếng Anh từ con số 0",
  description: "Nền tảng học tiếng Anh cho người Việt mất gốc. Lộ trình A0→A2, TOEIC, và mini games để học mỗi ngày 10 phút.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F9FC" },
    { media: "(prefers-color-scheme: dark)", color: "#0F1520" },
  ],
};

function Footer() {
  const learn = [
    { href: "/level-test", label: "Kiểm tra trình độ" },
    { href: "/learn/beginner", label: "Lộ trình mất gốc" },
    { href: "/learn/grammar", label: "Ngữ pháp" },
    { href: "/learn/school", label: "Học sinh lớp 3–12" },
    { href: "/learn/talk", label: "Hội thoại tình huống" },
    { href: "/learn/reading", label: "Luyện đọc có dịch" },
    { href: "/learn/mistakes", label: "Lỗi sai hay gặp" },
    { href: "/learn/toeic", label: "Luyện TOEIC" },
    { href: "/learn/topics", label: "Từ vựng theo chủ đề" },
    { href: "/games", label: "Mini games" },
    { href: "/dashboard", label: "Tiến độ của tôi" },
  ];
  const read = [
    { href: "/blog/tai-sao-hoc-tieng-anh-mai-khong-gioi", label: "Tại sao học mãi không giỏi?" },
    { href: "/blog/toeic-450-trong-2-thang", label: "TOEIC 450 trong 2 tháng" },
    { href: "/blog/50-cau-tieng-anh-dau-tien-cho-nguoi-mat-goc", label: "50 câu tiếng Anh đầu tiên" },
    { href: "/blog", label: "Tất cả bài viết" },
  ];
  return (
    <footer className="border-t border-navy-900/10 dark:border-white/10 bg-white dark:bg-navy-900 mt-auto mb-16 md:mb-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid gap-10 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2.5 font-display text-xl font-extrabold tracking-[-0.03em] text-navy-900 dark:text-white mb-3">
            <LogoMark size={36} /> Apple English
          </p>
          <p className="text-[15px] text-navy-500 dark:text-paper-200 leading-relaxed max-w-xs">
            Học tiếng Anh miễn phí cho người Việt mất gốc, từ chữ cái đầu tiên đến giao tiếp tự tin.
          </p>
        </div>
        <nav aria-label="Học">
          <p className="font-bold text-navy-900 dark:text-white mb-3">Học</p>
          <ul className="space-y-2">
            {learn.map((i) => (
              <li key={i.href}><a href={i.href} className="text-[15px] text-navy-500 dark:text-paper-200 hover:text-apple-600 dark:hover:text-apple-500 transition-colors">{i.label}</a></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Bài viết">
          <p className="font-bold text-navy-900 dark:text-white mb-3">Bài viết</p>
          <ul className="space-y-2">
            {read.map((i) => (
              <li key={i.href}><a href={i.href} className="text-[15px] text-navy-500 dark:text-paper-200 hover:text-apple-600 dark:hover:text-apple-500 transition-colors">{i.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 border-t border-navy-900/10 dark:border-white/10 text-sm text-navy-400">
        © 2026 Apple English. Làm với ❤️ cho người Việt.
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${sans.variable} ${hand.variable} ${round.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: SKIN_SCRIPT }} /></head>
      <body className="font-sans min-h-screen flex flex-col">
        <ThemeProvider>
          <ReadingProgress />
          <TopBar />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileNav />
        </ThemeProvider>
      </body>
    </html>
  );
}
