"use client";
import type { RefObject } from "react";
import { gsap, media, useGSAP } from "@/lib/gsap";

export type BuildVisual = (tl: gsap.core.Timeline, root: HTMLElement) => void;

/**
 * One timeline, two ways to play it. Beats run 0 to 10:
 *   0-1.5 arrive · 1.5-4.5 first service · 4.5-6 hand over · 6-9 second service · 9-10 rest
 * Large screens scrub it while the chapter is held by CSS `sticky` (native scrolling, no
 * hijack). Small screens play it as a quiet loop when the visual is in view.
 * With reduced motion nothing runs and the resting composition is simply shown.
 */
export function useChapterTimeline(root: RefObject<HTMLElement | null>, build: BuildVisual) {
  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia();
      const headline = (vars: ScrollTrigger.Vars) =>
        gsap.from("[data-letter]", {
          yPercent: 105, duration: 1.1, stagger: 0.028, ease: "expo.out",
          scrollTrigger: { trigger: el, toggleActions: "play none none reverse", ...vars },
        });

      mm.add(media.stage, () => {
        headline({ start: "top 52%" });
        gsap.from("[data-support]", {
          opacity: 0, y: 34, duration: 0.9, stagger: 0.09, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 42%", toggleActions: "play none none reverse" },
        });
        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 200%", scrub: 0.7 },
        });
        build(tl, el);
        const [one, two] = gsap.utils.toArray<HTMLElement>("[data-service]", el);
        const bars = gsap.utils.toArray<HTMLElement>("[data-bar]", el);
        tl.fromTo(two, { opacity: 0.42 }, { opacity: 1, duration: 0.9 }, 4.9)
          .to(one, { opacity: 0.42, duration: 0.9 }, 4.9)
          .fromTo(bars[0], { scaleX: 0 }, { scaleX: 1, duration: 3.4, ease: "none" }, 1.5)
          .fromTo(bars[1], { scaleX: 0 }, { scaleX: 1, duration: 3.6, ease: "none" }, 5.4)
          .to({}, { duration: 0.01 }, 9.99);

        // Settle back as the next chapter slides over
        if (el.dataset.covered !== "false")
          gsap.to("[data-panel]", {
            scale: 0.94, ease: "none", transformOrigin: "50% 30%",
            scrollTrigger: { trigger: el, start: "bottom 200%", end: "bottom 100%", scrub: true },
          });
      });

      mm.add(media.flow, () => {
        headline({ start: "top 72%" });
        gsap.from("[data-support]", {
          opacity: 0, y: 24, duration: 0.8, stagger: 0.08, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 58%" },
        });
        const visual = el.querySelector("[data-visual]")!;
        const tl = gsap.timeline({
          repeat: -1, repeatDelay: 1.6, defaults: { ease: "power2.inOut" },
          scrollTrigger: { trigger: visual, start: "top 85%", end: "bottom 5%", toggleActions: "play pause resume pause" },
        });
        tl.fromTo(visual, { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0);
        build(tl, el);
        tl.to(visual, { opacity: 0, duration: 0.6 }, 11);
      });
    },
    { scope: root },
  );
}
