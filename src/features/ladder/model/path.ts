import { ends, ROWS, trace, type Grid } from './ladder';

/** 사다리 세로 길이(px). 가로 좌표는 전부 %라서 폭에는 종속되지 않는다. */
export const LADDER_H = 320;

/** x 는 컨테이너 폭의 %, y 는 px */
export type Seg = { kind: 'v' | 'h'; x1: number; y1: number; x2: number; y2: number };

export const colPct = (n: number, i: number) => ((i + 0.5) * 100) / n;
const rowY = (row: number) => Math.round(((row + 1) * LADDER_H) / (ROWS + 1));

export function rungLines(grid: Grid, n: number): Seg[] {
  return grid.map((r) => {
    const [a, b] = ends(r);
    return {
      kind: 'h',
      x1: colPct(n, a.col),
      y1: rowY(a.row),
      x2: colPct(n, b.col),
      y2: rowY(b.row),
    };
  });
}

/** 출발 열에서 바닥까지의 경로를 구간 배열로 */
export function segmentsFor(grid: Grid, n: number, start: number): Seg[] {
  const path = trace(grid, start);
  const segs: Seg[] = [];
  let x = colPct(n, start);
  let y = 0;
  for (let i = 0; i < path.length; i += 2) {
    const [me, other] = [path[i], path[i + 1]];
    const [x2, y2] = [colPct(n, other.col), rowY(other.row)];
    segs.push({ kind: 'v', x1: x, y1: y, x2: x, y2: rowY(me.row) });
    segs.push({ kind: 'h', x1: x, y1: rowY(me.row), x2, y2 });
    [x, y] = [x2, y2];
  }
  segs.push({ kind: 'v', x1: x, y1: y, x2: x, y2: LADDER_H });
  return segs;
}

/** 구간을 0~1 비율만큼만 그린 선 */
export const partial = (s: Seg, frac: number): Seg => ({
  ...s,
  x2: s.x1 + (s.x2 - s.x1) * frac,
  y2: s.y1 + (s.y2 - s.y1) * frac,
});
