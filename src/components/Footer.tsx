"use client";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import { chapters, site } from "@/content/site";
import { gsap, media } from "@/lib/gsap";
import { WalkRig, type ActorState } from "@/animation/walkRig";
import { AnimatedCustomer, looks } from "./scene/AnimatedCustomer";
import { MiniShop } from "./services/shared";

const BUILD_YEAR = new Date().getFullYear();
const noSubscribe = () => () => {};

/** One last customer, always on the way to the lit shop. */
function FooterStreet() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current!;
    if (!window.matchMedia(media.motion).matches) return;
    const s: ActorState = { x: 30, y: 168, scale: 0.62, opacity: 0, bubble: 0, look: 0, search: 0, rest: 1 };
    const rig = new WalkRig(svg.querySelector<SVGGElement>("[data-actor]")!, s);
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2, paused: true })
      .to(s, { opacity: 1, duration: 0.8 }, 0)
      .to(s, { x: 1092, duration: 13, ease: "none" }, 0)
      .to(s, { opacity: 0, duration: 0.5 }, 12.5);
    const tick = (time: number, delta: number) => rig.render(Math.min(0.05, delta / 1000), time);
    const io = new IntersectionObserver(([e]) => {
      gsap.ticker.remove(tick);
      if (e.isIntersecting) { gsap.ticker.add(tick); tl.play(); } else tl.pause();
    });
    io.observe(svg);
    return () => { io.disconnect(); gsap.ticker.remove(tick); tl.kill(); };
  }, []);
  return (
    <svg ref={ref} aria-hidden viewBox="0 30 1200 144" className="ml-auto block w-full min-w-[46rem] shrink-0 overflow-visible">
      <defs><radialGradient id="ft-glow"><stop stopColor="#ffd894" stopOpacity=".42" /><stop offset="1" stopColor="#ffd894" stopOpacity="0" /></radialGradient></defs>
      <path d="M0 169H1200" stroke="#33496f" strokeWidth="1.500" />
      <ellipse cx="1090" cy="150" rx="190" ry="110" fill="url(#ft-glow)" />
      <MiniShop x={1016} y={70} />
      <AnimatedCustomer id="footer" look={looks.a} start={{ x: 560, y: 168, scale: 0.62 }} phone />
    </svg>
  );
}

export function Footer() {
  const year = useSyncExternalStore(noSubscribe, () => new Date().getFullYear(), () => BUILD_YEAR);
  const link = "inline-flex min-h-11 items-center text-[1.04rem] text-silver transition-colors hover:text-white";
  return (
    <footer className="relative z-40 overflow-clip bg-midnight">
      <div className="shell pb-8 pt-16">
        <div className="flex justify-end"><FooterStreet /></div>
        <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#top" className="text-[clamp(2.4rem,4.6vw,4rem)] font-medium leading-none tracking-[-0.05em]">{site.name}</a>
            <p className="mt-4 text-[1.04rem] text-silver">Be the business they find first.</p>
          </div>
          <nav aria-label="Services">
            <h2 className="mb-2 font-semibold">Services</h2>
            <ul>{Object.values(chapters).map((c) => <li key={c.id}><a className={link} href={`#${c.id}`}>{c.title}</a></li>)}</ul>
          </nav>
          <div>
            <h2 className="mb-2 font-semibold">Contact</h2>
            <ul>
              <li><a className={link} href={site.phone.href}>{site.phone.label}</a></li>
              <li><a className={link} href={site.email.href}>{site.email.label}</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex items-center justify-between border-t border-white/12 pt-6">
          <p className="text-[0.94rem] text-silver">© {year} {site.name}</p>
          <a href="#top" className="group inline-flex min-h-11 items-center gap-3 text-[0.98rem] text-silver transition-colors hover:text-white">
            Back to top
            <span className="grid size-11 place-items-center rounded-full border border-white/20 transition-colors group-hover:border-white/50"><ArrowUp aria-hidden className="size-4.5 transition-transform duration-300 group-hover:-translate-y-0.5" /></span>
          </a>
        </div>
      </div>
    </footer>
  );
}
