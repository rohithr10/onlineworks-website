import type { NextRequest } from "next/server";
import { cleanEnquiry, validateEnquiry, type EnquiryResponse } from "@/lib/enquiry";
import { buildEnquiryEmail } from "@/server/enquiryEmail";
import { MailConfigError, sendNotification } from "@/server/mailer";
import { createRateLimiter } from "@/server/rateLimit";

const MAX_BODY_BYTES = 32 * 1024;
const MINUTE = 60_000;
const perVisitor = createRateLimiter({ limit: 5, windowMs: 10 * MINUTE });
/** Protects the inbox even if someone rotates through many addresses. */
const overall = createRateLimiter({ limit: 60, windowMs: 60 * MINUTE });

const reply = (status: number, body: EnquiryResponse, headers?: HeadersInit) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

const refuse = (status: number, error: string) => reply(status, { ok: false, error });

/** Browsers always send Origin on a POST, so other websites cannot use this endpoint. */
function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin || !URL.canParse(origin)) return false;
  const { host } = new URL(origin);
  return host === request.headers.get("host") || host === request.headers.get("x-forwarded-host");
}

/** The last entry is the one added by our own proxy; earlier ones can be made up by the client. */
const clientKey = (request: NextRequest) => request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown";

/** Counts bytes as they arrive, because Content-Length can be missing or wrong. */
async function readBody(request: NextRequest): Promise<string | null> {
  if (!request.body) return "";
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  const reader = request.body.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

/** Technical codes only: SMTP replies can quote addresses, so messages stay out of the log. */
function describe(error: unknown) {
  if (error instanceof MailConfigError) return { reason: error.message };
  const { code, command, responseCode } = error as { code?: string; command?: string; responseCode?: number };
  return { code: code ?? "UNKNOWN", command, responseCode };
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return refuse(403, "This request is not allowed.");
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json")
    return refuse(415, "Send the enquiry as JSON.");

  let raw: string | null;
  let body: unknown;
  try {
    raw = await readBody(request);
    if (raw === null) return refuse(413, "That message is too long.");
    body = JSON.parse(raw);
  } catch {
    return refuse(400, "The enquiry could not be read.");
  }

  const enquiry = cleanEnquiry(body);
  if (!enquiry) return refuse(400, "The enquiry could not be read.");
  // A field people never see. Anything in it came from a bot.
  if ((body as { company_url?: unknown }).company_url) return refuse(400, "The enquiry could not be accepted.");

  const fields = validateEnquiry(enquiry);
  if (Object.keys(fields).length) return reply(422, { ok: false, error: "Please check the details and try again.", fields });

  const wait = perVisitor(clientKey(request)) || overall("all");
  if (wait) {
    console.warn("[enquiry] rate limited");
    return reply(429, { ok: false, error: "Too many enquiries were sent just now. Please try again later." }, { "Retry-After": String(wait) });
  }

  const reference = crypto.randomUUID().slice(0, 8);
  try {
    await sendNotification(buildEnquiryEmail(enquiry, new Date()));
  } catch (error) {
    console.error("[enquiry] not delivered", { reference, ...describe(error) });
    return refuse(error instanceof MailConfigError ? 503 : 502, "Your enquiry could not be sent.");
  }
  console.info("[enquiry] delivered", { reference });
  return reply(200, { ok: true });
}
