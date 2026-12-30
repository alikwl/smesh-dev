# Internal Ops Console: Weekly Handoff Audit & Rollout Sheet

Companion template for: https://smesh.dev/blog/internal-ops-console-what-to-replace-first/

## 1. Rank Your Top 3 Painful Handoffs (Replace Only #1 First)

| Handoff / Sheet | People Involved | Times / Week | Avg Minutes Lost | Error Risk (1–5) | Total Weekly Pain |
| --- | --- | --- | --- | --- | --- |
| Example: Order approvals in chat | Ops + Manager | 45 | 8 min | 5 | High — replace first |
| Handoff 1: | | | | | |
| Handoff 2: | | | | | |
| Handoff 3: | | | | | |

## 2. Role & Permission Matrix Template

| Action | Viewer | Operator | Manager | Owner |
| --- | --- | --- | --- | --- |
| View queue & filter records | Yes | Yes | Yes | Yes |
| Create / claim work item | No | Yes | Yes | Yes |
| Approve / reject sensitive change | No | No | Yes | Yes |
| Export filtered CSV snapshot | No | No | Yes | Yes |
| Change roles / view audit trail | No | No | Read-only | Full |

## 3. Single-Workflow Rollout Plan
- [ ] Keep the old spreadsheet **read-only** for 7 days after cutover as a safety reference.
- [ ] Sit with operators during their first two real shifts to fix awkward filters or labels immediately.
- [ ] Provide a clean **CSV export** on filtered lists so accounting keeps portable snapshots.
- [ ] Export one dated final backup of the legacy sheet before archiving it.
- [ ] Test database restore on staging — backups only count after a verified restore.

---
Prepared by **Smesh.dev** (Haider Ali · Founder & Product Engineer)
Free to use, adapt, and keep — 100% yours.
Need help building this in production?
- Website & brief form: https://smesh.dev/contact/
- Email: hello@smesh.dev
- WhatsApp / contact: https://smesh.dev/contact/
- Book a 30-min call: https://calendly.com/oxixxa/30min
