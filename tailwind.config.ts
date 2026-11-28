import type { Config } from "tailwindcss";
export default {
  darkMode: "class",
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: { extend: { colors: {
    bg: "var(--bg)", bg2: "var(--bg2)", card: "var(--card)", fg: "var(--text)", muted: "var(--muted)",
    line: "var(--border)", accent: "var(--accent)", accentfg: "var(--accent-fg)", accenttext: "var(--accent-text)" },
    fontFamily: { sans: ["var(--font-body)", "system-ui", "sans-serif"], display: ["var(--font-display)", "system-ui", "sans-serif"] } } },
} satisfies Config;
