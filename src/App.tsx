import { useMemo, useReducer } from 'react';
import { initialState, reducer } from './features/ladder/model/reducer';
import { SetupScreen } from './features/ladder/ui/SetupScreen';
import { LadderBoard } from './features/ladder/ui/LadderBoard';
import { TreeBand, TreeMark } from './features/ladder/ui/icons';

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const snow = useMemo(
    () =>
      Array.from({ length: 22 }, () => ({
        left: Math.random() * 98,
        top: Math.random() * 900,
        size: 2 + Math.round(Math.random() * 3),
        opacity: 0.07 + Math.random() * 0.2,
      })),
    [],
  );

  return (
    <div className="relative min-h-screen overflow-hidden bg-pine-900 text-cream">
      {snow.map((s, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="absolute rounded-full bg-cream"
          style={{
            left: `${s.left}%`,
            top: s.top,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
          }}
        />
      ))}

      {state.screen === 'setup' && <TreeBand />}

      <div className="relative mx-auto max-w-[720px] px-4 pb-11 pt-7">
        <header className="mb-5 flex flex-col items-center gap-1.5 text-center">
          <TreeMark />
          <h1 className="text-[clamp(26px,7vw,38px)] font-black leading-tight tracking-tight text-cream">
            2026 와장창마스 사다리타기
          </h1>
        </header>

        {state.screen === 'setup' ? (
          <SetupScreen state={state} dispatch={dispatch} />
        ) : (
          <LadderBoard state={state} dispatch={dispatch} />
        )}
      </div>
    </div>
  );
}
