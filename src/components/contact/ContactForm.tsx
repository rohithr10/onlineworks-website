"use client";
import { useState } from "react";
import { site } from "@/content/site";
import { emptyEnquiry, mailtoTransport, validateEnquiry, type Enquiry, type EnquiryTransport } from "@/lib/enquiry";
import { TextField } from "./Field";
import { ServiceSelect } from "./ServiceSelect";

type Key = keyof Enquiry;
type Status = "idle" | "handed-off" | "sent" | "failed";
const order: Key[] = ["name", "email", "phone", "service", "message"];

export function ContactForm({ transport = mailtoTransport }: { transport?: EnquiryTransport }) {
  const [values, setValues] = useState(emptyEnquiry);
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const errors = validateEnquiry(values);

  const bind = (k: Key) => ({
    value: values[k],
    error: touched[k] ? errors[k] : undefined,
    onChange: (v: string) => { setValues((s) => ({ ...s, [k]: v })); setStatus("idle"); },
    // Leaving an untouched field empty is not a mistake yet; submit will catch it.
    onBlur: () => values[k] && setTouched((t) => ({ ...t, [k]: true })),
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const firstBad = order.find((k) => errors[k]);
    if (firstBad) {
      setTouched({ name: true, email: true, phone: true, service: true, message: true });
      document.getElementById(firstBad)?.focus();
      return;
    }
    try {
      setStatus(await transport(values));
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form noValidate onSubmit={submit} className="space-y-4 rounded-[2rem] border border-white/12 bg-white/[0.045] p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_50px_100px_-40px_rgb(2_5_16/0.9)] backdrop-blur-xl sm:p-8">
      <TextField name="name" label="Name" autoComplete="name" required {...bind("name")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField name="email" label="Email" type="email" inputMode="email" autoComplete="email" required {...bind("email")} />
        <TextField name="phone" label="Phone" hint=" (optional)" type="tel" inputMode="tel" autoComplete="tel" {...bind("phone")} />
      </div>
      <ServiceSelect {...bind("service")} />
      <TextField name="message" label="Your message" multiline required {...bind("message")} />
      <button type="submit" className="min-h-15 w-full rounded-full bg-soft text-[1.08rem] font-semibold tracking-tight text-ink transition-[background-color,box-shadow,scale] duration-300 hover:bg-white hover:shadow-[0_0_0_5px_rgb(143_220_255/0.16),0_14px_44px_-10px_rgb(47_107_255/0.75)] active:scale-[0.985]">
        Open email to send
      </button>
      <p role="status" className="min-h-[2.8em] text-center text-[0.94rem] leading-snug text-silver">
        {status === "handed-off" && <>Your email app should now show the message. Nothing is sent until you press send there. If it didn’t open, write to {site.email.label}.</>}
        {status === "sent" && "Your enquiry has been sent."}
        {status === "failed" && <>That didn’t go through. Please write to {site.email.label}.</>}
        {status === "idle" && "Opens your email app with these details filled in."}
      </p>
    </form>
  );
}
