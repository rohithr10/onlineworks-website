"use client";
import { Megaphone, Search } from "lucide-react";
import { chapters } from "@/content/site";
import type { BuildVisual } from "@/animation/useChapterTimeline";
import { ServiceChapter } from "./ServiceChapter";
import { Bust, DemoTag, MiniShop } from "./shared";

/* Audience on three rings. `match` marks the people worth reaching. */
const audience = [
  [340, 48, 1, 1], [502, 92, 0, 0], [612, 214, 2, 1], [640, 372, 3, 0], [572, 520, 1, 1], [420, 606, 0, 0],
  [236, 604, 2, 1], [100, 520, 3, 0], [36, 372, 0, 1], [66, 206, 1, 0], [178, 90, 3, 1],
] as const;

const build: BuildVisual = (tl) => {
  tl.from("[data-ring]", { scale: 0.5, opacity: 0, transformOrigin: "50% 50%", stagger: 0.25, duration: 1.6, ease: "power3.out" }, 0.3)
    .from("[data-person]", { scale: 0, transformOrigin: "50% 50%", stagger: { each: 0.07, from: "random" }, duration: 0.7, ease: "back.out(1.6)" }, 0.7)
    .fromTo("[data-post]", { x: -158, y: 146, scale: 0.7, opacity: 0, transformOrigin: "50% 50%" }, { scale: 1.12, opacity: 1, duration: 1.3, ease: "power3.out" }, 0.4)
    // the right people light up
    .from("[data-link]", { strokeDashoffset: 1000, duration: 1, stagger: 0.16, ease: "power2.out" }, 2)
    .from("[data-match]", { opacity: 0, scale: 0.6, transformOrigin: "50% 50%", duration: 0.5, stagger: 0.16, ease: "back.out(2)" }, 2.5)
    .from("[data-platform]", { opacity: 0, y: 16, duration: 0.6, stagger: 0.25, ease: "power3.out" }, 2.2)
    // hand over to search
    .to("[data-audience]", { opacity: 0.3, duration: 1.2 }, 4.6)
    .to("[data-post]", { x: 0, y: 0, scale: 1, duration: 1.4 }, 4.5)
    .from("[data-search]", { y: 230, opacity: 0, duration: 1.4, ease: "power3.out" }, 4.8)
    .from("[data-query]", { attr: { width: 0 }, duration: 1.2, ease: "steps(15)" }, 5.7)
    .from("[data-result]", { opacity: 0, y: 26, duration: 0.6, stagger: 0.16, ease: "power3.out" }, 6.7)
    // your business rises to the top
    .fromTo("[data-you]", { y: 132 }, { y: 0, duration: 1.2 }, 7.6)
    .fromTo("[data-other]", { y: -66 }, { y: 0, duration: 1, stagger: 0.12 }, 7.65)
    .from("[data-youglow]", { opacity: 0, duration: 0.7 }, 8.4)
    .from("[data-signal]", { opacity: 0, scale: 0.3, transformOrigin: "0% 100%", stagger: 0.14, duration: 0.45, ease: "power2.out" }, 8.5);
};

