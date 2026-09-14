import type { Config } from "tailwindcss";

export default {
  content: ["./client/index.html", "./client/src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0A0A0F",
          elev: "#12131A",
          sunk: "#05060B",
        },
        ink: {
          DEFAULT: "#F0F0F5",
          soft: "#A3A3B0",
          faint: "#7A7A88",
        },
        rule: {
          DEFAULT: "#1E1F28",
          soft: "#16171F",
        },
        accent: {
          DEFAULT: "#00E5FF",
          ink: "#0A0A0F",
          soft: "#00E5FF33",
        },
        signal: {
          ok: "#00FF9C",
          warn: "#FFB800",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(2.25rem, 7vw, 5.5rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(1.875rem, 5vw, 3.5rem)", { lineHeight: "1.06", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(1.5rem, 3.5vw, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
      letterSpacing: {
        editorial: "-0.02em",
        mono: "0.02em",
      },
      maxWidth: {
        "prose-editorial": "68ch",
      },
      transitionTimingFunction: {
        "out-editorial": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      boxShadow: {
        lit: "0 0 0 1px #00E5FF33, 0 8px 32px -12px #00E5FF40",
      },
    },
  },
  plugins: [],
} satisfies Config;
