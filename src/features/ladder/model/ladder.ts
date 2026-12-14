/**
 * 사다리 추첨 로직 (UI 의존 없음).
 *
 * 핵심 불변식 두 가지가 서로 독립이다.
 *  1. 모든 세로줄은 최소 하나의 가로줄에 닿는다  → 사다리 생성이 책임진다
 *  2. 누구도 자기 자신을 뽑지 않는다              → 완전순열 + 슬롯 역배치가 책임진다
 * 2번은 사다리 모양과 무관하게 성립한다.
 */

export type Grid = boolean[][]; // [row][gap]
export type Rng = () => number;

export type Draw = {
  grid: Grid;
  /** 참가자 i가 사다리를 타고 도착하는 슬롯 번호 */
  endOf: number[];
  /** 슬롯 j에 놓인 이름 */
  slotNames: string[];
};

/** 가로줄이 놓일 수 있는 행 수 */
export const ROWS = 11;
const MIN_RUNGS = 3;
const EXTRA_P = 0.38;

function shuffle<T>(src: readonly T[], rng: Rng): T[] {
  const a = [...src];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function createGrid(n: number, rng: Rng = Math.random): Grid {
  const gaps = n - 1;
  const grid: Grid = Array.from({ length: ROWS }, () => Array<boolean>(gaps).fill(false));

  // 1) 간격마다 하나씩, 서로 다른 행에 먼저 깐다.
  //    행이 다르므로 같은 행 이웃 충돌이 구조적으로 불가능하다.
  shuffle([...Array(ROWS).keys()], rng)
    .slice(0, gaps)
    .forEach((row, gap) => {
      grid[row][gap] = true;
    });

  // 2) 남은 자리에 랜덤으로 추가 (같은 행에서 이웃끼리 붙지 않게)
  for (const line of grid) {
    for (let g = 0; g < gaps; g++) {
      if (line[g] || line[g - 1] || line[g + 1]) continue;
      if (rng() < EXTRA_P) line[g] = true;
    }
  }

  // 3) 전체가 너무 적으면 채운다
  let total = grid.flat().filter(Boolean).length;
  for (let guard = 0; total < MIN_RUNGS && guard < 300; guard++) {
    const line = grid[Math.floor(rng() * ROWS)];
    const g = Math.floor(rng() * gaps);
    if (line[g] || line[g - 1] || line[g + 1]) continue;
    line[g] = true;
    total++;
  }

  return grid;
}

/** start 열에서 출발해 사다리를 끝까지 탄 뒤 도착하는 열 */
export function walk(grid: Grid, start: number): number {
  let pos = start;
  for (const line of grid) {
    if (line[pos - 1]) pos -= 1;
    else if (line[pos]) pos += 1;
  }
  return pos;
}

/** 고정점이 없는 순열(완전순열) */
export function derange(n: number, rng: Rng = Math.random): number[] {
  const base = [...Array(n).keys()];
  for (let i = 0; i < 400; i++) {
    const a = shuffle(base, rng);
    if (a.every((v, idx) => v !== idx)) return a;
  }
  // 순환 이동은 n >= 2 에서 언제나 완전순열이다
  return base.map((_, i) => (i + 1) % n);
}

export function draw(names: string[], rng: Rng = Math.random): Draw {
  const n = names.length;
  const grid = createGrid(n, rng);
  const endOf = names.map((_, i) => walk(grid, i));
  const target = derange(n, rng);

  // 사다리 도착 지점에 "완전순열이 지정한 사람"을 역으로 배치한다.
  // 그래서 사다리가 어떻게 꼬이든 참가자 i의 결과는 항상 names[target[i]] 이다.
  const slotNames: string[] = Array(n).fill('');
  endOf.forEach((slot, i) => {
    slotNames[slot] = names[target[i]];
  });

  return { grid, endOf, slotNames };
}
