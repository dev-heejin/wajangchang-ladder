import type { ReactNode } from 'react';
import { CHARACTER_NAMES } from '../model/characters';

/** 8가지 크리스마스 캐릭터 일러스트. 인덱스는 CHARACTER_NAMES 와 같다. */

const INK = '#2b2420';
const RED = '#c0392b';
const GOLD = '#E8C170';
const SNOW = '#f4efe3';

/** 눈 둘 + 볼 */
function Eyes({ cx = 32, y = 34, dx = 8, r = 3, bx = 15 }) {
  return (
    <>
      <circle cx={cx - dx} cy={y} r={r} fill={INK} />
      <circle cx={cx + dx} cy={y} r={r} fill={INK} />
      <circle cx={cx - dx + 1} cy={y - 1} r={r / 3} fill="#fff" />
      <circle cx={cx + dx + 1} cy={y - 1} r={r / 3} fill="#fff" />
      <ellipse cx={cx - bx} cy={y + 7} rx="3.5" ry="2.2" fill="#f29a9a" opacity="0.55" />
      <ellipse cx={cx + bx} cy={y + 7} rx="3.5" ry="2.2" fill="#f29a9a" opacity="0.55" />
    </>
  );
}

const Smile = ({ cx = 32, y = 44, w = 4 }) => (
  <path
    d={`M${cx - w} ${y} q${w} 3 ${w * 2} 0`}
    stroke={INK}
    strokeWidth="1.6"
    strokeLinecap="round"
    fill="none"
  />
);

const FACES: ReactNode[] = [
  // 트리
  <>
    <path d="M32 8 L18 28 H46 Z" fill="#4E9E73" />
    <path d="M32 18 L14 40 H50 Z" fill="#3E8A62" />
    <path d="M32 28 L10 54 H54 Z" fill="#357A55" />
    <rect x="29" y="53" width="6" height="8" rx="1.5" fill="#8a5a3b" />
    <path
      d="M32 2 l1.6 3.4 3.7.5-2.7 2.6.7 3.7L32 10.4l-3.3 1.8.7-3.7-2.7-2.6 3.7-.5z"
      fill={GOLD}
    />
    <circle cx="24" cy="30" r="2.2" fill={RED} />
    <circle cx="40" cy="36" r="2.2" fill={GOLD} />
    <circle cx="20" cy="48" r="2.2" fill="#7FB3E8" />
    <circle cx="44" cy="49" r="2.2" fill={RED} />
    <Eyes y={40} dx={5} r={2.5} bx={11} />
    <Smile y={47} w={3} />
  </>,
  // 루돌프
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
  // 산타
  <>
    <circle cx="32" cy="40" r="16" fill="#f5d1b3" />
    <ellipse cx="32" cy="52" rx="15" ry="9" fill={SNOW} />
    <path d="M14 28 q4 -22 30 -20 q8 2 10 12 l-6 8 z" fill={RED} />
    <rect x="12" y="26" width="40" height="7" rx="3.5" fill={SNOW} />
    <circle cx="52" cy="12" r="4" fill={SNOW} />
    <Eyes y={38} dx={7} bx={13} />
    <circle cx="32" cy="44" r="3" fill="#e88a8a" />
    <path d="M24 48 q8 -4 16 0 q-8 4 -16 0 z" fill={SNOW} />
  </>,
  // 눈사람
  <>
    <circle cx="32" cy="48" r="15" fill={SNOW} />
    <circle cx="32" cy="29" r="13" fill={SNOW} />
    <rect x="22" y="6" width="20" height="14" rx="2" fill={INK} />
    <rect x="16" y="18" width="32" height="4" rx="2" fill={INK} />
    <rect x="22" y="14" width="20" height="3" fill={RED} />
    <Eyes y={27} dx={5} r={2.5} bx={10} />
    <path d="M32 30 L44 33 L32 35 Z" fill="#f2a53b" />
    <path d="M18 41 q14 6 28 0 l1 4 q-15 7 -30 0 z" fill={RED} />
    <circle cx="32" cy="48" r="2" fill={INK} />
    <circle cx="32" cy="55" r="2" fill={INK} />
  </>,
  // 선물
  <>
    <rect x="12" y="28" width="40" height="30" rx="4" fill={RED} />
    <rect x="10" y="21" width="44" height="11" rx="3" fill="#a93226" />
    <rect x="29" y="21" width="6" height="37" fill={GOLD} />
    <rect x="10" y="25" width="44" height="4" fill={GOLD} />
    <ellipse cx="24" cy="14" rx="7" ry="5" fill={GOLD} />
    <ellipse cx="40" cy="14" rx="7" ry="5" fill={GOLD} />
    <circle cx="32" cy="16" r="3.5" fill="#d1a94f" />
    <Eyes y={42} dx={8} bx={16} />
    <Smile y={49} />
  </>,
  // 양말
  <>
    <path d="M22 10 h20 v24 q0 5 5 7 l5 3 q5 4 0 9 h-20 q-8 0 -10 -8 z" fill={RED} />
    <rect x="19" y="6" width="26" height="11" rx="4" fill={SNOW} />
    <path d="M24 42 q-2 8 6 10 h20 q2 -6 -4 -8 q-4 -2 -6 -6 z" fill={SNOW} opacity="0.9" />
    <Eyes cx={32} y={26} dx={5} r={2.5} bx={9} />
    <Smile y={33} w={3} />
  </>,
  // 진저쿠키
  <>
    <path
      d="M22 32 L10 38 M42 32 L54 38 M26 48 L20 60 M38 48 L44 60"
      stroke="#b5713d"
      strokeWidth="9"
      strokeLinecap="round"
    />
    <ellipse cx="32" cy="38" rx="11" ry="13" fill="#b5713d" />
    <circle cx="32" cy="18" r="10.5" fill="#b5713d" />
    <circle cx="32" cy="36" r="1.8" fill={SNOW} />
    <circle cx="32" cy="43" r="1.8" fill={SNOW} />
    <path
      d="M11 36 q2 3 4 0 M49 36 q2 3 4 0 M20 58 q2 3 4 0 M40 58 q2 3 4 0"
      stroke={SNOW}
      strokeWidth="1.6"
      strokeLinecap="round"
      fill="none"
    />
    <Eyes y={17} dx={4} r={2} bx={7} />
    <Smile y={22} w={3} />
  </>,
  // 지팡이사탕
  <>
    <path
      d="M24 58 V22 a10 10 0 0 1 20 0 v6"
      stroke={SNOW}
      strokeWidth="10"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M24 58 V22 a10 10 0 0 1 20 0 v6"
      stroke={RED}
      strokeWidth="10"
      strokeLinecap="butt"
      strokeDasharray="5 6"
      fill="none"
    />
    <ellipse cx="17" cy="40" rx="6" ry="4" fill="#4E9E73" />
    <ellipse cx="31" cy="40" rx="6" ry="4" fill="#4E9E73" />
    <circle cx="24" cy="40" r="2.5" fill="#357A55" />
    <Eyes cx={24} y={50} dx={2.5} r={1.8} bx={6} />
  </>,
];

export function Character({ id, size = 28 }: { id: number; size?: number }) {
  return (
    <svg
      role="img"
      aria-label={CHARACTER_NAMES[id]}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className="shrink-0"
    >
      {FACES[id]}
    </svg>
  );
}
