![1782630495518](image/ax-case-candidates-2026-06-28/1782630495518.png)# AX Case Candidates - 2026-06-28

목적: AX 사례집에 50개 안팎의 신규 사례를 배치로 추가하기 위한 1차 후보 풀.

선정 기준:

- 2025-2026년에 공개 또는 갱신된 사례를 우선
- 실제 업무, 고객지원, 운영, 개발, 보안, 마케팅, 의료, 금융 등 직무 적용이 드러나는 사례
- 공식 고객사 사례, 공식 벤더 사례, 기업/기관 발표 기반 사례 우선
- 다음 단계에서 기존 `data/ax-cases.csv`와 중복 여부를 확인한 뒤 상위 후보부터 CSV화

출처 축:

- OpenAI customer stories: https://openai.com/business/customer-stories/
- Google Cloud gen AI use cases: https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders

## 후보 50개

| No | 우선순위 | 기업/기관                  | 지역 | 산업              | 직무/영역            | 사례 후보 요약                                                                   | CSV화 포인트                                    | 출처                                                                                            |
| -: | -------- | -------------------------- | ---- | ----------------- | -------------------- | -------------------------------------------------------------------------------- | ----------------------------------------------- | ----------------------------------------------------------------------------------------------- |
|  1 | A        | Omio                       | 해외 | 여행/플랫폼       | 고객 서비스/예약     | OpenAI를 활용해 여행 검색, 예약, 고객 응대의 대화형 경험을 고도화한 사례         | 여행 예약 CX, 다국어 상담, 개인화 추천          | https://openai.com/business/customer-stories/                                                   |
|  2 | A        | Preply                     | 해외 | 교육/에듀테크     | 학습/튜터링          | AI를 활용해 언어 학습 경험과 튜터/학습자 매칭, 학습 지원을 개선한 사례           | 개인화 학습, 에듀테크 AX                        | https://openai.com/business/customer-stories/                                                   |
|  3 | A        | BBVA                       | 해외 | 금융/핀테크       | 전사/지식근로        | 생성형 AI를 은행 업무 전반에 확산해 직원 생산성과 업무별 GPT 활용을 높인 사례    | 금융권 전사 ChatGPT Enterprise 도입             | https://openai.com/business/customer-stories/                                                   |
|  4 | A        | LSEG                       | 해외 | 금융/정보서비스   | 리서치/데이터        | 금융 데이터와 시장 분석 업무에서 신뢰 가능한 AI 활용을 확장한 사례               | 데이터 상품, 리서치 자동화, 금융 의사결정       | https://openai.com/business/customer-stories/                                                   |
|  5 | A        | Travelers                  | 해외 | 보험              | 보험금 청구/고객지원 | 보험 업무에서 AI를 활용해 청구 처리와 고객 응대 효율을 높인 사례                 | 보험 클레임 처리, 상담 자동화                   | https://openai.com/business/customer-stories/                                                   |
|  6 | A        | Boston Children's Hospital | 해외 | 의료/바이오       | 임상/진단지원        | 의료 현장에서 AI를 진단 지원과 의료 지식 탐색에 활용한 사례                      | 의료 의사결정 보조, 안전한 AI 활용              | https://openai.com/business/customer-stories/                                                   |
|  7 | A        | Notion                     | 해외 | SaaS/협업툴       | 개발/제품            | Codex를 활용해 제품 개발과 코드 작업 흐름을 개선한 사례                          | 개발 생산성, 제품팀 AX                          | https://openai.com/business/customer-stories/                                                   |
|  8 | A        | Nextdoor                   | 해외 | 커뮤니티/플랫폼   | 개발/운영            | Codex를 활용해 엔지니어링 업무를 가속한 사례                                     | 코드 생성, 레거시 개선, 개발 워크플로우         | https://openai.com/business/customer-stories/                                                   |
|  9 | A        | Endava                     | 해외 | IT서비스          | 개발/컨설팅          | AI 에이전트와 개발 보조 도구로 소프트웨어 전달 역량을 강화한 사례                | SI/컨설팅 기업의 개발 AX                        | https://openai.com/business/customer-stories/                                                   |
| 10 | B        | Wasmer                     | 해외 | 개발자 플랫폼     | 개발/인프라          | Codex를 활용해 Edge.js와 개발자 플랫폼 구현 속도를 높인 사례                     | 인프라 SW 개발, 코드 생성                       | https://openai.com/business/customer-stories/                                                   |
| 11 | A        | Braintrust                 | 해외 | AI/개발도구       | 제품/개발            | 고객 요청을 제품 코드와 기능 개선으로 빠르게 연결하는 AI 기반 개발 운영 사례     | VOC-to-code, 제품 운영 자동화                   | https://openai.com/business/customer-stories/                                                   |
| 12 | B        | Cisco                      | 해외 | IT/네트워크       | 연구/개발            | AI를 연구·개발 워크플로우에 적용해 기술 탐색과 문서화, 코드 작업을 지원한 사례  | 엔터프라이즈 R&D AX                             | https://openai.com/business/customer-stories/                                                   |
| 13 | B        | NVIDIA                     | 해외 | 반도체/AI         | 연구/개발            | AI 연구와 엔지니어링 워크플로우에서 생성형 AI를 활용한 사례                      | AI 기업 내부 생산성 사례                        | https://openai.com/business/customer-stories/                                                   |
| 14 | B        | Virgin Atlantic            | 해외 | 항공/여행         | 고객 경험/운영       | 항공 고객 경험과 운영 업무에 AI를 접목한 사례                                    | 항공 CX, 운영 응대 자동화                       | https://openai.com/business/customer-stories/                                                   |
| 15 | B        | Balyasny Asset Management  | 해외 | 금융/투자         | 리서치/투자운용      | 투자 리서치와 내부 분석 업무에서 AI를 활용한 사례                                | 투자 리서치 보조, 지식 검색                     | https://openai.com/business/customer-stories/                                                   |
| 16 | A        | Auteco                     | 해외 | 유통/자동차       | 고객지원/현장운영    | 대화형 에이전트로 복잡한 업무를 며칠에서 몇 초로 줄인 사례                       | 운영 자동화, 현장 업무 단축                     | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 17 | A        | LUXGEN                     | 해외 | 자동차            | 고객지원             | LINE 기반 AI 고객지원 에이전트로 응답과 업무량을 개선한 사례                     | 상담 채널 AI, 업무량 30% 절감 포인트            | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 18 | A        | Mercedes-Benz              | 해외 | 자동차            | 고객 경험/차량 UX    | MBUX Virtual Assistant에 생성형 AI를 결합해 차량 내 대화형 경험을 고도화한 사례  | 자동차 UX, 음성비서, 개인화                     | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 19 | A        | Volkswagen of America      | 해외 | 자동차            | 고객지원/제품정보    | myVW 앱에서 차량 매뉴얼과 정보를 멀티모달 AI로 안내하는 사례                     | 매뉴얼 검색, 차량 이미지 기반 지원              | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 20 | A        | Geotab                     | 해외 | 모빌리티/데이터   | 전사 생산성          | Gemini for Workspace로 직원 협업과 문서 업무 생산성을 높인 사례                  | 협업툴 기반 AX, 지식근로 자동화                 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 21 | A        | Toyota                     | 해외 | 제조/자동차       | 공장/현장운영        | 공장 작업자용 AI 플랫폼으로 지식 접근성과 업무 효율을 높인 사례                  | 제조 현장 지식 검색, 연 1만 시간 절감 포인트    | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 22 | A        | Uber                       | 해외 | 모빌리티/플랫폼   | 고객 서비스          | 고객지원 담당자에게 요약과 맥락 정보를 제공해 상담 효율을 높인 사례              | 상담원 보조, 티켓 요약, CX 품질                 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 23 | A        | Valeo                      | 해외 | 제조/자동차부품   | 개발/엔지니어링      | Gemini와 AI 도구를 대규모로 도입해 코드 생성과 엔지니어링 생산성을 높인 사례     | 10만 명 규모 도입, 코드 35% 생성 포인트         | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 24 | B        | Domina                     | 해외 | 물류/운송         | 배송/운영            | 배송 검증과 데이터 접근을 AI로 개선해 운영 효율을 높인 사례                      | 배송 검증 15% 향상, 데이터 접근 80% 향상 포인트 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 25 | A        | Moglix                     | 해외 | B2B커머스/제조    | 조달/소싱            | AI로 공급사 검색과 조달 프로세스를 개선한 사례                                   | 조달 AX, 소싱팀 효율 4배 포인트                 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 26 | A        | Deutsche Bank              | 해외 | 금융/핀테크       | 개발/리서치          | DB Lumina 등 AI 기반 도구로 은행 내부 업무와 개발 생산성을 높인 사례             | 금융권 내부 AI 플랫폼                           | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 27 | A        | Commerzbank                | 해외 | 금융/핀테크       | 영업/상담기록        | 고객 통화 문서화와 후속 업무를 AI로 자동화한 사례                                | 콜 문서화, RM 업무 자동화                       | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 28 | A        | DBS Bank                   | 해외 | 금융/핀테크       | 고객지원/콜센터      | AI로 상담 처리 시간을 줄이고 상담 품질을 높인 사례                               | 콜 처리 시간 20% 감소 포인트                    | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 29 | B        | Equifax                    | 해외 | 금융/데이터       | 헬프데스크/전사      | 헬프데스크와 회의 기록, 지식 업무에 생성형 AI를 적용한 사례                      | 전사 업무 생산성, 지식관리                      | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 30 | A        | Five Sigma                 | 해외 | 보험/인슈어테크   | 보험금 청구          | 보험 클레임 담당자의 오류를 줄이고 처리 품질을 높인 사례                         | 오류 80% 감소 포인트, 클레임 AX                 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 31 | A        | HCA Healthcare             | 해외 | 의료/헬스케어     | 간호/문서화          | Cati 같은 AI 도구로 간호사와 의료진의 문서화 부담을 줄인 사례                    | 의료 문서 자동화, 간병인 보조                   | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 32 | A        | Highmark Health            | 해외 | 의료/보험         | 전사/고객지원        | Sidekick 등 생성형 AI 도구를 대규모로 활용해 운영 가치를 만든 사례               | 600만 프롬프트, 2,790만 달러 가치 포인트        | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 33 | A        | Humana                     | 해외 | 의료/보험         | 콜센터/상담          | Agent Assist로 대규모 고객 통화 지원과 상담 효율을 높인 사례                     | 8천만 건 통화, 상담원 보조                      | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 34 | B        | Bayer                      | 해외 | 의료/바이오       | 의료데이터/공중보건  | AI 기반 데이터 에이전트와 의료 분석 도구로 질병·영상·리서치 업무를 지원한 사례 | 의료 데이터 분석, 질병 예측                     | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 35 | B        | Fingerpaint                | 해외 | 제약마케팅        | 규제/콘텐츠검수      | NotebookLM으로 의약품 광고 주장과 근거 검토 업무를 지원한 사례                   | 규제 문서 검수, 제약 마케팅 QA                  | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 36 | A        | Wendy's                    | 해외 | F&B/외식          | 매장/드라이브스루    | FreshAI로 드라이브스루 주문 경험과 매장 운영을 자동화한 사례                     | 음성 주문 AI, 매장 운영 AX                      | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 37 | A        | 7-Eleven Vietnam           | 해외 | 리테일/편의점     | IT지원/운영          | AI 챗봇으로 내부 IT 지원 처리 시간을 줄인 사례                                   | IT지원 시간 50% 절감 포인트                     | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 38 | B        | Woolworths                 | 해외 | 리테일            | 쇼핑/고객경험        | Olive 쇼핑 어시스턴트로 개인화된 장보기 경험을 제공한 사례                       | 쇼핑 AI, 추천/검색 경험                         | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 39 | B        | Unilever                   | 해외 | 소비재/FMCG       | 마케팅/커머스        | 에이전트형 커머스와 마케팅 자동화로 소비자 접점을 개선한 사례                    | 브랜드 마케팅 AX, 에이전틱 커머스               | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 40 | B        | Ulta Beauty                | 해외 | 리테일/뷰티       | 커머스/고객경험      | 뷰티 커머스에서 AI 기반 개인화와 고객 여정을 개선한 사례                         | 뷰티 리테일 CX, 개인화 추천                     | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 41 | A        | HSBC                       | 해외 | 금융/핀테크       | 마케팅/콘텐츠        | ComAmplifier로 캠페인 콘텐츠와 마케팅 운영을 AI로 확장한 사례                    | 금융 마케팅 자동화, 콘텐츠 생산성               | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 42 | A        | CME Group                  | 해외 | 금융/거래소       | 개발/IT              | Gemini Code Assist로 개발자 시간을 절감하고 코드 작업 효율을 높인 사례           | 월 10.5시간 절감 포인트, 개발 AX                | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 43 | A        | Banco Macro                | 해외 | 금융/핀테크       | 전사/고객지원        | 30개 도메인에서 대화형 AI 어시스턴트를 운영한 사례                               | 은행 업무별 AI 어시스턴트 확산                  | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 44 | A        | CI Banco                   | 해외 | 금융/핀테크       | 문서심사/운영        | 문서 검토 시간을 일주일에서 두 시간으로 줄인 사례                                | 금융 문서 심사 자동화                           | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 45 | B        | ComplyAdvantage            | 해외 | 금융/리스크테크   | 컴플라이언스         | 부정·위험 매체 분류와 경보 처리를 AI로 개선한 사례                              | AML/리스크 알림 감소, 컴플라이언스 AX           | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 46 | B        | Lloyds Banking Group       | 해외 | 금융/핀테크       | 보안/SOC             | 보안 운영센터에서 AI로 위협 탐지와 대응 프로세스를 개선한 사례                   | 금융 보안 AX, SOC 자동화                        | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 47 | B        | Fiserv                     | 해외 | 금융/결제         | 보안/운영            | Gemini와 보안 운영 도구로 위협 대응과 분석 업무를 개선한 사례                    | 결제 보안, 운영 자동화                          | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 48 | B        | Bosch                      | 해외 | 제조/엔지니어링   | 전사 지식관리        | AskBosch 등 내부 AI 어시스턴트로 직원 지식 접근과 생산성을 높인 사례             | 제조기업 내부 지식검색, 전사 AX                 | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 49 | B        | AutoZone                   | 해외 | 리테일/자동차부품 | 머천다이징/IT        | 상품 데이터, 코드 작업, 테스트 업무에 AI를 적용한 사례                           | 리테일 운영 데이터 정비, 개발 보조              | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |
| 50 | B        | DICK'S Sporting Goods      | 해외 | 리테일/스포츠     | 전자상거래/고객경험  | 검색, 추천, 고객 경험 영역에서 AI를 활용한 리테일 AX 사례                        | 이커머스 CX, 상품 탐색 개선                     | https://cloud.google.com/transform/101-real-world-generative-ai-use-cases-from-industry-leaders |

