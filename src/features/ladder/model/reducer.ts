import { ANIMAL_NAMES } from './animals';
import { draw, type Draw } from './ladder';

export const MIN_PLAYERS = 3;
export const MAX_PLAYERS = 8;

export type State = {
  screen: 'setup' | 'ladder';
  /** 비워 두면 동물 이름을 쓴다 */
  names: string[];
  /** 참가자별 동물 번호 (ANIMAL_NAMES 인덱스). 서로 겹치지 않는다 */
  animals: number[];
  result: Draw | null;
  revealed: boolean[];
  /** 방금 공개된 참가자 */
  last: number | null;
  error: string;
};

export type Action =
  | { type: 'setName'; index: number; value: string }
  | { type: 'nextAnimal'; index: number }
  | { type: 'addPlayer' }
  | { type: 'removePlayer'; index: number }
  | { type: 'start' }
  | { type: 'reveal'; index: number }
  | { type: 'revealAll' }
  | { type: 'reshuffle' }
  | { type: 'backToSetup' };

export const initialState: State = {
  screen: 'setup',
  names: Array(MIN_PLAYERS).fill(''),
  animals: [...Array(MIN_PLAYERS).keys()],
  result: null,
  revealed: [],
  last: null,
  error: '',
};

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'setName': {
      const names = state.names.map((v, i) => (i === action.index ? action.value : v));
      return { ...state, names, error: '' };
    }
    case 'nextAnimal': {
      const animals = [...state.animals];
      animals[action.index] = nextFree(animals, action.index);
      return { ...state, animals };
    }
    case 'addPlayer': {
      if (state.names.length >= MAX_PLAYERS) return state;
      const animals = [...state.animals, -1];
      animals[animals.length - 1] = nextFree(animals, animals.length - 1);
      return { ...state, names: [...state.names, ''], animals, error: '' };
    }
    case 'removePlayer': {
      if (state.names.length <= MIN_PLAYERS) return state;
      const drop = (_: unknown, i: number) => i !== action.index;
      return {
        ...state,
        names: state.names.filter(drop),
        animals: state.animals.filter(drop),
        error: '',
      };
    }
    case 'start': {
      const names = state.names.map((v) => v.trim());
      if (names.length < MIN_PLAYERS) {
        return { ...state, error: `참가자는 ${MIN_PLAYERS}명 이상이어야 합니다.` };
      }
      return {
        ...state,
        screen: 'ladder',
        names,
        result: draw(names.length),
        revealed: names.map(() => false),
        last: null,
        error: '',
      };
    }
    case 'reveal': {
      const revealed = state.revealed.map((v, i) => v || i === action.index);
      return { ...state, revealed, last: action.index };
    }
    case 'revealAll':
      return { ...state, revealed: state.names.map(() => true), last: null };
    case 'reshuffle':
      return {
        ...state,
        result: draw(state.names.length),
        revealed: state.names.map(() => false),
        last: null,
      };
    case 'backToSetup':
      return { ...state, screen: 'setup', last: null, error: '' };
    default:
      return state;
  }
}

/** index 참가자가 쓸 다음 동물: 지금 것의 다음부터 돌며 다른 참가자가 안 쓰는 첫 번째 */
function nextFree(animals: number[], index: number): number {
  const used = new Set(animals.filter((_, i) => i !== index));
  let a = animals[index];
  do a = (a + 1) % ANIMAL_NAMES.length;
  while (used.has(a));
  return a;
}

/** 참가자 i 의 표시 이름 */
export const labelOf = (state: State, i: number) =>
  state.names[i] || ANIMAL_NAMES[state.animals[i]];

/** 슬롯 j가 공개되었는지 */
export function openSlots(state: State): boolean[] {
  const open = state.names.map(() => false);
  if (!state.result) return open;
  state.revealed.forEach((isOpen, i) => {
    if (isOpen) open[state.result!.endOf[i]] = true;
  });
  return open;
}
