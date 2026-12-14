import type { Dispatch } from 'react';
import type { Action, State } from '../model/reducer';
import { openSlots } from '../model/reducer';
import { colPct, headPoint, LADDER_H, rungRects, segmentsFor, segStyle } from '../model/path';
import { colorOf } from './palette';
import { useTrace } from './useTrace';
import { ArrowMark, GiftMark } from './icons';

type Props = { state: State; dispatch: Dispatch<Action> };

export function LadderBoard({ state, dispatch }: Props) {
  const { names, result, revealed, last } = state;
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
              {names.map((name, i) => (
                <button
                  key={i}
                  type="button"
                  disabled={busy || revealed[i]}
                  onClick={() => handlePick(i)}
                  style={{
                    borderColor: colorOf(i),
                    background: revealed[i] ? `${colorOf(i)}2E` : 'rgba(244,239,227,0.04)',
                  }}
                  className="h-[46px] min-w-0 flex-1 truncate rounded-xl border-2 px-1.5 text-[13px] font-bold text-cream disabled:cursor-default"
                >
                  {name}
                </button>
              ))}
            </div>

            <div className="relative my-3.5 w-full" style={{ height: LADDER_H }}>
              {names.map((_, i) => (
                <div
                  key={`col-${i}`}
                  className="absolute top-0 w-[3px] rounded-sm bg-cream/15"
                  style={{ left: `calc(${colPct(n, i)}% - 1.5px)`, height: LADDER_H }}
                />
              ))}

              {rungRects(result.grid, n).map((r, i) => (
                <div
                  key={`rung-${i}`}
                  className="absolute h-[3px] rounded-sm bg-cream/15"
                  style={{ left: `${r.left}%`, width: `${r.width}%`, top: r.top }}
                />
              ))}

              {names.map((_, player) => {
                if (!revealed[player] || frame?.player === player) return null;
                const segs = segmentsFor(result.grid, n, player);
                return segs.map((seg, i) => (
                  <div
                    key={`done-${player}-${i}`}
                    className="absolute rounded-[3px]"
                    style={{
                      ...segStyle(seg, 1, n),
                      background: colorOf(player),
                      opacity: player === last ? 0.78 : 0.28,
                    }}
                  />
                ));
              })}

              {frame && <ActiveTrace frame={frame} grid={result.grid} n={n} />}
            </div>

            <div className="flex gap-1.5">
              {result.slotNames.map((name, j) => (
                <div
                  key={`slot-${j}`}
                  className={[
                    'flex h-[60px] min-w-0 flex-1 items-center justify-center rounded-xl border-2 px-1.5',
                    slotOpen[j]
                      ? 'border-solid border-gold/55 bg-gold/10'
                      : 'border-dashed border-cream/20 bg-cream/3 text-sage-dim',
                  ].join(' ')}
                >
                  {slotOpen[j] ? (
                    <span className="truncate text-[13px] font-bold text-cream">{name}</span>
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
          <span className="text-[15px] font-bold" style={{ color: colorOf(last) }}>
            {names[last]}
          </span>
          <span className="text-gold">
            <ArrowMark />
          </span>
          <span className="text-[15px] font-bold text-cream">
            {result.slotNames[result.endOf[last]]}
          </span>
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
            {names.map((name, i) => (
              <div key={`sum-${i}`} className="flex min-w-0 flex-[1_1_200px] items-center gap-2">
                <span
                  aria-hidden="true"
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ background: colorOf(i) }}
                />
                <span className="truncate text-sm font-bold text-cream">{name}</span>
                <span className="text-sage-dim">
                  <ArrowMark width={16} />
                </span>
                <span className="truncate text-sm text-cream/85">
                  {result.slotNames[result.endOf[i]]}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ActiveTrace({
  frame,
  grid,
  n,
}: {
  frame: { player: number; idx: number; t: number };
  grid: boolean[][];
  n: number;
}) {
  const segs = segmentsFor(grid, n, frame.player);
  const upto = Math.min(frame.idx, segs.length - 1);
  const color = colorOf(frame.player);
  const head = headPoint(segs[upto], frame.t, n);

  return (
    <>
      {segs.slice(0, upto + 1).map((seg, i) => (
        <div
          key={`live-${i}`}
          className="absolute rounded-[3px]"
          style={{ ...segStyle(seg, i === upto ? frame.t : 1, n), background: color }}
        />
      ))}
      <div
        aria-hidden="true"
        className="absolute size-[18px] rounded-full shadow-[0_0_0_5px_rgba(244,239,227,0.12)]"
        style={{ left: `calc(${head.pct}% - 9px)`, top: head.top - 9, background: color }}
      />
    </>
  );
}
