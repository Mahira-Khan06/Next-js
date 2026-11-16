import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        space: "#11150F", // Glimpse Into Space
        shadow: "#1E2620", // Shadow Warrior
        pine: "#364035", // Aged Pine
        grape: "#57604B", // Grape Leaves
        mist: "#DDE3D3", // light text tint (added for contrast)
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;