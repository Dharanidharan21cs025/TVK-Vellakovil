import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FFFFFF",
        // TVK Official Red Shades
        tvkRed: {
          50: "#FEF2F2",
          100: "#FEE2E2",
          200: "#FECACA",
          300: "#FCA5A5",
          400: "#F87171",
          500: "#EF4444",
          600: "#DC2626",
          700: "#B91C1C",
          800: "#991B1B",
          900: "#7F1D1D",
          950: "#450A0A",
          DEFAULT: "#B91C1C",
        },
        // TVK Official Yellow / Gold Shades
        tvkYellow: {
          50: "#FEFCE8",
          100: "#FEF9C3",
          200: "#FEF08A",
          300: "#FDE047",
          400: "#FACC15",
          500: "#EAB308",
          600: "#CA8A04",
          700: "#A16207",
          800: "#854D0E",
          900: "#713F12",
          DEFAULT: "#FACC15",
        },
        navyHero: {
          DEFAULT: "#0F172A",
          light: "#1E293B",
          card: "#1E293B",
        },
        charcoal: {
          DEFAULT: "#0F172A",
          light: "#1E293B",
          dark: "#020617",
        },
        slateText: {
          DEFAULT: "#334155",
          light: "#64748B",
          muted: "#94A3B8",
        },
        softBg: "#F8FAFC",
        borderGrey: "#E2E8F0",
        status: {
          success: "#16A34A",
          warning: "#D97706",
          error: "#DC2626",
          pending: "#D97706",
        },
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        tamil: ["'Noto Sans Tamil'", "'Mukta Malar'", "sans-serif"],
        english: ["'Plus Jakarta Sans'", "'Inter'", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.03)",
        card: "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05)",
        cardHover: "0 12px 20px -3px rgba(185, 28, 28, 0.12), 0 4px 6px -4px rgba(0, 0, 0, 0.05)",
        yellowGlow: "0 0 15px rgba(250, 204, 21, 0.35)",
        redGlow: "0 0 15px rgba(185, 28, 28, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
