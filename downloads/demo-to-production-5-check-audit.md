# The Demo-to-Production Gap: 5-Check Launch Sign-Off Sheet

Companion checklist for: https://smesh.dev/blog/demo-to-production-gap/

Do not announce launch week until all 5 gates pass on staging and production.

## Gate 1 — Tenant-Safe Sessions & Roles
- [ ] Sessions are issued and verified server-side (HttpOnly, Secure, SameSite cookies or verified short-lived tokens).
- [ ] Every mutating API route reads `userId` and `orgId` from the verified session — **never** from request body or query params.
- [ ] Role checks run on the server for every privileged action (UI hiding buttons is UX, not security).
- [ ] Logout invalidates the active session immediately.

## Gate 2 — Database Rules Tested 3 Ways
For every table holding customer or tenant data, verify automated tests pass for all 3 states:
- [ ] **Signed out:** Returns 401 / zero rows.
- [ ] **Signed in (own tenant):** Reads/writes only rows belonging to that tenant.
- [ ] **Cross-tenant (Tenant A requesting Tenant B's ID):** Returns 403 or 404 / zero rows leaked.
- [ ] Pagination, search, exports, and background jobs apply the same tenant filter.

## Gate 3 — Fail-Closed Error Handling
- [ ] No empty `catch {}` blocks and no HTTP `200 OK` responses wrapping internal errors.
- [ ] External API/LLM calls have explicit timeouts, bounded retries, and safe fallback UI copy.
- [ ] Payment, order, and webhook mutations use idempotency keys to stop duplicate writes.
- [ ] Error messages sent to users stay helpful without leaking stack traces, SQL, or secrets.

## Gate 4 — Server-Only Secrets & Environment Separation
- [ ] Dev, staging, and production use separate API keys, webhook secrets, and databases.
- [ ] Private keys are excluded from client bundles and public env prefixes (`PUBLIC_`, `NEXT_PUBLIC_`, `VITE_`).
- [ ] Secret scanning runs on every pull request in CI.
- [ ] `.env.example` lists variable names only, and a short rotation runbook exists.

## Gate 5 — Structured Logs & Alerts Before Customers Email You
- [ ] Backend emits single-line JSON logs with `timestamp`, `level`, `request_id`, `route`, `status`, `latency_ms`, and `org_id`.
- [ ] Passwords, tokens, Authorization headers, and sensitive PII are redacted automatically.
- [ ] Alerts fire on: elevated 5xx error rate, failed background jobs, webhook verification failures, and uptime checks.
- [ ] Test alert delivered end-to-end to an inbox/channel checked daily during launch week.

## Sign-Off
- **App / Repo:**
- **Staging verified date (UTC):**
- **Rollback commit / tag:**
- **Owner sign-off:**

---
Prepared by **Smesh.dev** (Haider Ali · Founder & Product Engineer)
Free to use, adapt, and keep — 100% yours.
Need help building this in production?
- Website & brief form: https://smesh.dev/contact/
- Email: hello@smesh.dev
- WhatsApp / contact: https://smesh.dev/contact/
- Book a 30-min call: https://calendly.com/oxixxa/30min
