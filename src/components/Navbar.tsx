"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/content/site";
import { PillLink } from "./ui/PillLink";

const links = [
  { label: "Services", href: "#services" },
  { label: "Connect", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 768px)");
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      toggle.current?.focus();
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden
        className={`absolute inset-0 border-b border-white/10 bg-midnight/82 backdrop-blur-xl backdrop-saturate-150 transition-opacity duration-500 ${scrolled && !open ? "opacity-100" : "opacity-0"}`}
      />
      <nav aria-label="Main" className="shell relative z-10 flex h-18 items-center justify-between">
        <a href="#top" onClick={() => setOpen(false)} className="inline-flex min-h-11 items-center text-[1.3rem] font-medium tracking-[-0.03em]">
          {site.name}
        </a>
        <div className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="group relative py-3 text-[0.98rem] text-soft/85 transition-colors hover:text-white">
              {l.label}
              <span className="absolute inset-x-0 bottom-2 h-px origin-right scale-x-0 bg-warm transition-transform duration-500 ease-out-soft group-hover:origin-left group-hover:scale-x-100" />
            </a>
          ))}
          <PillLink href="#contact" size="sm">Let’s Talk</PillLink>
        </div>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="relative -mr-2.5 size-11 md:hidden"
        >
          {[-4, 4].map((y) => (
            <motion.span
              key={y}
              className="absolute left-2.5 top-1/2 -mt-px h-0.5 w-6 rounded-full bg-soft"
              initial={false}
              animate={open ? { y: 0, rotate: y > 0 ? 45 : -45 } : { y, rotate: 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          ))}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 h-dvh overflow-y-auto bg-midnight/92 backdrop-blur-2xl md:hidden"
          >
            <div className="shell flex min-h-full flex-col justify-between gap-10 pb-10 pt-28">
              <ul className="space-y-1">
                {links.map((l, i) => (
                  <motion.li key={l.label} initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06 + i * 0.06, type: "spring", stiffness: 210, damping: 26 }}>
                    <a href={l.href} onClick={() => setOpen(false)} className="display block py-2 text-6xl">{l.label}</a>
                  </motion.li>
                ))}
              </ul>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="space-y-5">
                <a href={site.phone.href} className="block text-xl text-silver">{site.phone.label}</a>
                <PillLink href="#contact" onClick={() => setOpen(false)} className="w-full">Let’s Talk</PillLink>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
