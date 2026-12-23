"use client";
import { useState } from "react";
import { AppWindow, CodeXml } from "lucide-react";
import { chapters } from "@/content/site";
import type { BuildVisual } from "@/animation/useChapterTimeline";
import { ServiceChapter } from "./ServiceChapter";
import { MiniShop } from "./shared";

const build: BuildVisual = (tl) => {
  tl.fromTo("[data-browser]", { xPercent: 14, yPercent: 26, scale: 1, rotateX: 38, rotateY: 0, opacity: 0 }, { yPercent: 8, scale: 1.16, rotateX: 0, opacity: 1, duration: 1.7, ease: "power3.out" }, 0.2)
    // blueprint first, then the finished page
    .from("[data-wire]", { strokeDashoffset: 1000, duration: 1, stagger: 0.09, ease: "power2.inOut" }, 0.8)
    .fromTo("[data-site]", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.5 }, 2.1)
    .fromTo("[data-seam]", { x: 0, opacity: 0 }, { x: 640, opacity: 1, duration: 1.5 }, 2.1)
    .to("[data-seam]", { opacity: 0, duration: 0.2 }, 3.5)
    .fromTo("[data-phone]", { yPercent: 46, xPercent: 440, opacity: 0, rotateZ: 6 }, { yPercent: 0, opacity: 1, rotateZ: 0, duration: 1.2, ease: "power3.out" }, 3)
    .to("[data-phone]", { xPercent: 0, duration: 1.5 }, 4.6)
    // hand over to the app
    .to("[data-browser]", { xPercent: 0, yPercent: 0, scale: 1, rotateY: 13, duration: 1.5 }, 4.6)
    .from("[data-app]", { xPercent: 34, yPercent: 22, rotateY: -26, opacity: 0, duration: 1.7, ease: "power3.out" }, 4.8)
    .from("[data-app-item]", { opacity: 0, y: 14, duration: 0.55, stagger: 0.11, ease: "power3.out" }, 6.2);
};

const tabs = {
  Enquiries: [["New website", "New"], ["Price question", "Replied"], ["Store visit", "Booked"]],
  Orders: [["Order A", "Packing"], ["Order B", "On its way"], ["Order C", "Delivered"]],
  Bookings: [["Morning slot", "Open"], ["Noon slot", "Booked"], ["Evening slot", "Booked"]],
} as const;
type Tab = keyof typeof tabs;

