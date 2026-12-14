export function TreeMark() {
  return (
    <svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2.2 l.9 1.9 2.1.3-1.5 1.5.35 2.1L12 7l-1.85.98.35-2.1L9 4.4l2.1-.3z"
        fill="#E8C170"
      />
      <path d="M12 8.2 L8.6 13.2 H15.4 Z" fill="#4E9E73" />
      <path d="M12 11.6 L7.2 17.6 H16.8 Z" fill="#3E8A62" />
      <path d="M12 15 L5.8 21.2 H18.2 Z" fill="#357A55" />
      <rect x="11" y="20.8" width="2" height="2.4" rx="0.6" fill="#8A5A3B" />
    </svg>
  );
}

export function GiftMark() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none">
      <rect
        x="3.5"
        y="9.5"
        width="17"
        height="11"
        rx="1.6"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M3.5 13.5 H20.5 M12 9.5 V20.5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 9.5 C 9.5 9.5 7.5 8.4 7.5 6.6 C 7.5 5.4 8.4 4.5 9.6 4.5 C 11.2 4.5 12 6.6 12 9.5 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M12 9.5 C 14.5 9.5 16.5 8.4 16.5 6.6 C 16.5 5.4 15.6 4.5 14.4 4.5 C 12.8 4.5 12 6.6 12 9.5 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowMark({ width = 18 }: { width?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={width}
      height={(width * 12) / 18}
      viewBox="0 0 18 12"
      fill="none"
      className="shrink-0"
    >
      <path
        d="M1 6 H16 M11.5 1.5 L16.5 6 L11.5 10.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CloseMark() {
  return (
    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 12 12">
      <path
        d="M1 1 L11 11 M11 1 L1 11"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TreeBand() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 180"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[170px] w-full"
    >
      <polygon points="90,40 72,101 108,101" fill="#124634" />
      <polygon points="90,82 65,130 115,130" fill="#124634" />
      <polygon points="90,113 56,150 124,150" fill="#124634" />
      <polygon points="175,78 163,118 187,118" fill="#0E3A2B" />
      <polygon points="175,105 158,137 192,137" fill="#0E3A2B" />
      <polygon points="175,126 151,150 199,150" fill="#0E3A2B" />
      <polygon points="750,86 739,121 761,121" fill="#0E3A2B" />
      <polygon points="750,110 734,139 766,139" fill="#0E3A2B" />
      <polygon points="750,128 728,150 772,150" fill="#0E3A2B" />
      <polygon points="820,54 805,107 835,107" fill="#124634" />
      <polygon points="820,90 798,133 842,133" fill="#124634" />
      <polygon points="820,117 790,150 850,150" fill="#124634" />
      <polygon points="905,30 887,96 923,96" fill="#0E3A2B" />
      <polygon points="905,76 879,128 931,128" fill="#0E3A2B" />
      <polygon points="905,109 869,150 941,150" fill="#0E3A2B" />
      <path
        d="M0,180 L0,132 C 160,112 280,156 430,134 C 600,109 760,152 1000,122 L1000,180 Z"
        fill="#0E2B22"
      />
    </svg>
  );
}
