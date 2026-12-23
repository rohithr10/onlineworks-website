"use client";
import { useRef } from "react";
import { Pause, Play } from "lucide-react";
import { layouts, stages } from "@/animation/storyline";
import { media } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { AnimatedCustomer, looks } from "./AnimatedCustomer";
import { Car, Clouds, FarSkyline, GROUND, MidSkyline, Motes, NearRow, SceneDefs, Sky, Streetlight, Tree } from "./City";
import { StoreSpill, Storefront } from "./Storefront";
import { useStorefrontScene } from "./useStorefrontScene";

export function AnimatedStorefront() {
  const root = useRef<HTMLElement>(null);
  const compact = useMediaQuery(media.compact);
  const l = layouts[compact ? "compact" : "wide"];
  const { stage, paused, togglePause, goTo } = useStorefrontScene(root, l);

  const start = (x: number) => ({ x, y: l.ground, scale: l.actorScale });
  const inward = compact ? 40 : 0;

  return (
    <section ref={root} id="street" data-active="false" aria-label="How a customer finds your business" className="relative">
      <svg
        key={compact ? "compact" : "wide"}
        viewBox={l.viewBox}
        preserveAspectRatio="xMidYMax slice"
        role="img"
        aria-label="An evening street. A customer searching on a phone spots the shop called Your business and says Found you. Another asks Price please. The door opens with Yes, come in, and they walk inside."
        className="block overflow-visible h-[116.8vw] w-full select-none md:h-[min(53.75vw,100svh)] md:min-h-[420px]"
      >
        <SceneDefs />
        <g data-layer="sky"><Sky /></g>
        <Clouds />
        <g data-layer="far"><FarSkyline /></g>
        <ellipse cx="800" cy="690" rx="1000" ry="250" fill="url(#ow-env)" opacity=".5" />
        <g data-world="env"><ellipse cx="800" cy="690" rx="1050" ry="380" fill="url(#ow-env)" /></g>
        <g data-layer="mid"><MidSkyline /></g>
        <g data-layer="near"><NearRow /></g>

        <rect x="-60" y={GROUND} width="1720" height="92" fill="url(#ow-pavement)" />
        <g stroke="#0c172e" strokeOpacity=".32" strokeWidth="1.500">
          {[-900, -560, -330, -160, 0, 160, 330, 560, 900].map((d) => <path key={d} d={`M${800 + d * 0.86} ${GROUND}L${800 + d * 1.2} 778`} />)}
          <path d="M-60 726H1660" />
        </g>
        <rect x="-60" y="776" width="1720" height="8" fill="#6f87a9" />
        <rect x="-60" y="784" width="1720" height="90" fill="#0a1224" />
        <g fill="#b9c6da" opacity=".75">
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${40 + i * 190} 822h84l4 7h-92z`} />)}
        </g>

        <Tree x={l.tree} />
        <Storefront bubbleScale={l.bubbleScale} />
        <StoreSpill />
        <Motes />

        <g data-layer="front" className="pointer-events-none">
          {l.lamps.map((x) => <Streetlight key={x} x={x} />)}
        </g>

        <AnimatedCustomer id="c" look={looks.c} start={start(l.enterLeft)} bubble={{ text: "Found you!", scale: l.bubbleScale }} />
        <AnimatedCustomer id="d" look={looks.d} start={start(l.enterRight)} bubble={{ text: "Price please?", scale: l.bubbleScale }} />
        <AnimatedCustomer id="b" look={looks.b} start={start(l.enterRight)} bubble={{ text: "Price please?", scale: l.bubbleScale, shift: compact ? -58 : 0 }} />
        <AnimatedCustomer id="a" look={looks.a} start={start(l.enterLeft)} phone bubble={{ text: "Found you!", scale: l.bubbleScale, shift: inward }} />

        <Car />
      </svg>

      <div className="relative bg-[#0a1224] pb-20 pt-3 stage:pb-28">
        <div className="shell flex items-center gap-4">
          <div className="relative grow">
            <div className="absolute inset-x-0 top-0 h-px bg-white/15" />
            <div data-progress className="absolute inset-x-0 top-0 h-px origin-left bg-warm" style={{ transform: "scaleX(0)" }} />
            <ol className="grid grid-cols-4">
              {stages.map((s, i) => (
                <li key={s}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={stage === i ? "step" : undefined}
                    className={`min-h-11 w-full pt-3 text-left text-[0.78rem] font-medium tracking-tight transition-colors duration-500 sm:text-base ${stage === i ? "text-warm" : "text-silver hover:text-soft"}`}
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <button
            type="button"
            onClick={togglePause}
            aria-label={paused ? "Play the street animation" : "Pause the street animation"}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 text-silver transition-colors hover:border-white/40 hover:text-soft motion-reduce:hidden"
          >
            {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
          </button>
        </div>
      </div>
    </section>
  );
}
