"use client";

import { useState } from "react";

const SECTION1_QUESTIONS = [
  "이 업무를 수행하기 위한 규칙(Rule)이 명확히 존재하나요?",
  "활용하는 데이터가 디지털 형태(Excel, DB 등)로 정제되어 있나요?",
  "누가 해도 결과값이 비슷하게 나오는 표준화된 업무인가요?",
];

const SECTION2_QUESTIONS = [
  "회피도: 이 업무를 시작하기 전, 나도 모르게 한숨이 나오거나 딴짓을 하게 되나요?",
  '피로도: 업무가 끝나면 성취감보다 "진이 빠진다"는 느낌이 강하게 드나요?',
  "자아 효능감: 내가 '전문가'로서 판단하기보다 '단순 기계'처럼 반복하고 있다고 느끼나요?",
  '불안감: "실수하면 어쩌지?"라는 생각에 확인 작업을 3번 이상 반복하며 스트레스를 받나요?',
  "해방감: 만약 이 업무를 AI가 대신해준다면, 날아갈 듯이 기쁠 것 같나요?",
];

const SECTION3_QUESTIONS = [
  "반복도: 이 업무는 하루 또는 일주일에 여러 번 반복적으로 발생하나요?",
  "소요시간: 이 업무 하나를 처리하는 데 30분 이상 걸리나요?",
  "볼륨: 한 번에 처리해야 할 건수나 양이 많은 편인가요?",
  "연쇄영향: 이 업무가 늦어지면 다른 업무나 팀에도 영향을 주나요?",
];

const SCALE_OPTIONS = [
  { value: 1, label: "전혀\n아니다" },
  { value: 2, label: "거의\n아니다" },
  { value: 3, label: "보통" },
  { value: 4, label: "그런\n편이다" },
  { value: 5, label: "매우\n그렇다" },
];

type Answers = {
  section1: number[]; // 0 = unanswered, 1–5 = score
  section2: number[];
  section3: number[];
};

const emptyAnswers = (): Answers => ({
  section1: [0, 0, 0],
  section2: [0, 0, 0, 0, 0],
  section3: [0, 0, 0, 0],
});

