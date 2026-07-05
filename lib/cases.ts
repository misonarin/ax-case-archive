import "server-only";
import { readFileSync } from "node:fs";
import path from "node:path";

export type VerificationStatus = "verified" | "needs_review" | "sample";

export interface SourceInfo {
  title: string;
  url?: string;
  type: "official" | "report" | "media" | "sample";
  accessedAt?: string;
}

export interface ImpactMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  company: string;
  region: string;
  industry: string;
  industryDetail: string;
  department: string;
  keyword: string;
  aiTools: string[];
  useCaseAreas: string[];
  summary: string;
  problem: string;
  solution: string;
  implementationDetails: string[];
  insight: string;
  impactMetrics: ImpactMetric[];
  result: string;
  sources: SourceInfo[];
  publishedAt?: string;
  verificationStatus: VerificationStatus;
}

interface RawCaseRow {
  title: string;
  keyword: string;
  company: string;
  region: string;
  industry: string;
  industryDetail: string;
  job: string;
  background: string;
  task: string;
  strategy: string;
  result: string;
  insight: string;
  tools: string;
  sourceLink1: string;
  sourceLink2: string;
}

const CSV_PATH = path.join(process.cwd(), "data", "ax-cases.csv");
const CSV_COLUMNS: Array<keyof RawCaseRow> = [
  "title",
  "keyword",
  "company",
  "region",
  "industry",
  "industryDetail",
  "job",
  "background",
  "task",
  "strategy",
  "result",
  "insight",
  "tools",
  "sourceLink1",
  "sourceLink2",
];

let cachedCases: CaseStudy[] | null = null;

export function getCases() {
  if (!cachedCases) {
    const csv = readFileSync(CSV_PATH, "utf8");
    cachedCases = parseCsv(csv)
      .slice(2)
      .map(toRawCaseRow)
      .filter((row) => row.title && row.company)
      .map(toCaseStudy);
  }

  return cachedCases;
}

export function getCaseById(id: string) {
  return getCases().find((item) => item.id === id);
}

export function getCaseStats(items = getCases()) {
  return {
    total: items.length,
    domestic: items.filter((item) => item.region === "국내").length,
    overseas: items.filter((item) => item.region === "해외").length,
    industries: unique(items.map((item) => item.industry)).length,
  };
}

function toRawCaseRow(values: string[]): RawCaseRow {
  return CSV_COLUMNS.reduce((row, column, index) => {
    row[column] = cleanCell(values[index] ?? "");
    return row;
  }, {} as RawCaseRow);
}

