import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Satoshi", "system-ui", "sans-serif"],
      },
      colors: {
        // Base
        background: "#F8FAFC",
        surface: "#FFFFFF",

        // Text - flat structure for utility generation
        "text-primary": "#0F172A",
        "text-secondary": "#475569",
        "text-muted": "#94A3B8",
        "text-on-primary": "#FFFFFF",

        // Primary Blue System
        primary: {
          DEFAULT: "#2F4DA0",
          hover: "#243C80",
          light: "#E8EDFA"
        },

        // Borders
        border: "rgba(47, 77, 160, 0.25)",
        "border-blue": "rgba(47, 77, 160, 0.25)",

        // Footer / deep blue
        secondary: "#2F4DA0"
      },
    },
  },
  plugins: [],
};

export default config;
