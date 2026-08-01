type EventItem = {
  id: string;
  month: string;
  day: string;
  title: string;
  description: string;
  location: string;
  time: string;
  price: string;
  link: string;
  thumbnail: string;
};

const upcomingEvents: EventItem[] = [];

const pastEvents: EventItem[] = [
  {
    id: "inflearn-ax-live-0709",
    month: "JUL",
    day: "09",
    title: "지속가능한 AX란? feat. Hermes Agent",
    description:
      "비개발자 기획자 출신의 AX 현직자가 직접 이야기합니다. 지속가능한 AI 전환이란 무엇인지, 그리고 직접 만든 Hermes Agent를 소개합니다.",
    location: "온라인 (인프런 라이브)",
    time: "19:00 — 종료 시까지",
    price: "무료",
    link: "https://www.inflearn.com/course/vod-a-story-of-a-non?cid=343357",
    thumbnail: "/inflearn-ax-live.png",
  },
];

export default function EventsPage() {
  return (
    <main className="bg-gray-50">
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-sm font-semibold text-teal-dark">Events</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-gray-950">
            이벤트
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-gray-600">
            밋업, 워크숍, 함께 배우는 시간. 비개발자끼리 AX 경험을 나누고, 내
            업무에 AI를 직접 붙여보는 자리를 만듭니다.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-12 px-6 py-12">
        <div>
          <h2 className="text-base font-semibold text-gray-950">
            다가오는 이벤트
          </h2>
          <div className="mt-4 space-y-5">
            {upcomingEvents.length === 0 ? (
              <p className="text-sm text-gray-500">
                예정된 이벤트가 없습니다. 새 소식은 뉴스레터로 안내해드릴게요.
              </p>
            ) : (
              upcomingEvents.map((event) => (
                <a
                  key={event.id}
                  href={event.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:border-teal hover:shadow-md"
                >
                  {event.thumbnail && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={event.thumbnail}
                      alt={event.title}
                      className="w-full h-auto block transition group-hover:scale-[1.01]"
                    />
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1.5 rounded-full bg-teal-light px-2.5 py-1 text-xs font-semibold text-teal-dark">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-teal" />
                        신청 가능
                      </span>
                      <span className="text-xs text-gray-400">
                        {event.month} {event.day} · {event.time}
                      </span>
                      <span className="text-xs text-gray-400">· {event.price}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-gray-950">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-gray-600">
                      {event.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs text-gray-500">{event.location}</span>
                      <span className="text-sm font-semibold text-teal-dark underline underline-offset-4">
                        신청하기 →
                      </span>
                    </div>
                  </div>
                </a>
              ))
            )}
          </div>
        </div>

        {pastEvents.length > 0 && (
          <div>
            <h2 className="text-base font-semibold text-gray-950">
              지난 이벤트
            </h2>
            <div className="mt-4 space-y-5">
              {pastEvents.map((event) => (
                <a
                  key={event.id}
                  href={event.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:border-teal hover:shadow-md"
                >
                  {event.thumbnail && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={event.thumbnail}
                      alt={event.title}
                      className="w-full h-auto block transition group-hover:scale-[1.01]"
                    />
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1.5 rounded-full bg-teal-light px-2.5 py-1 text-xs font-semibold text-teal-dark">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-teal" />
                        다시보기 (VOD)
                      </span>
                      <span className="text-xs text-gray-400">
                        {event.month} {event.day} 라이브 진행
                      </span>
                      <span className="text-xs text-gray-400">· {event.price}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-gray-950">
                      {event.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-gray-600">
                      {event.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs text-gray-500">{event.location}</span>
                      <span className="text-sm font-semibold text-teal-dark underline underline-offset-4">
                        VOD로 보기 →
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        <section className="rounded-lg border border-teal/20 bg-white p-6">
          <p className="text-sm font-semibold text-teal-dark">
            새 이벤트 소식은 뉴스레터로 가장 먼저 보내드립니다.
          </p>
          <p className="mt-3 text-sm leading-7 text-gray-600">
            워크숍, 밋업, 소규모 모임 등 새로운 이벤트가 열릴 때 뉴스레터
            구독자에게 먼저 안내합니다.
          </p>
          <a
            href="https://maily.so/yihyunai"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex rounded-lg bg-teal px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-dark"
          >
            뉴스레터 구독하기
          </a>
        </section>
      </section>
    </main>
  );
}
