"use client";
import { FileText, UserRound } from "lucide-react";
import { chapters } from "@/content/site";
import type { BuildVisual } from "@/animation/useChapterTimeline";
import { ServiceChapter } from "./ServiceChapter";
import { Bust, DemoTag } from "./shared";

const followers = [[318, 118, 0], [300, 300, 1], [326, 492, 2], [470, 600, 3], [640, 560, 0], [664, 74, 1], [496, 40, 2]] as const;

const build: BuildVisual = (tl) => {
  tl.fromTo("[data-sheet]",
      { x: 176, y: (i: number) => 260 - i * 60, rotation: (i: number) => [-7, 3, 8][i], opacity: 0, transformOrigin: "50% 50%" },
      { y: 0, rotation: 0, opacity: 1, duration: 1.7, stagger: 0.35, ease: "power3.out" }, 0.3)
    .from("[data-line]", { attr: { width: 0 }, duration: 0.7, stagger: 0.07, ease: "power2.out" }, 1.5)
    .from("[data-published]", { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.55, stagger: 0.5, ease: "back.out(2)" }, 2.5)
    .fromTo("[data-heart]", { x: 176, opacity: 0, y: 40, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, y: 0, scale: 1, duration: 0.9, stagger: 0.35, ease: "power3.out" }, 3)
    .to("[data-sheet], [data-heart]", { x: 0, duration: 1.5 }, 4.8)
    .from("[data-profile]", { x: 210, opacity: 0, scale: 0.9, transformOrigin: "50% 50%", duration: 1.5, ease: "power3.out" }, 4.9)
    .from("[data-trust]", { scale: 0.45, opacity: 0, transformOrigin: "50% 50%", duration: 1.5, stagger: 0.25, ease: "power3.out" }, 5.8)
    .from("[data-follower]", { scale: 0, transformOrigin: "50% 50%", duration: 0.6, stagger: 0.2, ease: "back.out(1.7)" }, 6.5)
    .from("[data-tie]", { strokeDashoffset: 1000, duration: 0.7, stagger: 0.2 }, 6.7)
    .from("[data-verified]", { scale: 0, transformOrigin: "50% 50%", duration: 0.7, ease: "back.out(2.2)" }, 8.3);
};

const Line = ({ x, y, w, h = 9, c = "#d3dcea" }: { x: number; y: number; w: number; h?: number; c?: string }) => (
  <rect data-line x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />
);
const Published = ({ x, y }: { x: number; y: number }) => (
  <g data-published>
    <rect x={x} y={y} width="108" height="30" rx="15" fill="#e0efe6" />
    <path d={`M${x + 13} ${y + 15.500}l4.500 4.500 8 -9`} fill="none" stroke="#1d6b45" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
    <text x={x + 32} y={y + 20} fontSize="13.500" fontWeight="600" fill="#1d6b45">Published</text>
  </g>
);
const Heart = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g data-heart><g transform={`translate(${x} ${y}) scale(${s})`}><circle r="21" fill="#b5593f" /><path d="M0 9.500C-16 -1 -8 -11 0 -4.500C8 -11 16 -1 0 9.500Z" fill="#fff" /></g></g>
);

