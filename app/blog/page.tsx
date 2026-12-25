const posts = [
  {
    slug: "openclow-webinar",
    date: "2026.03.27",
    category: "생각",
    title: "AI 네이티브가 된다는 게 뭔지 처음으로 실감한 날",
    excerpt:
      "지피터스 오픈클로 무료 웨비나에 다녀왔다. '이렇게도 사용할 수 있구나'보다 '이 정도는 써야 AI 네이티브구나'라는 말이 더 크게 남았다. 조금씩 적용하고 내게 맞게 변형해봐야겠다.",
    readMin: 3,
    thumbnail: null as string | null,
  },
  {
    slug: "friday-with-claudecode",
    date: "2026.03.27",
    category: "일상",
    title: "불금은 클로드코드랑",
    excerpt:
      "이제 주말 계획이 생겼다. 클로드코드랑. 개발자도 아닌데 이게 요즘 제일 설레는 일이 됐다.",
    readMin: 1,
    thumbnail: null as string | null,
  },
  {
    slug: "strength-as-weakness",
    date: "2026.03.26",
    category: "에세이",
    title: "단점은 장점이 과하게 발휘된 경우라 한다",
    excerpt:
      "기획을 꼼꼼히 하는 건 장점이지만, 과하면 고민이 많아져 스피드를 못 낸다. 책임감도 마찬가지다. 그런 내 단점을 마주할 때 스스로 실망할 때가 있다. 잘하고자 하는 욕심을 내려놓고, 그냥 '나'로 존재하고 싶다.",
    readMin: 3,
    thumbnail: null as string | null,
  },
  {
    slug: "genspark-ai-tools-guide",
    date: "2026.02.22",
    category: "생각",
    title: "AI 도구가 너무 많아서 모르겠다는 말을 들을 때마다",
    excerpt:
      "설문에서 가장 많이 받은 고민 두 가지 — AI 도구 뭘 써야 할지 모르겠다, 코딩 없이 에이전트를 만들 수 없냐. 그 고민을 해결하고 싶어서 만들었다.",
    readMin: 3,
    thumbnail: null as string | null,
  },
  {
    slug: "ai-like-a-person",
    date: "2026.02.21",
    category: "생각",
    title: "AI를 사람처럼 다뤄야 한다",
    excerpt:
      "'해 줘', '틀렸어, 고쳐 줘'라고 하기보다 똑똑한 후배에게 일을 지시하는 느낌으로. 요즘 가장 크게 느끼는 깨달음이다.",
    readMin: 2,
    thumbnail: null as string | null,
  },
  {
    slug: "planning-matters-more-with-ai",
    date: "2026.02.20",
    category: "생각",
    title: "AI를 공부할수록 기획의 중요성을 절실히 느낀다",
    excerpt:
      "기획이 잘못되면 아까운 토큰을 엉뚱한 데 소비하게 된다. 빨리 구현하려는 마음보다 제대로 기획하려는 마음이 먼저여야 한다.",
    readMin: 2,
    thumbnail: null as string | null,
  },
  {
    slug: "just-start-messy",
    date: "2026.02.19",
    category: "에세이",
    title: "매사 조심스러운 내가 도전 앞에서 하는 일",
    excerpt:
      "타고난 기질이 조심스럽다. 그게 도전 앞에서는 발목을 잡는다. '대충 엉망으로 시작하세요' — 그 말이 특효다. 가보자.",
    readMin: 3,
    thumbnail: null as string | null,
  },
  {
    slug: "claudecode-assets-review",
    date: "2026.02.18",
    category: "생각",
    title: "Claude Code를 쓰면서 처음 느낀 것 — 대화가 끝나도 결과물은 남는다",
    excerpt:
      "AI와의 대화 기록은 AI의 답변일 뿐, 내 일의 실제 산출물이 아니었다. Claude Code는 직접 PC에 접근해 폴더를 만들고 파일을 정리한다. 대화가 끝나도 결과물은 내 자산으로 남는다.",
    readMin: 4,
    thumbnail: null as string | null,
  },
  {
    slug: "expert-trap-and-beginners-mind",
    date: "2026.02.06",
    category: "에세이",
    title: "잘 안다는 게 때론 독이 됩니다",
    excerpt:
      "AI를 모르는 분들을 돕겠다며 시작했는데, 갈수록 '이 정도는 당연하지' 싶어졌어요. 어느새 초보자의 시선을 잊고 있었습니다. 그래서 다시 초심으로.",
    readMin: 3,
    thumbnail: null as string | null,
  },
  {
    slug: "why-i-study-ai-and-youtube",
    date: "2026.02.06",
    category: "에세이",
    title: "퇴사 전 했던 말: '하루종일 AI 공부만 하고 싶다'",
    excerpt:
      "그리고 지금 그 삶을 살고 있어요. 자기 만족이 아니라 이걸 통해 남들을 돕고 싶단 마음이에요. 근데 유튜브로 가공하는 게 너무 오래 걸려요. 매주 업로드는 안 밀리고 있단 게 그나마 다행이지만.",
    readMin: 3,
    thumbnail: null as string | null,
  },
  {
    slug: "genspark-start-here",
    date: "2026.02.06",
    category: "생각",
    title: "AI 툴이 많아질수록 '선택과 집중'이 더 중요해집니다",
    excerpt:
      "전부 다 쓸 필요 없어요. 내게 필요한 것만 골라 쓰면 됩니다. 뭘 골라야 할지 모르겠다면, 젠스파크부터 시작해 보세요.",
    readMin: 2,
    thumbnail: null as string | null,
  },
];

