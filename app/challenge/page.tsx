import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

// 0기 → 1기로 넘어갈 때 여기만 바꾸면 됩니다.
const COHORT = "0기";
const PRICE = "20,000원";
const NEXT_PRICE = "50,000원";
// Tally 지원서 ID (tally.so/r/XXXX 의 XXXX). Tally에서 '공개(Publish)'해야 폼이 보입니다.
const TALLY_FORM_ID = "8Ne57O";

const schedule = [
  { date: "1월 10일 ~ 25일", label: "지원서 접수" },
  { date: "1월 27일", label: "선발 결과 발표 (이메일)" },
  { date: "1월 28일까지", label: "참가비 결제 (Latpeed)" },
  { date: "1월 30일 ~ 31일", label: "Slack 초대" },
  { date: "2월 1일 ~ 28일", label: "4주 챌린지" },
];

export const metadata: Metadata = {
  title: `이현의 바이브코딩 챌린지 ${COHORT}`,
  description:
    "이현의 바이브코딩 챌린지: 비전공자를 위한 4주. 기획부터 개인정보·보안까지, 내가 원하는 걸 내 손으로 만들어봐요.",
};

const fitItems = [
  "바이브코딩 해보고 싶은데, 뭐부터 시작해야 할지 모르겠어요.",
  "AI가 좋다는 건 알겠는데, 막상 해보려니 어려워 보여요.",
  "만들고 싶은 건 있는데, 비전공자라 망설여져요.",
  "업무나 일상에 딱 필요한 도구를 직접 만들어 쓰고 싶어요.",
];

const weeks = [
  { week: "1주", title: "발견", body: "AI와 대화하며, 내 취향과 필요에서 “만들고 싶은 것”을 찾아요." },
  { week: "2주", title: "기획", body: "바로 만들지 않아요. 무엇을, 왜, 어떻게 만들지 차근차근 계획해요." },
  { week: "3주", title: "만들기", body: "AI와 함께 구현하고, 막히면 고쳐보며 완성해요." },
  { week: "4주", title: "완성", body: "개인정보와 보안을 점검하고, 오래 쓸 수 있게 다듬어 링크로 공유해요." },
];

const differences = [
  { title: "기획하는 법부터", body: "빨리 만드는 법보다, 무엇을 왜 만들지 정하는 법부터 알려드려요." },
  { title: "개인정보·보안까지", body: "비전공자가 놓치기 쉬운 부분까지 챙겨서, 오래 쓸 수 있게 만들어요." },
  { title: "혼자가 아니라 함께", body: "서로의 결과물을 보며 응원하고, 막힐 때 같이 풀어요." },
];

const outcomes = [
  "업무나 일상에서 실제로 쓰는, 내가 만든 결과물이 하나 생겨요.",
  "“원래 못 하던 걸 해낸 나”를 보게 돼요.",
  "다음에 만들고 싶은 게 생겨요. 어려운 일 앞에서도 조금 더 당당해져요.",
];

const faqs = [
  { q: "코딩을 전혀 몰라도 되나요?", a: "네. 비전공자를 위해 만든 챌린지예요." },
  {
    q: "어떻게 진행되나요?",
    a: "Slack에서 온라인으로 진행하고, 매주 과제가 있어요. 대면 모임은 없어요.",
  },
  {
    q: "지원하면 바로 결제되나요?",
    a: "아니요. 지원서를 보고 선발한 뒤 1월 27일에 결과를 알려드려요. 선발되신 분께 결제 링크를 보내드리고, 1월 28일까지 결제하시면 참여가 확정돼요.",
  },
  {
    q: "환불은 어떻게 되나요?",
    a: "1월 29일까지는 전액 환불해 드려요. 1월 30일부터는 환불이 어려워요.",
  },
];

