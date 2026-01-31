import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Hyperlegible Sans", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
