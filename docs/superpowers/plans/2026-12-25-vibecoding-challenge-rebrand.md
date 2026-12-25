# 바이브코딩 챌린지 리브랜딩 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** 홈 → `/challenge` → 0기 신청(Tally)으로 이어지는 단순한 사이트로 바꾼다.
**Architecture:** 기존 Next.js 14 정적 페이지를 수정하고 2개 라우트를 추가한다. 신청은 Tally iframe 삽입이라 서버/DB 없음.
**Tech Stack:** Next.js 14 App Router, TypeScript, Tailwind (기존 teal 토큰)
**Spec:** docs/superpowers/specs/2026-12-25-vibecoding-challenge-rebrand-design.md

## Global Constraints
- 로고: "이현 | 바이브코딩하는 기획자"
- 메뉴: 소개 · 4주 챌린지 · 뉴스레터(https://maily.so/yihyunai)
- 0기 20,000원 (1기 예정가 50,000원), 문의 howtowisely@gmail.com
- 고객을 "자기 불신"으로 진단하는 문구 금지
- 기존 페이지(/ax-cases 등) 파일은 삭제하지 않는다
- 새 의존성 추가 없음

## Review Focus
- Tally URL 미설정: 깨진 iframe 대신 "준비 중 + 이메일 문의" 안내가 보여야 한다.
- 모바일(375px)에서 홈이 스크롤 없이 메시지와 CTA를 보여야 한다.
- 헤더 메뉴의 `/challenge/thanks`에서도 "4주 챌린지"가 활성 상태여야 한다(기존 startsWith 로직).
- 빌드(`npm run build`)가 타입/린트 오류 없이 통과해야 한다.

---

### Task 1: 헤더, 메타데이터, 홈
**Files:** Modify `components/SiteHeader.tsx`, `app/layout.tsx`, `app/page.tsx`
- [ ] navItems = 소개(/about), 4주 챌린지(/challenge); 로고 텍스트 교체
- [ ] metadata title "이현 | 바이브코딩하는 기획자", description은 브랜드 메시지
- [ ] 홈: 스펙의 "홈 문구"만 남기고 사례/스토리/뉴스레터 섹션과 CaseCard import 제거
- [ ] `npm run build` 통과 확인

### Task 2: `/challenge` 상세페이지 + `/challenge/thanks`
**Files:** Create `app/challenge/page.tsx`, `app/challenge/thanks/page.tsx`
**Interfaces:** `/challenge` 상단 상수 `COHORT = "0기"`, `PRICE = "20,000원"`, `NEXT_PRICE = "50,000원"`, `TALLY_URL = ""`(비어 있으면 대체 안내)
- [ ] 스펙의 상세페이지 1~10 섹션 그대로 구현, CTA는 `#apply`
- [ ] FAQ 중 도구/주당 시간 항목은 미정이라 제외
- [ ] thanks: 완료 문구 + 뉴스레터 링크
- [ ] `npm run build` 통과 확인

### Task 3: 소개 페이지
**Files:** Modify `app/about/page.tsx`
- [ ] 태그/히어로 문구를 새 브랜딩으로, 스토리 03을 기출문제 앱 이야기로, fit 목록을 챌린지 대상으로, 하단 CTA를 `/challenge` 하나로
- [ ] `npm run build` 통과 + 브라우저로 세 페이지 확인
