import Image from "next/image";
import Link from "next/link";

const tags = ["AX팀 5년차 기획자", "바이브코딩 러버", "비전공자"];

const fitItems = [
  "바이브코딩을 해보고 싶은데 뭐부터 시작해야 할지 모르는 분",
  "업무나 일상에 필요한 도구를 직접 만들어 쓰고 싶은 비전공자",
  "빨리 만드는 것보다 차근차근 기획하며 만들고 싶은 분",
  "개인정보와 보안까지 챙겨 오래 쓸 수 있게 만들고 싶은 분",
];

const notFitItems = [
  "전문 개발자 수준의 기술 해설을 원하는 분",
  "기획 없이 하루 만에 완성품만 받고 싶은 분",
  "단기간에 무조건 돈 버는 법만 찾는 분",
];

export default function AboutPage() {
  return (
    <main className="bg-gray-50">
      {/* Hero */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-16 lg:py-24">
          <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-start lg:gap-16">
            {/* Profile photo */}
            <div className="shrink-0">
              <div className="relative h-52 w-52 overflow-hidden rounded-full shadow-md lg:h-60 lg:w-60">
                <Image
                  src="/profile.png"
                  alt="프로필 사진"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Text */}
            <div className="text-center lg:text-left">
              <p className="text-sm font-semibold text-brand-dark">About</p>
              <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink lg:text-4xl">
                1년 전 저도, 막막했어요.
              </h1>
              <p className="mt-5 text-base leading-8 text-gray-600">
                개발자에게 &ldquo;언제까지 될까요?&rdquo;만 묻던 비전공
                기획자였어요. 바이브코딩으로 직접 만들기 시작했고, 그 경험이
                쌓이면서 저를 더 믿어주고 응원하게 되었어요.
              </p>
              <p className="mt-3 text-xs text-gray-400">
                경영전략컨설팅 → DX팀 → AX팀 5년차 기획자
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-brand/30 bg-brand/5 px-3 py-1 text-xs font-semibold text-brand-dark"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex justify-center gap-3 lg:justify-start">
                <a
                  href="https://www.threads.com/@ai.profitwise"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Threads"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition hover:border-gray-400 hover:text-ink"
                >
                  <svg viewBox="0 0 192 192" fill="currentColor" className="h-4 w-4">
                    <path d="M141.537 88.988c-.827-.394-1.667-.775-2.518-1.141-1.482-27.307-16.403-42.94-41.457-43.1h-.113c-15 0-27.457 6.397-35.128 17.937l13.779 9.452c5.73-8.695 14.724-10.548 21.347-10.548h.077c8.25.052 14.474 2.451 18.503 7.128 2.932 3.405 4.893 8.111 5.864 14.05-7.314-1.243-15.224-1.625-23.68-1.14-23.82 1.372-39.134 15.265-38.105 34.569.52 9.792 5.398 18.216 13.733 23.719 7.047 4.652 16.123 6.927 25.557 6.412 12.457-.683 22.23-5.436 29.048-14.127 5.178-6.6 8.453-15.153 9.899-25.93 5.937 3.583 10.337 8.298 12.767 13.966 4.132 9.635 4.373 25.468-8.546 38.376-11.319 11.308-24.925 16.2-45.487 16.351-22.81-.169-40.06-7.484-51.275-21.742C35.236 139.966 29.808 120.682 29.605 96c.203-24.682 5.63-43.966 16.133-57.317C56.954 24.425 74.204 17.11 97.013 16.94c22.975.17 40.526 7.52 52.171 21.847 5.71 7.026 10.015 15.861 12.853 26.162l16.147-4.308c-3.44-12.68-8.853-23.606-16.219-32.668C147.036 9.607 125.202.195 97.063 0h-.113C68.837.195 47.087 9.608 32.319 28.024 19.322 44.454 12.7 67.32 12.5 95.99v.019c.2 28.671 6.822 51.537 19.819 67.967C47.087 182.392 68.837 191.804 96.95 192h.113c24.968-.173 42.562-6.708 57.056-21.189 18.963-18.945 18.392-42.692 12.142-57.27-4.484-10.454-13.033-19.045-24.724-24.553zm-43.097 40.52c-10.44.588-21.286-4.098-21.821-14.135-.463-7.442 5.23-15.746 22.395-16.735 1.966-.113 3.895-.168 5.79-.168 6.235 0 12.068.606 17.371 1.766-1.978 24.702-13.58 28.713-23.735 29.272z" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@yihyunai"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-500 transition hover:border-red-400 hover:text-red-500"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-4xl px-6 py-14">
        <article className="space-y-5 rounded-xl border border-gray-200 bg-white p-7 text-base leading-8 text-gray-700 lg:p-10">
          <p className="text-sm font-semibold text-brand-dark">Story</p>
          <p>
            저는 경영학을 전공한 문과 출신 기획자예요. IT 회사에서 개발자들과
            함께 일했지만, 코딩은 하나도 몰랐어요.
          </p>
          <p>그래서 회의 때마다 제가 제일 많이 한 말이 이거였어요.</p>
          <p className="py-2 text-center text-2xl font-bold text-ink">
            &ldquo;이거&hellip; 언제까지 될까요?&rdquo;
          </p>
          <p>
            일정도 결과도 전부 개발자의 말에 달려 있었거든요. 기획서를 넘기고
            나면 기다리는 것 말고는 할 수 있는 게 없었어요. 개발 용어를 모르니
            이야기할 때마다 더 작아졌고요. 솔직히 막막하고, 답답하고, 가끔은
            무서웠어요 ㅠㅠ
          </p>

          <h2 className="pt-6 text-xl font-bold text-ink">
            그러다 작은 불편함 하나가 시작이 됐어요.
          </h2>
          <p>
            팀에서 IT 요청을 구글 폼으로 받고 있었는데, 응답이 왔는지 보려면
            수시로 폼을 열어봐야 했어요. 일에 집중하다가도 흐름이 계속 끊기는 게
            정말 견디기 힘들었어요.
          </p>
          <p className="font-semibold text-ink">
            &lsquo;AI 시대인데, 이걸 왜 손으로 확인하고 있어야 하지?&rsquo;
          </p>
          <p>
            그래서 AI에게 물어보기 시작했어요. 코드 한 줄 쓸 줄 몰라서, AI가
            알려준 코드가 안 돌아갈 때도 많았어요 ㅠㅠ 그럴 때마다 &ldquo;이
            코드가 어떻게 작동하는지 설명해 줘&rdquo;라고 다시 물어보면서
            하나씩 고쳐나갔어요.
          </p>
          <figure className="py-2">
            <Image
              src="/story-first-automation.png"
              alt="구글 앱스크립트로 만든 메일 알림 코드"
              width={731}
              height={581}
              className="w-full rounded-lg"
            />
            <figcaption className="mt-2 text-center text-xs text-gray-400">
              그때 AI와 함께 만든 첫 메일 알림 코드 (구글 앱스크립트)
            </figcaption>
          </figure>
          <p>
            그리고 드디어, 메일 알림이 왔어요! 저뿐만 아니라 팀 모두가 겪던
            불편이 사라졌고, 1~2일 걸리던 확인이 1~2시간으로 줄었어요. 그때
            처음으로 봤어요. 기다리기만 하던 제가, 직접 만들 수도 있겠다는
            가능성을요.
          </p>

          <h2 className="pt-6 text-xl font-bold text-ink">
            회사에서도 하나씩 만들어봤어요.
          </h2>
          <p>
            한 번 해보니까 자꾸 보이더라고요. &lsquo;이것도 내가 해볼 수 있지
            않을까?&rsquo; 싶은 것들이요.
          </p>

          <h3 className="pt-2 text-lg font-bold text-ink">
            5,000만 원짜리 외주를 450만 원으로
          </h3>
          <p>
            새로 생긴 그룹사의 홈페이지를 만들어야 했는데, 외주로 맡기면 약
            5,000만 원에 서버 사양 결정, VPN 신청까지 복잡한 절차가 필요했어요.
            노코드 툴과 AI를 함께 쓰면 충분히 만들 수 있겠다 싶어서, 주말 동안
            직접 시제품을 만들어 팀장님께 보여드렸어요. 결국 승인을 받았고,
            기획자였던 제가 개발자 역할까지 맡아 끝까지 완성했어요. 비용은
            450만 원, 약 91%를 줄였어요.
          </p>
          <p>
            제일 뿌듯했던 건 따로 있어요. 개발을 모르는 담당자분들도 블로그처럼
            직접 고칠 수 있게 만들었거든요. 예전의 저처럼 개발자를 기다리지
            않아도 되게요.
          </p>
          <figure className="py-2">
            <Image
              src="/story-homepage-code.png"
              alt="홈페이지 제작 때 AI와 작업한 코드"
              width={1126}
              height={842}
              className="w-full rounded-lg border border-gray-100"
            />
            <figcaption className="mt-2 text-center text-xs text-gray-400">
              그때 AI와 함께 작업한 홈페이지 코드 일부
            </figcaption>
          </figure>

          <h3 className="pt-2 text-lg font-bold text-ink">
            1시간 걸리던 점검을 1분으로
          </h3>
          <p>
            반기마다 웹사이트 버튼을 하나하나 눌러보며 점검하는 일이 있었어요.
            &lsquo;원래 그런 일&rsquo;이라고 넘길 수도 있었지만, Figma AI와
            Supabase로 자동 점검 도구를 만들어봤어요. 처음 써보는 API랑 백엔드를
            연결하느라 정말 많이 헤맸어요 ㅠㅠ 그래도 끝까지 만들었고, 결과를
            바로 노션에 붙여넣는 버튼까지 넣어서 1시간 걸리던 일을 1분으로
            줄였어요.
          </p>
          <figure className="py-2">
            <Image
              src="/story-site-checker.png"
              alt="직접 만든 웹사이트 자동 진단 도구 화면"
              width={1168}
              height={381}
              className="w-full rounded-lg border border-gray-100"
            />
            <figcaption className="mt-2 text-center text-xs text-gray-400">
              그때 만든 웹사이트 자동 진단 도구
            </figcaption>
          </figure>

          <p>
            코딩 한 줄 못 쓰던 제가요. 그것만으로도 놀라운 변화였어요. 그런데
            솔직히, 그건 &lsquo;해야 할 일&rsquo;이었어요. 회사에서 제가 맡은
            역할이 그거였으니까요.
          </p>

          <h2 className="pt-6 text-xl font-bold text-ink">
            그러다, 진짜 만들고 싶은 게 생겼어요.
          </h2>
          <p>
            대학원 졸업 시험을 준비하는 남편을 위해 앱을 만들기로 했어요.
            다행히 문제 은행 방식이라 엑셀 파일에 문제와 답이 정리되어 있었는데,
            그게 제 첫 &lsquo;데이터베이스&rsquo;가 된 셈이었죠. Lovable로 화면을
            만들고, Supabase로 데이터를 연결했어요.
          </p>
          <p>
            학습 모드, 모의고사, 오답노트까지&hellip; 생각보다 꽤 그럴듯한
            웹앱이 만들어졌어요! 원래는 엄청 두꺼운 벽돌책으로 공부해야
            했는데, 버스에서도 틈틈이 제가 만든 앱으로 공부하는 걸 볼 때 가장
            뿌듯했어요 ㅎㅎ
          </p>
          <figure className="py-2">
            <Image
              src="/story-app-thread.png"
              alt="Threads에 올린 학습용 웹앱 제작 글"
              width={647}
              height={807}
              className="mx-auto w-full max-w-sm rounded-lg border border-gray-100"
            />
            <figcaption className="mt-2 text-center text-xs text-gray-400">
              그때 Threads에 올린 글 (2025년 12월)
            </figcaption>
          </figure>
          <p>
            제가 아는 기술이 가까운 사람에게 도움이 된다는 감각이 정말
            좋았어요. 회사에서는 느낄 수 없었던 카타르시스였죠. 성과를 내려고
            만든 게 아니라, 진심으로 돕고 싶어서 만든 거였으니까요.
          </p>
          <p>
            그리고 대망의 합격자 발표일!! 제가 만든 앱으로 공부한 남편이
            합격했어요 🥰 제 일처럼 정말 기뻤어요. 그때 감정이 아직도 생생해요.
          </p>
          <figure className="py-2">
            <Image
              src="/story-app-pass.png"
              alt="합격 소식을 전한 Threads 글"
              width={642}
              height={871}
              className="mx-auto w-full max-w-sm rounded-lg border border-gray-100"
            />
            <figcaption className="mt-2 text-center text-xs text-gray-400">
              합격 소식을 듣고 올린 글 (2025년 12월 30일)
            </figcaption>
          </figure>
          <p>
            이 경험을 계기로 저는 AX팀으로 이직했어요. 지금은 회사 사람들이
            쓰는 그룹웨어까지 직접 만들어 운영하고 있어요.
          </p>
          <p className="font-semibold text-ink">
            내 손으로 만든 경험이 하나씩 쌓이면서, 저를 더 믿어주고 응원하게
            되었어요.
          </p>
          <p>
            1년 전의 저처럼 막막한 분이 있다면, 이제는 제가 옆에서 도와드리고
            싶어요. 바이브코딩은 &lsquo;AI 딸깍&rsquo;이 아니라, 진짜 만들고
            싶은 것에서 시작한다는 걸 함께 경험해봐요.
          </p>
        </article>

        {/* Fit cards */}
        <section className="mt-10 grid gap-4 lg:grid-cols-2">
          <FitCard title="이런 분께 도움을 드릴 수 있어요." items={fitItems} positive />
          <FitCard
            title="이런 분께 도움을 드리기 어려워요."
            items={notFitItems}
            positive={false}
          />
        </section>

        {/* CTA */}
        <section className="mt-10 rounded-xl bg-ink p-6 lg:p-8">
          <p className="text-sm font-semibold text-brand">Next</p>
          <h2 className="mt-2 text-2xl font-bold text-white">
            4주 동안, 내가 원하는 걸 내 손으로 만들어봐요.
          </h2>
          <div className="mt-5">
            <Link
              href="/challenge"
              className="inline-flex rounded-lg bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-brand-light"
            >
              이현의 바이브코딩 챌린지 0기 지원하기 →
            </Link>
          </div>
        </section>

        {/* 문의하기 */}
        <section className="mt-10 flex flex-col items-center gap-3 rounded-xl border border-brand/20 bg-white p-8 text-center">
          <p className="text-sm font-semibold text-brand-dark">Contact</p>
          <h2 className="text-xl font-bold text-ink">
            협업이나 문의가 있으신가요?
          </h2>
          <p className="text-sm leading-7 text-gray-600">
            강의, 컨설팅, 콘텐츠 협업 등 어떤 이야기든 편하게 연락 주세요.
          </p>
          <a
            href="mailto:howtowisely@gmail.com"
            className="mt-1 text-base font-semibold text-brand-dark underline underline-offset-4 transition hover:text-brand"
          >
            howtowisely@gmail.com
          </a>
        </section>
      </section>
    </main>
  );
}

function FitCard({
  title,
  items,
  positive,
}: {
  title: string;
  items: string[];
  positive: boolean;
}) {
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-6">
      <h2 className="text-base font-bold text-ink">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-gray-600">
            <span
              className={[
                "mt-2 h-1.5 w-1.5 shrink-0 rounded-full",
                positive ? "bg-brand" : "bg-gray-300",
              ].join(" ")}
            />
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
