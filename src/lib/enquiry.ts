import { serviceOptions, site } from "@/content/site";

export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const emptyEnquiry: Enquiry = { name: "", email: "", phone: "", service: "", message: "" };

const maxLength: Record<keyof Enquiry, number> = { name: 100, email: 254, phone: 30, service: 60, message: 5000 };

/** Runs in the browser for quick feedback and again on the server, which is the check that counts. */
export function validateEnquiry(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!e.name.trim()) errors.name = "Enter your name.";
  else if (e.name.trim().length > maxLength.name) errors.name = `Use ${maxLength.name} characters or fewer.`;
  if (!e.email.trim()) errors.email = "Enter your email address.";
  else if (e.email.trim().length > maxLength.email || !/^[^\s@,;:<>()[\]"\\]+@[^\s@,;:<>()[\]"\\]+\.[^\s@,;:<>()[\]"\\]{2,}$/.test(e.email.trim()))
    errors.email = "Enter a full email address, like name@example.com.";
  if (e.phone.trim()) {
    const digits = e.phone.replace(/\D/g, "").length;
    if (!/^[+\d\s().-]+$/.test(e.phone.trim()) || digits < 7 || digits > 15 || e.phone.trim().length > maxLength.phone)
      errors.phone = "Enter a valid phone number, or leave this empty.";
  }
  if (!serviceOptions.some((o) => o === e.service)) errors.service = "Choose a service. Pick Other if you are not sure.";
  if (!e.message.trim()) errors.message = "Tell us a little about what you’re building.";
  else if (e.message.trim().length > maxLength.message) errors.message = `Use ${maxLength.message} characters or fewer.`;
  return errors;
}

/** Turns untrusted input into plain trimmed text, or null if it is not an enquiry at all. */
export function cleanEnquiry(input: unknown): Enquiry | null {
  if (typeof input !== "object" || input === null) return null;
  const source = input as Record<string, unknown>;
  const clean = { ...emptyEnquiry };
  for (const key of Object.keys(clean) as (keyof Enquiry)[]) {
    const value = source[key] ?? "";
    if (typeof value !== "string") return null;
    clean[key] =
      key === "message"
        ? value.replace(/\r\n?/g, "\n").replace(/[^\P{Cc}\n\t]/gu, "").trim()
        : // One line each: line breaks here are how email headers get injected.
          value.replace(/[\p{Cc}\u2028\u2029]+/gu, " ").trim();
  }
  return clean;
}

/** Lets a visitor still reach us, with their words intact, when sending fails. */
export function buildMailto(e: Enquiry) {
  const subject = `${e.service} enquiry from ${e.name.trim()}`;
  const body = [
    `Name: ${e.name.trim()}`,
    `Email: ${e.email.trim()}`,
    `Phone: ${e.phone.trim() || "Not given"}`,
    `Service: ${e.service}`,
    "",
    "Message:",
    e.message.trim().replace(/\r?\n/g, "\r\n"),
  ].join("\r\n");
  return `${site.email.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export type EnquiryResponse = { ok: true } | { ok: false; error: string; fields?: EnquiryErrors };

/** Carries a message that is safe and useful to show the visitor. */
export class EnquiryError extends Error {}

/** How an enquiry leaves the site. Resolves only once it has really been accepted for delivery. */
export type EnquiryTransport = (e: Enquiry & { company_url: string }) => Promise<void>;

export const apiTransport: EnquiryTransport = async (e) => {
  let response: Response;
  try {
    response = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(e),
      signal: AbortSignal.timeout(45_000),
    });
  } catch (error) {
    throw new EnquiryError(
      error instanceof DOMException && error.name === "TimeoutError"
        ? "This is taking too long, so we can’t confirm it was sent."
        : "We couldn’t reach the server. Check your connection and try again.",
    );
  }
  const result: EnquiryResponse | null = await response.json().catch(() => null);
  if (response.ok && result?.ok) return;
  throw new EnquiryError(result && !result.ok ? result.error : "Your enquiry could not be sent.");
};
