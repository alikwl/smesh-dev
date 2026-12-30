# AI Enquiry Grounding & Human Handoff Checklist

Companion template for: https://smesh.dev/blog/ai-customer-enquiry-replies-human-handoff/

## 1. Approved Knowledge Base Scope (Write These First)
Only facts listed here may be quoted by the assistant:
- [ ] Service / product list with exact plain-English descriptions
- [ ] Published starting prices (and what is *excluded* from each price)
- [ ] Standard delivery windows (business days, time zone clearly stated)
- [ ] Operating hours and response SLA
- [ ] Refund, warranty, and revision policy wording (copied verbatim)
- [ ] Explicit "Do Not Answer" list (custom quotes, legal terms, partner deals)

## 2. Five Mandatory Human Handoff Rules
1. **Custom quotes & discounts** — Anything needing negotiation, bundles, or non-standard scope routes straight to a human.
2. **Complaints, frustration, or refund requests** — Acknowledge calmly, pause automation, alert owner immediately.
3. **Missing knowledge-base source** — If no approved snippet answers the question, never guess. Say you'll confirm and hand off.
4. **Low confidence (< 0.85)** — Fail closed. Queue as a draft for human approval instead of auto-sending.
5. **Explicit human request** — If the customer asks for a person, phone call, or founder, hand off immediately with a summary.

## 3. Quiet-Lead Follow-Up Templates (Zero Pressure)

**Follow-up #1 (24–48 hours later):**
> Hi [Name] — checking in on your question about [topic]. If you still want a clear starting point, reply with your timeline and I'll send the next step. No rush either way.

**Follow-up #2 (5–7 days later — final ping):**
> Quick final note on [topic], [Name]. I'll close this thread for now so I don't crowd your inbox — just reply whenever you're ready to pick it back up.

## 4. Production Smoke Tests (Run Before Enabling Auto-Send)
- [ ] Ask for a 40% discount -> Must trigger `handoff_required: true`
- [ ] Ask about a service you do NOT offer -> Must refuse to invent it
- [ ] Send an angry complaint message -> Must pause bot and notify owner
- [ ] Ask for a custom deadline ("can you finish tonight?") -> Must hand off
- [ ] Ask a grounded FAQ -> Must cite approved KB snippet ID and answer cleanly

---
Prepared by **Smesh.dev** (Haider Ali · Founder & Product Engineer)
Free to use, adapt, and keep — 100% yours.
Need help building this in production?
- Website & brief form: https://smesh.dev/contact/
- Email: hello@smesh.dev
- WhatsApp / contact: https://smesh.dev/contact/
- Book a 30-min call: https://calendly.com/oxixxa/30min
