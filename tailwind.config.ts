import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontWeight: { bold: '600', extrabold: '600', black: '600' },
      borderRadius: { '2xl': '14px', '3xl': '15px', full: '12px' },
      colors: {
        background: "#FFFFFF",
        // TVK Official Maroon / Dark Blood Red Shades
        tvkRed: {
          50: "#FDF2F3",
          100: "#FCE4E6",
          200: "#F9C5CA",
          300: "#F299A2",
          400: "#E45E6C",
          500: "#C82D3D",
          600: "#9E1422",
          700: "#7A0010", // Primary TVK Maroon
          800: "#63000D",
          900: "#4A000A",
          950: "#2E0005",
          DEFAULT: "#7A0010",
        },
        // TVK Official Yellow / Gold Shades
        tvkYellow: {
          50: "#FFFDF0",
          100: "#FFF9D6",
          200: "#FFF0A3",
          300: "#FFE366",
          400: "#FFD100", // Primary TVK Yellow
          500: "#F5B800",
          600: "#D49600",
          700: "#A67100",
          800: "#7A5200",
          900: "#523600",
          DEFAULT: "#FFD100",
        },
        navyHero: {
          DEFAULT: "#4A000A",
          light: "#7A0010",
          card: "#63000D",
        },
        charcoal: {
          DEFAULT: "#18181B",
          light: "#27272A",
          dark: "#09090B",
        },
        slateText: {
          DEFAULT: "#3F3F46",
          light: "#71717A",
          muted: "#A1A1AA",
        },
        softBg: "#FAFAFA",
        borderGrey: "#F4F4F5",
        status: {
          success: "#16A34A",
          warning: "#D97706",
          error: "#9E1422",
          pending: "#D97706",
        },
      },
      fontFamily: {
        sans: ["'Inter'", "'Noto Sans Tamil'", "sans-serif"],
        tamil: ["'Noto Sans Tamil'", "'Hind Madurai'", "sans-serif"],
        english: ["'Poppins'", "'Inter'", "'Roboto'", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 2px 10px rgba(122, 0, 16, 0.04), 0 1px 3px rgba(0, 0, 0, 0.03)",
        card: "0 8px 28px -6px rgba(122, 0, 16, 0.08), 0 2px 8px -2px rgba(0, 0, 0, 0.04)",
        cardHover: "0 10px 32px rgba(50, 24, 28, 0.07)",
        glass: "0 8px 32px rgba(122, 0, 16, 0.08)",
        yellowGlow: "0 3px 12px rgba(150, 110, 0, 0.08)",
        redGlow: "0 3px 12px rgba(122, 0, 16, 0.10)",
      },
    },
  },
  plugins: [],
};
export default config;
