"use client";
import { useRef } from "react";
import { gsap, media, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";
import { AnimatedStorefront } from "./scene/AnimatedStorefront";
import { PillLink } from "./ui/PillLink";

const lines = [["Be", "the", "business"], ["they", "find", "first."]];

/** Headline and street share one continuous evening sky, so scrolling is walking into the scene. */
export function HeroSection() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(media.motion, () => {
        gsap.to("[data-hero-copy]", {
          yPercent: -14, opacity: 0, scale: 0.97, ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=520", scrub: 0.4 },
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative overflow-clip bg-[linear-gradient(180deg,#050917_0%,#081230_38%,#0f2a57_72%,#1a4278_100%)]">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="a-ambient absolute left-1/2 top-[8%] h-[46rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(47_107_255/0.26),transparent)]" />
      </div>
      <div data-hero-copy className="shell pointer-events-none relative z-10 [&_a]:pointer-events-auto flex min-h-[calc(100svh-74vw)] flex-col items-center pb-8 pt-28 text-center md:min-h-0 md:pb-0 md:pt-[clamp(6.5rem,14svh,9.5rem)]">
        <h1 className="display text-hero" aria-label="Be the business they find first.">
          {lines.map((words, li) => (
            <span key={li} aria-hidden className="block">
              {words.map((w, wi) => (
                <span key={w}>
                  <span className="focus-in" style={{ "--i": li * 3 + wi } as React.CSSProperties}>{w}</span>
                  {wi < 2 && " "}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p className="rise-in mt-6 max-w-[36ch] text-pretty text-lede leading-snug text-silver md:mt-7" style={{ "--i": 6 } as React.CSSProperties}>
          {site.description}
        </p>
        <div className="rise-in mt-8 flex flex-wrap justify-center gap-3" style={{ "--i": 8 } as React.CSSProperties}>
          <PillLink href="#services">Explore Services</PillLink>
          <PillLink href="#contact" variant="glass">Let’s Talk</PillLink>
        </div>
      </div>
      <div className="relative md:-mt-[9vw]">
        <AnimatedStorefront />
      </div>
    </div>
  );
}
