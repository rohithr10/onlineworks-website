type Props = { text: string; scale?: number; tone?: "white" | "warm"; shift?: number };

/** Origin is the tip of the tail, so scaling springs out of the speaker. */
export function SpeechBubble({ text, scale = 1, tone = "white", shift = 0 }: Props) {
  const w = Math.round(text.length * 11.6 + 48);
  const fill = tone === "warm" ? "#ffe2ae" : "#ffffff";
  return (
    <g transform={`scale(${scale})`}>
      <g className="a-float">
        <path d={`M${shift * 0.35 - 11} -22 L0 0 L${shift * 0.35 + 13} -22 Z`} fill={fill} />
        <rect x={shift - w / 2} y={-66} width={w} height={46} rx={23} fill={fill} />
        <text x={shift} y={-35.5} textAnchor="middle" fontSize="22" fontWeight="600" letterSpacing="-.3" fill="#101b30">
          {text}
        </text>
      </g>
    </g>
  );
}
