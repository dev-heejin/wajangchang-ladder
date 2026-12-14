import { describe, expect, it } from 'vitest';
import { createGrid, draw, ROWS } from './ladder';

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
  it.each(sizes)('%i명: 모든 세로줄이 가로줄에 최소 한 번 닿는다', (n) => {
    for (let t = 0; t < 500; t++) {
      const grid = createGrid(n);
      for (let col = 0; col < n; col++) {
        const touched = grid.some((line) => line[col - 1] || line[col]);
        expect(touched).toBe(true);
      }
    }
  });

  it.each(sizes)('%i명: 같은 행에서 가로줄이 이웃끼리 붙지 않는다', (n) => {
    for (let t = 0; t < 500; t++) {
      for (const line of createGrid(n)) {
        for (let g = 0; g + 1 < line.length; g++) {
          expect(line[g] && line[g + 1]).toBe(false);
        }
      }
    }
  });

  it.each(sizes)('%i명: 가로줄을 한 번도 안 타는 경로가 없다', (n) => {
    for (let t = 0; t < 500; t++) {
      const grid = createGrid(n);
      for (let col = 0; col < n; col++) {
        expect(movesAtLeastOnce(grid, col)).toBe(true);
      }
    }
  });

  it('행 수는 ROWS 와 같다', () => {
    expect(createGrid(4)).toHaveLength(ROWS);
  });
});

function movesAtLeastOnce(grid: boolean[][], col: number): boolean {
  const pos = col;
  for (const line of grid) {
    if (line[pos - 1]) return true;
    if (line[pos]) return true;
  }
  return false;
}
