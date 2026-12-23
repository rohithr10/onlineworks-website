import { memo } from "react";

const VP = { x: 800, y: 640 };
export const GROUND = 690;
/** Deterministic pseudo-random so server and client markup match. */
const hash = (n: number) => ((n * 7919 + 104729) % 997) / 997;
const r1 = (n: number) => Math.round(n * 10) / 10;

type BuildingProps = {
  x: number; w: number; h: number; seed: number;
  front: string; side: string; roof: string;
  cols: number; rows: number; door?: boolean; depth?: number;
};

/** Front face plus a side wall that recedes to the scene's single vanishing point. */
export function Building({ x, w, h, seed, front, side, roof, cols, rows, door, depth = 0.11 }: BuildingProps) {
  const top = GROUND - h;
  const edge = x + w / 2 < VP.x ? x + w : x;
  const back = (px: number, py: number) => `${r1(px + (VP.x - px) * depth)},${r1(py + (VP.y - py) * depth)}`;
  const gx = w / cols;
  const gy = (h - (door ? 92 : 44)) / rows;
  return (
    <g>
      <polygon points={`${edge},${top} ${back(edge, top)} ${back(edge, GROUND)} ${edge},${GROUND}`} fill={side} />
      <rect x={x} y={top} width={w} height={h} fill={front} />
      <rect x={x} y={top} width={w} height={h} fill="url(#ow-facade)" />
      <rect x={x - 6} y={top - 12} width={w + 12} height={14} rx={2} fill={roof} />
      {seed % 2 === 0 && <path d={`M${x + w * 0.28} ${top - 12}v-22h26v22`} fill={roof} />}
      {Array.from({ length: cols * rows }, (_, i) => {
        const n = hash(seed * 31 + i * 17);
        const ww = Math.min(34, gx * 0.55);
        const wh = Math.min(44, gy * 0.62);
        const wx = r1(x + gx * (i % cols) + (gx - ww) / 2);
        const wy = r1(top + 24 + gy * Math.floor(i / cols));
        const lit = n > 0.66;
        return (
          <g key={i}>
            <rect x={wx} y={wy} width={ww} height={wh} rx={3} fill="#4f7296" opacity=".55" />
            {lit && (
              <rect x={wx} y={wy} width={ww} height={wh} rx={3} fill={n > 0.86 ? "#f6cf92" : "#9cc3ea"} opacity=".72"
                className={n > 0.76 ? "a-window" : undefined} style={{ animationDelay: `${-Math.round(n * 170) / 10}s` }} />
            )}
            <path d={`M${wx + ww / 2} ${wy}v${wh}M${wx} ${wy + wh / 2}h${ww}`} stroke={front} strokeWidth="2.500" />
            <rect x={wx - 4} y={wy + wh} width={ww + 8} height={4.5} rx={1} fill="#86a8c9" opacity=".7" />
          </g>
        );
      })}
      {door && (
        <g>
          <rect x={x + w / 2 - 19} y={GROUND - 66} width={38} height={66} rx={3} fill="#12233f" />
          <circle cx={x + w / 2 + 11} cy={GROUND - 32} r={2.4} fill="#a9c4de" />
        </g>
      )}
    </g>
  );
}

const skyline = (seed: number, min: number, max: number, step: number) => {
  let d = `M-80 ${GROUND}`;
  for (let x = -80, i = 0; x < 1700; i++) {
    const h = r1(min + hash(seed + i * 13) * (max - min));
    const w = r1(step * (0.7 + hash(seed + i * 29) * 0.8));
    d += `V${r1(GROUND - h)}h${w}`;
    x += w;
  }
  return `${d}V${GROUND}Z`;
};
const farPath = skyline(3, 210, 430, 74);
const midPath = skyline(41, 150, 330, 100);

export const FarSkyline = memo(function FarSkyline() {
  return (
    <>
      <path d={farPath} fill="#17305b" opacity=".62" />
      {Array.from({ length: 46 }, (_, i) => (
        <rect key={i} x={r1(hash(i * 5 + 2) * 1600)} y={r1(420 + hash(i * 11 + 7) * 210)} width="4" height="6" fill="#9cc3ea"
          opacity={r1(0.15 + hash(i * 3) * 0.4)} />
      ))}
    </>
  );
});

export const MidSkyline = memo(function MidSkyline() {
  return (
    <>
      <path d={midPath} fill="#142a50" />
      {Array.from({ length: 40 }, (_, i) => (
        <rect key={i} x={r1(hash(i * 19 + 4) * 1600)} y={r1(500 + hash(i * 23 + 9) * 150)} width="7" height="10" rx="1" fill={i % 4 ? "#86a8c9" : "#f6cf92"} opacity=".34" />
      ))}
    </>
  );
});

