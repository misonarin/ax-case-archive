"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/about", label: "소개" },
  { href: "/challenge", label: "바이브코딩 챌린지" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-white/70 bg-brand-light/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="shrink-0 text-sm font-semibold tracking-wide text-ink">
          이현<span className="hidden sm:inline"> <span className="text-brand">|</span> 바이브코딩하는 기획자</span>
        </Link>

        <nav className="flex items-center gap-1 rounded-lg border border-white/80 bg-white/50 p-1">
          {navItems.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "whitespace-nowrap rounded-md px-3 py-2 text-xs font-semibold transition sm:text-sm",
                  active
                    ? "bg-white text-brand-dark shadow-sm"
                    : "text-gray-600 hover:bg-white hover:text-ink",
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
            className="whitespace-nowrap rounded-md px-3 py-2 text-xs font-semibold text-gray-600 transition hover:bg-white hover:text-ink sm:text-sm"
          >
            뉴스레터
          </a>
        </nav>
      </div>
    </header>
  );
}
