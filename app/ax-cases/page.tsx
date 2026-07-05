import CaseExplorer from "@/components/CaseExplorer";
import { getCases, getCaseStats } from "@/lib/cases";

export default function AxCasesPage() {
  const cases = getCases();
  const stats = getCaseStats(cases);

  return (
    <main className="min-h-screen bg-gray-50">
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <p className="text-sm font-semibold text-teal-dark">AX Case Archive</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-950">
            AX 사례집
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-gray-600 sm:text-base">
            AI 전환은 거대한 전략 문서보다 실제 조직이 어떤 문제를 어떻게
            바꿨는지에서 더 잘 보입니다. 산업별, 업무별 AX 사례를 모아
            비개발자와 실무자의 관점에서 읽기 쉽게 정리합니다.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard label="등록 사례" value={`${stats.total}건`} />
          <StatCard label="국내 사례" value={`${stats.domestic}건`} />
          <StatCard label="해외 사례" value={`${stats.overseas}건`} />
          <StatCard label="산업분류" value={`${stats.industries}개`} />
        </div>

        <CaseExplorer items={cases} />
      </section>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <p className="text-xs font-medium text-gray-500">{label}</p>
      <p className="mt-1 text-xl font-semibold text-gray-950">{value}</p>
    </div>
  );
}