const near = { front: "#24405f", side: "#182d49", roof: "#1a2f4b" };
const near2 = { front: "#2b4a6c", side: "#1b3352", roof: "#1d3553" };

export const NearRow = memo(function NearRow() {
  return (
    <>
      <Building x={-100} w={150} h={300} seed={5} cols={2} rows={4} {...near2} />
      <Building x={1556} w={150} h={280} seed={9} cols={2} rows={4} {...near2} />
      <Building x={64} w={196} h={392} seed={12} cols={3} rows={5} door {...near} />
      <Building x={1346} w={196} h={420} seed={18} cols={3} rows={5} door {...near} />
      <Building x={272} w={158} h={276} seed={7} cols={2} rows={3} {...near2} />
      <Building x={1172} w={162} h={318} seed={23} cols={2} rows={4} {...near2} />
      <Building x={440} w={106} h={226} seed={30} cols={2} rows={2} door depth={0.09} {...near} />
      <Building x={1054} w={108} h={248} seed={15} cols={2} rows={3} depth={0.09} {...near} />
    </>
  );
});

export function Tree({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 716)`}>
      <ellipse rx="52" ry="7" fill="url(#ow-contact)" />
      <g className="a-sway">
        <path d="M-5 0Q-3 -60 -4 -104H4Q3 -60 6 0Z" fill="#4d3a36" />
        <circle cx="-24" cy="-112" r="32" fill="#2e5a50" />
        <circle cx="26" cy="-108" r="30" fill="#2a524b" />
        <circle cx="2" cy="-142" r="38" fill="#3a6c5c" />
        <circle cx="-8" cy="-152" r="20" fill="#4d8069" opacity=".7" />
      </g>
    </g>
  );
}

export function Streetlight({ x, y = 770 }: { x: number; y?: number }) {
  const dir = x < VP.x ? 1 : -1;
  return (
    <g transform={`translate(${x} ${y}) scale(${dir} 1)`}>
      <ellipse rx="22" ry="5" fill="url(#ow-contact)" />
      <g className="a-lamp" style={{ animationDelay: `${-(x % 7)}s` }}>
        <polygon points="34,-300 66,-300 150,6 -50,6" fill="url(#ow-cone)" />
        <ellipse cx="50" cy="4" rx="104" ry="13" fill="url(#ow-pool)" />
        <circle cx="50" cy="-296" r="78" fill="url(#ow-lampglow)" />
      </g>
      <path d="M-3.500 0L-2.500 -290Q-2 -318 24 -318H46" fill="none" stroke="#0c172e" strokeWidth="7" strokeLinecap="round" />
      <path d="M-7 0h14l-3 -42h-8z" fill="#0c172e" />
      <path d="M30 -306Q32 -322 50 -322Q68 -322 70 -306Z" fill="#0c172e" />
      <ellipse cx="50" cy="-305" rx="18" ry="6" fill="#fff0cf" />
    </g>
  );
}

export function Car() {
  return (
    <g className="a-drive">
      <g transform="translate(0 836)">
        <polygon points="214,-34 480,-58 480,6 214,-20" fill="url(#ow-beam)" />
        <ellipse cx="106" cy="0" rx="124" ry="8" fill="#02040c" opacity=".55" />
        <path d="M4 -8Q0 -40 22 -44L58 -48Q76 -76 104 -76H138Q160 -76 176 -47L202 -42Q220 -38 218 -8Z" fill="#33598a" />
        <path d="M70 -48Q82 -68 104 -68H114V-48ZM122 -68H137Q152 -68 164 -48H122Z" fill="#bcd6f0" opacity=".8" />
        <path d="M6 -24H217L218 -8H4Z" fill="#25456f" />
        <rect x="205" y="-37" width="12" height="9" rx="4" fill="#fff0cf" />
        <rect x="3" y="-36" width="8" height="10" rx="3" fill="#e26a55" />
        {[50, 170].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="-8" r="17" fill="#060b18" />
            <circle cx={cx} cy="-8" r="7.500" fill="#86a8c9" />
          </g>
        ))}
      </g>
    </g>
  );
}

export function Sky() {
  return (
    <>
      <g fill="#dbe8fb">
        {Array.from({ length: 34 }, (_, i) => (
          <circle key={i} cx={r1(hash(i * 41 + 3) * 1600)} cy={r1(hash(i * 17 + 11) * 330 - 30)} r={r1(0.8 + hash(i * 7) * 1.1)}
            className={i % 3 === 0 ? "a-twinkle" : undefined} opacity=".6" style={{ animationDelay: `${-(i % 5)}s` }} />
        ))}
      </g>
      <g transform="translate(1246 118)">
        <circle r="150" fill="url(#ow-moon)" />
        <circle r="44" fill="#e8eefa" />
        <circle cx="-13" cy="-9" r="9" fill="#cfdaec" opacity=".7" />
        <circle cx="13" cy="13" r="6" fill="#cfdaec" opacity=".7" />
      </g>
    </>
  );
}

const Cloud = ({ x, y, s, o, delay }: { x: number; y: number; s: number; o: number; delay: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path className="a-drift" style={{ animationDelay: `${delay}s` }} fill="#86a8c9"
      d="M20 40Q0 40 0 22Q0 6 22 6H52Q58 -18 88 -18Q112 -18 118 0H168Q190 2 190 21Q190 40 168 40Z" />
  </g>
);
export function Clouds() {
  return (
    <>
      <Cloud x={186} y={196} s={1.05} o={0.34} delay={-12} />
      <Cloud x={1010} y={214} s={0.8} o={0.26} delay={-34} />
      <Cloud x={1340} y={262} s={0.62} o={0.3} delay={-5} />
      <Cloud x={520} y={120} s={0.5} o={0.2} delay={-24} />
    </>
  );
}

export function Motes() {
  return (
    <g fill="#ffe6b8">
      {Array.from({ length: 14 }, (_, i) => (
        <circle key={i} className="a-mote" cx={r1(560 + hash(i * 37 + 1) * 480)} cy={r1(560 + hash(i * 53 + 8) * 160)} r={r1(1.2 + hash(i) * 1.6)}
          style={{ animationDelay: `${-r1(hash(i * 71 + 5) * 9)}s` }} />
      ))}
    </g>
  );
}

export function SceneDefs() {
  const radial = (id: string, color: string, a: number) => (
    <radialGradient id={id}><stop offset="0" stopColor={color} stopOpacity={a} /><stop offset="1" stopColor={color} stopOpacity="0" /></radialGradient>
  );
  return (
    <defs>
      {radial("ow-contact", "#02040c", 0.6)}
      {radial("ow-phone", "#8fdcff", 0.55)}
      {radial("ow-lampglow", "#ffe2ae", 0.6)}
      {radial("ow-pool", "#ffe2ae", 0.3)}
      {radial("ow-moon", "#a9c8f5", 0.28)}
      {radial("ow-halo", "#ffcf85", 0.55)}
      {radial("ow-signglow", "#6ea2ff", 0.75)}
      {radial("ow-env", "#4a86e8", 0.55)}
      {radial("ow-spill", "#ffd894", 0.62)}
      <linearGradient id="ow-cone" x2="0" y2="1"><stop stopColor="#ffe2ae" stopOpacity=".34" /><stop offset="1" stopColor="#ffe2ae" stopOpacity="0" /></linearGradient>
      <linearGradient id="ow-beam"><stop stopColor="#fff0cf" stopOpacity=".5" /><stop offset="1" stopColor="#fff0cf" stopOpacity="0" /></linearGradient>
      <linearGradient id="ow-facade" x2="0" y2="1"><stop stopColor="#8fb6e6" stopOpacity=".1" /><stop offset="1" stopColor="#050a18" stopOpacity=".42" /></linearGradient>
      <linearGradient id="ow-wall" x2="0" y2="1"><stop stopColor="#c3d0e4" /><stop offset="1" stopColor="#93a7c4" /></linearGradient>
      <linearGradient id="ow-walllit" x2="0" y2="1"><stop stopColor="#fbfcfe" /><stop offset="1" stopColor="#f0ebe2" /></linearGradient>
      <linearGradient id="ow-warm" x2="0" y2="1"><stop stopColor="#fff1d2" /><stop offset="1" stopColor="#ffcb7c" /></linearGradient>
      <linearGradient id="ow-beacon" x2="0" y2="1"><stop stopColor="#a9c8f5" stopOpacity="0" /><stop offset="1" stopColor="#cfe0fb" stopOpacity=".42" /></linearGradient>
      <linearGradient id="ow-pavement" x2="0" y2="1"><stop stopColor="#2a456a" /><stop offset="1" stopColor="#1b3151" /></linearGradient>
      <linearGradient id="ow-ray" x2="0" y2="1"><stop stopColor="#ffd894" stopOpacity=".62" /><stop offset="1" stopColor="#ffd894" stopOpacity="0" /></linearGradient>
    </defs>
  );
}
