import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: "#1A0A0D", // page background
        oxblood: "#2A0F15", // cards and image placeholders
        maroon: "#4A1520", // borders
        claret: "#7A2335", // hover and buttons
        cream: "#F3E7D3", // main text
        parchment: "#CDB9A0", // secondary text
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