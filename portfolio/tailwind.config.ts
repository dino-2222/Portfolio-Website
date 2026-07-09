import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        background: "#0B0F19",
        surface: "#141B2D",
        primary: {
          DEFAULT: "#4F9DFF",
          foreground: "#0B0F19",
        },
        secondary: {
          DEFAULT: "#70B8FF",
        },
        accent: {
          DEFAULT: "#38BDF8",
        },
        muted: {
          DEFAULT: "#94A3B8",
        },
        border: "rgba(255,255,255,0.08)",
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(79,157,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(79,157,255,0.08) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(circle at center, rgba(79,157,255,0.15), transparent 70%)",
      },
      backgroundSize: {
        grid: "44px 44px",
      },
      boxShadow: {
        glow: "0 0 40px rgba(79,157,255,0.25)",
        "glow-lg": "0 0 80px rgba(79,157,255,0.35)",
        card: "0 8px 30px rgba(0,0,0,0.35)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "grid-pan": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "44px 44px" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
        "grid-pan": "grid-pan 6s linear infinite",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
