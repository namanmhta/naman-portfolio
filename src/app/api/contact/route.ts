import { contactEmail } from "../../contact-details";

const maxBytes = 16_384;
const minute = 60_000;
const attempts = new Map<string, { count: number; until: number }>();
const emailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

function reply(status: number, message: string, headers?: HeadersInit) {
  return Response.json({ message }, { status, headers });
}

function limited(key: string) {
  const now = Date.now();
  for (const [entry, value] of attempts) {
    if (value.until <= now) attempts.delete(entry);
  }
  // The global bucket caps provider requests even when clients rotate addresses.
  const keys: [string, number][] = [["all", 20], [key, 4]];
  if (keys.some(([id, cap]) => (attempts.get(id)?.count ?? 0) >= cap)) return true;
  for (const [id] of keys) {
    const existing = attempts.get(id);
    if (existing) existing.count++;
    else attempts.set(id, { count: 1, until: now + minute });
  }
  return false;
}

async function readBody(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let length = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > maxBytes) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const site = request.headers.get("sec-fetch-site");
  if (!origin || (site && site !== "same-origin")) return false;
  if (process.env.CONTACT_ORIGIN) return origin === process.env.CONTACT_ORIGIN;
  try {
    const url = new URL(origin);
    return (url.protocol === "https:" || url.protocol === "http:") && url.host === request.headers.get("host");
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return reply(403, "This request could not be verified.");
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return reply(415, "This request could not be read.");
  }

  const body = await readBody(request);
  if (!body || typeof body !== "object" || !("email" in body) || !("message" in body) ||
      typeof body.email !== "string" || typeof body.message !== "string") {
    return reply(400, "Enter a valid email address and message.");
  }
  const email = body.email.trim();
  const message = body.message.trim();
  if (("website" in body && body.website !== "") || email.length > 254 || !emailPattern.test(email) ||
      message.length < 10 || message.length > 3000) {
    return reply(400, "Enter a valid email and a message of 10–3,000 characters.");
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !from) return reply(503, "Message delivery is currently unavailable. Your draft is still here.");

  const trustedAddress = process.env.VERCEL ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() : null;
  if (limited(`client:${trustedAddress || "shared"}`)) {
    return reply(429, "Too many attempts. Try again in a minute.", { "Retry-After": "60" });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [contactEmail], reply_to: email, subject: "Portfolio enquiry", text: message }),
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) {
      const result: unknown = await response.json();
      if (result && typeof result === "object" && "id" in result && typeof result.id === "string" && result.id) {
        return reply(200, "Signal received.");
      }
    }
  } catch {
    // Keep provider details and credentials out of the response.
  }
  return reply(502, "Your message couldn’t be sent. Please try again.");
}
