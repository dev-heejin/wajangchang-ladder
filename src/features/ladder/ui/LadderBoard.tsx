import type { Dispatch, SVGProps } from 'react';
import type { Grid } from '../model/ladder';
import type { Action, State } from '../model/reducer';
import { labelOf, openSlots } from '../model/reducer';
import { Character } from './characters';
import { colPct, LADDER_H, partial, rungLines, segmentsFor, type Seg } from '../model/path';
import { colorOf } from './palette';
import { useTrace } from './useTrace';
import { ArrowMark, GiftMark } from './icons';

type Props = { state: State; dispatch: Dispatch<Action> };

export function LadderBoard({ state, dispatch }: Props) {
  const { names, characters, result, revealed, last } = state;
  const { frame, start, stop } = useTrace((player) => dispatch({ type: 'reveal', index: player }));

  if (!result) return null;

  const n = names.length;
  const slotOpen = openSlots(state);
  const revealedCount = revealed.filter(Boolean).length;
  const busy = frame !== null;
  const allDone = revealedCount === n;

  const handlePick = (i: number) => {
    if (busy || revealed[i]) return;
    start(i, segmentsFor(result.grid, n, i));
  };

  const reset = (action: Action) => {
    stop();
    dispatch(action);
  };

  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between gap-3">
        <p className="text-[13px] text-sage">이름을 누르면 사다리를 타고 내려가요</p>
        <span className="whitespace-nowrap text-[13px] font-bold text-gold">
          {revealedCount} / {n}명 공개
        </span>
      </div>

      <div className="rounded-[18px] border border-gold/20 bg-pine-700 p-4 shadow-[0_18px_40px_rgba(0,0,0,0.28)]">
        <div className="overflow-x-auto overflow-y-hidden">
          <div className="relative" style={{ minWidth: n * 64 }}>
            <div className="flex gap-1.5">
              {names.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  disabled={busy || revealed[i]}
                  onClick={() => handlePick(i)}
                  style={{
                    borderColor: colorOf(i),
                    background: revealed[i] ? `${colorOf(i)}2E` : 'rgba(244,239,227,0.04)',
                  }}
                  className="flex h-[58px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl border-2 px-1 text-[12px] font-bold text-cream disabled:cursor-default"
                >
                  <Character id={characters[i]} size={26} />
                  <span className="w-full truncate">{labelOf(state, i)}</span>
                </button>
              ))}
            </div>

            <svg className="my-3.5 block w-full" height={LADDER_H} aria-hidden="true">
              {names.map((_, i) => (
                <line
                  key={`col-${i}`}
                  x1={`${colPct(n, i)}%`}
                  x2={`${colPct(n, i)}%`}
                  y1={0}
                  y2={LADDER_H}
                  {...RAIL}
                />
              ))}
              {rungLines(result.grid, n).map((r, i) => (
                <Line key={`rung-${i}`} seg={r} {...RAIL} />
              ))}
              {names.map((_, player) => {
                if (!revealed[player] || frame?.player === player) return null;
                return segmentsFor(result.grid, n, player).map((seg, i) => (
                  <Line
                    key={`done-${player}-${i}`}
                    seg={seg}
                    stroke={colorOf(player)}
                    strokeOpacity={player === last ? 0.78 : 0.28}
                  />
                ));
              })}
              {frame && <ActiveTrace frame={frame} grid={result.grid} n={n} />}
            </svg>

            <div className="flex gap-1.5">
              {result.slotPlayer.map((p, j) => (
                <div
                  key={`slot-${j}`}
                  className={[
                    'flex h-[60px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl border-2 px-1',
                    slotOpen[j]
                      ? 'border-solid border-gold/55 bg-gold/10'
                      : 'border-dashed border-cream/20 bg-cream/3 text-sage-dim',
                  ].join(' ')}
                >
                  {slotOpen[j] ? (
                    <>
                      <Character id={characters[p]} size={24} />
                      <span className="w-full truncate text-center text-[12px] font-bold text-cream">
                        {labelOf(state, p)}
                      </span>
                    </>
                  ) : (
                    <GiftMark />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {last !== null && !busy && (
        <div className="mt-3.5 flex items-center justify-center gap-2.5 rounded-2xl border border-gold/30 bg-gold/10 px-4 py-3">
          <Who state={state} i={last} className="text-[15px]" color={colorOf(last)} />
          <span className="text-gold">
            <ArrowMark />
          </span>
          <Who
            state={state}
            i={result.slotPlayer[result.endOf[last]]}
            className="text-[15px] text-cream"
          />
        </div>
      )}

      <div className="mt-3.5 flex flex-wrap gap-2">
        {!allDone && (
          <button
            type="button"
            onClick={() => reset({ type: 'revealAll' })}
            className="min-h-[46px] flex-[1_1_120px] rounded-xl border border-gold/45 text-sm font-bold text-gold"
          >
            모두 공개
          </button>
        )}
        <button
          type="button"
          onClick={() => reset({ type: 'reshuffle' })}
          className="min-h-[46px] flex-[1_1_120px] rounded-xl border border-cream/20 text-sm text-cream/85"
        >
          다시 섞기
        </button>
        <button
          type="button"
          onClick={() => reset({ type: 'backToSetup' })}
          className="min-h-[46px] flex-[1_1_120px] rounded-xl border border-cream/20 text-sm text-cream/85"
        >
          이름 수정
        </button>
      </div>

      {allDone && (
        <div className="mt-4 rounded-[18px] border border-gold/20 bg-pine-700 p-4">
          <h2 className="mb-3 text-[15px] font-bold text-gold">전체 결과</h2>
          <div className="flex flex-wrap gap-x-5 gap-y-2.5">
            {names.map((_, i) => (
              <div key={`sum-${i}`} className="flex min-w-0 flex-[1_1_200px] items-center gap-2">
                <Who state={state} i={i} className="text-sm" color={colorOf(i)} />
                <span className="text-sage-dim">
                  <ArrowMark width={16} />
                </span>
                <Who
                  state={state}
                  i={result.slotPlayer[result.endOf[i]]}
                  className="text-sm text-cream/85"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/** 캐릭터 + 표시 이름 */
function Who({
  state,
  i,
  className,
  color,
}: {
  state: State;
  i: number;
  className: string;
  color?: string;
}) {
  return (
    <span className={`flex min-w-0 items-center gap-1.5 font-bold ${className}`} style={{ color }}>
      <Character id={state.characters[i]} size={22} />
      <span className="truncate">{labelOf(state, i)}</span>
    </span>
  );
}

const RAIL = { stroke: 'rgba(244,239,227,0.15)', strokeWidth: 5 };

function Line({ seg, ...rest }: { seg: Seg } & SVGProps<SVGLineElement>) {
  return (
    <line
      x1={`${seg.x1}%`}
      y1={seg.y1}
      x2={`${seg.x2}%`}
      y2={seg.y2}
      strokeWidth={6}
      strokeLinecap="round"
      {...rest}
    />
  );
}

function ActiveTrace({
  frame,
  grid,
  n,
}: {
  frame: { player: number; idx: number; t: number };
  grid: Grid;
  n: number;
}) {
  const segs = segmentsFor(grid, n, frame.player);
  const upto = Math.min(frame.idx, segs.length - 1);
  const color = colorOf(frame.player);
  const head = partial(segs[upto], frame.t);

  return (
    <>
      {segs.slice(0, upto + 1).map((seg, i) => (
        <Line key={`live-${i}`} seg={i === upto ? head : seg} stroke={color} />
      ))}
      <circle
        cx={`${head.x2}%`}
        cy={head.y2}
        r={10}
        fill={color}
        stroke="rgba(244,239,227,0.12)"
        strokeWidth={5}
      />
    </>
  );
}
