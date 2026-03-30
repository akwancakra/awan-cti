import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "var(--void)",
        base: "var(--base)",
        panel: "var(--panel)",
        raised: "var(--raised)",
        overlay: "var(--overlay)",
        line: {
          subtle: "var(--line-subtle)",
          dim: "var(--line-dim)",
          mid: "var(--line-mid)",
        },
        ink: {
          ghost: "var(--ink-ghost)",
          muted: "var(--ink-muted)",
          dim: "var(--ink-dim)",
          base: "var(--ink-base)",
          bright: "var(--ink-bright)",
        },
        token: {
          DEFAULT: "var(--token)",
          dim: "var(--token-dim)",
          glow: "var(--token-glow)",
        },
        critical: {
          DEFAULT: "var(--critical)",
          dim: "var(--critical-dim)",
        },
        high: {
          DEFAULT: "var(--high)",
          dim: "var(--high-dim)",
        },
        medium: {
          DEFAULT: "var(--medium)",
          dim: "var(--medium-dim)",
        },
        low: {
          DEFAULT: "var(--low)",
          dim: "var(--low-dim)",
        },
        info: {
          DEFAULT: "var(--info)",
          dim: "var(--info-dim)",
        },
      },
      fontFamily: {
        sans: ["Geist Variable", "system-ui", "sans-serif"],
        mono: ["Geist Mono Variable", "monospace"],
        display: ["Syne", "Geist Variable", "sans-serif"],
      },
    },
  },
} satisfies Config;
