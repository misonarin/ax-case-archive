import Link from "next/link";
import CaseCard from "@/components/CaseCard";
import { getCases } from "@/lib/cases";


export default function HomePage() {
  const featuredCases = getCases().slice(0, 3);

  return (
    <main className="bg-gray-50">
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold text-teal-dark">
              AX CASES · BLOG · EVENTS · LETTER
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">
              비개발자 출신 AX 현직자가
              <br />
              현장에서 깨지고 배운 것을 기록합니다.
            </h1>
            <p className="mt-5 text-base leading-8 text-gray-600">
              경영학과를 졸업한 문과생이 DX전략팀을 지나 AX팀 리드가
              되기까지. 직접 겪은 문제해결의
              관점으로 AX 사례를 읽고, 비개발자가 쓸 수 있는 AI 도구를
              만듭니다.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/ax-cases"
                className="rounded-lg bg-teal px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-dark"
              >
                AX사례집 보기
              </Link>
              <Link
                href="/about"
                className="rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-teal hover:text-teal-dark"
              >
                내 스토리 확인하기
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14">
        <SectionHeader
          eyebrow="Featured Cases"
          title="최근 AX 사례"
          description="기업과 팀은 AI를 어떻게 실제 업무에 적용하고 있을까요? 산업별, 업무별 사례를 실무자의 관점으로 정리합니다."
          href="/ax-cases"
          linkLabel="모든 사례 보기"
        />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {featuredCases.map((item) => (
            <CaseCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="border-y border-gray-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-14 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-teal-dark">Story</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-950">
              AX전략팀 기획자가 되기까지 지나온 시간
            </h2>
          </div>
          <div className="space-y-4 text-sm leading-7 text-gray-600">
            <p>
              AI가 나오기 전, 저는 정해진 직무 없이 일했습니다. 마케팅,
              디자인, 총무, IT까지 문제해결이 필요한 일이라면 분야를 가리지
              않았습니다.
            </p>
            <p>
              그때 배운 건 특정 기술보다 문제를 정의하고 끝까지 풀어내는
              방식이었습니다. 지금은 그 생각의 근육을 AI 시대의 개발, 자동화,
              에이전트 설계로 확장하고 있습니다.
            </p>
            <Link
              href="/about"
              className="inline-flex text-sm font-semibold text-teal-dark underline underline-offset-4"
            >
              소개 페이지에서 더 읽기
            </Link>
          </div>
        </div>
      </section>


      <section className="bg-gray-950">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <p className="text-sm font-semibold text-teal">Newsletter</p>
          <h2 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight text-white">
            현장의 AX 이야기가 담긴 뉴스레터를 구독해 보세요.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-300">
            성공 사례만이 아닌 시행착오에서 얻은 인사이트까지, 현장의 AX 이야기를 솔직하게 정리해 보내겠습니다.
          </p>
          <a
            href="https://maily.so/yihyunai"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex rounded-lg bg-white px-5 py-3 text-sm font-semibold text-gray-950 transition hover:bg-teal-light"
          >
            뉴스레터 구독하기
          </a>
        </div>
      </section>
    </main>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
  href,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="text-sm font-semibold text-teal-dark">{eyebrow}</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-950">
          {title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600">
          {description}
        </p>
      </div>
      <Link
        href={href}
        className="shrink-0 text-sm font-semibold text-teal-dark underline underline-offset-4"
      >
        {linkLabel}
      </Link>
    </div>
  );
}
