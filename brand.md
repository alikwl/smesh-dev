# Smesh.dev brand system

Single source of truth for the website, future videos, and social templates.
Extracted from the live site on 25 Dec 2026 (branch `phase-1-brand-and-leads`).
CSS tokens live in `src/styles/tokens.css`. Do not invent a second palette.

## Identity

- Studio: **Smesh.dev**
- Founder: **Haider Ali**, Founder & Product Engineer
- Location: Khanewal, Pakistan (PKT / UTC+5)
- Promise: **100% code ownership. You work directly with the engineer.**
- Experience claim: **8+ years** building custom digital systems. Confirmed by Haider Ali on 25 Dec 2026. Keep it.
- Mark: the locked hexagonal **S** logo (crimson `#D91E2A` hexagon outline with a geometric `S`), traced from the approved `smesh-logo-v4` artwork. Three variants:
  - **Dark-surface logo** — `public/images/brand/smesh-logo-dark.svg`, `.png`, `.webp` (1024×1024, transparent background): crimson `#D91E2A` hexagon outline, warm cream `#F3E7DC` geometric `S`. Use on deep navy `#0B1220` and other dark surfaces. The dark footer uses `smesh-logo-dark.svg`.
  - **Light-surface logo** — `public/images/brand/smesh-logo-light.svg`, `.png`, `.webp` (1024×1024, transparent background): crimson `#D91E2A` hexagon outline, deep navy `#0B1220` geometric `S`. Use on warm cream `#F3E7DC` and other light surfaces. The light navbar uses `smesh-logo-light.svg`. `https://smesh.dev/images/brand/smesh-logo-light.png` is the canonical logo in the `Organization` JSON-LD (`ImageObject`, 1024×1024).
  - **Favicon set** — deep navy `#0B1220` tile with the crimson hexagon outline and cream geometric `S`: `public/favicon.svg` (rounded tile), `public/favicon.ico` (16/32/48), `public/favicon-32x32.png`, `public/favicon-192x192.png`, `public/favicon-512x512.png`, and `public/apple-touch-icon.png` (180×180, full-bleed square).
  - The older `public/brand/smesh-logo.svg` / `smesh-logo.png` block-style mark is retired from the site; do not use it for new work.
- Mascot: the existing 3D matte clay character. Do not redesign it.

## Color

| Token | Value | Use |
| --- | --- | --- |
| `--cream` | `#F3E7DC` | Page background, warm cotton cream |
| `--cream-deep` | `#EAD9CB` | Tinted surfaces, quiet chips |
| `--navy` | `#0B1220` | Ink, dark bands, primary dark buttons |
| `--navy-raised` | `#121C2E` | Raised panels on navy |
| `--navy-line` | `#243044` | Dividers on navy |
| `--crimson` | `#D91E2A` | Surgical crimson. One accent: emphasis words, primary CTA, active tab |
| `--slate` | `#6B7280` | Secondary labels |
| `--slate-soft` | `#9CA3AF` | Muted text on navy |
| `--paper-line` | `rgba(11, 18, 32, 0.10)` | Hairlines on cream |

Rules:

- Cream is the canvas. Navy is the authority surface. Crimson is punctuation, never a large fill except the one primary button.
- Dramatic light-vs-dark contrast is welcome. Flat equal-weight card grids are not.
- Do not introduce Calendly blue, purple gradients, or a new accent.
- Body text on cream is navy. Muted copy is `#1C2433`, not low-contrast gray.

## Typography

Locked pairing, loaded from Google Fonts:

- **Plus Jakarta Sans** — UI, headings, body. Weights 400, 500, 700, 800.
- **Playfair Display** — italic emphasis inside headings (`em`), weight 600/700. Crimson.
- **JetBrains Mono** — kickers in consoles, metrics, labels, code. Weights 400, 500, 700.

Scale:

- H1: `clamp(2.6rem, 6vw, 5.1rem)`, weight 800, tracking `-0.03em`, line-height `1.05`
- H2: `clamp(2rem, 4vw, 3.4rem)`
- H3: `clamp(1.25rem, 2vw, 1.6rem)`
- Body: `1.05rem`, line-height `1.65`
- Lede: `1.12rem`, weight 500
- Kicker: `0.78rem`, weight 700, tracking `0.14em`, uppercase

One clear focal point per section. Heading vs body contrast stays strong. Tight line spacing on display type.

## Spacing and layout

