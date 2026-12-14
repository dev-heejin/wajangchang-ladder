/** 참가자별 색. 색상만이 아니라 명도도 서로 달라야 구분된다. */
export const PLAYER_COLORS = [
  '#E35D5B',
  '#E8C170',
  '#5FB088',
  '#7FB3E8',
  '#D68BC0',
  '#E0954E',
  '#9FD166',
  '#A897E8',
] as const;

export const colorOf = (i: number) => PLAYER_COLORS[i % PLAYER_COLORS.length];
