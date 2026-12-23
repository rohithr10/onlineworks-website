import { SpeechBubble } from "./SpeechBubble";

export type Look = {
  skin: string;
  hair: string;
  coat: string;
  coatShade: string;
  trousers: string;
  shoes: string;
  style: "crop" | "bun" | "bob" | "cap";
  bag?: string;
};

export const looks: Record<"a" | "b" | "c" | "d", Look> = {
  a: { skin: "#d79a70", hair: "#1b2233", coat: "#a9c4de", coatShade: "#86a8c9", trousers: "#dfe6f0", shoes: "#f4f6fa", style: "crop" },
  b: { skin: "#a86d49", hair: "#191a26", coat: "#f1f4f9", coatShade: "#c9d5e5", trousers: "#6f93bb", shoes: "#e4eaf3", style: "bun", bag: "#b5593f" },
  c: { skin: "#e8b48c", hair: "#4a2c22", coat: "#4d7fe8", coatShade: "#3766cc", trousers: "#c4d0e2", shoes: "#f4f6fa", style: "bob", bag: "#d9a45c" },
  d: { skin: "#8a5638", hair: "#141722", coat: "#c56a4d", coatShade: "#a3513a", trousers: "#b9c6da", shoes: "#f4f6fa", style: "cap" },
};

type Props = {
  id: string;
  look: Look;
  start: { x: number; y: number; scale: number };
  phone?: boolean;
  bubble?: { text: string; scale: number; shift?: number };
};

const at = (x: number, y: number) => ({ "data-at": `${x} ${y}`, transform: `translate(${x} ${y})` });

function Leg({ side, look }: { side: "F" | "B"; look: Look }) {
  return (
    <g data-part={`thigh${side}`} {...at(side === "F" ? 1 : -1, -71)} opacity={side === "B" ? 0.78 : 1}>
      <path d="M0 0V34" stroke={look.trousers} strokeWidth="14" strokeLinecap="round" />
      <g data-part={`shin${side}`} {...at(0, 34)}>
        <path d="M0 0V28" stroke={look.trousers} strokeWidth="11.5" strokeLinecap="round" />
        <path d="M-6 28h9q9 2 10 8.5H-6z" fill={look.shoes} />
      </g>
    </g>
  );
}

function Hair({ look }: { look: Look }) {
  const f = look.hair;
  switch (look.style) {
    case "bun":
      return (<g fill={f}><circle cx="-13" cy="-23" r="7" /><path d="M-14 -9Q-16 -28 1 -28Q15 -28 14 -14Q4 -15 -2 -20Q-4 -8 -9 -3Q-13 -3 -14 -9Z" /></g>);
    case "bob":
      return <path fill={f} d="M-15 2Q-19 -28 1 -29Q16 -29 14 -14Q5 -15 -1 -20Q-1 -4 -5 4Q-12 6 -15 2Z" />;
    case "cap":
      return (<g><path fill={f} d="M-14 -10Q-14 -20 -4 -20L-5 -6Q-11 -2 -14 -10Z" /><path fill="#24406b" d="M-14 -16Q-12 -30 1 -29Q14 -28 14 -17L23 -15Q23 -12 18 -12.500L-14 -14Z" /></g>);
    default:
      return <path fill={f} d="M-14 -10Q-16 -28 1 -29Q16 -29 14 -16Q4 -16 -3 -19Q-4 -8 -9 -5Q-13 -5 -14 -10Z" />;
  }
}

/** A jointed SVG character. WalkRig finds joints by `data-part` and poses them. */
export function AnimatedCustomer({ id, look, start, phone = false, bubble }: Props) {
  return (
    <g data-actor={id} data-phone={phone} transform={`translate(${start.x} ${start.y}) scale(${start.scale})`} className={bubble ? "cursor-pointer" : undefined}>
      <ellipse cx="6" cy="2" rx="34" ry="6" fill="url(#ow-contact)" />
      <g data-part="body">
        <g data-part="armB" {...at(-1, -113)}>
          <path d="M0 0V23" stroke={look.coatShade} strokeWidth="10.500" strokeLinecap="round" />
          <g data-part="foreB" {...at(0, 23)}>
            <path d="M0 0V18" stroke={look.coatShade} strokeWidth="9" strokeLinecap="round" />
            <circle cy="23" r="4.800" fill={look.skin} />
            {look.bag && (
              <g>
                <path d="M-6 38Q-5 22 0 22Q5 22 6 38" fill="none" stroke={look.bag} strokeWidth="2.200" />
                <path d="M-12 36H12L14 59Q0 62 -14 59Z" fill={look.bag} />
              </g>
            )}
          </g>
        </g>
        <Leg side="B" look={look} />
        <Leg side="F" look={look} />
        <g data-part="torso">
          <path d="M-4 -128H5V-114H-4Z" fill={look.skin} />
          <path d="M-13 -112Q-12 -121 -2 -121H4Q13 -120 14 -110L16 -64Q1 -58 -15 -64Z" fill={look.coat} />
          <path d="M-13 -112Q-12 -121 -4 -121Q-9 -92 -6 -61.500Q-11 -62 -15 -64Z" fill={look.coatShade} />
          <g data-part="head" {...at(0, -124)}>
            <path d="M-11 -14Q-11 -26 1 -26Q13 -26 13 -13L14.500 -9L12.500 -7.500Q12 3 2 3Q-10 2 -11 -14Z" fill={look.skin} />
            <Hair look={look} />
          </g>
          <g data-part="armF" {...at(1, -112)}>
            <path d="M0 0V23" stroke={look.coat} strokeWidth="11" strokeLinecap="round" />
            <path d="M-5.500 3V22" stroke={look.coatShade} strokeWidth="1.200" opacity=".7" />
            <g data-part="foreF" {...at(0, 23)}>
              <path d="M0 0V18" stroke={look.coat} strokeWidth="9.500" strokeLinecap="round" />
              <circle cy="23" r="5" fill={look.skin} />
              {phone && (
                <g>
                  <circle cx="-2" cy="26" r="26" fill="url(#ow-phone)" />
                  <rect x="-13" y="22" width="22" height="7" rx="2.500" fill="#0b1326" />
                  <rect x="-11" y="21" width="18" height="2.500" rx="1" fill="#8fdcff" />
                </g>
              )}
            </g>
          </g>
        </g>
      </g>
      {phone && (
        <g data-part="search" data-at="26 -160" opacity="0">
          <g className="a-float">
            <rect x="-62" y="-46" width="124" height="40" rx="20" fill="#0d1b3a" stroke="#4b82ff" strokeWidth="1.500" />
            <circle cx="-40" cy="-27.500" r="7" fill="none" stroke="#8fdcff" strokeWidth="2.600" />
            <path d="M-35 -22.500l5.500 5.500" stroke="#8fdcff" strokeWidth="2.600" strokeLinecap="round" />
            <path data-typing d="M-18 -26H42" stroke="#e4eaf3" strokeWidth="5" strokeLinecap="round" pathLength="1" strokeDasharray=".22 .12" />
            <path className="a-caret" d="M50 -34v16" stroke="#8fdcff" strokeWidth="2" />
          </g>
        </g>
      )}
      {bubble && (
        <g data-part="bubble" data-at="4 -164" opacity="0">
          <SpeechBubble text={bubble.text} scale={bubble.scale} shift={bubble.shift} />
        </g>
      )}
    </g>
  );
}
