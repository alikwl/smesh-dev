import { EmailMessage } from "cloudflare:email";

interface Env {
  LEADS_KV: KVNamespace;
  SEND_EMAIL?: { send(message: EmailMessage): Promise<void> };
  NOTIFY_TO?: string;
  NOTIFY_FROM?: string;
  ALLOWED_ORIGINS?: string;
  TURNSTILE_SECRET_KEY?: string;
  ADMIN_READ_KEY?: string;
}

interface LeadInput {
  name?: string;
  email?: string;
  phone?: string;
  package?: string;
  budget?: string;
  brief?: string;
  website_url?: string;
  started_at?: number;
  turnstile_token?: string;
}

const MIN_FILL_MS = 2000;
const RATE_LIMIT = 5;
const RATE_WINDOW_SEC = 60 * 10;

function allowedOrigins(env: Env): string[] {
  return (env.ALLOWED_ORIGINS || "https://smesh.dev")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function corsHeaders(request: Request, env: Env): HeadersInit {
  const origin = request.headers.get("Origin") || "";
  const allow = allowedOrigins(env).includes(origin) ? origin : allowedOrigins(env)[0];
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept, Authorization, X-Admin-Key",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function json(request: Request, env: Env, status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...corsHeaders(request, env),
    },
  });
}

function clean(value: unknown, max: number): string {
  return String(value ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .trim()
    .slice(0, max);
}

function validEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 160;
}

function encodeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").slice(0, 180);
}

function mimeMessage(from: string, to: string, replyTo: string, subject: string, body: string): string {
  return [
    "From: Smesh.dev Leads <" + from + ">",
    "To: " + to,
    "Reply-To: " + replyTo,
    "Subject: " + encodeHeader(subject),
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: 8bit",
    "",
    body.replace(/\r?\n/g, "\r\n"),
  ].join("\r\n");
}

async function verifyTurnstile(env: Env, token: string, ip: string): Promise<boolean> {
  if (!env.TURNSTILE_SECRET_KEY) return true;
  if (!token) return false;
  const body = new FormData();
  body.set("secret", env.TURNSTILE_SECRET_KEY);
  body.set("response", token);
  if (ip) body.set("remoteip", ip);
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body,
  });
  const result = (await response.json()) as { success?: boolean };
  return Boolean(result.success);
}

