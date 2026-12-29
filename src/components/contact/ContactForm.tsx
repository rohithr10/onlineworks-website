"use client";
import { useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { site } from "@/content/site";
import { apiTransport, buildMailto, emptyEnquiry, EnquiryError, validateEnquiry, type Enquiry, type EnquiryTransport } from "@/lib/enquiry";
import { TextField } from "./Field";
import { ServiceSelect } from "./ServiceSelect";

type Key = keyof Enquiry;
type Status = "idle" | "sending" | "sent" | "failed";
const order: Key[] = ["name", "email", "phone", "service", "message"];

export function ContactForm({ transport = apiTransport }: { transport?: EnquiryTransport }) {
  const [values, setValues] = useState(emptyEnquiry);
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState("");
  const trap = useRef<HTMLInputElement>(null);
  /** State updates arrive a render late; this stops a fast double click straight away. */
  const inFlight = useRef(false);
  const sending = status === "sending";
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
    if (inFlight.current) return;
    const firstBad = order.find((k) => errors[k]);
    if (firstBad) {
      setTouched({ name: true, email: true, phone: true, service: true, message: true });
      document.getElementById(firstBad)?.focus();
      return;
    }
    inFlight.current = true;
    setStatus("sending");
    try {
      await transport({ ...values, company_url: trap.current?.value ?? "" });
      setValues(emptyEnquiry);
      setTouched({});
      setStatus("sent");
    } catch (error) {
      setFailure(error instanceof EnquiryError ? error.message : "Your enquiry could not be sent.");
      setStatus("failed");
    } finally {
      inFlight.current = false;
    }
  };

  return (
    <form noValidate onSubmit={submit} aria-busy={sending} className="relative rounded-[2rem] border border-white/12 bg-white/[0.045] p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_50px_100px_-40px_rgb(2_5_16/0.9)] backdrop-blur-xl sm:p-8">
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <input ref={trap} name="company_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <fieldset disabled={sending} className={`min-w-0 space-y-4 transition-opacity duration-300 ${sending ? "opacity-60" : ""}`}>
        <TextField name="name" label="Name" autoComplete="name" required {...bind("name")} />
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField name="email" label="Email" type="email" inputMode="email" autoComplete="email" required {...bind("email")} />
          <TextField name="phone" label="Phone" hint=" (optional)" type="tel" inputMode="tel" autoComplete="tel" {...bind("phone")} />
        </div>
        <ServiceSelect {...bind("service")} />
        <TextField name="message" label="Your message" multiline required {...bind("message")} />
      </fieldset>
      <button type="submit" aria-disabled={sending} className="my-4 flex min-h-15 w-full items-center justify-center gap-2.5 rounded-full bg-soft text-base font-semibold tracking-tight text-ink transition-[background-color,box-shadow,scale] duration-300 hover:bg-white hover:shadow-[0_0_0_5px_rgb(143_220_255/0.16),0_14px_44px_-10px_rgb(47_107_255/0.75)] active:scale-[0.985] aria-disabled:cursor-progress aria-disabled:bg-soft/80">
        {sending && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
        {sending ? "Sending…" : "Send enquiry"}
      </button>
      <p role="status" className="min-h-[2.8em] text-center text-[0.875rem] leading-snug text-silver">
        {status === "idle" && "Your message comes straight to our inbox."}
        {sending && "Sending your enquiry."}
        {status === "sent" && <span className="text-warm">Thank you. Your enquiry has been sent.</span>}
        {status === "failed" && (
          <span className="text-alert">
            {failure} Your details are still here. You can also <a href={buildMailto(values)} className="underline underline-offset-2">email us at {site.email.label}</a>.
          </span>
        )}
      </p>
    </form>
  );
}
