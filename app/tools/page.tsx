const toolGroups = [
  {
    title: "AX 업무 진단 체크리스트",
    category: "무료",
    audience: "처음 AI 업무 적용을 시작하는 비개발자",
    problem: "내 업무 중 어디부터 AI를 붙여야 할지 막막한 상태",
    includes: "업무 분해 질문, 자동화 후보 점수표, 우선순위 정리 시트",
  },
  {
    title: "내 업무 자동화 후보 찾기 워크시트",
    category: "무료 준비 중",
    audience: "반복 업무가 많지만 자동화 설계가 낯선 실무자",
    problem: "반복되는 일을 감으로만 알고 구조화하지 못하는 상태",
    includes: "반복 빈도, 판단 난이도, 데이터 형태별 자동화 후보 분류",
  },
  {
    title: "AX 사례 분석 프롬프트팩",
    category: "유료 예정",
    audience: "사례를 읽고 자기 업무 개선 아이디어로 바꾸고 싶은 사람",
    problem: "좋은 사례를 봐도 내 업무와 연결하지 못하는 상태",
    includes: "사례 요약, 적용 가능성 진단, 내 업무 전환 아이디어 질문",
  },
  {
    title: "팀 리더를 위한 AI 도입 체크리스트",
    category: "준비 중",
    audience: "팀 안에서 AX/DX를 시작해야 하는 리더",
    problem: "도구 도입은 했지만 팀의 일하는 방식이 바뀌지 않는 상태",
    includes: "업무 선정 기준, 리스크 점검, 파일럿 운영 체크리스트",
  },
  {
    title: "Claude/ChatGPT 업무 에이전트 설계 키트",
    category: "유료 예정",
    audience: "자기 업무에 맞는 작은 에이전트를 만들고 싶은 비개발자",
    problem: "챗봇 사용을 넘어 반복 가능한 업무 흐름을 만들고 싶은 상태",
    includes: "역할 정의, 입력/출력 설계, 검증 루프, 운영 체크리스트",
  },
];

export default function ToolsPage() {
  return (
    <main className="bg-gray-50">
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-sm font-semibold text-teal-dark">Tools</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-950">
            도구모음
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-gray-600">
            사례를 읽고 끝나지 않도록, 비개발자가 자기 업무에 바로 적용할 수
            있는 도구를 만듭니다. 템플릿, 프롬프트팩, 체크리스트, 에이전트
            설계 노트까지 실제 업무 문제를 해결하기 위한 작은 도구들을
            모아갑니다.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-6 flex flex-wrap gap-2">
          {["전체", "무료", "템플릿", "프롬프트팩", "체크리스트", "에이전트"].map(
            (item) => (
              <span
                key={item}
                className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-600"
              >
                {item}
              </span>
            ),
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {toolGroups.map((tool) => (
            <article
              key={tool.title}
              className="rounded-lg border border-gray-200 bg-white p-6"
            >
              <span className="rounded-full bg-teal-light px-2.5 py-1 text-xs font-semibold text-teal-dark">
                {tool.category}
              </span>
              <h2 className="mt-4 text-xl font-bold text-gray-950">
                {tool.title}
              </h2>
              <dl className="mt-5 space-y-4 text-sm leading-6">
                <Info label="대상" value={tool.audience} />
                <Info label="해결하는 문제" value={tool.problem} />
                <Info label="포함 내용" value={tool.includes} />
              </dl>
              <button
                type="button"
                className="mt-6 rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-500"
              >
                준비 중
              </button>
            </article>
          ))}
        </div>

        <section className="mt-12 rounded-lg border border-teal/20 bg-white p-6">
          <p className="text-sm font-semibold text-teal-dark">
            제가 직접 겪은 문제에서 출발합니다.
          </p>
          <p className="mt-3 text-sm leading-7 text-gray-600">
            이 도구들은 멋져 보이는 AI 활용법이 아니라, 제가 실제 업무에서
            막혔던 지점들을 풀기 위해 정리한 것들입니다. 새 도구가 나오면
            뉴스레터에서 먼저 안내하겠습니다.
          </p>
        </section>
      </section>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-semibold text-gray-400">{label}</dt>
      <dd className="mt-1 text-gray-700">{value}</dd>
    </div>
  );
}
