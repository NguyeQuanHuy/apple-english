import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-head, var(--font-sans))", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "monospace"],
        hand: ["var(--font-hand)", "cursive"],
      },
      colors: {
        paper: {
          50: "#FBF7F0",
          100: "#F5EFE3",
          200: "#EBE1CC",
        },
        ink: {
          900: "#1A1814",
          700: "#3A352C",
          500: "#6B6358",
          300: "#A89F8F",
        },
        ember: {
          // warm orange accent
          50: "#FFF4ED",
          100: "#FFE4D1",
          400: "#FF8A4C",
          500: "#F26B1F",
          600: "#D8530C",
          700: "#A53D08",
        },
        teal: {
          50: "#E8F4F2",
          400: "#3DA89C",
          500: "#2A8F84",
          600: "#1F6F66",
          700: "#155049",
        },
        // Apple English brand (vở ô li palette)
        // apple / navy / hl come from CSS variables so each skin can restyle them (globals.css)
        apple: { 50: "rgb(var(--apple-50) / <alpha-value>)", 100: "rgb(var(--apple-100) / <alpha-value>)", 500: "rgb(var(--apple-500) / <alpha-value>)", 600: "rgb(var(--apple-600) / <alpha-value>)", 700: "rgb(var(--apple-700) / <alpha-value>)" },
        // Fixed red for wrong answers and errors: never changes with the skin
        err: { 50: "#FFF1F1", 100: "#FFDCDC", 500: "#E5484D", 600: "#CC2F35", 700: "#A51F25" },
        leaf: { 50: "#EDF8F1", 100: "#D3EEDD", 500: "#2F9E5B", 600: "#23814A", 700: "#1A6339" },
        navy: { 400: "rgb(var(--navy-400) / <alpha-value>)", 500: "rgb(var(--navy-500) / <alpha-value>)", 700: "rgb(var(--navy-700) / <alpha-value>)", 900: "rgb(var(--navy-900) / <alpha-value>)" },
        hl: { 200: "rgb(var(--hl-200) / <alpha-value>)", 300: "rgb(var(--hl-300) / <alpha-value>)" },
        gold: {
          400: "#E8B84A",
          500: "#C89A2E",
        },
        rose: {
          400: "#E8678A",
          500: "#C84A6E",
        },
      },
      boxShadow: {
        card: "0 1px 0 0 rgba(26,24,20,0.04), 0 4px 12px -2px rgba(26,24,20,0.08)",
        press: "var(--press)",
        bump: "0 4px 0 0 currentColor",
        bumpsm: "0 3px 0 0 currentColor",
      },
      borderRadius: {
        chunky: "1.25rem",
        xl: "var(--r-xl)",
        "2xl": "var(--r-2xl)",
        "3xl": "var(--r-3xl)",
      },
      keyframes: {
        wiggle: {
          "0%, 100%": { transform: "rotate(-1deg)" },
          "50%": { transform: "rotate(1deg)" },
        },
        pop: {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "50%": { transform: "scale(1.05)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        wiggle: "wiggle 0.4s ease-in-out",
        pop: "pop 0.3s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
