import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import { Agentation } from "agentation";
import "./globals.css";

export const metadata: Metadata = {
  title: "AX Archive",
  description:
    "AX 사례와 비개발자를 위한 AI 업무 도구를 모으는 개인 브랜드 아카이브",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <SiteHeader />
        {children}
        {process.env.NODE_ENV === "development" && <Agentation endpoint="http://localhost:4747" />}
      </body>
    </html>
  );
}
