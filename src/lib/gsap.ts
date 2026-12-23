"use client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Keep in sync with the `stage` custom variant in globals.css. */
export const media = {
  stage:
    "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)",
  flow: "(max-width: 1023.98px) and (prefers-reduced-motion: no-preference), (max-height: 639.98px) and (prefers-reduced-motion: no-preference)",
  motion: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
  compact: "(max-width: 767.98px)",
} as const;

export { gsap, ScrollTrigger, useGSAP };
