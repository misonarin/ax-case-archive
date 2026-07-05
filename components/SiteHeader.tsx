"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/about", label: "소개" },
  { href: "/ax-cases", label: "AX사례집" },
  { href: "/events", label: "이벤트" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/90 backdrop-blur">
      <a
        href="https://inf.run/n8rMn"
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-teal hover:bg-teal-dark transition"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-6 py-3">
          <span className="text-sm font-semibold text-white">🎙️ 인프런 무료 라이브 · 7/9(목) 오후 7시 — 지속가능한 AX란 무엇인가 feat. Hermes Agent</span>
          <span className="shrink-0 rounded-md bg-white px-3 py-1 text-xs font-bold text-teal-dark">신청하기 →</span>
        </div>
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="shrink-0 text-sm font-semibold tracking-wide text-gray-950">
          이현의 <span className="text-teal">AX</span> 아카이브
        </Link>

        <nav className="flex items-center gap-1 rounded-lg border border-gray-200 bg-gray-50 p-1">
          {navItems.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "rounded-md px-3 py-2 text-xs font-semibold transition sm:text-sm",
                  active
                    ? "bg-white text-teal-dark shadow-sm"
                    : "text-gray-600 hover:bg-white hover:text-gray-950",
                ].join(" ")}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href="https://maily.so/yihyunai"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md px-3 py-2 text-xs font-semibold text-gray-600 transition hover:bg-white hover:text-gray-950 sm:text-sm"
          >
            뉴스레터
          </a>
        </nav>
      </div>
    </header>
  );
}
