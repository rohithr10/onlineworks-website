import "server-only";
import { site } from "@/content/site";
import type { Enquiry } from "@/lib/enquiry";
import type { Notification } from "./mailer";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const when = new Intl.DateTimeFormat("en-IN", { dateStyle: "full", timeStyle: "short", timeZone: "Asia/Kolkata" });

/** Tables and inline styles because that is what email clients reliably support. */
export function buildEnquiryEmail(e: Enquiry, receivedAt: Date): Notification {
  const received = `${when.format(receivedAt)} IST`;
  const rows: [label: string, text: string, href?: string][] = [
    ["Name", e.name],
    ["Email", e.email, `mailto:${encodeURIComponent(e.email)}`],
    ["Phone", e.phone || "Not given", e.phone ? `tel:${e.phone.replace(/[^\d+]/g, "")}` : undefined],
    ["Interested in", e.service],
    ["Received", received],
  ];

  const text = [...rows.map(([label, value]) => `${label}: ${value}`), "", "Message:", e.message, "", "Reply to this email to contact this lead directly."].join("\n");

  const rowHtml = rows
    .map(([label, value, href]) => {
      const safe = escapeHtml(value);
      const content = href ? `<a href="${escapeHtml(href)}" style="color:#2f6bff;text-decoration:none">${safe}</a>` : safe;
      return `<tr><td style="padding:12px 16px 12px 0;border-bottom:1px solid #e4eaf3;color:#4d5c73;font-size:14px;width:110px;vertical-align:top">${label}</td><td style="padding:12px 0;border-bottom:1px solid #e4eaf3;color:#101b30;font-size:15px;font-weight:600;word-break:break-word">${content}</td></tr>`;
    })
    .join("");

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
<body style="margin:0;padding:0;background:#e4eaf3">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e4eaf3;font-family:Inter,Helvetica,Arial,sans-serif"><tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden">
<tr><td style="background:#0a1430;padding:28px 32px;border-bottom:4px solid #ffd894"><div style="color:#b9c6da;font-size:14px">${escapeHtml(site.name)}</div><div style="color:#f4f6fa;font-size:24px;font-weight:600;padding-top:6px">New lead from your website</div></td></tr>
<tr><td style="padding:20px 32px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rowHtml}</table></td></tr>
<tr><td style="padding:24px 32px 0"><div style="color:#4d5c73;font-size:14px;padding-bottom:8px">Message</div><div style="background:#f4f6fa;border-radius:12px;padding:18px 20px;color:#101b30;font-size:15px;line-height:1.6;word-break:break-word">${escapeHtml(e.message).replace(/\n/g, "<br>")}</div></td></tr>
<tr><td style="padding:24px 32px 32px;color:#4d5c73;font-size:13px">Reply to this email to contact ${escapeHtml(e.name)} directly.</td></tr>
</table></td></tr></table></body></html>`;

  return { subject: `New Lead - ${e.name} (${e.service})`, text, html, replyTo: { name: e.name, address: e.email } };
}