- Content shell: `1180px`, side gutter `1rem` desktop, `0.625rem` under 640px.
- Nav height: `76px`.
- Section padding: generous. About `4.5rem` vertical on desktop, `3.2rem` under 640px.
- Break repetitive centered stacks with intentional asymmetry: alternate copy and visual, let a hero visual crop toward an edge.
- Generous breathing room. No cramped boxes, no decorative clutter, no repeated information.
- Mobile tap targets: minimum **44×44px**.

## Radius, border, shadow

- Cards and windows: `18px` (visual cards `20px`)
- Inner tiles: `14px`
- Buttons and inputs: `12px`
- Small chips: `10px`
- Shadow: `0 24px 60px rgba(11, 18, 32, 0.16)`
- Borders: 1px `--paper-line` on cream; `--navy-line` on navy

## Buttons

| Class | Look | Use |
| --- | --- | --- |
| `.btn-primary` | Crimson fill, white label | The one main action |
| `.btn-navy` | Navy fill, cream label | Strong secondary on cream |
| `.btn-ghost` | Transparent, navy hairline | Quiet secondary |
| `.btn-cream` | Cream fill, navy label | Action on a navy band |

- Min height 48px. Weight 700.
- Hover: lift 1px. Active: scale 0.98.
- Hero has **one** main button. A second path is a quiet text link, not a competing button.
- Focus: 2px crimson outline, 3px offset.

## Motion

- Reveal: 600ms ease, 18px rise, once, via `[data-reveal]`.
- Buttons: 180ms. Console windows: 220ms.
- Live dot pulse: 1.8s, crimson.
- `prefers-reduced-motion: reduce`: no animation, no transition, reveals visible immediately, smooth scroll off.
- Motion explains a step. It never covers content and never loops in a way that blocks reading.

## Mascot

- Same 3D matte clay character already on the site (`mascot-hero`, `mascot-console`, `mascot-stand`).
- Use it to explain, welcome, or punctuate. Never as decoration repeated on every card.
- Never cover text, forms, or CTAs.
- Light humor is allowed later. Never mock the customer.
- Future pose set (Phase 4): welcome, thinking, pointing, working, confused, celebrating, sleepy. Same character, same materials.

## Founder portraits

Generated 25 Dec 2026 from the existing portrait, for review:

- `public/images/founder/haider-main.webp` (+ `.avif`) — studio portrait, navy sweater, cream backdrop.
- `public/images/founder/haider-workspace.webp` (+ `.avif`) — at a desk, same likeness and clothing.

These are generated likenesses, not documentary photographs. Haider should confirm they look like him before merge.

## Contact and conversion

- WhatsApp: show only the label "WhatsApp" (button links to `https://wa.me/923422222752`; never print the +92 number)
- Public email: `hello@smesh.dev`
- Booking: `https://calendly.com/oxixxa/30min` — free 30-minute scoping call
- Response promise: replies within 4 business hours (PKT / UTC+5)
- Lead notifications go to `oxixxa@gmail.com` through the Cloudflare Worker. That inbox is not a public address.

## Content guardrails

- No fake clients, testimonials, reviews, logos, metrics, or results.
- Samples use fictional brands and are labelled **Concept sample**.
- Before/after means a real generated output, with tool and date shown.
- No placeholders in production.
- Never put API keys or secrets in frontend code.
- Do not mention retired stack topics from the old site.
- Keep the current colors, fonts, logo, and mascot. New pages, videos, and social templates follow this file.

## Voice

Plain, direct, founder-to-founder English. Specific about what gets built and what the client owns. No hype metrics. Professional and calm.

## Layered visual craft (Phase 2)

Inspired by the clarity of Calendly's product sections, applied only inside this palette:

- **Layered preview cards.** One main UI card on a tinted warm stage (`#F8EFE6` → `--cream-deep`), with a smaller navy card overlapping it at a slight rotation, plus one crimson price chip. Stages clip overflow.
- **Tinted accent surfaces.** Warm cream-deep bands for process sections, `#FFFAF5` paper cards, navy panels for outcomes and final steps, and crimson only for the price block or one chip.
- **Workflow connectors.** Dashed crimson connectors with arrowheads between process steps on desktop; stacked cards on mobile.
- **Asymmetry.** Alternate step cards shift vertically; feature cards span wider than supporting cards.
- **Honest labels.** Mock screens say **Concept sample**. Interactive demos say **Simulated demo** and run only in the browser.
- Never copy Calendly blue, purple gradients, or its typography.
