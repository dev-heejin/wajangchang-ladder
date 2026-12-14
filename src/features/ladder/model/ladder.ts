/**
 * 사다리 추첨 로직 (UI 의존 없음).
 *
 * 핵심 불변식 두 가지가 서로 독립이다.
 *  1. 모든 세로줄은 최소 MIN_TOUCH 개의 가로줄에 닿는다 → 사다리 생성이 책임진다
 *  2. 누구도 자기 자신을 뽑지 않는다                   → 완전순열 + 슬롯 역배치가 책임진다
 * 2번은 사다리 모양과 무관하게 성립한다.
 *
 * 가로줄은 수평(slope 0)이거나 한 칸 기울어진 대각선(slope ±1)이다.
 * 대각선은 아래쪽 끝에서 만나도 탄다(그때는 위로 올라간다). 끝점을 공유하는 가로줄만
 * 없으면 "거꾸로 타기"가 항상 한 가지로 정해지므로 걷기는 사다리 모양과 무관하게
 * 전단사다. 같은 간격 안에서 교차하지 않는 규칙은 모양을 읽기 쉽게 하려는 것이다.
 */

export type Rng = () => number;

/** gap 번째 간격의 가로줄. 왼쪽 끝은 row, 오른쪽 끝은 row + slope 행에 있다. */
export type Rung = { gap: number; row: number; slope: -1 | 0 | 1 };
export type Grid = Rung[];
export type End = { col: number; row: number };

export type Draw = {
  grid: Grid;
  /** 참가자 i가 사다리를 타고 도착하는 슬롯 번호 */
  endOf: number[];
  /** 슬롯 j에 놓인 참가자 번호 */
  slotPlayer: number[];
};

/** 가로줄 끝점이 놓일 수 있는 행 수 */
export const ROWS = 15;
/** 세로줄마다 닿아야 하는 최소 가로줄 수 */
export const MIN_TOUCH = 5;
const EXTRA_P = 0.5;
/** 수평 2 : 대각선 2 */
const SLOPES: Rung['slope'][] = [-1, 0, 0, 1];

export const ends = (r: Rung): [End, End] => [
  { col: r.gap, row: r.row },
  { col: r.gap + 1, row: r.row + r.slope },
];
const sameEnd = (a: End, b: End) => a.col === b.col && a.row === b.row;

function shuffle<T>(src: readonly T[], rng: Rng): T[] {
  const a = [...src];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function canPlace(grid: Grid, c: Rung): boolean {
  const [l, r] = ends(c);
  if (l.row < 0 || r.row < 0 || l.row >= ROWS || r.row >= ROWS) return false;
  return grid.every((o) => {
    const [ol, or] = ends(o);
    if (sameEnd(ol, l) || sameEnd(or, r) || sameEnd(or, l) || sameEnd(ol, r)) return false;
    // 같은 간격: 왼쪽 끝 순서와 오른쪽 끝 순서가 같아야 교차하지 않는다
    return o.gap !== c.gap || Math.sign(ol.row - l.row) === Math.sign(or.row - r.row);
  });
}

export const touches = (grid: Grid, col: number) =>
  grid.filter((r) => r.gap === col || r.gap + 1 === col).length;

export function createGrid(n: number, rng: Rng = Math.random): Grid {
  // 1단계에서 한 간격이 세로줄의 끝점을 거의 다 써 버리면 옆 간격이 못 채우는 경우가
  // 드물게(0.2% 정도) 있다. 사다리 생성은 싸므로 조건을 만족할 때까지 다시 만든다.
  for (let attempt = 0; attempt < 50; attempt++) {
    const grid = tryGrid(n, rng);
    if (Array.from({ length: n }, (_, c) => touches(grid, c)).every((t) => t >= MIN_TOUCH))
      return grid;
  }
  throw new Error('사다리를 만들지 못했습니다');
}

function tryGrid(n: number, rng: Rng): Grid {
  const gaps = n - 1;
  const grid: Grid = [];
  const pick = <T>(a: T[]) => a[Math.floor(rng() * a.length)];

  // 1) 랜덤으로 깐다
  for (let row = 0; row < ROWS; row++) {
    for (let gap = 0; gap < gaps; gap++) {
      const c = { gap, row, slope: pick(SLOPES) };
      if (rng() < EXTRA_P && canPlace(grid, c)) grid.push(c);
    }
  }

  // 2) 덜 닿은 세로줄이 없어질 때까지, 놓을 수 있는 자리 중 하나를 골라 채운다
  for (let col = 0; col < n;) {
    if (touches(grid, col) >= MIN_TOUCH) {
      col++;
      continue;
    }
    const cands: Rung[] = [];
    for (const gap of [col - 1, col]) {
      if (gap < 0 || gap >= gaps) continue;
      for (let row = 0; row < ROWS; row++) {
        for (const slope of [-1, 0, 1] as const) {
          const c = { gap, row, slope };
          if (canPlace(grid, c)) cands.push(c);
        }
      }
    }
    if (!cands.length) break; // createGrid 가 다시 시도한다
    grid.push(pick(cands));
  }

  return grid;
}

/**
 * start 열 꼭대기에서 출발해 밟는 끝점을 순서대로.
 * [내려와서 만난 끝, 가로줄 건너편 끝, 내려와서 만난 끝, ...] 이고 마지막 원소의 col 이 도착 열이다.
 */
export function trace(grid: Grid, start: number): End[] {
  const path: End[] = [];
  let at: End = { col: start, row: -1 };
  for (let guard = 0; guard < 1000; guard++) {
    let hit: [End, End] | undefined;
    for (const r of grid) {
      const [a, b] = ends(r);
      for (const [me, other] of [
        [a, b],
        [b, a],
      ]) {
        if (me.col === at.col && me.row > at.row && (!hit || me.row < hit[0].row)) {
          hit = [me, other];
        }
      }
    }
    if (!hit) return path;
    path.push(...hit);
    at = hit[1];
  }
  throw new Error('사다리 경로가 순환합니다'); // 끝점이 유일하면 도달 불가. 버그 방어용.
}

/** start 열에서 출발해 사다리를 끝까지 탄 뒤 도착하는 열 */
export const walk = (grid: Grid, start: number) => trace(grid, start).at(-1)?.col ?? start;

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

export function draw(n: number, rng: Rng = Math.random): Draw {
  const grid = createGrid(n, rng);
  const endOf = Array.from({ length: n }, (_, i) => walk(grid, i));
  const target = derange(n, rng);

  // 사다리 도착 지점에 "완전순열이 지정한 사람"을 역으로 배치한다.
  // 그래서 사다리가 어떻게 꼬이든 참가자 i의 결과는 항상 target[i] 이다.
  const slotPlayer: number[] = Array(n).fill(-1);
  endOf.forEach((slot, i) => {
    slotPlayer[slot] = target[i];
  });

  return { grid, endOf, slotPlayer };
}
