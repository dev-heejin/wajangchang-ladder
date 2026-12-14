import { CHARACTER_NAMES } from './characters';
import { draw, type Draw } from './ladder';

export const PLAYERS = 3;

export type State = {
  screen: 'setup' | 'ladder';
  /** 비워 두면 캐릭터 이름을 쓴다 */
  names: string[];
  /** 참가자별 캐릭터 번호 (CHARACTER_NAMES 인덱스). 서로 겹치지 않는다 */
  characters: number[];
  result: Draw | null;
  revealed: boolean[];
  /** 방금 공개된 참가자 */
  last: number | null;
  error: string;
};

export type Action =
  | { type: 'setName'; index: number; value: string }
  | { type: 'setCharacter'; index: number; id: number }
  | { type: 'start' }
  | { type: 'reveal'; index: number }
  | { type: 'revealAll' }
  | { type: 'reshuffle' }
  | { type: 'backToSetup' };

export const initialState: State = {
  screen: 'setup',
  names: Array(PLAYERS).fill(''),
  characters: [...Array(PLAYERS).keys()],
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
    case 'setCharacter': {
      // 다른 참가자가 쓰는 캐릭터는 못 고른다
      if (state.characters.some((c, i) => c === action.id && i !== action.index)) return state;
      const characters = state.characters.map((c, i) => (i === action.index ? action.id : c));
      return { ...state, characters };
    }
    case 'start': {
      const names = state.names.map((v) => v.trim());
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

/** 참가자 i 의 표시 이름 */
export const labelOf = (state: State, i: number) =>
  state.names[i] || CHARACTER_NAMES[state.characters[i]];

/** 슬롯 j가 공개되었는지 */
export function openSlots(state: State): boolean[] {
  const open = state.names.map(() => false);
  if (!state.result) return open;
  state.revealed.forEach((isOpen, i) => {
    if (isOpen) open[state.result!.endOf[i]] = true;
  });
  return open;
}
