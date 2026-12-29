"use client";
import { useRef } from "react";
import { gsap, media, useGSAP } from "@/lib/gsap";

const steps = [
  { title: "Get found", text: "The right people see you.", x: 200 },
  { title: "Get trusted", text: "They like what they see.", x: 600 },
  { title: "Get built", text: "They have somewhere to go.", x: 1000 },
];
const ROAD = "M-400 330C-200 400 0 352 200 352S420 380 600 352S820 324 1000 352S1400 390 1600 320";

/** Custom icons, drawn on a 48 box around 0,0. */
const icons = [
  <g key="f"><circle cx="-3" cy="-3" r="13" /><path d="M7 7l11 11M-9 -3a6 6 0 0 1 6 -6" /></g>,
  <g key="t"><path d="M0 -19L16 -13V-1C16 9 9 15 0 19C-9 15 -16 9 -16 -1V-13Z" /><path d="M-7 -1l5 6L8 -6" /></g>,
  <g key="b"><path d="M-17 -5l4 -12h26l4 12M-17 -5q4 6 8.500 0q4 6 8.500 0q4 6 8.500 0q4 6 8.500 0M-13 0V17H13V0M-1 17V7h8v10" /></g>,
];

function Globe({ i }: { i: number }) {
  return (
    <>
      <g data-on><circle r="150" fill="url(#cj-glow)" /></g>
      <circle r="42" fill="#101f42" stroke="#58729a" strokeWidth="2" />
      <g fill="none" stroke="#b9c6da" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round">{icons[i]}</g>
      <g data-on>
        <circle r="42" fill="#ffd894" /><circle r="42" fill="url(#cj-core)" />
        <g fill="none" stroke="#101b30" strokeWidth="2.800" strokeLinecap="round" strokeLinejoin="round">{icons[i]}</g>
      </g>
    </>
  );
}

const Defs = () => (
  <defs>
    <radialGradient id="cj-glow"><stop stopColor="#ffd894" stopOpacity=".5" /><stop offset="1" stopColor="#ffd894" stopOpacity="0" /></radialGradient>
    <radialGradient id="cj-core"><stop stopColor="#fff6e2" /><stop offset="1" stopColor="#fff6e2" stopOpacity="0" /></radialGradient>
    <linearGradient id="cj-cone" x2="0" y2="1"><stop stopColor="#ffe2ae" stopOpacity=".34" /><stop offset="1" stopColor="#ffe2ae" stopOpacity="0" /></linearGradient>
  </defs>
);

/** The same street, seen as a plan: each service switches on the next light. */
export function CustomerJourney() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const light = (tl: gsap.core.Timeline, scope: string, times: number[]) =>
        times.forEach((t, i) => {
          tl.from(gsap.utils.toArray<Element>(`${scope} [data-lamp="${i}"] [data-on]`), { opacity: 0, duration: 0.5, ease: "power2.out" }, t);
          tl.fromTo(`[data-step="${i}"]`, { opacity: 0.5 }, { opacity: 1, duration: 0.5 }, t);
        });
      mm.add(media.stage, () => {
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top 25%", end: "bottom 108%", scrub: 0.6 } });
        tl.from("[data-road]", { strokeDashoffset: 1000, duration: 5 }, 0);
        light(tl, "[data-wide]", [1.5, 2.5, 3.5]);
        tl.to({}, { duration: 0.6 });
      });
      mm.add(media.flow, () => {
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "[data-steps]", start: "top 72%", end: "bottom 62%", scrub: 0.5 } });
        tl.from("[data-rail]", { scaleY: 0, duration: 4 }, 0).from("[data-road]", { strokeDashoffset: 1000, duration: 4 }, 0);
        light(tl, "", [0.1, 1.7, 3.4]);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="journey-title" className="relative z-40 -mt-8 stage:-mt-[100vh] stage:h-[230vh]">
      <div className="relative flex flex-col justify-center overflow-clip rounded-t-[2rem] bg-[linear-gradient(180deg,#050917,#0a1a3a_78%,#0a1430)] py-24 stage:sticky stage:top-0 stage:h-screen stage:rounded-t-[3rem] stage:py-0">
        <div className="shell">
          <h2 id="journey-title" className="display max-w-[13ch] text-title stage:mx-auto stage:text-center">One street, lit in order.</h2>
          <svg data-wide aria-hidden viewBox="0 0 1200 420" className="mt-2 hidden w-full overflow-visible md:block">
            <Defs />
            <path d={ROAD} fill="none" stroke="#1b3259" strokeWidth="12" strokeLinecap="round" />
            <path data-road d={ROAD} fill="none" stroke="#2f6bff" strokeOpacity=".28" strokeWidth="16" pathLength="1000" strokeDasharray="1000" />
            <path data-road d={ROAD} fill="none" stroke="#7fb0ff" strokeWidth="3.500" pathLength="1000" strokeDasharray="1000" />
            {steps.map((s, i) => (
              <g key={s.title} data-lamp={i} transform={`translate(${s.x} 0)`}>
                <g data-on><path d="M-30 166H30L118 354H-118Z" fill="url(#cj-cone)" /><ellipse cy="353" rx="120" ry="14" fill="url(#cj-glow)" /></g>
                <path d="M0 352V160" stroke="#58729a" strokeWidth="6" strokeLinecap="round" /><path d="M-15 353h30l-7 -16h-16z" fill="#58729a" />
                <g transform="translate(0 126)"><Globe i={i} /></g>
              </g>
            ))}
          </svg>
          <ol data-steps className="relative mt-14 space-y-14 md:mt-0 md:grid md:grid-cols-3 md:space-y-0 md:text-center">
            <li aria-hidden className="absolute bottom-10 left-[1.9rem] top-10 m-0 w-0.5 bg-[#1b3259] md:hidden"><div data-rail className="size-full origin-top bg-[#7fb0ff]" /></li>
            {steps.map((s, i) => (
              <li key={s.title} className="relative flex items-center gap-6 md:block">
                <svg data-lamp={i} aria-hidden viewBox="-46 -46 92 92" className="w-[3.9rem] shrink-0 overflow-visible md:hidden">{i === 0 && <Defs />}<Globe i={i} /></svg>
                <div data-step={i}>
                  <h3 className="text-[1.3rem] font-semibold tracking-[-0.035em] stage:text-[1.5rem]">{s.title}</h3>
                  <p className="mt-1 text-[0.98rem] text-silver">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
