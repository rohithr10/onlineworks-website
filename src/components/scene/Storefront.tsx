import { SpeechBubble } from "./SpeechBubble";

const stripes = Array.from({ length: 11 }, (_, i) => i);

function Guest({ x, s, coat, hair, id }: { x: number; s: number; coat: string; hair: string; id: string }) {
  return (
    <g data-world={id} opacity="0">
      <g transform={`translate(${x} 652) scale(${s})`}>
        <path d="M-19 0V-34Q-18 -48 0 -48Q18 -48 19 -34V0Z" fill={coat} />
        <circle cy="-62" r="12.500" fill="#b97f58" />
        <path d="M-13 -60Q-15 -76 0 -76Q15 -76 13 -61Q3 -67 -13 -60Z" fill={hair} />
      </g>
    </g>
  );
}

/** The hero of the street. Elements tagged `data-world` are lit by StorefrontScene. */
export function Storefront({ bubbleScale }: { bubbleScale: number }) {
  return (
    <g data-store className="cursor-pointer">
      <g data-world="windows"><ellipse cx="800" cy="560" rx="430" ry="330" fill="url(#ow-halo)" /></g>
      <g data-world="sign"><polygon points="792,300 808,300 1010,-60 590,-60" fill="url(#ow-beacon)" opacity=".55" /></g>

      <ellipse cx="800" cy="700" rx="270" ry="16" fill="#02040c" opacity=".5" />
      <rect x="590" y="316" width="420" height="374" rx="5" fill="url(#ow-wall)" />
      <g data-world="windows"><rect x="590" y="316" width="420" height="374" rx="5" fill="url(#ow-walllit)" /></g>
      <path d="M578 296H1022V318H578Z" fill="#e4eaf3" />
      <path d="M578 312H1022V320H578Z" fill="#8ea5c4" />
      <path d="M600 280H1000V297H600Z" fill="#b9c6da" />
      <rect x="590" y="676" width="420" height="14" fill="#7f97b8" />

      {/* sign */}
      <g data-world="sign"><ellipse cx="800" cy="373" rx="270" ry="78" fill="url(#ow-signglow)" /></g>
      <rect x="622" y="337" width="356" height="72" rx="13" fill="#0f1a30" />
      <g data-world="sign"><rect x="624" y="339" width="352" height="68" rx="11" fill="none" stroke="#7fb0ff" strokeWidth="2.500" /></g>
      <text x="800" y="385" textAnchor="middle" fontSize="35" fontWeight="650" letterSpacing="-.6" fill="#8b9cb8">Your business</text>
      <g data-world="sign"><text x="800" y="385" textAnchor="middle" fontSize="35" fontWeight="650" letterSpacing="-.6" fill="#fff">Your business</text></g>

      {/* display window */}
      <rect x="612" y="494" width="200" height="164" rx="7" fill="#2f4f72" />
      <rect x="620" y="502" width="184" height="150" rx="3" fill="#41608a" />
      <g data-world="windows"><rect x="620" y="502" width="184" height="150" rx="3" fill="url(#ow-warm)" /></g>
      <g stroke="#b98a4e" strokeWidth="1.600" opacity=".7"><path d="M660 502v20M712 502v12M764 502v20" /></g>
      <g fill="#fffaf0"><circle cx="660" cy="527" r="6.500" /><circle cx="712" cy="519" r="6.500" /><circle cx="764" cy="527" r="6.500" /></g>
      <path d="M632 566h52M740 566h52" stroke="#c4925a" strokeWidth="4" strokeLinecap="round" />
      <g>
        {[640, 657, 674].map((x, i) => <rect key={x} x={x - 6} y={548 - (i % 2) * 5} width="12" height={16 + (i % 2) * 5} rx="2" fill={i % 2 ? "#6f93bb" : "#b5593f"} />)}
        {[749, 766, 783].map((x, i) => <circle key={x} cx={x} cy="556" r="7" fill={i % 2 ? "#4d8069" : "#6f93bb"} />)}
      </g>
      <Guest id="guest2" x={757} s={0.98} coat="#a9c4de" hair="#1b2233" />
      <Guest id="guest3" x={668} s={0.96} coat="#c56a4d" hair="#141722" />
      <Guest id="guest1" x={712} s={1.08} coat="#f1f4f9" hair="#191a26" />
      {/* the PDF's three brick-red pots on the sill */}
      {[644, 712, 780].map((x) => (
        <g key={x}>
          <circle cx={x} cy="626" r="11" fill="#4d8069" /><circle cx={x - 7} cy="632" r="7" fill="#3a6c5c" />
          <path d={`M${x - 10} 635h20l-3 17h-14z`} fill="#b5593f" />
        </g>
      ))}
      <path d="M632 502h34l-46 88v-62z" fill="#fff" opacity=".13" />
      <rect x="604" y="654" width="216" height="9" rx="2" fill="#dfe6f0" />

      {/* doorway */}
      <rect x="836" y="490" width="112" height="200" rx="7" fill="#2f4f72" />
      <rect x="845" y="499" width="94" height="191" fill="#1b2c49" />
      <g data-world="doorlight">
        <rect x="845" y="499" width="94" height="191" fill="url(#ow-warm)" />
        <path d="M845 690L862 650H922L939 690Z" fill="#e0a85e" opacity=".65" />
        <rect x="868" y="560" width="48" height="50" rx="3" fill="#f3b867" opacity=".6" />
      </g>
      <g data-world="leaf">
        <rect x="845" y="499" width="94" height="191" fill="#3d638f" />
        <rect x="856" y="511" width="72" height="120" rx="3" fill="#6b8fb8" />
        <g data-world="windows"><rect x="856" y="511" width="72" height="120" rx="3" fill="url(#ow-warm)" /></g>
        <path d="M856 575L904 511H924L856 602Z" fill="#fff" opacity=".18" />
        <rect x="872" y="556" width="40" height="19" rx="4" fill="#0f1a30" />
        <text x="892" y="570" textAnchor="middle" fontSize="12" fontWeight="650" fill="#fff">Open</text>
        <rect x="926" y="594" width="5" height="34" rx="2.500" fill="#ffe2ae" />
      </g>

      {/* awning, dropping toward the viewer */}
      <path d="M598 470H1002L1016 492H584Z" fill="#02040c" opacity=".2" />
      {stripes.map((i) => {
        const t = 604 + (392 / 11) * i;
        const b = 584 + (432 / 11) * i;
        const w = 432 / 11;
        const f = i % 2 ? "#f4f6fa" : "#7fa6d1";
        return (
          <g key={i} fill={f}>
            <path d={`M${t} 424h${392 / 11}L${b + w} 468H${b}Z`} />
            <path d={`M${b} 468h${w}v8a${w / 2} ${w / 2 - 3} 0 0 1 ${-w} 0z`} />
          </g>
        );
      })}
      <path d="M604 424H996L1016 468H584Z" fill="#0a1430" opacity=".1" />
      <path d="M584 468H1016" stroke="#0a1430" strokeOpacity=".22" strokeWidth="2" />

      <path d="M828 690H956L966 702H818Z" fill="#b9c6da" />
      <path d="M818 702H966V708H818Z" fill="#6f87a9" />

      <g data-world="shopBubble" opacity="0">
        <SpeechBubble text="Yes, come in!" tone="warm" scale={bubbleScale * 1.1} />
      </g>
    </g>
  );
}

/** Light the shop throws onto the pavement and road. */
export function StoreSpill() {
  return (
    <>
      <g data-world="windows">
        <polygon points="620,694 804,694 850,800 560,800" fill="url(#ow-ray)" opacity=".55" />
        <ellipse cx="800" cy="822" rx="330" ry="26" fill="url(#ow-spill)" opacity=".5" />
      </g>
      <g data-world="doorlight"><polygon points="845,708 939,708 1000,804 850,804" fill="url(#ow-ray)" /></g>
      <g data-world="flash">
        <ellipse cx="892" cy="712" rx="400" ry="58" fill="url(#ow-spill)" />
      </g>
    </>
  );
}