const categoryBadge: Record<string, string> = {
  생각: "bg-brand-light text-brand-dark",
  일상: "bg-gray-100 text-gray-600",
  에세이: "bg-brand-light text-brand-dark",
  회고: "bg-gray-100 text-gray-600",
};

export default function BlogPage() {
  return (
    <main className="bg-gray-50">
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <p className="text-sm font-semibold text-brand-dark">Blog</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink">
            이현의 생각 노트
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-600">
            AX 너머의 이야기를 씁니다. 일상, 일에 대한 태도, 삶을 바라보는
            방식 — 기술로 설명되지 않는 것들을 솔직하게 기록합니다.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => {
            const badge = categoryBadge[post.category] ?? "bg-gray-100 text-gray-600";
            return (
              <article
                key={post.slug}
                className="flex flex-col rounded-lg border border-gray-200 bg-white p-5 transition hover:border-brand hover:shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${badge}`}>
                    {post.category}
                  </span>
                  <span className="text-xs text-gray-400">{post.date}</span>
                  <span className="text-xs text-gray-400">· {post.readMin}분</span>
                </div>
                <h2 className="mt-3 text-sm font-bold leading-snug text-ink line-clamp-2">
                  {post.title}
                </h2>
                <p className="mt-2 text-xs leading-6 text-gray-500 line-clamp-3 flex-1">
                  {post.excerpt}
                </p>
                <span className="mt-4 text-xs font-semibold text-brand-dark">
                  읽기 →
                </span>
              </article>
            );
          })}
        </div>

        <section className="mt-10 rounded-lg border border-brand/20 bg-white p-6">
          <p className="text-sm font-semibold text-brand-dark">
            새 글이 올라오면 뉴스레터로 먼저 보내드립니다.
          </p>
          <p className="mt-3 text-sm leading-7 text-gray-600">
            AX 인사이트뿐 아니라 이런 개인적인 이야기들도 함께 담습니다.
            구독하시면 새 글을 가장 먼저 받아볼 수 있습니다.
          </p>
          <a
            href="https://maily.so/yihyunai"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            뉴스레터 구독하기
          </a>
        </section>
      </section>
    </main>
  );
}
