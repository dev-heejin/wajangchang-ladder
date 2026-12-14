import { expect, it } from 'vitest';
import { CHARACTER_NAMES } from './characters';
import { initialState, labelOf, reducer, type State } from './reducer';

it('캐릭터는 참가자끼리 겹치지 않고, 이름이 비면 캐릭터 이름을 쓴다', () => {
  let s: State = initialState;
  expect(s.characters).toEqual([0, 1, 2]);
  s = reducer(s, { type: 'setCharacter', index: 0, id: 1 }); // 2번 참가자가 쓰는 중 → 무시
  expect(s.characters).toEqual([0, 1, 2]);
  s = reducer(s, { type: 'setCharacter', index: 0, id: 5 });
  expect(s.characters).toEqual([5, 1, 2]);
  s = reducer(s, { type: 'setName', index: 1, value: '희진' });
  expect([0, 1, 2].map((i) => labelOf(s, i))).toEqual([
    CHARACTER_NAMES[5],
    '희진',
    CHARACTER_NAMES[2],
  ]);
  expect(reducer(s, { type: 'start' }).screen).toBe('ladder');
});
