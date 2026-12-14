import { draw, type Draw } from './ladder';

export const MIN_PLAYERS = 3;
export const MAX_PLAYERS = 8;

export type State = {
  screen: 'setup' | 'ladder';
  names: string[];
  result: Draw | null;
  revealed: boolean[];
  /** 방금 공개된 참가자 */
  last: number | null;
  error: string;
};

export type Action =
  | { type: 'setName'; index: number; value: string }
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
    case 'addPlayer': {
      if (state.names.length >= MAX_PLAYERS) return state;
      return { ...state, names: [...state.names, ''], error: '' };
    }
    case 'removePlayer': {
      if (state.names.length <= MIN_PLAYERS) return state;
      return { ...state, names: state.names.filter((_, i) => i !== action.index), error: '' };
    }
    case 'start': {
      const names = state.names.map((v) => v.trim());
      if (names.length < MIN_PLAYERS) {
        return { ...state, error: `참가자는 ${MIN_PLAYERS}명 이상이어야 합니다.` };
      }
      if (names.some((v) => !v)) {
        return { ...state, error: '모든 참가자의 이름을 입력해 주세요.' };
      }
      return {
        screen: 'ladder',
        names,
        result: draw(names),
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
        result: draw(state.names),
        revealed: state.names.map(() => false),
        last: null,
      };
    case 'backToSetup':
      return { ...state, screen: 'setup', last: null, error: '' };
    default:
      return state;
  }
}

/** 슬롯 j가 공개되었는지 */
export function openSlots(state: State): boolean[] {
  const open = state.names.map(() => false);
  if (!state.result) return open;
  state.revealed.forEach((isOpen, i) => {
    if (isOpen) open[state.result!.endOf[i]] = true;
  });
  return open;
}
