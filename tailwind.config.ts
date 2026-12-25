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
        // 브랜드 팔레트: 메인 #E0E7F7, 강조 로열 블루 #3B82F6, 글자 딥 슬레이트 #1E293B
        brand: {
          DEFAULT: "#3B82F6",
          light: "#E0E7F7",
          dark: "#2563EB", // 흰 배경 위 작은 글자용 (명도 대비 확보)
        },
        ink: "#1E293B",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
