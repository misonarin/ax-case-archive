"use client";

import { useMemo, useState } from "react";
import CaseCard from "@/components/CaseCard";
import type { CaseStudy } from "@/lib/cases";

interface CaseExplorerProps {
  items: CaseStudy[];
}

export default function CaseExplorer({ items }: CaseExplorerProps) {
  const [region, setRegion] = useState("");
  const [industry, setIndustry] = useState("");
  const [area, setArea] = useState("");
  const [keyword, setKeyword] = useState("");

  const filterOptions = useMemo(
    () => ({
      regions: unique(items.map((item) => item.region)),
      industries: unique(items.map((item) => item.industry)),
      useCaseAreas: unique(items.flatMap((item) => item.useCaseAreas)),
    }),
    [items],
  );

  const filtered = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase();

    return items.filter((item) => {
      if (region && item.region !== region) return false;
      if (industry && item.industry !== industry) return false;
      if (area && !item.useCaseAreas.includes(area)) return false;

      if (!normalizedKeyword) return true;

      const searchableText = [
        item.title,
        item.company,
        item.region,
        item.industry,
        item.industryDetail,
        item.department,
        item.keyword,
        item.summary,
        item.problem,
        item.solution,
        item.insight,
        ...item.sources.map((source) => source.title),
        ...item.aiTools,
        ...item.useCaseAreas,
        ...item.impactMetrics.flatMap((metric) => [metric.label, metric.value]),
      ]
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedKeyword);
    });
  }, [area, industry, items, keyword, region]);

  const hasFilter = Boolean(region || industry || area || keyword.trim());

  return (
    <section>
      <div className="mb-6 rounded-lg border border-gray-200 bg-white p-5">
        <label className="mb-2 block text-sm font-medium text-gray-800">
          사례 검색
        </label>
        <input
          type="search"
          placeholder="회사, 직무, 산업, 성과 지표로 검색"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          className="mb-4 w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-brand focus:ring-1 focus:ring-brand"
        />

        <div className="flex flex-wrap gap-3">
          <FilterSelect
            label="지역"
            value={region}
            options={filterOptions.regions}
            onChange={setRegion}
          />
          <FilterSelect
            label="산업분류"
            value={industry}
            options={filterOptions.industries}
            onChange={setIndustry}
          />
          <FilterSelect
            label="적용 영역"
            value={area}
            options={filterOptions.useCaseAreas}
            onChange={setArea}
          />

          {hasFilter ? (
            <button
              type="button"
              onClick={() => {
                setRegion("");
                setIndustry("");
                setArea("");
                setKeyword("");
              }}
              className="rounded-lg px-2 text-sm font-medium text-gray-500 underline underline-offset-4 hover:text-gray-800"
            >
              필터 초기화
            </button>
          ) : null}
        </div>
      </div>

      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          총 <span className="font-semibold text-gray-900">{filtered.length}</span>
          개 사례
        </p>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <CaseCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-gray-200 bg-white py-16 text-center">
          <p className="text-sm font-medium text-gray-700">
            검색 결과가 없습니다.
          </p>
          <p className="mt-1 text-sm text-gray-500">
            다른 검색어나 필터 조합을 사용해보세요.
          </p>
        </div>
      )}
    </section>
  );
}

function unique(values: string[]) {
  return Array.from(new Set(values.filter(Boolean))).sort((a, b) =>
    a.localeCompare(b, "ko"),
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex min-w-40 flex-col gap-1 text-xs font-medium text-gray-500">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-normal text-gray-700 outline-none transition focus:border-brand focus:ring-1 focus:ring-brand"
      >
        <option value="">전체</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
