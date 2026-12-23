import { site } from "@/content/site";

export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const emptyEnquiry: Enquiry = { name: "", email: "", phone: "", service: "", message: "" };

export function validateEnquiry(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (!e.name.trim()) errors.name = "Enter your name.";
  if (!e.email.trim()) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.email.trim()))
    errors.email = "Enter a full email address, like name@example.com.";
  if (e.phone.trim()) {
    const digits = e.phone.replace(/\D/g, "").length;
    if (!/^[+\d\s().-]+$/.test(e.phone.trim()) || digits < 7 || digits > 15)
      errors.phone = "Enter a valid phone number, or leave this empty.";
  }
  if (!e.service) errors.service = "Choose a service. Pick Other if you are not sure.";
  if (!e.message.trim()) errors.message = "Tell us a little about what you’re building.";
  return errors;
}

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

/**
 * How an enquiry leaves the site. To move to a backend, write a transport that
 * POSTs the enquiry and returns "sent", then pass it to <ContactForm transport={...} />.
 */
export type EnquiryTransport = (e: Enquiry) => Promise<"handed-off" | "sent">;

export const mailtoTransport: EnquiryTransport = async (e) => {
  window.location.href = buildMailto(e);
  return "handed-off";
};