/** Sizes are in em against a container-relative font size, so the app scales like a picture but stays real HTML. */
function DemoApp() {
  const [tab, setTab] = useState<Tab>("Enquiries");
  const names = Object.keys(tabs) as Tab[];
  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = names[(names.indexOf(tab) + step + names.length) % names.length];
    setTab(next);
    document.getElementById(`app-tab-${next}`)?.focus();
  };
  return (
    <div className="grid h-full grid-cols-[9.4em_1fr] overflow-hidden rounded-[1.1em] bg-ink text-soft shadow-[0_2.4em_4em_-1em_rgb(10_20_48/0.55)]">
      <div className="flex flex-col gap-[0.3em] bg-midnight/60 p-[0.9em]">
        <p className="mb-[0.7em] px-[0.6em] text-[1.05em] font-semibold tracking-tight">Your app</p>
        <div role="tablist" aria-label="Demo app" aria-orientation="vertical" className="flex flex-col gap-[0.3em]" onKeyDown={onKey}>
          {names.map((n) => (
            <button key={n} id={`app-tab-${n}`} type="button" role="tab" aria-selected={tab === n} aria-controls="app-panel" tabIndex={tab === n ? 0 : -1} onClick={() => setTab(n)}
              className={`min-h-[2.6em] rounded-[0.6em] px-[0.6em] text-left transition-colors duration-300 ${tab === n ? "bg-electric text-white" : "text-silver hover:bg-white/8 hover:text-white"}`}>
              {n}
            </button>
          ))}
        </div>
      </div>
      <div id="app-panel" role="tabpanel" aria-labelledby={`app-tab-${tab}`} className="flex flex-col p-[1.2em]">
        <div className="mb-[0.9em] flex items-center justify-between">
          <p className="text-[1.4em] font-semibold tracking-tight">{tab}</p>
          <p className="rounded-full border border-white/25 px-[0.8em] py-[0.25em] text-[0.88em] text-silver">Demo data</p>
        </div>
        <ul className="flex grow flex-col justify-between">
          {tabs[tab].map(([name, status], i) => (
            <li key={i} data-app-item className="flex items-center justify-between rounded-[0.7em] bg-white/[0.07] px-[1em] py-[0.8em]">
              <span className="flex items-center gap-[0.7em]"><span className={`size-[0.65em] rounded-full ${["bg-warm", "bg-cyan", "bg-sky"][i]}`} />{name}</span>
              <span className="text-silver">{status}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const wires = [
  "M24 62h120v18h-120z", "M470 62h146v18h-146z", "M24 118h270v34h-270z", "M24 164h210v34h-210z", "M24 220h180v14h-180z",
  "M24 262h132v40h-132z", "M340 112h276v212h-276z", "M24 348h184v34h-184z", "M228 348h184v34h-184z", "M432 348h184v34h-184z",
];

function SitePreview() {
  return (
    <svg viewBox="0 0 640 400" className="block w-full rounded-[1em] shadow-[0_2.6em_4.5em_-1.4em_rgb(20_44_86/0.5)]" aria-hidden>
      <rect width="640" height="400" rx="16" fill="#f8fafd" />
      <g fill="none" stroke="#2f6bff" strokeWidth="1.700">{wires.map((d) => <path key={d} data-wire d={d} pathLength="1000" strokeDasharray="1000" />)}</g>
      <g data-site>
        <path d="M0 40H640V384a16 16 0 0 1 -16 16H16a16 16 0 0 1 -16 -16Z" fill="#0f2a57" />
        <text x="24" y="78" fontSize="17" fontWeight="650" fill="#fff">Your business</text>
        <g fill="#8ea9cd"><rect x="440" y="68" width="46" height="7" rx="3.500" /><rect x="502" y="68" width="46" height="7" rx="3.500" /></g><rect x="566" y="58" width="50" height="26" rx="13" fill="#fff" />
        <text fontSize="39" fontWeight="650" letterSpacing="-1.600" fill="#fff"><tspan x="24" y="150">Made well.</tspan><tspan x="24" y="192">Close to home.</tspan></text>
        <rect x="24" y="220" width="220" height="8" rx="4" fill="#8ea9cd" /><rect x="24" y="237" width="172" height="8" rx="4" fill="#6483ab" />
        <rect x="24" y="264" width="138" height="42" rx="21" fill="#ffd894" /><text x="93" y="290.500" textAnchor="middle" fontSize="16" fontWeight="650" fill="#101b30">Enquire now</text>
        <circle cx="478" cy="230" r="134" fill="#1f4a8a" /><circle cx="478" cy="230" r="98" fill="#2c5fa8" /><MiniShop x={367} y={128} s={1.85} />
        <path d="M0 342H640V384a16 16 0 0 1 -16 16H16a16 16 0 0 1 -16 -16Z" fill="#0a1f43" />
        {[24, 228, 432].map((x) => <g key={x}><circle cx={x + 12} cy="371" r="12" fill="#2c5fa8" /><rect x={x + 34} y="361" width="112" height="7" rx="3.500" fill="#b9c6da" /><rect x={x + 34} y="375" width="76" height="6" rx="3" fill="#6483ab" /></g>)}
      </g>
      <g data-seam opacity="0"><path d="M0 40V400" stroke="#8fdcff" strokeWidth="3" /></g>
      <path d="M0 40V16A16 16 0 0 1 16 0H624a16 16 0 0 1 16 16V40Z" fill="#fff" />
      <g fill="#c9d3e3"><circle cx="22" cy="20" r="5" /><circle cx="39" cy="20" r="5" /><circle cx="56" cy="20" r="5" /></g><rect x="200" y="10" width="240" height="20" rx="10" fill="#eef2f8" />
    </svg>
  );
}

function PhonePreview() {
  return (
    <svg viewBox="0 0 180 366" className="block w-full drop-shadow-[0_1.6em_1.8em_rgb(20_44_86/0.45)]" aria-hidden>
      <rect width="180" height="366" rx="30" fill="#0b1326" /><rect x="7" y="7" width="166" height="352" rx="24" fill="#0f2a57" /><rect x="64" y="14" width="52" height="13" rx="6.500" fill="#0b1326" />
      <text x="22" y="54" fontSize="13" fontWeight="650" fill="#fff">Your business</text><path d="M140 46h18M140 53h18" stroke="#fff" strokeWidth="2.200" strokeLinecap="round" />
      <text fontSize="25" fontWeight="650" letterSpacing="-1" fill="#fff"><tspan x="22" y="98">Made well.</tspan><tspan x="22" y="125">Close to</tspan><tspan x="22" y="152">home.</tspan></text>
      <rect x="22" y="168" width="136" height="34" rx="17" fill="#ffd894" /><text x="90" y="189.500" textAnchor="middle" fontSize="13.500" fontWeight="650" fill="#101b30">Enquire now</text>
      <path d="M7 262Q90 196 173 262V335a24 24 0 0 1 -24 24H31a24 24 0 0 1 -24 -24Z" fill="#2c5fa8" /><MiniShop x={30} y={234} />
    </svg>
  );
}

export function GetBuiltSection() {
  return (
    <ServiceChapter chapter={chapters.built} icons={[AppWindow, CodeXml]} build={build} arrangement="visual-center" tone="mist" z="z-30"
      backdrop={<div aria-hidden className="absolute inset-0 bg-[linear-gradient(rgb(47_79_114/0.1)_1px,transparent_1px),linear-gradient(90deg,rgb(47_79_114/0.1)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(70%_70%_at_50%_60%,#000,transparent)]" />}>
      <div className="@container mx-auto w-full max-w-[40rem] stage:max-w-none">
        <div className="relative aspect-[100/84] w-full text-[2.35cqw] [perspective:90em] stage:aspect-[100/62] stage:text-[1.72cqw]">
          <div data-browser className="absolute left-0 top-0 w-[84%] [transform:rotateY(13deg)] stage:w-[76%]"><SitePreview /></div>
          <div data-app className="absolute bottom-0 right-0 h-[24em] w-[72%] stage:bottom-[1em] stage:h-[21em] stage:w-[56%]"><DemoApp /></div>
          <div data-phone className="absolute bottom-0 left-[3%] w-[21%] stage:left-[8%] stage:w-[16%]"><PhonePreview /></div>
        </div>
      </div>
    </ServiceChapter>
  );
}
