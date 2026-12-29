# SaaS Stack Audit & Build-vs-Buy Scorecard

Companion checklist for: https://smesh.dev/blog/saas-sprawl-vs-custom-internal-tool/

Use this sheet with the companion SaaS subscription inventory (CSV). Do not enter passwords, payment card numbers, or other secrets.

## 1. Subscription audit
- [ ] Combine company card statements, invoices, reimbursements, and department budgets into one inventory.
- [ ] Give every subscription a named owner and write down the workflow it supports.
- [ ] Convert every charge to an annual cost, including AI and usage-based charges.
- [ ] Compare paid seats with active users and record the activity period checked.
- [ ] Record renewal dates and cancellation notice deadlines.
- [ ] Mark tools that duplicate another tool's job.
- [ ] Check how to export your data from each tool.
- [ ] Mark every handoff where someone copies or retypes data between tools or spreadsheets.
- [ ] Set usage alerts or spending limits where the vendor supports them.

## 2. Quick actions before building
- [ ] Reclaim unused seats.
- [ ] Downgrade plans with features nobody uses.
- [ ] Schedule cancellation of unused tools.
- [ ] Consolidate overlapping tools where one existing product is enough.

## 3. Choose one workflow
Workflow:
Workflow owner:
Tools currently involved:
Spreadsheets or manual handoffs involved:

## 4. Build-vs-buy scorecard
Give one point for each "yes" in the build column. This is a discussion aid, not an automatic decision.

| # | Question | Yes / No | Evidence |
| --- | --- | --- | --- |
| 1 | Is this workflow core to how the business operates or makes money? | | |
| 2 | Does the team repeatedly copy or retype the same data? | | |
| 3 | Do several paid tools cover fragments of this single workflow? | | |
| 4 | Do per-seat fees make it hard to give the right people access? | | |
| 5 | Does the team regularly bend its process to fit a vendor's software? | | |
| 6 | Is it unclear which system holds the correct version of a record? | | |

Build score: ____ / 6

Reasons to keep buying:
- [ ] The workflow is payroll, email, accounting, or another specialist function a vendor handles well.
- [ ] An existing product already fits, or a tool you already pay for covers the need.
- [ ] The process changes so often that the team cannot agree on a first version.
- [ ] Most of the tools involved are still needed by other departments.
- [ ] Nobody can own, host, and maintain a custom tool.

Suggested starting point: 0–2 = keep or consolidate; 3–4 = compare costs in detail; 5–6 = scope a focused internal tool. If any serious reason to keep buying applies, resolve it before choosing to build.

## 5. Cost comparison
Use the same currency throughout.

| Item | Amount |
| --- | --- |
| Comparison period (years) | |
| Annual cost of subscriptions you can cancel or reduce | |
| Weekly hours spent on manual copying and reconciliation | |
| Internal hourly cost estimate | |
| Annual manual cost (weekly hours x 52 x hourly cost) | |
| Initial build cost | |
| Data migration and training cost | |
| Annual hosting, backups, and maintenance | |
| Annual cost of retained tools the workflow still needs | |
| Transition overhead | |

- Current cost = (cancelable subscription cost + annual manual cost) x years
- Custom cost = build + migration and training + transition + (hosting, backups, maintenance + retained tools) x years

Decision: keep / cut / consolidate / build / defer
Approver:
Decision date:

## 6. Cutover and cancellation
- [ ] The first release covers one workflow, with a written list of exclusions.
- [ ] The business controls the repository, hosting accounts, and database.
- [ ] Roles, permissions, audit history, and a tested backup restore are in place.
- [ ] Migrated data has been checked against the original systems.
- [ ] The team has run both systems briefly in parallel, with a rollback plan.
- [ ] Old systems are read-only and final exports are archived.
- [ ] Retired subscriptions are canceled before their notice deadlines.
- [ ] A review date is set to compare actual invoices and manual work with the audit baseline.

## Reference
Zylo 2026 SaaS Management Index (January 29, 2026): https://zylo.com/news/2026-saas-management-index

---
Prepared by **Smesh.dev** (Haider Ali · Founder & Product Engineer)
Free to use, adapt, and keep — 100% yours.
Related: https://smesh.dev/blog/internal-ops-console-what-to-replace-first/
Internal tools service: https://smesh.dev/services/ops-consoles-custom-tools/
