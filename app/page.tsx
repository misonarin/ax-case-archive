import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-[calc(100vh-73px)] items-center bg-brand-light">
      <section className="mx-auto max-w-3xl px-6 py-16 text-center">
        <p className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-dark">
          이현의 바이브코딩 챌린지 0기 · 지원 접수 1/10~1/25
        </p>
        <h1 className="mt-6 text-3xl font-bold leading-snug tracking-tight text-ink sm:text-5xl sm:leading-tight">
          AI로 원하는 걸 만들어보는
          <br />
          경험이 쌓일수록,
          <br />
          <span className="text-brand-dark">나를 더 믿어주고 <br className="sm:hidden" />응원하게 돼요.</span>
        </h1>
        <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
          코딩을 몰라도 괜찮아요.
          <br />
          4주 동안, 내가 원하는 걸 내 손으로 만들어봐요.
        </p>
        <Link
          href="/challenge"
          className="mt-9 inline-flex rounded-lg bg-brand px-7 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-brand-dark"
        >
          0기 지원하기 →
        </Link>
        <Link
          href="/about"
          className="mt-10 flex items-center justify-center gap-3 text-sm text-gray-500 transition hover:text-gray-900"
        >
          <span className="relative h-9 w-9 overflow-hidden rounded-full bg-white ring-2 ring-white shadow-sm">
            <Image src="/profile.png" alt="이현 프로필 사진" fill className="object-cover" />
          </span>
          이현 | 바이브코딩하는 기획자
        </Link>
      </section>
    </main>
  );
}
