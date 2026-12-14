import { useState, type Dispatch } from 'react';
import type { Action, State } from '../model/reducer';
import { CHARACTER_NAMES } from '../model/characters';
import { Character } from './characters';

type Props = { state: State; dispatch: Dispatch<Action> };

export function SetupScreen({ state, dispatch }: Props) {
  /** 캐릭터 고르기 패널이 열린 참가자 */
  const [open, setOpen] = useState<number | null>(null);
  const pick = (index: number, id: number) => {
    dispatch({ type: 'setCharacter', index, id });
    setOpen(null);
  };

  return (
    <>
      <div className="rounded-[18px] border border-gold/20 bg-pine-700 p-5 shadow-[0_18px_40px_rgba(0,0,0,0.28)]">
        <h2 className="mb-3.5 text-[17px] font-bold text-cream">참가자 3명</h2>

        <div className="flex flex-wrap gap-2.5">
          {state.names.map((value, i) => (
            <div
              key={i}
              className="min-w-0 flex-[1_1_240px] rounded-xl border border-cream/15 bg-pine-800 py-1.5 pl-1.5 pr-2.5"
            >
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  aria-label={`참가자 ${i + 1} 캐릭터 바꾸기`}
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-cream/8 hover:bg-cream/15"
                >
                  <Character id={state.characters[i]} size={36} />
                </button>
                <label htmlFor={`player-${i}`} className="sr-only">
                  참가자 {i + 1} 이름
                </label>
                <input
                  id={`player-${i}`}
                  type="text"
                  value={value}
                  maxLength={10}
                  placeholder={`이름 (비우면 ${CHARACTER_NAMES[state.characters[i]]})`}
                  onChange={(e) => dispatch({ type: 'setName', index: i, value: e.target.value })}
                  className="min-w-0 flex-auto bg-transparent py-1.5 text-[15px] text-cream outline-none placeholder:text-sage-dim"
                />
              </div>
              {open === i && (
                <div
                  role="group"
                  aria-label="캐릭터 고르기"
                  className="mt-1.5 flex flex-wrap gap-1.5 border-t border-cream/10 pt-2"
                >
                  {CHARACTER_NAMES.map((name, id) => {
                    const mine = state.characters[i] === id;
                    const taken = !mine && state.characters.includes(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        aria-label={name}
                        aria-pressed={mine}
                        disabled={taken}
                        onClick={() => pick(i, id)}
                        className={`flex size-11 items-center justify-center rounded-full ${mine ? 'bg-gold/25 ring-2 ring-gold' : 'bg-cream/8 hover:bg-cream/15'} disabled:opacity-25`}
                      >
                        <Character id={id} size={34} />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        {state.error && (
          <p role="alert" className="mt-3 text-[13px] text-alert">
            {state.error}
          </p>
        )}

        <div className="mt-4 flex">
          <button
            type="button"
            onClick={() => dispatch({ type: 'start' })}
            className="min-h-12 flex-1 rounded-xl bg-berry text-base font-bold text-white shadow-[0_8px_18px_rgba(0,0,0,0.3)]"
          >
            사다리 만들기
          </button>
        </div>

        <ul className="mt-4 flex list-none flex-col gap-1.5 border-t border-cream/10 pt-3.5 text-[13px] leading-relaxed text-sage">
          <li>결과는 완전순열로 뽑아 본인이 나오지 않습니다</li>
          <li>캐릭터를 누르면 다른 캐릭터로 바꿀 수 있습니다. 이름은 비워도 됩니다</li>
          <li>참가자를 하나씩 눌러 순서대로 공개합니다</li>
        </ul>
      </div>
      <div aria-hidden="true" className="h-[170px]" />
    </>
  );
}
