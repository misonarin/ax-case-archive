# AX 사례 아카이브

## 프로젝트 개요

조직 단위의 AI 전환(AX) 사례를 산업군, AI 도구, 적용 영역 기준으로 탐색할 수 있는 아카이브입니다.

현재 데이터는 `data/ax-cases.csv`의 CSV 파일을 빌드 시점에 읽어 정적 페이지로 생성합니다.

## 기술 스택

- Frontend: Next.js 14 App Router, TypeScript, Tailwind CSS
- Data: CSV 기반 정적 데이터
- Future Backend: Supabase PostgreSQL
- Deployment: Vercel

## 데이터 원칙

- 실제 사례는 출처 URL과 출처 유형을 반드시 기록합니다.
- 수치 성과는 출처에서 확인 가능한 경우에만 확정 지표처럼 표시합니다.
- 출처가 없거나 확인 중인 항목은 `needs_review` 또는 `sample` 상태로 표시합니다.
- 예시 데이터는 실제 기업 사례처럼 보이지 않도록 명확히 표시합니다.

## 주요 파일

- `data/ax-cases.csv`: AX 사례 원본 CSV
- `lib/cases.ts`: 케이스 타입, CSV 파서, 데이터 매핑 함수
- `components/CaseExplorer.tsx`: 검색과 필터 UI
- `components/CaseCard.tsx`: 목록 카드
- `app/page.tsx`: 홈 화면
- `app/cases/[id]/page.tsx`: 케이스 상세 화면

## 향후 Supabase 테이블 초안

`cases`

- `id` uuid
- `slug` text
- `title` text
- `company` text
- `industry` text
- `department` text
- `ai_tools` text[]
- `use_case_areas` text[]
- `summary` text
- `problem` text
- `solution` text
- `implementation_details` text[]
- `impact_metrics` jsonb
- `source` jsonb
- `published_at` date
- `verification_status` text
- `created_at` timestamp
- `updated_at` timestamp
