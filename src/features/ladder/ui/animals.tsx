import type { ReactNode } from 'react';
import { ANIMAL_NAMES } from '../model/animals';

/** 8가지 동물 일러스트. 인덱스는 ANIMAL_NAMES 와 같다. */

const INK = '#2b2420';
const BLUSH = '#f29a9a';

/** 눈 둘 + 볼. 모든 얼굴이 같은 위치에 둔다 */
function Eyes({ y = 34, dx = 8 }: { y?: number; dx?: number }) {
  return (
    <>
      <circle cx={32 - dx} cy={y} r="3" fill={INK} />
      <circle cx={32 + dx} cy={y} r="3" fill={INK} />
      <circle cx={33 - dx} cy={y - 1} r="1" fill="#fff" />
      <circle cx={33 + dx} cy={y - 1} r="1" fill="#fff" />
      <ellipse cx="17" cy={y + 8} rx="4" ry="2.5" fill={BLUSH} opacity="0.55" />
      <ellipse cx="47" cy={y + 8} rx="4" ry="2.5" fill={BLUSH} opacity="0.55" />
    </>
  );
}

const Smile = ({ y = 44 }: { y?: number }) => (
  <path d={`M28 ${y} q4 3 8 0`} stroke={INK} strokeWidth="1.6" strokeLinecap="round" fill="none" />
);

