import Link from "next/link";
import type { CaseStudy } from "@/lib/cases";

const verificationLabel: Record<CaseStudy["verificationStatus"], string> = {
  verified: "검증됨",
  needs_review: "출처 확인 필요",
  sample: "예시 데이터",
};

export default function CaseCard({ item }: { item: CaseStudy }) {
  const primaryMetric = item.impactMetrics[0];

  return (
    <Link href={`/ax-cases/${item.id}`} className="group block self-start">
      <article className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-5 transition hover:border-brand hover:shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <span className="w-fit rounded-full bg-brand-light px-2.5 py-1 text-xs font-medium text-brand-dark">
            {item.industry}
          </span>
          <span className="shrink-0 rounded-full border border-gray-200 px-2 py-0.5 text-[11px] text-gray-500">
            {verificationLabel[item.verificationStatus]}
          </span>
        </div>

        <div>
          <p className="mb-1 text-xs font-medium text-gray-500">
            {item.company} · {item.department}
          </p>
          <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-gray-900 transition group-hover:text-brand">
            {item.title}
          </h3>
        </div>

        <p className="line-clamp-3 text-xs leading-relaxed text-gray-600">
          {item.summary}
        </p>

        {primaryMetric ? (
          <div className="rounded-lg bg-brand-light px-3 py-2">
            <p className="text-[11px] font-medium text-brand-dark">
              {primaryMetric.label}
            </p>
            <p className="mt-0.5 text-xs font-semibold leading-relaxed text-gray-800">
              {primaryMetric.value}
            </p>
          </div>
        ) : null}

        <div className="flex flex-wrap gap-1.5 pt-1">
          {item.aiTools.slice(0, 3).map((tool) => (
            <span
              key={tool}
              className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600"
            >
              {tool}
            </span>
          ))}
          {item.useCaseAreas.slice(0, 2).map((area) => (
            <span
              key={area}
              className="rounded border border-gray-200 bg-gray-50 px-2 py-0.5 text-xs text-gray-500"
            >
              {area}
            </span>
          ))}
        </div>

        {item.sources.length > 0 ? (
          <p className="pt-1 text-[11px] font-medium text-gray-400">
            출처 {item.sources.length}개
          </p>
        ) : null}
      </article>
    </Link>
  );
}
