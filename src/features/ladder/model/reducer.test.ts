import { expect, it } from 'vitest';
import { ANIMAL_NAMES } from './animals';
import { initialState, labelOf, reducer, type State } from './reducer';

it('동물은 참가자끼리 겹치지 않고, 이름이 비면 동물 이름을 쓴다', () => {
  let s: State = initialState;
  expect(s.animals).toEqual([0, 1, 2]);
  s = reducer(s, { type: 'nextAnimal', index: 0 }); // 1,2 는 쓰는 중 → 3
  expect(s.animals[0]).toBe(3);
  s = reducer(s, { type: 'addPlayer' }); // 0 이 비었다
  expect(s.animals).toEqual([3, 1, 2, 0]);
  s = reducer(s, { type: 'removePlayer', index: 1 });
  expect(s.animals).toEqual([3, 2, 0]);
  s = reducer(s, { type: 'setName', index: 1, value: '희진' });
  expect([0, 1, 2].map((i) => labelOf(s, i))).toEqual([ANIMAL_NAMES[3], '희진', ANIMAL_NAMES[0]]);
  for (let i = 0; i < ANIMAL_NAMES.length; i++) s = reducer(s, { type: 'nextAnimal', index: 0 });
  expect(new Set(s.animals).size).toBe(3);
});
