import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Sora", "Inter", "ui-sans-serif", "system-ui"]
      },
      colors: {
        void: "#05070d",
        obsidian: "#0a0f1c",
        panel: "rgba(13, 19, 33, 0.74)",
        line: "rgba(148, 163, 184, 0.18)",
        cyanGlow: "#50e6ff",
        mintGlow: "#6affb8",
        ember: "#ff9f45",
        roseGlow: "#ff5d9e"
      },
      boxShadow: {
        glow: "0 0 60px rgba(80, 230, 255, 0.18)",
        glass: "0 24px 80px rgba(0, 0, 0, 0.34)"
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at top left, rgba(80, 230, 255, 0.22), transparent 28%), radial-gradient(circle at 80% 20%, rgba(106, 255, 184, 0.12), transparent 24%), linear-gradient(135deg, #05070d 0%, #0b1020 48%, #111827 100%)"
      }
    }
  },
  plugins: []
} satisfies Config;
