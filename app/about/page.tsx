import Image from "next/image";
import Link from "next/link";

const tags = ["5년차 기획자", "바이브코딩 러버", "비전공자"];

const stories = [
  {
    num: "01",
    title: "첫 커리어는 경영전략컨설팅이었습니다.",
    body: "경영학과를 졸업하고 처음 발을 디딘 곳은 경영전략컨설팅펌이었습니다. 데이터를 분석하고 전략 보고서를 작성하는 등 문제해결능력과 논리력을 키울 수 있었던 시간이었어요.",
    image: "/profile_3.jpg",
  },
  {
    num: "02",
    title: "DX팀으로의 이직, 우연한 계기로 대표님 눈에 들어 커리어구분없이 일하기 시작",
    body: "제 인생에 가장 많은 챌린지를 받았던 순간이었습니다. 전략경영직무로 입사했지만 면접 때 '빠르게 성장하고 싶다'고 말한 것 때문에 대표님께 간택(?)당해 IT, 총무, 영업 등 모든 직무를 경험했어요.",
    note: "그 덕분에 '오너십'이 성장했고 업무혁신 케이스를 여러개 만들 수 있었어요. 자세한 스토리는 뉴스레터에서 풀었습니다.",
    link: { label: "뉴스레터 바로가기", href: "https://maily.so/yihyunai/posts/3jrk30p8z51" },
    image: "/조수용.jpg",
  },
  {
    num: "03",
    title: "가족을 위해 만든 기출문제 앱이 저를 바꿨어요.",
    body: "\"내가 이걸 만들 수 있을까?\" 하는 마음으로 시작한 바이브코딩. 가족에게 필요한 기출문제 앱을 직접 만들었고, 그 앱으로 가족의 시험 합격을 도왔어요. 나와 소중한 사람에게 필요한 걸 내 손으로 만들 수 있다는 걸 알게 된 순간, 저를 조금 더 믿게 됐어요.",
    note: "AI로 원하는 걸 만들어보는 경험이 쌓일수록, 나를 더 믿어주고 응원하게 돼요. 그때 그 마음으로, 이제 막 시작하는 바이브코더를 돕고 있어요. 지금은 회사에서도 AI로 업무 도구를 만드는 일을 하고 있어요.",
    callout: "혹시 제 스토리에 관심이 생기셨다면, 아래 제 꿈과 관련된 영상을 한 번 시청해 주세요!",
    video: "https://www.youtube.com/embed/HDFl-N5I1Vc",
  },
];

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
                  src="/profile_2.png"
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
                비전공 기획자가
                <br />
                바이브코딩으로 나를 믿게 되기까지.
              </h1>
              <p className="mt-5 text-base leading-8 text-gray-600">
                경영학과를 나온 5년차 기획자예요. 나와 소중한 사람에게
                필요한 서비스를 바이브코딩으로 만들고, 이제 막 시작하는
                분들이 첫 결과물을 만들도록 돕습니다.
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

      {/* Stories */}
      <section className="mx-auto max-w-4xl px-6 py-14">
        <div className="space-y-4">
          {stories.map((s) => {
            const hasImage = "image" in s && s.image;
            const hasLink = "link" in s && s.link;
            return (
              <div
                key={s.num}
                className="rounded-xl border border-gray-200 bg-white transition hover:border-brand/30"
              >
                <div className="flex items-start gap-6 p-6">
                  <span className="shrink-0 select-none text-4xl font-black leading-none text-brand/15">
                    {s.num}
                  </span>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-ink">{s.title}</h2>
                    <p className="mt-3 text-sm leading-7 text-gray-600">{s.body}</p>
                    {"note" in s && s.note && (
                      <p className="mt-3 text-sm leading-7 text-gray-600">{s.note as string}</p>
                    )}
                    {"callout" in s && s.callout && (
                      <p className="mt-4 text-sm font-medium text-gray-800">{s.callout as string}</p>
                    )}
                    {"video" in s && s.video && (
                      <div className="mt-4 overflow-hidden rounded-lg">
                        <div className="relative aspect-video w-full">
                          <iframe
                            src={s.video as string}
                            title={s.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="absolute inset-0 h-full w-full"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                  {hasImage && (
                    <div className="ml-2 flex shrink-0 flex-col items-start gap-2">
                      <Image
                        src={(s as { image: string }).image}
                        alt={s.title}
                        width={0}
                        height={0}
                        sizes="300px"
                        className="h-auto max-h-64 w-auto rounded-lg"
                      />
                      {hasLink && (
                        <a
                          href={(s.link as { label: string; href: string }).href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-dark hover:underline"
                        >
                          {(s.link as { label: string; href: string }).label} →
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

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