export default function ChallengePage() {
  return (
    <main className="bg-gray-50">
      {/* 1. Hero */}
      <section className="bg-brand-light">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <p className="text-sm font-semibold text-brand-dark">이현의 바이브코딩 챌린지 {COHORT} · 비전공자를 위한 4주</p>
          <h1 className="mt-4 text-3xl font-bold leading-snug tracking-tight text-ink sm:text-4xl">
            AI로 원하는 걸 만들어보는 경험이 쌓일수록,
            <br className="hidden sm:block" /> 나를 더 믿어주고 응원하게 돼요.
          </h1>
          <a
            href="#apply"
            className="mt-8 inline-flex rounded-lg bg-brand px-7 py-4 text-base font-semibold text-white transition hover:bg-brand-dark"
          >
            {COHORT} 지원하기
          </a>
        </div>
      </section>

      <div className="mx-auto max-w-3xl space-y-16 px-6 py-16">
        {/* 2. 이런 분께 맞아요 */}
        <Section eyebrow="For you" title="이런 분께 맞아요">
          <ul className="space-y-3">
            {fitItems.map((item) => (
              <li key={item} className="rounded-xl border border-gray-200 bg-white px-5 py-4 text-gray-700">
                &ldquo;{item}&rdquo;
              </li>
            ))}
          </ul>
        </Section>

        {/* 3. 제 이야기 */}
        <Section eyebrow="Story" title="1년 전 저도, 막막했어요">
          <div className="space-y-5 rounded-xl bg-white p-6 leading-8 text-gray-700 sm:p-8">
            <p>
              문과 출신 기획자라 코딩은 하나도 몰랐어요. 개발자에게 제일 많이 한 말이
              &ldquo;이거&hellip; 언제까지 될까요?&rdquo;였어요. 솔직히 막막하고, 답답하고, 가끔은 무서웠어요 ㅠㅠ
            </p>
            <p>
              그러다 작은 불편함 하나를 AI와 함께 자동화해봤어요. 1~2일 걸리던 확인이 1~2시간으로 줄었고,
              처음으로 &lsquo;나도 직접 만들 수 있겠다&rsquo;는 가능성을 봤어요. 그 뒤로 회사에서도 하나씩
              만들었어요.
            </p>
            <ul className="space-y-2 rounded-lg bg-brand-light/60 p-4 text-sm leading-7">
              <li>· 5,000만 원짜리 외주 홈페이지를 450만 원으로 (약 91% 절감)</li>
              <li>· 1시간 걸리던 웹사이트 점검을 1분으로</li>
            </ul>
            <p>
              그런데 진짜 시작은 따로 있었어요. 대학원 졸업 시험을 준비하는 남편을 위해 기출문제 앱을 만들었는데,
              그 앱으로 공부한 남편이 합격했어요 🥰 회사에서는 느낄 수 없었던 카타르시스였어요.
            </p>
            <figure className="py-1">
              <Image
                src="/story-app-pass.png"
                alt="합격 소식을 전한 Threads 글"
                width={642}
                height={871}
                className="mx-auto w-full max-w-xs rounded-lg border border-gray-100"
              />
              <figcaption className="mt-2 text-center text-sm text-gray-500">
                합격 소식을 듣고 올린 글 (2025년 12월 30일)
              </figcaption>
            </figure>
            <p>
              이 경험을 계기로 AX팀으로 이직했고, 지금은 회사 그룹웨어까지 직접 만들어 운영하고 있어요.
            </p>
            <p className="font-semibold text-ink">
              내 손으로 만든 경험이 하나씩 쌓이면서, 저를 더 믿어주고 응원하게 되었어요. 그때 그 마음으로, 이제
              막 시작하는 분들을 돕고 싶어요.
            </p>
            <Link href="/about" className="inline-block text-sm font-semibold text-brand-dark underline">
              제 이야기 전체 읽어보기 →
            </Link>
          </div>
        </Section>

        {/* 4. 4주 과정 */}
        <Section eyebrow="4 weeks" title="4주 동안 이렇게 해요">
          <ol className="space-y-3">
            {weeks.map((w) => (
              <li key={w.week} className="flex gap-5 rounded-xl border border-gray-200 bg-white p-5">
                <span className="shrink-0 text-sm font-bold text-brand-dark">{w.week}</span>
                <div>
                  <p className="font-bold text-ink">{w.title}</p>
                  <p className="mt-1 text-sm leading-7 text-gray-600">{w.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* 5. 차별점 */}
        <Section eyebrow="Why" title="이런 점이 달라요">
          <div className="grid gap-3 sm:grid-cols-3">
            {differences.map((d) => (
              <div key={d.title} className="rounded-xl border border-brand/20 bg-white p-5">
                <p className="font-bold text-brand-dark">{d.title}</p>
                <p className="mt-2 text-sm leading-7 text-gray-600">{d.body}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* 6. 기수 안내 */}
        <Section eyebrow="Offer" title={`${COHORT} 안내`}>
          <div className="rounded-xl bg-ink p-6 text-gray-300 sm:p-8">
            <p className="text-sm">참가비</p>
            <p className="mt-1 text-3xl font-bold text-white">
              {PRICE}
              <span className="ml-3 text-base font-medium text-gray-400 line-through">1기 예정가 {NEXT_PRICE}</span>
            </p>
            <ul className="mt-6 space-y-3 text-sm leading-7">
              <li>· 지원서를 보고 함께할 분을 선발해요.</li>
              <li>
                · 왜 이 가격인가요? {COHORT}는 챌린지를 처음 함께 다듬어 갈 분들과 시작해요. 4주를 완주하고
                솔직한 후기와 결과물을 나눠주시는 대신, 가장 낮은 가격으로 참여하실 수 있어요.
              </li>
            </ul>
            <ol className="mt-6 space-y-2 border-t border-gray-800 pt-6 text-sm">
              {schedule.map((s) => (
                <li key={s.label} className="flex gap-4">
                  <span className="w-28 shrink-0 font-semibold text-brand">{s.date}</span>
                  <span>{s.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        {/* 7. 4주 뒤 */}
        <Section eyebrow="After" title="4주 뒤, 이런 내가 되어 있어요">
          <ul className="space-y-3">
            {outcomes.map((o) => (
              <li key={o} className="flex gap-3 leading-7 text-gray-700">
                <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                {o}
              </li>
            ))}
          </ul>
        </Section>

        {/* 8. FAQ */}
        <Section eyebrow="FAQ" title="자주 묻는 질문">
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="rounded-xl border border-gray-200 bg-white p-5">
                <summary className="cursor-pointer font-semibold text-ink">{f.q}</summary>
                <p className="mt-3 text-sm leading-7 text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </Section>

        {/* 9. 신청 폼 */}
        <section id="apply" className="scroll-mt-24">
          <p className="text-sm font-semibold text-brand-dark">Apply</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink">{COHORT} 지원하기</h2>
          <p className="mt-2 text-sm text-gray-500">1월 10일 ~ 25일 접수 · 1월 27일 결과 발표</p>
          <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white">
            {TALLY_FORM_ID ? (
              <iframe
                src={`https://tally.so/embed/${TALLY_FORM_ID}?alignLeft=1&hideTitle=1&transparentBackground=1`}
                title={`${COHORT} 지원서`}
                className="h-[1400px] w-full"
                loading="lazy"
              />
            ) : (
              <p className="p-8 text-center text-gray-600">
                지원서를 준비하고 있어요. 먼저 지원하고 싶으시면{" "}
                <a href="mailto:howtowisely@gmail.com" className="font-semibold text-brand-dark underline">
                  howtowisely@gmail.com
                </a>
                으로 연락 주세요.
              </p>
            )}
          </div>
          {/* 10. 문의 */}
          <p className="mt-6 text-center text-sm text-gray-500">
            궁금한 점은{" "}
            <a href="mailto:howtowisely@gmail.com" className="font-semibold text-brand-dark underline">
              howtowisely@gmail.com
            </a>
            으로 편하게 물어봐 주세요.
          </p>
        </section>
      </div>
    </main>
  );
}

function Section({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section>
      <p className="text-sm font-semibold text-brand-dark">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}
