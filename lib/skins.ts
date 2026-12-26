export type Skin = "vo" | "game" | "minimal" | "premium" | "friendly" | "ai";

/** `sw` = page background, card, brand colour, text: used to draw the little previews. */
export const SKINS: { id: Skin; name: string; desc: string; sw: [string, string, string, string]; r: number }[] = [
  { id: "vo", name: "Vở ô li", desc: "Bản gốc, gần gũi như vở học trò", sw: ["#F7F9FC", "#FFFFFF", "#E5484D", "#152033"], r: 8 },
  { id: "game", name: "Trò chơi", desc: "Bản đồ màn chơi, nút to, nhiều màu", sw: ["#F6F1FF", "#FFCB2E", "#7A45E6", "#2A1B4E"], r: 12 },
  { id: "minimal", name: "Tối giản", desc: "Nền trắng, ít chi tiết, dễ tập trung", sw: ["#FFFFFF", "#EEF4FF", "#2463EB", "#111318"], r: 4 },
  { id: "premium", name: "Cao cấp", desc: "Xanh đậm, bảng tiến độ chuyên nghiệp", sw: ["#EFF3FA", "#0D1A3A", "#2A4BA8", "#0D1A3A"], r: 5 },
  { id: "friendly", name: "Thân thiện", desc: "Màu ấm, tranh minh hoạ, nét tròn", sw: ["#FFF6E9", "#FFCB77", "#D14A35", "#3A2642"], r: 14 },
  { id: "ai", name: "Luyện nói", desc: "Nền tối, mở đầu bằng micro", sw: ["#0B080A", "#32222A", "#E93A33", "#F5ECEE"], r: 7 },
];

export const isSkin = (v: unknown): v is Skin => SKINS.some((s) => s.id === v);

/** Runs before first paint so a saved skin / dark mode never flashes. `?style=game` also selects a skin. */
export const SKIN_SCRIPT = `(function(){try{var d=document.documentElement,k=${JSON.stringify(SKINS.map((s) => s.id))},q=new URLSearchParams(location.search).get("style"),s=k.indexOf(q)>-1?q:localStorage.getItem("skin");if(k.indexOf(s)<0)s="vo";localStorage.setItem("skin",s);if(s!=="vo")d.setAttribute("data-skin",s);var t=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");if(t==="dark"||s==="ai")d.classList.add("dark")}catch(e){}})()`;