## 다음 작업 제안

진행 기록:

- 2026-06-28: 1차 배치로 Omio, Preply, BBVA, LSEG, Travelers, Boston Children's Hospital, Notion, Nextdoor, Endava, Braintrust 10개 사례를 `data/ax-cases.csv`에 추가하고 `npm.cmd run build` 검증 완료.
- 2026-06-28: 2차 배치로 Wasmer, Cisco, NVIDIA, Virgin Atlantic, Balyasny Asset Management, Auteco, LUXGEN, Moglix, Commerzbank, Five Sigma 10개 사례를 `data/ax-cases.csv`에 추가하고 `npm.cmd run build` 검증 완료.
- 2026-06-28: 3차 배치로 Mercedes-Benz, Volkswagen of America, Geotab, Uber, Valeo, Deutsche Bank, DBS Bank, HCA Healthcare, Highmark Health, Humana, 7-Eleven Vietnam, HSBC, CME Group, Banco Macro, CI Banco 15개 사례를 `data/ax-cases.csv`에 추가하고 `npm.cmd run build` 검증 완료.
- 보류: Wendy's는 기존 CSV의 드라이브스루 FreshAI 사례와 중복, Toyota는 기존 Woven by Toyota AI 하이퍼컴퓨터 사례와 중복 가능성이 있어 우선 보류.

1. 기존 `data/ax-cases.csv`와 기업명/사례 주제 중복을 먼저 제거한다.
2. 우선순위 A 후보 32개를 먼저 CSV 양식으로 변환한다.
3. 우선순위 B 후보는 출처를 하나 더 보강하거나, 유사 사례와 묶어서 선별한다.
4. 1차 배치는 10개 단위로 넣고 `npm.cmd run build`로 검증한다.
5. 출처가 한 페이지에 묶인 후보는 가능하면 개별 기업 공식 페이지 또는 추가 보도자료를 `출처링크2`로 보강한다.
