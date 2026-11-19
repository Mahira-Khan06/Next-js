import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#293241", // text
        steel: "#3D5A80", // primary
        sky: "#98C1D9", // borders and soft accents
        frost: "#E0FBFC", // page background
        coral: "#C93F22", // errors
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;