export function GetFoundSection() {
  return (
    <ServiceChapter chapter={chapters.found} icons={[Megaphone, Search]} build={build} arrangement="visual-right" tone="light" z="z-10" first>
      <svg viewBox="0 0 680 650" role="img" aria-label="Illustration: an ad reaching the right people, then your business rising to the top of a search" className="w-full overflow-visible">
        <defs>
          <filter id="gf-s" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="22" stdDeviation="24" floodColor="#1b3b70" floodOpacity=".2" /></filter>
          <clipPath id="gf-q"><rect data-query x="84" y="290" width="230" height="40" /></clipPath>
          <clipPath id="gf-img"><rect x="390" y="86" width="250" height="150" /></clipPath>
          <linearGradient id="gf-sky" x2="0" y2="1"><stop stopColor="#0a1430" /><stop offset="1" stopColor="#24569c" /></linearGradient>
        </defs>

        <g data-audience>
          {[130, 212, 300].map((r) => <circle key={r} data-ring cx="340" cy="328" r={r} fill="none" stroke="#2f6bff" strokeOpacity=".2" strokeWidth="1.500" />)}
          {audience.map(([x, y, , m], i) => m === 1 && (
            <path key={i} data-link d={`M340 328L${x} ${y}`} stroke="#2f6bff" strokeWidth="1.800" pathLength="1000" strokeDasharray="1000" opacity=".55" />
          ))}
          {audience.map(([x, y, p, m], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              {m === 1 && <circle data-match r="37" fill="#dbe7ff" stroke="#2f6bff" strokeWidth="2.500" />}
              <g data-person opacity={m ? 1 : 0.45}><Bust i={p} r={28} bg={m ? "#fff" : "#d5deea"} /></g>
            </g>
          ))}
          <g data-platform><rect x="10" y="286" width="116" height="38" rx="19" fill="#101b30" /><text x="68" y="311" textAnchor="middle" fontSize="16.500" fontWeight="600" fill="#fff">Facebook</text></g>
          <g data-platform><rect x="544" y="428" width="118" height="38" rx="19" fill="#101b30" /><text x="603" y="453" textAnchor="middle" fontSize="16.500" fontWeight="600" fill="#fff">Instagram</text></g>
        </g>

        <g data-post>
          <rect x="390" y="18" width="250" height="326" rx="22" fill="#fff" filter="url(#gf-s)" />
          <g transform="translate(422 52)"><circle r="18" fill="#101b30" /><path d="M-9 -5h18l2 5h-22zM-8 2h16v7h-16z" fill="#ffd894" /></g>
          <text x="450" y="49" fontSize="16" fontWeight="650" fill="#101b30">Your business</text>
          <text x="450" y="67" fontSize="13" fill="#5b6a80">Sponsored</text>
          <g clipPath="url(#gf-img)">
            <rect x="390" y="86" width="250" height="150" fill="url(#gf-sky)" />
            <circle cx="602" cy="112" r="11" fill="#e8eefa" />
            <path d="M390 236V176h40v-24h36v34h30v50zM560 236v-66h36v-22h44v88z" fill="#1b3560" />
            <MiniShop x={455} y={134} />
          </g>
          <rect x="408" y="254" width="180" height="9" rx="4.500" fill="#c9d3e3" /><rect x="408" y="272" width="126" height="9" rx="4.500" fill="#dde4ee" />
          <rect x="408" y="295" width="214" height="34" rx="10" fill="#2f6bff" /><text x="515" y="317.500" textAnchor="middle" fontSize="15" fontWeight="600" fill="#fff">Send enquiry</text>
        </g>

        <g data-search>
          <rect x="16" y="262" width="548" height="348" rx="26" fill="#fff" filter="url(#gf-s)" />
          <rect x="38" y="284" width="504" height="52" rx="26" fill="#eef2f8" />
          <circle cx="64" cy="308" r="7.500" fill="none" stroke="#2f6bff" strokeWidth="2.800" /><path d="M69.500 313.500l6 6" stroke="#2f6bff" strokeWidth="2.800" strokeLinecap="round" />
          <text clipPath="url(#gf-q)" x="88" y="317" fontSize="20" fontWeight="500" fill="#101b30">best shop near me</text>
          <g data-you><g data-result>
            <rect data-youglow x="30" y="352" width="520" height="86" rx="18" fill="#e5eeff" stroke="#2f6bff" strokeWidth="2" />
            <rect x="48" y="368" width="54" height="54" rx="13" fill="#0f2a57" /><MiniShop x={55} y={376} s={0.34} />
            <text x="120" y="391" fontSize="20" fontWeight="650" fill="#1c4fd6">Your business</text>
            <rect x="120" y="404" width="236" height="9" rx="4.500" fill="#b9c6da" />
            <g fill="#2f6bff">{[0, 1, 2, 3].map((i) => <rect key={i} data-signal x={478 + i * 13} y={406 - i * 9} width="8" height={12 + i * 9} rx="3" />)}</g>
          </g></g>
          {[0, 1].map((i) => (
            <g key={i} data-other><g data-result transform={`translate(0 ${i * 72})`}>
              <rect x="48" y="462" width="46" height="46" rx="12" fill="#e4eaf3" />
              <rect x="120" y="470" width={168 - i * 34} height="11" rx="5.500" fill="#b9c6da" /><rect x="120" y="490" width={286 - i * 50} height="9" rx="4.500" fill="#dde4ee" />
            </g></g>
          ))}
        </g>
      </svg>
      <DemoTag className="mt-4 text-[#4d5c73]" />
    </ServiceChapter>
  );
}