function toCaseStudy(row: RawCaseRow, index: number): CaseStudy {
  const aiTools = splitList(row.tools || row.keyword.replace(/^#/, ""));
  const useCaseAreas = inferUseCaseAreas(row);
  const implementationDetails = splitNumberedList(row.strategy);
  const primarySource = normalizeSource(row.sourceLink1);
  const secondarySource = normalizeSource(row.sourceLink2);
  const sources = [primarySource, secondarySource].filter(
    (source): source is SourceInfo => Boolean(source),
  );

  return {
    id: `case-${String(index + 1).padStart(3, "0")}`,
    title: row.title,
    company: row.company,
    region: row.region,
    industry: row.industry,
    industryDetail: row.industryDetail,
    department: row.job,
    keyword: row.keyword.replace(/^#/, ""),
    aiTools: aiTools.length > 0 ? aiTools : ["AI 활용"],
    useCaseAreas,
    summary: makeSummary(row),
    problem: row.background,
    solution: normalizeSummaryPredicate(row.task),
    implementationDetails:
      implementationDetails.length > 0 ? implementationDetails : [row.strategy],
    insight: row.insight,
    result: row.result,
    impactMetrics: row.result ? [{ label: "성과", value: row.result }] : [],
    sources,
    verificationStatus: sources.length > 0 ? "verified" : "needs_review",
  };
}

function makeSummary(row: RawCaseRow) {
  const task = normalizeSummaryPredicate(row.task);
  const background = normalizeSummaryPredicate(row.background);
  const subject = `${row.company}${subjectParticle(row.company)}`;
  return task
    ? `${subject} ${row.job} 업무에 ${task}`
    : `${subject} ${row.job} 업무에 ${background}`;
}

function parseCsv(csv: string) {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = "";
  let inQuotes = false;

  for (let index = 0; index < csv.length; index += 1) {
    const char = csv[index];
    const nextChar = csv[index + 1];

    if (char === '"' && inQuotes && nextChar === '"') {
      currentCell += '"';
      index += 1;
      continue;
    }

    if (char === '"') {
      inQuotes = !inQuotes;
      continue;
    }

    if (char === "," && !inQuotes) {
      currentRow.push(currentCell);
      currentCell = "";
      continue;
    }

    if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && nextChar === "\n") index += 1;
      currentRow.push(currentCell);
      rows.push(currentRow);
      currentRow = [];
      currentCell = "";
      continue;
    }

    currentCell += char;
  }

  if (currentCell || currentRow.length > 0) {
    currentRow.push(currentCell);
    rows.push(currentRow);
  }

  return rows;
}

function cleanCell(value: string) {
  return value.trim().replace(/\uFEFF/g, "");
}

function splitNumberedList(value: string) {
  return value
    .split(/\n|(?=\d+\.\s)/)
    .map((item) => item.replace(/^\d+\.\s*/, "").trim())
    .filter(Boolean);
}

function splitList(value: string) {
  return value
    .split(/,|\n/)
    .map((item) => item.trim())
    .filter((item) => item && item !== "-");
}

function inferUseCaseAreas(row: RawCaseRow) {
  const text = `${row.keyword} ${row.job} ${row.background} ${row.task} ${row.strategy}`.toLowerCase();
  const areas = new Set<string>();

  if (/마케팅|광고|콘텐츠|crm|세일즈|영업/.test(text)) areas.add("마케팅/영업");
  if (/품질|검사|불량|제조|공정|설비/.test(text)) areas.add("품질/운영");
  if (/고객|상담|cs|콜센터|응대/.test(text)) areas.add("고객 서비스");
  if (/데이터|분석|예측|추천|랭킹|fds/.test(text)) areas.add("데이터 분석");
  if (/자동화|반복|문서|pdf|보고서|정리/.test(text)) areas.add("업무 자동화");
  if (/교육|학습|훈련|코칭|온보딩/.test(text)) areas.add("교육/학습");
  if (/개발|코드|엔지니어|it|플랫폼/.test(text)) areas.add("개발/IT");

  if (areas.size === 0) areas.add("AX 업무 혁신");
  return Array.from(areas);
}

function normalizeSource(value: string): SourceInfo | null {
  const url = value.trim();
  if (!url || url === "-" || !/^https?:\/\//i.test(url)) return null;

  return {
    title: url,
    url,
    type: inferSourceType(url),
  };
}

function inferSourceType(url: string): SourceInfo["type"] {
  if (/newsroom|press|blog|tech|team/i.test(url)) return "official";
  if (/report|pdf/i.test(url)) return "report";
  return "media";
}

function unique(values: string[]) {
  return Array.from(new Set(values.filter(Boolean)));
}

function subjectParticle(value: string) {
  const normalized = value.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const lastChar = Array.from(normalized).pop();
  if (!lastChar) return "는";

  const code = lastChar.charCodeAt(0);
  if (code < 0xac00 || code > 0xd7a3) return "는";

  return (code - 0xac00) % 28 === 0 ? "는" : "은";
}

function normalizeSummaryPredicate(value: string) {
  return value
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[.。]\s*$/, "")
    .replace(/높이는 것$/, "높임")
    .replace(/줄이는 것$/, "줄임")
    .replace(/낮추는 것$/, "낮춤")
    .replace(/바꾸는 것$/, "바꿈")
    .replace(/만드는 것$/, "만듦")
    .replace(/하는 것$/, "함")
    .replace(/하는 환경 조성$/, "하는 환경을 조성함")
    .replace(/하는 체계 구축$/, "하는 체계를 구축함")
    .replace(/하는 서비스 구축$/, "하는 서비스를 구축함");
}