function ScaleQuestion({
  question,
  value,
  onChange,
}: {
  question: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-gray-200 p-4 transition hover:border-gray-300">
      <span className="text-sm text-gray-700">{question}</span>
      <div className="grid grid-cols-5 gap-1.5">
        {SCALE_OPTIONS.map(({ value: v, label }) => (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            className={`flex flex-col items-center justify-center gap-1 rounded-lg border px-1 py-2.5 text-center transition ${
              value === v
                ? "border-brand bg-brand text-white"
                : "border-gray-200 bg-white text-gray-600 hover:border-brand hover:bg-gray-50"
            }`}
          >
            <span className="text-sm font-bold leading-none">{v}</span>
            <span
              className="whitespace-pre-line text-[10px] leading-tight"
              style={{ color: value === v ? "rgba(255,255,255,0.85)" : undefined }}
            >
              {label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function AXTestPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [tasks, setTasks] = useState<string[]>(["", "", ""]);
  const [taskCount, setTaskCount] = useState(1);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Answers[]>([
    emptyAnswers(),
    emptyAnswers(),
    emptyAnswers(),
  ]);
  const [copied, setCopied] = useState(false);

  const validTasks = tasks
    .slice(0, taskCount)
    .map((t, i) => ({ name: t.trim(), idx: i }))
    .filter((t) => t.name !== "");

  const hasAnyInput = validTasks.length > 0;

  const handleTaskChange = (i: number, value: string) => {
    setTasks((prev) => {
      const next = [...prev];
      next[i] = value;
      return next;
    });
  };

  const handleStart = () => {
    setCurrentIdx(0);
    setStep(2);
  };

  const setScore = (
    taskIdx: number,
    section: "section1" | "section2" | "section3",
    qIdx: number,
    value: number
  ) => {
    setAnswers((prev) => {
      const next = prev.map((a) => ({
        section1: [...a.section1],
        section2: [...a.section2],
        section3: [...a.section3],
      }));
      next[taskIdx][section][qIdx] = value;
      return next;
    });
  };

  const currentTask = validTasks[currentIdx];

  const isAllAnswered = (taskIdx: number) => {
    const ans = answers[taskIdx];
    return (
      ans.section1.every((v) => v > 0) &&
      ans.section2.every((v) => v > 0) &&
      ans.section3.every((v) => v > 0)
    );
  };

  const handleNext = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (currentIdx < validTasks.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setStep(3);
    }
  };

  const handlePrev = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setCurrentIdx((prev) => prev - 1);
  };

  const getResults = () =>
    validTasks
      .map(({ name, idx }) => {
        const ans = answers[idx];
        const s1Raw = ans.section1.reduce((a, b) => a + b, 0); // max 15
        const s2Raw = ans.section2.reduce((a, b) => a + b, 0); // max 25
        const s3Raw = ans.section3.reduce((a, b) => a + b, 0); // max 20
        const s1 = s1Raw;                               // ×(15/15) → max 15
        const s2 = s2Raw * 2;                           // ×(50/25) → max 50
        const s3 = Math.round(s3Raw * 35 / 20);         // ×(35/20) → max 35
        const total = s1 + s2 + s3;                     // max 100
        return { name, s1, s2, s3, total, lowAuto: s1Raw <= 5 };
      })
      .sort((a, b) => b.total - a.total);

  const results = step === 3 ? getResults() : [];

  const handleCopy = async () => {
    const text = [
      "[AX 업무 후보 진단 결과]",
      ...results.map(
        (r, i) =>
          `${i + 1}위: ${r.name} - 총점 ${r.total}점/100점 (감성 ${r.s2}/50 · 임팩트 ${r.s3}/35 · 이성 ${r.s1}/15)`
      ),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  const handleReset = () => {
    setStep(1);
    setTasks(["", "", ""]);
    setTaskCount(1);
    setCurrentIdx(0);
    setAnswers([emptyAnswers(), emptyAnswers(), emptyAnswers()]);
    setCopied(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-2xl px-6 py-14">
        {/* ── STEP 1: 인트로 ── */}
        {step === 1 && (
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-dark">
                AX 진단
              </span>
              <h1 className="text-3xl font-bold text-ink">
                AX 업무 후보 진단 테스트
              </h1>
              <p className="text-base leading-relaxed text-gray-600">
                AX(AI 전환)를 시작하려면, 먼저 내가 어디서 가장 지치는지
                알아야 해요.
                <br className="hidden sm:block" />
                이 테스트는 자동화 가능성보다 당신이 가장 소진되는 업무를
                먼저 찾는 데 집중합니다.
                <br className="hidden sm:block" />
                감정이 먼저, 기술은 그 다음이에요.
              </p>
            </div>

            <div className="flex flex-col gap-5 rounded-lg border border-gray-200 bg-white p-6">
              <p className="text-sm font-semibold text-gray-900">
                일하면서 가장 힘들거나 지치는 순간이 있었나요? 그 업무를
                적어보세요.
              </p>
              <div className="flex flex-col gap-3">
                {Array.from({ length: taskCount }).map((_, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-5 shrink-0 text-xs font-semibold text-brand-dark">
                      {i + 1}
                    </span>
                    <input
                      type="text"
                      placeholder={`업무 ${i + 1} 입력`}
                      value={tasks[i]}
                      onChange={(e) => handleTaskChange(i, e.target.value)}
                      className="flex-1 rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-brand focus:ring-1 focus:ring-brand"
                    />
                  </div>
                ))}
              </div>
              {taskCount < 3 && (
                <button
                  onClick={() => setTaskCount((prev) => Math.min(prev + 1, 3))}
                  className="w-fit text-sm font-semibold text-brand-dark transition hover:opacity-70"
                >
                  + 업무 추가
                </button>
              )}
            </div>

            <button
              onClick={handleStart}
              disabled={!hasAnyInput}
              className="w-full rounded-lg bg-brand px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
            >
              진단 시작하기
            </button>
          </div>
        )}

        {/* ── STEP 2: 진단 ── */}
        {step === 2 && currentTask && (
          <div className="flex flex-col gap-6">
            {/* 진행률 */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>진단 진행</span>
                <span>
                  {currentIdx + 1} / {validTasks.length}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-gray-200">
                <div
                  className="h-1.5 rounded-full bg-brand transition-all duration-300"
                  style={{
                    width: `${((currentIdx + 1) / validTasks.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* 업무 헤더 */}
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-dark">
                STEP {currentIdx + 1}
              </span>
              <h2 className="text-2xl font-bold text-ink">
                <span className="text-brand">{currentTask.name}</span> 진단 중
              </h2>
            </div>

            {/* Section 1 */}
            <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-600">
                  Section 1
                </span>
                <span className="text-sm font-semibold text-gray-900">
                  이성적 판단 (자동화 가능성)
                </span>
              </div>
              <div className="flex flex-col gap-3">
                {SECTION1_QUESTIONS.map((q, qi) => (
                  <ScaleQuestion
                    key={qi}
                    question={q}
                    value={answers[currentTask.idx].section1[qi]}
                    onChange={(v) => setScore(currentTask.idx, "section1", qi, v)}
                  />
                ))}
              </div>
            </div>

            {/* Section 2 */}
            <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-brand-light px-2.5 py-1 text-xs font-semibold text-brand-dark">
                  Section 2
                </span>
                <span className="text-sm font-semibold text-gray-900">
                  감성적 판단 (소진도)
                </span>
              </div>
              <div className="flex flex-col gap-3">
                {SECTION2_QUESTIONS.map((q, qi) => (
                  <ScaleQuestion
                    key={qi}
                    question={q}
                    value={answers[currentTask.idx].section2[qi]}
                    onChange={(v) => setScore(currentTask.idx, "section2", qi, v)}
                  />
                ))}
              </div>
            </div>

            {/* Section 3 */}
            <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-gray-200 px-2.5 py-1 text-xs font-semibold text-gray-700">
                  Section 3
                </span>
                <span className="text-sm font-semibold text-gray-900">
                  업무 임팩트 (빈도 &amp; 시간)
                </span>
              </div>
              <div className="flex flex-col gap-3">
                {SECTION3_QUESTIONS.map((q, qi) => (
                  <ScaleQuestion
                    key={qi}
                    question={q}
                    value={answers[currentTask.idx].section3[qi]}
                    onChange={(v) => setScore(currentTask.idx, "section3", qi, v)}
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              {currentIdx > 0 && (
                <button
                  onClick={handlePrev}
                  className="shrink-0 rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-sm font-semibold text-gray-700 transition hover:border-brand hover:text-brand-dark"
                >
                  <span className="sm:hidden">← 이전으로</span>
                  <span className="hidden sm:inline">← 이전 업무 수정하기</span>
                </button>
              )}
              <button
                onClick={handleNext}
                disabled={!isAllAnswered(currentTask.idx)}
                className="flex-1 rounded-lg bg-brand px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-40"
              >
                {currentIdx < validTasks.length - 1
                  ? "다음 업무 진단하기"
                  : "결과 보기"}
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 3: 결과 ── */}
        {step === 3 && (
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-dark">
                진단 완료
              </span>
              <h2 className="text-3xl font-bold text-ink">
                AX 업무 후보 결과
              </h2>
              <p className="text-sm text-gray-500">
                점수가 높을수록 AI 전환 우선순위가 높은 업무입니다.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {results.map((r, i) => (
                <div
                  key={i}
                  className={`flex flex-col gap-4 rounded-lg border p-6 transition ${
                    i === 0
                      ? "border-brand bg-brand-light"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  {/* 순위 + 업무명 + 총점 */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex flex-col gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                            i === 0
                              ? "bg-brand text-white"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {i + 1}위
                        </span>
                        {r.lowAuto && (
                          <span className="rounded-full border border-orange-200 bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-600">
                            ⚠️ 자동화 난이도 높음
                          </span>
                        )}
                      </div>
                      {r.lowAuto && (
                        <p className="text-xs leading-relaxed text-orange-500">
                          규칙이 불명확하거나 데이터가 정제되지 않아, AI 자동화 전에 프로세스 정비가 먼저 필요합니다.
                        </p>
                      )}
                      <h3
                        className={`text-lg font-bold ${
                          i === 0 ? "text-brand-dark" : "text-ink"
                        }`}
                      >
                        {r.name}
                      </h3>
                    </div>
                    <div className="shrink-0 text-right">
                      <span
                        className={`text-3xl font-bold ${
                          i === 0 ? "text-brand-dark" : "text-ink"
                        }`}
                      >
                        {r.total}
                      </span>
                      <span
                        className={`text-sm ${
                          i === 0 ? "text-brand-dark" : "text-gray-500"
                        }`}
                      >
                        점
                      </span>
                    </div>
                  </div>

                  {/* 점수 breakdown — 2×2 grid */}
                  <div
                    className={`grid grid-cols-2 gap-2 rounded-lg p-3 sm:grid-cols-4 ${
                      i === 0 ? "bg-white/60" : "bg-gray-50"
                    }`}
                  >
                    {[
                      { label: "감성 점수", value: r.s2, max: 50 },
                      { label: "임팩트 점수", value: r.s3, max: 35 },
                      { label: "이성 점수", value: r.s1, max: 15 },
                      { label: "총점", value: r.total, max: 100 },
                    ].map((item, ci) => (
                      <div
                        key={item.label}
                        className={`flex flex-col items-center gap-1 rounded-lg py-3 ${
                          i === 0 ? "bg-white/40" : "bg-white"
                        } ${ci === 3 ? (i === 0 ? "col-span-2 sm:col-span-1 border border-brand/30" : "col-span-2 sm:col-span-1 border border-gray-200") : ""}`}
                      >
                        <span className="text-xs text-gray-500">
                          {item.label}
                        </span>
                        <span
                          className={`text-xl font-bold ${
                            i === 0 ? "text-brand-dark" : "text-gray-900"
                          }`}
                        >
                          {item.value}
                        </span>
                        <span className="text-xs text-gray-400">
                          / {item.max}점
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <button
                onClick={handleCopy}
                className="w-full rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:border-brand hover:text-brand-dark"
              >
                {copied ? "복사 완료!" : "결과 복사하기"}
              </button>
              <button
                onClick={handleReset}
                className="w-full rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
              >
                다시 진단하기
              </button>
            </div>

            {/* 뉴스레터 유도 */}
            <div className="border-t border-gray-200 pt-6">
              <div className="flex flex-col gap-5 rounded-lg bg-gray-50 p-6">
                <div className="flex flex-col gap-4 text-center">
                  <p className="text-base font-semibold leading-relaxed text-gray-900">
                    나를 가장 지치게 만든 업무를 확인했나요?
                    <br />
                    그렇다면 이제는 실제 사례를 확인해 볼 차례예요.
                  </p>
                  <p className="text-sm leading-relaxed text-gray-600">
                    AX는 대단한 기술보다 나를 힘들게 하는 업무 하나를 바꿔보는
                    실험에서 탄생한다고 믿어요.
                    <br />
                    저도 그랬거든요.
                  </p>
                  <p className="text-sm leading-relaxed text-gray-600">
                    아래 뉴스레터에서 이미 앞서간 사람들의 이야기를 읽고, 내
                    업무에 적용할 힌트를 찾아보세요.
                    <br />
                    구독하면 매주 화요일, 실제 기업의 AX 전환 사례와 바로 적용할
                    수 있는 인사이트를 보내드려요.
                  </p>
                </div>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full rounded-lg bg-brand px-5 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-brand-dark"
                >
                  Human AX 뉴스레터 : 무신사 × OpenAI 편 읽어보기 →
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