async function rateLimited(env: Env, ip: string): Promise<boolean> {
  if (!env.LEADS_KV || !ip) return false;
  const key = "rl:" + ip;
  const current = Number((await env.LEADS_KV.get(key)) || "0");
  if (current >= RATE_LIMIT) return true;
  await env.LEADS_KV.put(key, String(current + 1), { expirationTtl: RATE_WINDOW_SEC });
  return false;
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function adminAuthorized(request: Request, env: Env): boolean {
  const expected = env.ADMIN_READ_KEY || "";
  if (!expected) return false;
  const header = request.headers.get("X-Admin-Key") || "";
  const bearer = (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  const provided = header || bearer;
  return Boolean(provided) && timingSafeEqual(provided, expected);
}

async function listLeads(env: Env): Promise<unknown[]> {
  const leads: unknown[] = [];
  let cursor: string | undefined;
  do {
    const page = await env.LEADS_KV.list({ prefix: "lead:", cursor, limit: 100 });
    for (const key of page.keys) {
      const value = await env.LEADS_KV.get(key.name);
      if (!value) continue;
      try {
        leads.push({ key: key.name, ...JSON.parse(value) });
      } catch {
        leads.push({ key: key.name, raw: value });
      }
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor && leads.length < 500);
  return leads;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(request, env) });
    }

    if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/health")) {
      let storage = false;
      try {
        if (env.LEADS_KV) {
          await env.LEADS_KV.get("health:probe");
          storage = true;
        }
      } catch {
        storage = false;
      }
      const email = Boolean(env.SEND_EMAIL && typeof env.SEND_EMAIL.send === "function");
      const ok = storage && email;
      return json(request, env, ok ? 200 : 503, {
        ok,
        service: "smesh-lead-intake",
        bindings: { storage, email },
      });
    }

    if (request.method === "GET" && url.pathname === "/api/leads") {
      if (!adminAuthorized(request, env)) {
        return json(request, env, 401, { ok: false, error: "Unauthorized" });
      }
      const leads = await listLeads(env);
      return json(request, env, 200, { ok: true, count: leads.length, leads });
    }

    if (request.method !== "POST" || url.pathname !== "/api/lead") {
      return json(request, env, 404, { ok: false, error: "Not found" });
    }

    const origin = request.headers.get("Origin");
    if (origin && !allowedOrigins(env).includes(origin)) {
      return json(request, env, 403, { ok: false, error: "Origin not allowed" });
    }

    let input: LeadInput;
    try {
      input = (await request.json()) as LeadInput;
    } catch {
      return json(request, env, 400, { ok: false, error: "Invalid JSON" });
    }

    if (clean(input.website_url, 200)) {
      return json(request, env, 200, { ok: true, id: "received" });
    }

    const started = Number(input.started_at || 0);
    if (!started || Date.now() - started < MIN_FILL_MS) {
      return json(request, env, 400, { ok: false, error: "Please wait a moment and try again." });
    }

    const ip = request.headers.get("CF-Connecting-IP") || "";
    if (await rateLimited(env, ip)) {
      return json(request, env, 429, { ok: false, error: "Too many requests. Try again later." });
    }

    const turnstileOk = await verifyTurnstile(env, clean(input.turnstile_token, 2048), ip);
    if (!turnstileOk) {
      return json(request, env, 400, { ok: false, error: "Spam check failed." });
    }

    const lead = {
      name: clean(input.name, 120),
      email: clean(input.email, 160).toLowerCase(),
      phone: clean(input.phone, 40),
      package: clean(input.package, 120),
      budget: clean(input.budget, 80),
      brief: clean(input.brief, 4000),
    };

    if (!lead.name || !validEmail(lead.email) || !lead.package || !lead.budget || lead.brief.length < 24) {
      return json(request, env, 400, { ok: false, error: "Missing or invalid fields." });
    }

    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();
    const leadKey = "lead:" + createdAt + ":" + id;
    const test = lead.name.toLowerCase().includes("test") || lead.brief.toLowerCase().includes("[test]");
    const record: Record<string, unknown> = { id, createdAt, ...lead, ip, test, emailNotification: "pending" };

    try {
      await env.LEADS_KV.put(leadKey, JSON.stringify(record));
    } catch {
      return json(request, env, 500, { ok: false, error: "Could not save the lead." });
    }

    const to = env.NOTIFY_TO || "oxixxa@gmail.com";
    const from = env.NOTIFY_FROM || "leads@smesh.dev";
    const text = [
      "New Smesh.dev project brief",
      "",
      "Confirmation: " + id,
      "Received: " + createdAt,
      "Name: " + lead.name,
      "Email: " + lead.email,
      "WhatsApp / phone: " + (lead.phone || "-"),
      "Project type: " + lead.package,
      "Budget: " + lead.budget,
      "",
      lead.brief,
    ].join("\n");

    let emailed = false;
    let emailError = "";
    try {
      if (!env.SEND_EMAIL || typeof env.SEND_EMAIL.send !== "function") {
        throw new Error("Email binding is not configured");
      }
      const message = new EmailMessage(from, to, mimeMessage(from, to, lead.email, "New Smesh.dev lead: " + lead.name, text));
      await env.SEND_EMAIL.send(message);
      emailed = true;
    } catch (error) {
      emailed = false;
      emailError = error instanceof Error ? error.message.slice(0, 180) : "email failed";
    }

    // Record the notification outcome on the stored lead so a failed email is never silent.
    try {
      record.emailNotification = emailed ? "sent" : "failed";
      if (!emailed) {
        record.emailError = emailError;
        record.emailFailedAt = new Date().toISOString();
      }
      await env.LEADS_KV.put(leadKey, JSON.stringify(record));
    } catch {
      // The lead itself is already stored; do not fail the visitor's submission.
    }

    return json(request, env, 200, { ok: true, id, emailed, ...(emailed ? {} : { emailError }) });
  },
};
