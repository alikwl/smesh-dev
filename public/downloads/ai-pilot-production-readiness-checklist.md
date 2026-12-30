# Why AI Pilots Stall Before Production: Production-Readiness Checklist

Companion checklist for: https://smesh.dev/blog/ai-pilots-stall-before-production/

Use this sheet before moving an AI pilot to real users. Every gate needs a clear pass, and every open item needs an owner.

## Why pilots stall (published figures)
- S&P Global Market Intelligence (1,006 IT and business leaders): 42% of companies abandoned the majority of their AI initiatives in 2025, up from 17% in 2024. Top reasons: data privacy, security risk, and cost.
- Gartner: over 40% of agentic AI projects will be canceled by the end of 2027 due to escalating costs, unclear business value, or weak risk controls.
- MIT NANDA (2025, directional — 153 surveys and 52 interviews): only about 5% of custom enterprise AI tools reach production with measurable P&L impact.

## Gate 1 — Narrow v1 Scope
- [ ] One painful workflow is chosen, with a named owner who runs it every week.
- [ ] One measurable outcome is defined.
- [ ] The baseline (time, error rate, or cost today) is measured before the pilot starts.
- [ ] A written list states what v1 deliberately does not do.
- [ ] A go / fix / stop decision date is agreed before the build begins.

## Gate 2 — Structured Evals Before Prompt Tweaks
- [ ] A 30–50 case golden dataset of real inputs exists (see the companion eval template).
- [ ] The dataset includes common cases, edge cases, and cases that must be refused or handed to a human.
- [ ] Every case has an expected outcome and a pass rule.
- [ ] Every prompt or model change runs against the full dataset before deploying.
- [ ] Scores are recorded per prompt/model version so regressions are visible.

## Gate 3 — Prompt Caching and Model Routing
- [ ] The stable prompt prefix (instructions, policies, reference material) comes first so it can be cached.
- [ ] Cache hit rate is measured on real traffic.
- [ ] Cache reads are priced against base input tokens (cache reads on modern Claude models cost 90–95% less than base input tokens, e.g. $0.20 vs $4.00 per million tokens on Claude Opus 5.6).
- [ ] Easier requests are routed to a cheaper model; harder requests go to a stronger model (RouteLLM showed over 85% cost cuts on MT Bench while keeping 95% of GPT-4 quality).
- [ ] Cost per request and cost per successful outcome are tracked at expected production volume.

## Gate 4 — Deterministic Guardrails and Fallbacks
- [ ] JSON outputs are validated with strict schemas; invalid outputs are rejected or retried.
- [ ] Token budgets are capped per request.
- [ ] Every model call has an explicit timeout.
- [ ] When an API times out or fails, the system falls back gracefully (safe default, queued retry, or human handoff) and never returns a guessed answer.
- [ ] Each request is logged with model used, cache hit/miss, token counts, validation result, and whether a fallback fired.
- [ ] Data privacy and security risks are reviewed for every data source the pilot touches.

## Also Run
- [ ] General launch checks from https://smesh.dev/blog/demo-to-production-gap/

## Sign-Off
- **Pilot / workflow:**
- **Outcome metric and baseline:**
- **Golden dataset size:**
- **Eval pass rate (current version):**
- **Cost per successful outcome:**
- **Decision (go / fix / stop):**
- **Owner sign-off:**
- **Review date:**

---
Prepared by **Smesh.dev** (Haider Ali · Founder & Product Engineer)
Free to use, adapt, and keep — 100% yours.
Need help moving an AI pilot into production?
- Website & brief form: https://smesh.dev/contact/
- Email: hello@smesh.dev
- WhatsApp / contact: https://smesh.dev/contact/
- Book a 30-min call: https://calendly.com/oxixxa/30min
