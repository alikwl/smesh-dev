# Smesh.dev lead intake Worker

Receives project briefs from `https://smesh.dev/contact/`, stores each lead in Cloudflare KV, and emails `oxixxa@gmail.com`.

No API keys belong in the website frontend. The site only posts JSON to `PUBLIC_LEAD_API_URL` (default `https://leads.smesh.dev/api/lead`).

## What it checks

- `POST /api/lead`
- CORS for `https://smesh.dev`, `https://www.smesh.dev`, and local preview ports
- Honeypot field `website_url` (filled = ignored, fake success)
- Minimum fill time of 2 seconds (`started_at`)
- Per-IP rate limit: 5 submissions per 10 minutes, stored in KV
- Optional Cloudflare Turnstile, only when `TURNSTILE_SECRET_KEY` is set as a Worker secret

## One-time deploy

From this folder, logged into Haider's Cloudflare account:

```bash
cd workers/lead-intake
npm install
npx wrangler login
npx wrangler kv namespace create LEADS_KV
```

Paste the returned namespace id into `wrangler.toml` in place of `REPLACE_WITH_KV_NAMESPACE_ID`.

Email sending uses the Cloudflare Email Workers binding `SEND_EMAIL`. Before deploy:

1. Onboard `smesh.dev` for Cloudflare Email Service so `leads@smesh.dev` can send.
2. Verify `oxixxa@gmail.com` as a destination address if Cloudflare requires destination verification.

Then deploy:

```bash
npx wrangler deploy
```

Attach the custom domain `leads.smesh.dev` to this Worker.

Optional Turnstile:

```bash
npx wrangler secret put TURNSTILE_SECRET_KEY
```

If the Worker is not deployed yet, the contact form shows WhatsApp and email fallbacks with the brief prefilled, so a lead is not lost.
