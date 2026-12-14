import type { CSSProperties } from 'react';
import type { Grid } from './ladder';

/** 사다리 세로 길이(px). 가로 좌표는 전부 %라서 폭에는 종속되지 않는다. */
export const LADDER_H = 240;

export type Seg = {
  kind: 'v' | 'h';
  /** 시작점(세로줄 중심)의 가로 % 좌표 */
  pct: number;
  top: number;
  h: number;
  /** 가로 구간의 진행 방향 */
  dir: -1 | 0 | 1;
};

export const colPct = (n: number, i: number) => ((i + 0.5) * 100) / n;
const cellPct = (n: number) => 100 / n;
const rowGapOf = (grid: Grid) => LADDER_H / (grid.length + 1);

export type Rung = { left: number; width: number; top: number };

export function rungRects(grid: Grid, n: number): Rung[] {
  const rowGap = rowGapOf(grid);
  const out: Rung[] = [];
  grid.forEach((line, row) => {
    line.forEach((on, gap) => {
      if (!on) return;
      out.push({
        left: colPct(n, gap),
        width: cellPct(n),
        top: Math.round((row + 1) * rowGap) - 1,
      });
    });
  });
  return out;
}

/** 출발 열에서 바닥까지의 경로를 구간 배열로 */
export function segmentsFor(grid: Grid, n: number, start: number): Seg[] {
  const rowGap = rowGapOf(grid);
  const segs: Seg[] = [];
  let pos = start;
  let y = 0;

  grid.forEach((line, row) => {
    const to = line[pos - 1] ? pos - 1 : line[pos] ? pos + 1 : -1;
    if (to < 0) return;
    const yy = Math.round((row + 1) * rowGap);
    segs.push({ kind: 'v', pct: colPct(n, pos), top: y, h: yy - y + 4, dir: 0 });
    segs.push({ kind: 'h', pct: colPct(n, pos), top: yy - 2, h: 4, dir: to > pos ? 1 : -1 });
    pos = to;
    y = yy;
  });

  segs.push({ kind: 'v', pct: colPct(n, pos), top: y, h: LADDER_H - y, dir: 0 });
  return segs;
}

/** 구간을 0~1 비율만큼 그린 스타일 */
export function segStyle(seg: Seg, frac: number, n: number): CSSProperties {
  if (seg.kind === 'v') {
    return {
      left: `calc(${seg.pct}% - 2px)`,
      top: seg.top,
      width: 4,
      height: Math.round(seg.h * frac * 10) / 10,
    };
  }
  const w = cellPct(n) * frac;
  const left = seg.dir > 0 ? seg.pct : seg.pct - w;
  return {
    left: `calc(${left}% - 2px)`,
    top: seg.top,
    width: `calc(${w}% + 4px)`,
    height: 4,
  };
}

/** 선 끝(머리 장식) 위치 */
export function headPoint(seg: Seg, frac: number, n: number) {
  if (seg.kind === 'v') return { pct: seg.pct, top: seg.top + seg.h * frac };
  return { pct: seg.pct + seg.dir * cellPct(n) * frac, top: seg.top + 2 };
}
