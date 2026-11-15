import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        caramel: "#AE8A60", // Caramel Kiss
        finale: "#BFA27B", // Season Finale
        toad: "#996E42", // Cane Toad
        wood: "#754B21", // Vintage Wood
        dozen: "#CFB995", // Baker's Dozen
        ink: "#2A1E07", // Brunneophobia
        lite: "#E5E0CF", // Litewood
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;