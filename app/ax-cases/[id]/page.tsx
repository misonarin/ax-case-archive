import { notFound } from "next/navigation";
import BackToCasesButton from "@/components/BackToCasesButton";
import { getCaseById, getCases, type CaseStudy } from "@/lib/cases";

const verificationLabel: Record<CaseStudy["verificationStatus"], string> = {
  verified: "검증됨",
  needs_review: "출처 확인 필요",
  sample: "예시 데이터",
};

export function generateStaticParams() {
  return getCases().map((item) => ({ id: item.id }));
}

export default function CaseDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const item = getCaseById(params.id);
  if (!item) notFound();

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <BackToCasesButton />

        <article className="mt-8">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-teal-light px-2.5 py-1 text-xs font-medium text-teal-dark">
              {item.industry}
            </span>
            <span className="rounded-full border border-gray-200 bg-white px-2.5 py-1 text-xs font-medium text-gray-500">
              {verificationLabel[item.verificationStatus]}
            </span>
          </div>

          <p className="mb-2 text-sm font-medium text-gray-500">
            {item.company} · {item.industryDetail} · {item.department}
          </p>
          <h1 className="text-3xl font-bold leading-tight text-gray-950">
            {item.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-gray-600">
            {item.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {item.aiTools.map((tool) => (
              <span
                key={tool}
                className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600"
              >
                {tool}
              </span>
            ))}
            {item.useCaseAreas.map((area) => (
              <span
                key={area}
                className="rounded-full border border-gray-200 bg-white px-3 py-1 text-sm font-medium text-gray-500"
              >
                {area}
              </span>
            ))}
          </div>

          {item.result && (
            <section className="mt-8 rounded-lg border border-teal/20 bg-teal-light p-4">
              <p className="text-xs font-semibold text-teal-dark">성과</p>
              <TextBlock
                body={item.result}
                className="mt-1 text-sm font-semibold leading-relaxed text-gray-900"
              />
            </section>
          )}

          <section className="mt-10 space-y-8">
            <DetailSection title="업무 배경" body={item.problem} />
            <DetailSection title="과업" body={item.solution} />

            <section>
              <h2 className="text-base font-semibold text-gray-950">
                전략 및 한일
              </h2>
              <ul className="mt-3 space-y-2">
                {item.implementationDetails.map((detail) => (
                  <li
                    key={detail}
                    className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm leading-relaxed text-gray-600"
                  >
                    {detail}
                  </li>
                ))}
              </ul>
            </section>

            {item.insight ? <InsightSection body={item.insight} /> : null}
          </section>

          <section className="mt-10 border-t border-gray-200 pt-6">
            <h2 className="text-base font-semibold text-gray-950">출처</h2>
            {item.sources.length > 0 ? (
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-gray-600">
                {item.sources.map((source) => (
                  <div key={source.url ?? source.title}>
                    {source.url ? (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium text-teal-dark underline underline-offset-4"
                      >
                        {source.title}
                      </a>
                    ) : (
                      <p>{source.title}</p>
                    )}
                    <p className="mt-1 text-xs text-gray-400">
                      유형: {source.type}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-sm text-gray-500">
                등록된 출처가 없습니다.
              </p>
            )}
          </section>

          <div className="mt-10 border-t border-gray-200 pt-6">
            <BackToCasesButton />
          </div>

          <section className="mt-12 rounded-lg border border-teal/20 bg-white p-6">
            <p className="text-sm font-semibold text-teal-dark">
              새로운 AX 사례를 뉴스레터로 받아보세요.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              성공 사례만이 아닌 시행착오에서 얻은 인사이트까지, 현장의 AX 이야기를 솔직하게 정리해 보내드립니다.
            </p>
            <div className="mt-4">
              <a
                href="https://maily.so/yihyunai"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-teal px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-dark"
              >
                뉴스레터 구독하기
              </a>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}

function DetailSection({ title, body }: { title: string; body: string }) {
  return (
    <section>
      <h2 className="text-base font-semibold text-gray-950">{title}</h2>
      <TextBlock body={body} className="mt-2 text-sm leading-relaxed text-gray-600" />
    </section>
  );
}

function TextBlock({ body, className }: { body: string; className: string }) {
  const lines = splitDisplayLines(body);

  if (lines.length <= 1) {
    return <p className={className}>{body}</p>;
  }

  return (
    <div className={`${className} space-y-1.5`}>
      {lines.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </div>
  );
}

function splitDisplayLines(body: string) {
  const explicitLines = body
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (explicitLines.length > 1) return explicitLines;

  const normalized = body.trim();
  const numberedMatches = normalized.match(/\d+\.\s/g) ?? [];
  if (numberedMatches.length < 2 || !normalized.startsWith("1. ")) {
    return normalized ? [normalized] : [];
  }

  return normalized
    .split(/(?=\d+\.\s)/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function InsightSection({ body }: { body: string }) {
  const lines = body
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <section>
      <h2 className="text-base font-semibold text-gray-950">AX 인사이트</h2>
      <div className="mt-3 space-y-2">
        {lines.map((line) => {
          const isSummary = line.startsWith("*") || line.startsWith("-");

          return (
            <p
              key={line}
              className={
                isSummary
                  ? "rounded-lg border border-teal/20 bg-teal-light px-4 py-3 text-sm font-semibold leading-relaxed text-gray-900"
                  : "rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm leading-relaxed text-gray-600"
              }
            >
              {line}
            </p>
          );
        })}
      </div>
    </section>
  );
}