export function GetTrustedSection() {
  return (
    <ServiceChapter chapter={chapters.trusted} icons={[FileText, UserRound]} build={build} arrangement="visual-left" tone="slate" z="z-20"
      backdrop={<div aria-hidden className="absolute -left-[10%] top-1/2 aspect-square w-[70%] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_216_148/0.16),transparent)]" />}>
      <svg viewBox="0 0 700 650" role="img" aria-label="Illustration: articles, video and posts being published, then an audience gathering around a founder’s profile" className="w-full overflow-visible">
        <defs>
          <filter id="gt-s" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="20" stdDeviation="20" floodColor="#0a1a33" floodOpacity=".38" /></filter>
          <linearGradient id="gt-cover" x2="1" y2="1"><stop stopColor="#8db4de" /><stop offset="1" stopColor="#3f6da3" /></linearGradient>
        </defs>

        {[262, 226, 190].map((r) => <circle key={r} data-trust cx="494" cy="322" r={r} fill="none" stroke="#ffd894" strokeOpacity={r === 190 ? 0.55 : 0.26} strokeWidth="1.500" />)}
        {followers.map(([x, y], i) => <path key={i} data-tie d={`M${x} ${y}L494 322`} stroke="#ffd894" strokeOpacity=".5" strokeWidth="1.600" pathLength="1000" strokeDasharray="1000" />)}

        <g data-sheet>
          <rect x="14" y="24" width="274" height="186" rx="20" fill="#fff" filter="url(#gt-s)" />
          <text x="34" y="60" fontSize="19" fontWeight="650" letterSpacing="-.3" fill="#101b30">How to choose well</text>
          <Line x={34} y={78} w={226} /><Line x={34} y={97} w={208} /><Line x={34} y={116} w={232} /><Line x={34} y={135} w={140} />
          <Published x={34} y={164} />
        </g>
        <g data-sheet>
          <rect x="14" y="232" width="274" height="186" rx="20" fill="#101b30" filter="url(#gt-s)" />
          <rect x="26" y="244" width="250" height="118" rx="12" fill="url(#gt-cover)" />
          <g transform="translate(92 308)"><Bust i={2} r={42} bg="#ffffff30" /></g>
          <circle cx="196" cy="303" r="25" fill="#fff" /><path d="M189 291l19 12 -19 12z" fill="#101b30" />
          <Published x={34} y={376} />
          <Line x={158} y={387} w={104} h={7} c="#4a6388" />
        </g>
        <g data-sheet>
          <rect x="14" y="440" width="274" height="186" rx="20" fill="#fff" filter="url(#gt-s)" />
          {["#ffd894", "#a9c4de", "#b5593f"].map((c, i) => <rect key={c} x={34 + i * 80} y="460" width="70" height="90" rx="10" fill={c} />)}
          <path d="M51 516l18 -22 18 22zM131 520a18 18 0 0 1 36 0zM217 486h24v32h-24z" fill="#101b30" opacity=".78" />
          <Published x={34} y={576} />
        </g>
        <Heart x={294} y={212} /><Heart x={274} y={432} s={0.8} /><Heart x={302} y={600} s={0.7} />

        <g data-profile>
          <rect x="370" y="132" width="248" height="384" rx="28" fill="#fff" filter="url(#gt-s)" />
          <path d="M370 160a28 28 0 0 1 28 -28H590a28 28 0 0 1 28 28V226H370Z" fill="url(#gt-cover)" />
          <circle cx="494" cy="230" r="66" fill="#fff" /><g transform="translate(494 230)"><Bust i={2} r={59} bg="#ffe2ae" /></g>
          <g data-verified><circle cx="542" cy="272" r="17" fill="#2f6bff" stroke="#fff" strokeWidth="4" /><path d="M534.500 272l5.500 5.500 9.500 -11" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></g>
          <text x="494" y="333" textAnchor="middle" fontSize="25" fontWeight="650" letterSpacing="-.6" fill="#101b30">The founder</text>
          <text x="494" y="359" textAnchor="middle" fontSize="16.500" fill="#4d5c73">Your business</text>
          <rect x="406" y="384" width="176" height="9" rx="4.500" fill="#d3dcea" /><rect x="430" y="403" width="128" height="9" rx="4.500" fill="#e4eaf3" />
          <rect x="398" y="442" width="192" height="46" rx="23" fill="#101b30" /><text x="494" y="471" textAnchor="middle" fontSize="17" fontWeight="600" fill="#fff">Follow</text>
        </g>
        {followers.map(([x, y, p], i) => (
          <g key={i} transform={`translate(${x} ${y})`}><g data-follower><circle r="32" fill="#ffd894" /><Bust i={p} r={28} bg="#dbe5f1" /></g></g>
        ))}
      </svg>
      <DemoTag className="mt-4 text-[#d3deec]" />
    </ServiceChapter>
  );
}
