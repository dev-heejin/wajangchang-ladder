import type { Dispatch } from 'react';
import type { Action, State } from '../model/reducer';
import { MAX_PLAYERS, MIN_PLAYERS } from '../model/reducer';
import { ANIMAL_NAMES } from '../model/animals';
import { Animal } from './animals';
import { CloseMark } from './icons';

type Props = { state: State; dispatch: Dispatch<Action> };

export function SetupScreen({ state, dispatch }: Props) {
  const canRemove = state.names.length > MIN_PLAYERS;
  const canAdd = state.names.length < MAX_PLAYERS;

  return (
    <>
      <div className="rounded-[18px] border border-gold/20 bg-pine-700 p-5 shadow-[0_18px_40px_rgba(0,0,0,0.28)]">
        <div className="mb-3.5 flex items-center justify-between gap-3">
          <h2 className="text-[17px] font-bold text-cream">참가자</h2>
          <span className="text-[13px] text-sage">
            {state.names.length} / {MAX_PLAYERS}명
          </span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {state.names.map((value, i) => (
            <div
              key={i}
              className="flex min-w-0 flex-[1_1_240px] items-center gap-2.5 rounded-xl border border-cream/15 bg-pine-800 py-1.5 pl-1.5 pr-2.5"
            >
              <button
                type="button"
                aria-label={`참가자 ${i + 1} 동물 바꾸기`}
                onClick={() => dispatch({ type: 'nextAnimal', index: i })}
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-cream/8 hover:bg-cream/15"
              >
                <Animal id={state.animals[i]} size={36} />
              </button>
              <label htmlFor={`player-${i}`} className="sr-only">
                참가자 {i + 1} 이름
              </label>
              <input
                id={`player-${i}`}
                type="text"
                value={value}
                maxLength={10}
                placeholder={`이름 (비우면 ${ANIMAL_NAMES[state.animals[i]]})`}
                onChange={(e) => dispatch({ type: 'setName', index: i, value: e.target.value })}
                className="min-w-0 flex-auto bg-transparent py-1.5 text-[15px] text-cream outline-none placeholder:text-sage-dim"
              />
              {canRemove && (
                <button
                  type="button"
                  aria-label={`참가자 ${i + 1} 삭제`}
                  onClick={() => dispatch({ type: 'removePlayer', index: i })}
                  className="flex size-[30px] shrink-0 items-center justify-center rounded-lg bg-cream/5 text-sage hover:bg-cream/10"
                >
                  <CloseMark />
                </button>
              )}
            </div>
          ))}
        </div>

        {state.error && (
          <p role="alert" className="mt-3 text-[13px] text-alert">
            {state.error}
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            disabled={!canAdd}
            onClick={() => dispatch({ type: 'addPlayer' })}
            className="min-h-12 flex-[1_1_140px] rounded-xl border border-dashed border-cream/30 text-[15px] text-cream/85 disabled:opacity-40"
          >
            참가자 추가
          </button>
          <button
            type="button"
            onClick={() => dispatch({ type: 'start' })}
            className="min-h-12 flex-[2_1_180px] rounded-xl bg-berry text-base font-bold text-white shadow-[0_8px_18px_rgba(0,0,0,0.3)]"
          >
            사다리 만들기
          </button>
        </div>

        <ul className="mt-4 flex list-none flex-col gap-1.5 border-t border-cream/10 pt-3.5 text-[13px] leading-relaxed text-sage">
          <li>결과는 완전순열로 뽑아 본인이 나오지 않습니다</li>
          <li>동물을 누르면 다른 동물로 바뀝니다. 이름은 비워도 됩니다</li>
          <li>참가자를 하나씩 눌러 순서대로 공개합니다</li>
          <li>
            {MIN_PLAYERS}명부터 {MAX_PLAYERS}명까지 참여할 수 있습니다
          </li>
        </ul>
      </div>
      <div aria-hidden="true" className="h-[170px]" />
    </>
  );
}
