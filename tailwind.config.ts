import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#1b2731",
          deep: "#10161c",
          surface: "#232f3a",
          card: "#2a3947",
          line: "#3a4a57",
        },
        chrome: {
          DEFAULT: "#b7c2ca",
          light: "#f2f5f6",
          dim: "#6f7b83",
        },
        fog: {
          DEFAULT: "#94a3ac",
          light: "#cbd5db",
          dark: "#5c6b74",
        },
      },
      fontFamily: {
        display: ['"Libre Baskerville"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeReverse: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        pulseSlow: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        billFly: {
          "0%": { transform: "translate(0,0) rotate(0deg) scale(1)", opacity: "1" },
          "100%": { transform: "translate(var(--tx), var(--ty)) rotate(var(--rot)) scale(0.4)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        marqueeReverse: "marqueeReverse 55s linear infinite",
        pulseSlow: "pulseSlow 4s ease-in-out infinite",
        billFly: "billFly 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) forwards",
        shimmer: "shimmer 5s linear infinite",
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      backgroundImage: {
        "grain": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
        "chrome-gradient":
          "linear-gradient(100deg, #6f7b83 0%, #eef2f3 20%, #ffffff 32%, #aebac2 46%, #6f7b83 60%, #dde3e6 76%, #879198 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
