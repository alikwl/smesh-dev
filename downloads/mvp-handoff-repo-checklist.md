# MVP Repository & Production Handoff Checklist

Companion template for: https://smesh.dev/blog/what-14-day-mvp-should-include/

Verify every box before calling a 14-day MVP "shipped":

## 1. Code Ownership & Repository
- [ ] Code lives in the client's GitHub organization/account (no studio lock-in).
- [ ] Clean `main` branch with reproducible build command (`npm ci && npm run build`).
- [ ] `README.md` covers local setup, env vars, deploy steps, and common recovery tasks.
- [ ] `.env.example` lists every required variable name with safe placeholder comments (zero real secrets).

## 2. Environments & Access
- [ ] Separate development and production credentials/databases.
- [ ] Server-only secrets never prefixed with public client env flags (`PUBLIC_`, `NEXT_PUBLIC_`, `VITE_`).
- [ ] Domain DNS, TLS certificate, and hosting dashboard transferred to owner email.
- [ ] Automated daily database backup enabled + at least one restore test documented.

## 3. Operational Readiness
- [ ] Health endpoint returns HTTP 200 and verifies DB reachability.
- [ ] Error alerts route to an inbox/channel someone actually checks.
- [ ] Short 5–10 minute walkthrough video or live call covering deploy, rollback, and user invites.
- [ ] Third-party API spend limits / rate caps configured.

---
Prepared by **Smesh.dev** (Haider Ali · Founder & Product Engineer)
Free to use, adapt, and keep — 100% yours.
Need help building this in production?
- Website & brief form: https://smesh.dev/contact/
- Email: hello@smesh.dev
- WhatsApp / contact: https://smesh.dev/contact/
- Book a 30-min call: https://calendly.com/oxixxa/30min
