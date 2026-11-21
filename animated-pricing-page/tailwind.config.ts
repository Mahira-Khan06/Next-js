import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FBF3E4", // page background
        sand: "#F0E0C6", // soft surfaces and borders
        blush: "#E3B497", // light terracotta accent
        terracotta: "#B4532D", // primary
        rust: "#8E3E1F", // primary hover
        cocoa: "#6B4A3A", // secondary text
        espresso: "#2E1B12", // main text and dark cards
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;