import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import { Agentation } from "agentation";
import "./globals.css";

export const metadata: Metadata = {
  title: "이현 | 바이브코딩하는 기획자",
  description:
    "AI로 원하는 걸 만들어보는 경험이 쌓일수록, 나를 더 믿어주고 응원하게 돼요. 이현의 바이브코딩 챌린지 (비전공자를 위한 4주).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen break-keep bg-brand-light text-ink antialiased">
        <SiteHeader />
        {children}
        {process.env.NODE_ENV === "development" && <Agentation endpoint="http://localhost:4747" />}
      </body>
    </html>
  );
}