const FACES: ReactNode[] = [
  // 순록
  <>
    <path
      d="M20 22 L14 8 M20 22 L10 16 M20 22 L16 14 M44 22 L50 8 M44 22 L54 16 M44 22 L48 14"
      stroke="#8a5a3b"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <ellipse cx="14" cy="30" rx="6" ry="4" fill="#b5805a" />
    <ellipse cx="50" cy="30" rx="6" ry="4" fill="#b5805a" />
    <ellipse cx="32" cy="38" rx="18" ry="16" fill="#b5805a" />
    <ellipse cx="32" cy="45" rx="10" ry="7" fill="#d6a97f" />
    <Eyes />
    <circle cx="32" cy="45" r="4" fill="#e04848" />
  </>,
  // 펭귄
  <>
    <ellipse cx="32" cy="36" rx="19" ry="22" fill="#4a5068" />
    <ellipse cx="32" cy="39" rx="13" ry="15" fill="#f4efe3" />
    <Eyes y={33} dx={7} />
    <path d="M26 41 L38 41 L32 48 Z" fill="#f2a53b" />
    <path d="M18 16 q14 -14 28 0 l-2 -8 q-12 -8 -24 0 z" fill="#c0392b" />
    <circle cx="44" cy="8" r="3.5" fill="#f4efe3" />
  </>,
  // 북극곰
  <>
    <circle cx="17" cy="22" r="6" fill="#f4efe3" />
    <circle cx="47" cy="22" r="6" fill="#f4efe3" />
    <circle cx="17" cy="22" r="3" fill="#e5d6d6" />
    <circle cx="47" cy="22" r="3" fill="#e5d6d6" />
    <circle cx="32" cy="37" r="18" fill="#f4efe3" />
    <ellipse cx="32" cy="45" rx="9" ry="7" fill="#fff" />
    <Eyes />
    <ellipse cx="32" cy="43" rx="4" ry="3" fill={INK} />
    <Smile y={47} />
  </>,
  // 여우
  <>
    <path d="M13 32 L16 9 L30 22 Z" fill="#e8853a" />
    <path d="M51 32 L48 9 L34 22 Z" fill="#e8853a" />
    <path d="M16 28 L18 15 L26 23 Z" fill="#f7d7c2" />
    <path d="M48 28 L46 15 L38 23 Z" fill="#f7d7c2" />
    <path d="M14 34 q18 -20 36 0 q-2 20 -18 22 q-16 -2 -18 -22 z" fill="#e8853a" />
    <path d="M22 44 q10 -8 20 0 q-4 12 -10 12 q-6 0 -10 -12 z" fill="#fbe9d6" />
    <Eyes y={36} />
    <ellipse cx="32" cy="46" rx="3.5" ry="2.5" fill={INK} />
  </>,
  // 토끼
  <>
    <ellipse cx="24" cy="16" rx="5.5" ry="14" fill="#f4efe3" />
    <ellipse cx="40" cy="16" rx="5.5" ry="14" fill="#f4efe3" />
    <ellipse cx="24" cy="17" rx="2.5" ry="9" fill="#f5b7c4" />
    <ellipse cx="40" cy="17" rx="2.5" ry="9" fill="#f5b7c4" />
    <circle cx="32" cy="40" r="16" fill="#f4efe3" />
    <Eyes y={38} dx={7} />
    <path d="M29.5 44 L34.5 44 L32 47 Z" fill="#e88aa0" />
    <path
      d="M32 47 v3 M29 50 q3 2 6 0"
      stroke={INK}
      strokeWidth="1.4"
      strokeLinecap="round"
      fill="none"
    />
  </>,
  // 고양이
  <>
    <path d="M15 30 L16 10 L30 22 Z" fill="#b9c2d1" />
    <path d="M49 30 L48 10 L34 22 Z" fill="#b9c2d1" />
    <path d="M19 26 L19.5 15 L27 22 Z" fill="#f5b7c4" />
    <path d="M45 26 L44.5 15 L37 22 Z" fill="#f5b7c4" />
    <circle cx="32" cy="38" r="17" fill="#b9c2d1" />
    <Eyes y={36} />
    <path d="M29.5 43 L34.5 43 L32 46 Z" fill="#e88aa0" />
    <path
      d="M32 46 v2 M28 49 q4 2.5 8 0 M8 40 L22 42 M8 46 L22 45 M56 40 L42 42 M56 46 L42 45"
      stroke={INK}
      strokeWidth="1.4"
      strokeLinecap="round"
      fill="none"
    />
  </>,
  // 부엉이
  <>
    <path d="M16 22 L14 8 L26 18 Z" fill="#8a6a4f" />
    <path d="M48 22 L50 8 L38 18 Z" fill="#8a6a4f" />
    <ellipse cx="32" cy="36" rx="18" ry="20" fill="#8a6a4f" />
    <ellipse cx="32" cy="46" rx="10" ry="9" fill="#c7a888" />
    <circle cx="23" cy="32" r="7.5" fill="#f4efe3" />
    <circle cx="41" cy="32" r="7.5" fill="#f4efe3" />
    <circle cx="23" cy="32" r="3.5" fill={INK} />
    <circle cx="41" cy="32" r="3.5" fill={INK} />
    <circle cx="24" cy="31" r="1.2" fill="#fff" />
    <circle cx="42" cy="31" r="1.2" fill="#fff" />
    <path d="M29 39 L35 39 L32 44 Z" fill="#f2a53b" />
  </>,
  // 강아지
  <>
    <ellipse cx="14" cy="36" rx="6" ry="12" fill="#9c6b3f" />
    <ellipse cx="50" cy="36" rx="6" ry="12" fill="#9c6b3f" />
    <circle cx="32" cy="38" r="17" fill="#d9b382" />
    <circle cx="40" cy="33" r="6" fill="#9c6b3f" />
    <ellipse cx="32" cy="46" rx="9" ry="7" fill="#f3e3c8" />
    <Eyes y={34} />
    <ellipse cx="32" cy="44" rx="4" ry="3" fill={INK} />
    <path
      d="M32 47 v2 M28 49 q4 3 8 0"
      stroke={INK}
      strokeWidth="1.6"
      strokeLinecap="round"
      fill="none"
    />
  </>,
];

export function Animal({ id, size = 28 }: { id: number; size?: number }) {
  return (
    <svg
      role="img"
      aria-label={ANIMAL_NAMES[id]}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className="shrink-0"
    >
      {FACES[id]}
    </svg>
  );
}
