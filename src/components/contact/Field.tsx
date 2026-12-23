"use client";
import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";

export const fieldBox = (error?: string) =>
  `peer w-full rounded-2xl border bg-white/[0.055] px-5 text-[1.06rem] text-soft outline-none transition-[border-color,background-color,box-shadow] duration-300 hover:bg-white/[0.08] focus:bg-white/[0.09] focus:shadow-[0_0_0_4px_rgb(143_220_255/0.16)] ${error ? "border-alert focus:border-alert" : "border-[#7288ab] focus:border-cyan"}`;

export const floatLabel =
  "pointer-events-none absolute left-5 top-[1.15rem] origin-left text-[1.06rem] text-silver transition-transform duration-300 ease-out-soft";
export const floated = "-translate-y-[0.72rem] scale-[0.76]";

export function FieldError({ id, error }: { id: string; error?: string }) {
  return (
    <div id={id} aria-live="polite">
      <AnimatePresence initial={false}>
        {error && (
          <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden text-[0.94rem] text-alert">
            <span className="block pt-2">{error}</span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

type TextFieldProps = {
  name: string; label: string; value: string; error?: string; required?: boolean; multiline?: boolean;
  type?: string; autoComplete?: string; inputMode?: "tel" | "email"; hint?: ReactNode;
  onChange: (v: string) => void; onBlur: () => void;
};

export function TextField({ name, label, value, error, required, multiline, onChange, onBlur, hint, ...rest }: TextFieldProps) {
  const shared = {
    id: name, name, value, placeholder: " ", required, onBlur,
    "aria-invalid": Boolean(error), "aria-describedby": `${name}-error`,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
  };
  return (
    <div>
      <div className="relative">
        {multiline ? (
          <textarea {...shared} rows={4} className={`${fieldBox(error)} block min-h-36 resize-y pb-4 pt-8`} />
        ) : (
          <input {...shared} {...rest} className={`${fieldBox(error)} h-16 pt-5`} />
        )}
        <label htmlFor={name} className={`${floatLabel} peer-focus:-translate-y-[0.72rem] peer-focus:scale-[0.76] peer-[:not(:placeholder-shown)]:-translate-y-[0.72rem] peer-[:not(:placeholder-shown)]:scale-[0.76]`}>
          {label}{hint}
        </label>
      </div>
      <FieldError id={`${name}-error`} error={error} />
    </div>
  );
}
