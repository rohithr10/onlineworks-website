"use client";
import { useRef } from "react";
import { gsap, media, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";
import { ContactForm } from "./ContactForm";

const linkStyle =
  "group relative inline-flex min-h-12 items-center text-[clamp(1.3rem,2.1vw,1.85rem)] font-medium tracking-[-0.03em]";
const Underline = () => (
  <span className="absolute inset-x-0 bottom-1.5 h-px bg-white/25"><span className="block h-full origin-right scale-x-0 bg-warm transition-transform duration-500 ease-out-soft group-hover:origin-left group-hover:scale-x-100" /></span>
);

export function ContactSection() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(media.motion, () => {
        gsap.from("[data-rise]", { y: 44, opacity: 0, filter: "blur(8px)", duration: 1.1, stagger: 0.1, ease: "expo.out", clearProps: "filter,transform", scrollTrigger: { trigger: root.current, start: "top 62%" } });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} id="contact" aria-labelledby="contact-title" className="relative z-40 overflow-clip bg-navy">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="a-ambient absolute -left-[18%] top-[2%] size-[52rem] rounded-full bg-[radial-gradient(closest-side,rgb(47_107_255/0.3),transparent)]" />
        <div className="a-ambient absolute -left-[6%] bottom-[-20%] size-[38rem] rounded-full bg-[radial-gradient(closest-side,rgb(255_216_148/0.12),transparent)] [animation-delay:-9s]" />
      </div>
      <div className="shell relative grid gap-14 py-28 lg:grid-cols-2 lg:gap-[clamp(3rem,7vw,7rem)] lg:py-36">
        <div>
          <h2 data-rise id="contact-title" className="display text-title">Tell us what you’re building.</h2>
          <p data-rise className="mt-6 max-w-[34ch] text-lede leading-snug text-silver">We listen first, then suggest what fits your business.</p>
          <div data-rise className="mt-10 flex flex-col items-start gap-2 lg:mt-14">
            <a href={site.phone.href} className={linkStyle}>{site.phone.label}<Underline /></a>
            <a href={site.email.href} className={linkStyle}>{site.email.label}<Underline /></a>
          </div>
        </div>
        <div data-rise><ContactForm /></div>
      </div>
    </section>
  );
}
