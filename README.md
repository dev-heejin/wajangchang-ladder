# 2026 와장창마스 사다리타기

자기 자신은 절대 걸리지 않는 마니또 사다리타기. 참가자 3명이 크리스마스 캐릭터 8종 중 하나씩 고르고 이름은 선택이다. 모바일 우선 반응형.

```bash
npm i
npm run dev      # 개발 서버
npm run test     # 추첨 불변식 테스트
npm run build    # dist/ 정적 빌드
```

## 구조

```
src/features/ladder/
  model/ladder.ts        추첨 로직 (순수 함수, UI 의존 0)
  model/ladder.test.ts   불변식 테스트
  model/path.ts          경로 → 좌표 구간
  model/reducer.ts       화면 상태 전이
  model/characters.ts    캐릭터 이름 목록
  ui/characters.tsx      캐릭터 일러스트 (SVG)
  ui/useTrace.ts         rAF 트레이싱 애니메이션
  ui/SetupScreen.tsx
  ui/LadderBoard.tsx
```

## 본인이 나오지 않는 이유

사다리 모양과 공정성이 분리되어 있다.

1. 완전순열(derangement) `target` 을 먼저 뽑는다 — `target[i] !== i`
2. 사다리는 완전 랜덤으로 만들고, 도착 순열 `endOf[]` 를 계산한다
3. 하단 슬롯을 `slotPlayer[endOf[i]] = target[i]` 로 **역배치**한다

따라서 참가자 `i` 의 결과는 사다리가 어떻게 꼬이든 항상 `target[i]` 이다.
사다리 생성은 "보기에 납득되는 경로"만 책임진다 — 모든 세로줄이 가로줄에
최소 `MIN_TOUCH`(5)번 닿고, 두 가로줄이 끝점을 공유하지 않는다.

## 대각선 가로줄

가로줄은 수평이거나 한 행 기울어진 대각선이다 (`slope: -1 | 0 | 1`). 대각선은
아래쪽 끝에서 만나도 타며, 그때는 한 행 위로 올라간다. 끝점을 공유하는 가로줄만
없으면 경로를 거꾸로 되짚는 방법이 항상 하나뿐이므로, 걷기는 모양과 무관하게
전단사(모두 서로 다른 슬롯 도착)다. 같은 간격 안에서 교차하지 않는 규칙은
읽기 쉬운 모양을 위한 것이다.

## 반응형

가로 좌표를 px 가 아니라 **세로줄 셀 기준 %** 로 계산하므로 컨테이너 폭에
그대로 따라간다 (`left: calc(37.5% - 2px)`). 인원이 많아 칸이 좁아지면
보드만 가로 스크롤된다 (`min-width: n * 64px`).

## 배포

Vercel 이 GitHub `main` 푸시마다 자동 배포한다 (Vite 프리셋 자동 감지, 설정 파일 없음).
PR 은 `.github/workflows/ci.yml` 이 포맷·린트·테스트·빌드를 검사한다.
