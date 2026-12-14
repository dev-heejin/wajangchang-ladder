import { useCallback, useEffect, useRef, useState } from 'react';
import type { Seg } from '../model/path';

export type Frame = { player: number; idx: number; t: number };

const H_DURATION = 280;
const V_MS_PER_PX = 7.5;
const V_MIN = 120;

/**
 * 경로를 구간 단위로 실시간 트레이싱한다.
 *
 * frame 을 state 로 두어 매 프레임 리렌더하지만, 이 화면의 노드 수에서는
 * 측정 가능한 비용이 아니다. 프로파일러에 실제로 잡히면 그때 frame 을 ref 로
 * 내리고 선 엘리먼트 style 에 직접 쓰면 된다.
 */
export function useTrace(onDone: (player: number) => void) {
  const [frame, setFrame] = useState<Frame | null>(null);
  const raf = useRef(0);
  const done = useRef(onDone);
  done.current = onDone;

  const stop = useCallback(() => {
    cancelAnimationFrame(raf.current);
    setFrame(null);
  }, []);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const start = useCallback((player: number, segs: Seg[]) => {
    const durations = segs.map((s) =>
      s.kind === 'h' ? H_DURATION : Math.max(V_MIN, (s.y2 - s.y1) * V_MS_PER_PX),
    );
    const total = durations.reduce((a, b) => a + b, 0);
    const t0 = performance.now();

    cancelAnimationFrame(raf.current);

    const step = (now: number) => {
      const elapsed = now - t0;
      if (elapsed >= total) {
        setFrame(null);
        done.current(player);
        return;
      }
      let acc = 0;
      let idx = 0;
      let t = 0;
      for (let i = 0; i < durations.length; i++) {
        if (elapsed < acc + durations[i]) {
          idx = i;
          t = (elapsed - acc) / durations[i];
          break;
        }
        acc += durations[i];
      }
      setFrame({ player, idx, t });
      raf.current = requestAnimationFrame(step);
    };

    raf.current = requestAnimationFrame(step);
  }, []);

  return { frame, start, stop };
}
