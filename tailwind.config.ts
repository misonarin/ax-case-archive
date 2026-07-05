import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          DEFAULT: "#4FBDAE",
          light: "#E8F7F5",
          dark: "#3AA899",
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
