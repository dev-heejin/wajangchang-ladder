import { describe, expect, it } from 'vitest';
import { createGrid, draw, ends, MIN_TOUCH, ROWS, touches, trace } from './ladder';

const sizes = [3, 4, 5, 6, 7, 8];
const names = (n: number) => Array.from({ length: n }, (_, i) => `P${i}`);

describe('추첨 불변식', () => {
  it.each(sizes)('%i명: 자기 자신은 절대 나오지 않는다', (n) => {
    for (let t = 0; t < 2000; t++) {
      const { endOf, slotNames } = draw(names(n));
      names(n).forEach((nm, i) => {
        expect(slotNames[endOf[i]]).not.toBe(nm);
      });
    }
  });

  it.each(sizes)('%i명: 결과는 전단사(모든 사람이 정확히 한 번씩 뽑힌다)', (n) => {
    for (let t = 0; t < 500; t++) {
      const { endOf, slotNames } = draw(names(n));
      expect(new Set(endOf).size).toBe(n);
      expect(new Set(slotNames).size).toBe(n);
    }
  });
});

describe('사다리 모양', () => {
  it.each(sizes)(`%i명: 모든 세로줄이 가로줄에 ${MIN_TOUCH}번 이상 닿는다`, (n) => {
    for (let t = 0; t < 500; t++) {
      const grid = createGrid(n);
      for (let col = 0; col < n; col++)
        expect(touches(grid, col)).toBeGreaterThanOrEqual(MIN_TOUCH);
    }
  });

  it.each(sizes)('%i명: 끝점을 공유하는 가로줄이 없다', (n) => {
    for (let t = 0; t < 500; t++) {
      const keys = createGrid(n)
        .flatMap(ends)
        .map((e) => `${e.col}:${e.row}`);
      expect(new Set(keys).size).toBe(keys.length);
    }
  });

  it.each(sizes)('%i명: 같은 간격의 가로줄은 교차하지 않는다', (n) => {
    for (let t = 0; t < 500; t++) {
      const grid = createGrid(n);
      for (const a of grid) {
        for (const b of grid) {
          if (a === b || a.gap !== b.gap) continue;
          expect(Math.sign(a.row - b.row)).toBe(Math.sign(a.row + a.slope - b.row - b.slope));
        }
      }
    }
  });

  it.each(sizes)('%i명: 모든 끝점은 0..ROWS-1 행 안에 있고, 대각선도 생긴다', (n) => {
    let diagonals = 0;
    for (let t = 0; t < 500; t++) {
      for (const r of createGrid(n)) {
        if (r.slope !== 0) diagonals++;
        for (const e of ends(r)) {
          expect(e.row).toBeGreaterThanOrEqual(0);
          expect(e.row).toBeLessThan(ROWS);
        }
      }
    }
    expect(diagonals).toBeGreaterThan(0);
  });

  it.each(sizes)('%i명: 모든 경로가 가로줄을 최소 한 번 타고 순환 없이 끝난다', (n) => {
    for (let t = 0; t < 500; t++) {
      const grid = createGrid(n);
      for (let col = 0; col < n; col++) expect(trace(grid, col).length).toBeGreaterThanOrEqual(2);
    }
  });
});
