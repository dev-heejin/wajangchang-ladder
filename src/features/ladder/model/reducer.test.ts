import { expect, it } from 'vitest';
import { CHARACTER_NAMES } from './characters';
import { initialState, labelOf, reducer, type State } from './reducer';

it('캐릭터는 참가자끼리 겹치지 않고, 이름이 비면 캐릭터 이름을 쓴다', () => {
  let s: State = initialState;
  expect(s.characters).toEqual([0, 1, 2]);
  s = reducer(s, { type: 'nextCharacter', index: 0 }); // 1,2 는 쓰는 중 → 3
  expect(s.characters[0]).toBe(3);
  s = reducer(s, { type: 'setName', index: 1, value: '희진' });
  expect([0, 1, 2].map((i) => labelOf(s, i))).toEqual([
    CHARACTER_NAMES[3],
    '희진',
    CHARACTER_NAMES[2],
  ]);
  for (let i = 0; i < CHARACTER_NAMES.length; i++)
    s = reducer(s, { type: 'nextCharacter', index: 0 });
  expect(new Set(s.characters).size).toBe(3);
  expect(reducer(s, { type: 'start' }).screen).toBe('ladder');
});
