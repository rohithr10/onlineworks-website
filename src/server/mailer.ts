import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

/** Names of the missing or invalid settings only; values must never reach a log. */
export class MailConfigError extends Error {}

type MailConfig = { host: string; port: number; user: string; pass: string; from: string; to: string };

function readConfig(): MailConfig {
  const required = ["SMTP_HOST", "SMTP_USER", "SMTP_PASSWORD", "ENQUIRY_FROM", "ENQUIRY_TO"] as const;
  const missing = required.filter((k) => !process.env[k]?.trim());
  if (missing.length) throw new MailConfigError(`Missing ${missing.join(", ")}`);
  const port = Number(process.env.SMTP_PORT?.trim() || 587);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new MailConfigError("Invalid SMTP_PORT");
  const env = (k: (typeof required)[number]) => process.env[k]!.trim();
  return { host: env("SMTP_HOST"), port, user: env("SMTP_USER"), pass: process.env.SMTP_PASSWORD!, from: env("ENQUIRY_FROM"), to: env("ENQUIRY_TO") };
}

let cached: { transporter: Transporter; config: MailConfig } | undefined;

function getMailer() {
  if (cached) return cached;
  const config = readConfig();
  const secure = config.port === 465;
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure,
    // Never fall back to sending the password or an enquiry unencrypted.
    requireTLS: !secure,
    auth: { user: config.user, pass: config.pass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  return (cached = { transporter, config });
}

export type Notification = { subject: string; text: string; html: string; replyTo: { name: string; address: string } };

/** Sender and recipient come from the environment only, so callers cannot relay mail elsewhere. */
export async function sendNotification(message: Notification) {
  const { transporter, config } = getMailer();
  const info = await transporter.sendMail({ ...message, from: config.from, to: config.to });
  if (!info.accepted?.length) throw new Error("No recipient accepted the message");
}
