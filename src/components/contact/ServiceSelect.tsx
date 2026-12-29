"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";
import { serviceOptions } from "@/content/site";
import { FieldError, fieldBox, floated, floatLabel } from "./Field";

type Props = { value: string; error?: string; onChange: (v: string) => void; onBlur: () => void };

/** Select-only combobox following the ARIA authoring pattern: arrows, Home/End, type-ahead, Esc. */
export function ServiceSelect({ value, error, onChange, onBlur }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const typed = useRef({ text: "", at: 0 });

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const show = () => {
    setActive(Math.max(0, serviceOptions.findIndex((o) => o === value)));
    setOpen(true);
  };
  const pick = (i: number) => {
    onChange(serviceOptions[i]);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = serviceOptions.length - 1;
    const { key } = e;
    if (key === "Tab") return setOpen(false);
    if (key === "Escape") return setOpen(false);
    if (key === "Enter" || (key === " " && Date.now() - typed.current.at > 600)) {
      e.preventDefault();
      return open ? pick(active) : show();
    }
    const move: Record<string, number> = { ArrowDown: Math.min(last, active + 1), ArrowUp: Math.max(0, active - 1), Home: 0, End: last };
    if (key in move) {
      e.preventDefault();
      if (!open) show();
      else setActive(move[key]);
      return;
    }
    if (key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const now = Date.now();
      const text = (now - typed.current.at < 600 ? typed.current.text : "") + key.toLowerCase();
      typed.current = { text, at: now };
      const hit = serviceOptions.findIndex((o) => o.toLowerCase().startsWith(text));
      if (hit >= 0) {
        setOpen(true);
        setActive(hit);
      }
    }
  };

  return (
    <div>
      <div ref={box} className="relative">
        <button
          type="button" id="service" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls="service-list" aria-required="true"
          aria-labelledby="service-label service-value" aria-invalid={Boolean(error)} aria-describedby="service-error"
          aria-activedescendant={open ? `service-${active}` : undefined}
          onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKeyDown}
          onBlur={() => { setOpen(false); onBlur(); }}
          className={`${fieldBox(error)} flex h-16 items-center justify-between pt-5 text-left`}
        >
          <span id="service-value">{value}</span>
          <ChevronDown aria-hidden className={`-mt-5 size-5 text-silver transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
        </button>
        <span id="service-label" className={`${floatLabel} ${value || open ? floated : ""}`}>Service</span>
        <AnimatePresence>
          {open && (
            <motion.ul
              id="service-list" role="listbox" aria-labelledby="service-label"
              initial={{ opacity: 0, y: -8, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6 }}
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
              className="absolute inset-x-0 top-full z-30 mt-2 origin-top rounded-2xl border border-white/18 bg-[#14264c] p-1.5 shadow-[0_30px_60px_-12px_rgb(2_5_16/0.8)]"
            >
              {serviceOptions.map((o, i) => (
                <li
                  key={o} id={`service-${i}`} role="option" aria-selected={value === o}
                  onPointerDown={(e) => e.preventDefault()} onPointerEnter={() => setActive(i)} onClick={() => pick(i)}
                  className={`flex min-h-11 cursor-pointer items-center justify-between rounded-xl px-3.5 text-[0.95rem] ${i === active ? "bg-white/12 text-white" : "text-[#d3deec]"}`}
                >
                  {o}
                  {value === o && <Check aria-hidden className="size-4.5 text-warm" />}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
      <FieldError id="service-error" error={error} />
    </div>
  );
}
