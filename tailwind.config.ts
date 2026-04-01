import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        border: "rgba(255,255,255,0.08)",
        background: "#0b0b0f",
        foreground: "#ffffff",
        muted: "rgba(255,255,255,0.06)",
        "muted-foreground": "#a1a1aa",
        black: "#000000",
      },
    },
  },
  plugins: [],
} satisfies Config;
