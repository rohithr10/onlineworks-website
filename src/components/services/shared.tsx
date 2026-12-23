/** Small illustrated pieces reused across the service visuals. */
export function MiniShop({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="60" cy="101" rx="76" ry="5" fill="#050917" opacity=".25" />
      <path d="M0 14H120V100H0Z" fill="#f4f6fa" />
      <path d="M-4 8H124V16H-4Z" fill="#cfdaec" />
      <rect x="12" y="22" width="96" height="15" rx="4" fill="#101b30" />
      <rect x="34" y="28" width="52" height="3.500" rx="1.700" fill="#fff" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={`M${-3 + i * 18} 42h18v10a9 7 0 0 1 -18 0z`} fill={i % 2 ? "#fff" : "#7fa6d1"} />
      ))}
      <rect x="10" y="66" width="52" height="26" rx="2" fill="#ffd894" />
      <rect x="76" y="62" width="30" height="38" rx="2" fill="#2f4f72" />
      <rect x="80" y="66" width="22" height="34" fill="#ffe6b8" />
    </g>
  );
}

const people = [
  { skin: "#d79a70", hair: "#1b2233", coat: "#7fa6d1" },
  { skin: "#a86d49", hair: "#191a26", coat: "#f1f4f9" },
  { skin: "#e8b48c", hair: "#4a2c22", coat: "#4d7fe8" },
  { skin: "#8a5638", hair: "#141722", coat: "#c56a4d" },
];

export function Bust({ i, r, bg = "#c9d8ea" }: { i: number; r: number; bg?: string }) {
  const p = people[i % 4];
  const k = r / 40;
  return (
    <g transform={`scale(${k})`}>
      <circle r="40" fill={bg} />
      <path d="M-27 29.500Q-24 9 0 9Q24 9 27 29.500A40 40 0 0 1 -27 29.500Z" fill={p.coat} />
      <path d="M-5 0H5V12Q0 16 -5 12Z" fill={p.skin} />
      <ellipse cy="-7" rx="12.500" ry="14" fill={p.skin} />
      <path d={i % 2 ? "M-14 -2Q-18 -25 0 -25Q18 -25 14 -2Q12 -12 4 -15Q-8 -12 -11 -8Z" : "M-13.500 -8Q-15 -25 1 -25Q15 -25 13.500 -8Q8 -16 -4 -16Q-11 -15 -13.500 -8Z"} fill={p.hair} />
    </g>
  );
}

export const DemoTag = ({ className = "" }: { className?: string }) => (
  <p className={`text-center text-[0.8rem] ${className}`}>Illustrative example, not client data</p>
);
