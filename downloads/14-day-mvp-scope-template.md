# 14-Day Production MVP Scope Template

Companion template for: https://smesh.dev/blog/what-14-day-mvp-should-include/

## 1. The Single Workflow Rule
Write one sentence that defines success for Day 14:
> By Day 14, a real user can **[action A]** → **[system processes B]** → **[verifiable outcome C]** in production without developer intervention.

## 2. In-Scope vs. Cut-to-V2 Boundary

| Must Ship in Days 1–14 | Cut Explicitly to V2 |
| --- | --- |
| Authentication & basic roles (owner vs. member) | SSO / SAML / enterprise SCIM |
| Core end-to-end workflow (1 happy path + clear errors) | Multi-workflow branching automations |
| Real database schema + access rules | Complex analytics warehouse / BI dashboards |
| Production deployment + HTTPS + custom domain | Multi-region active-active failover |
| Structured logs & basic error alerts | Custom internal observability portal |
| Clean owned Git repository + README | White-label theming engine |

## 3. Day-by-Day Cadence
- **Days 1–2 (Lock):** Confirm single workflow, data model, roles, wireframes, and explicit V2 cut list.
- **Days 3–6 (Core Slice):** Auth, database schema + access policies, and end-to-end workflow running on staging.
- **Days 7–10 (Harden):** Validation, fail-closed error handling, mobile responsiveness, email/alert triggers.
- **Days 11–12 (Test):** Signed-out, signed-in, and cross-tenant checks; test real user flows end to end.
- **Days 13–14 (Ship & Own):** Production deploy, backups verified, walkthrough recording, full repo handoff.

## 4. Scope Drift Red Flags (Pause Immediately If Spotted)
- Adding a second persona/role mid-sprint before the first finishes a real task.
- Designing settings pages for features that do not exist yet.
- Building billing tiers before validating that users complete the core workflow.
- Shipping a clickable prototype with hardcoded JSON instead of real auth and persistence.

---
Prepared by **Smesh.dev** (Haider Ali · Founder & Product Engineer)
Free to use, adapt, and keep — 100% yours.
Need help building this in production?
- Website & brief form: https://smesh.dev/contact/
- Email: hello@smesh.dev
- WhatsApp / contact: https://smesh.dev/contact/
- Book a 30-min call: https://calendly.com/oxixxa/30min
