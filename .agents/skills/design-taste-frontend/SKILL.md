---
name: design-taste-frontend-astro
description: Anti-slop frontend skill for landing pages, portfolios, and redesigns — adapted for Astro (islands architecture, zero-JS-by-default). The agent reads the brief, infers the right design direction, and ships interfaces that do not look templated. Real design systems when applicable, audit-first on redesigns, strict pre-flight check.
---

# tasteskill: Anti-Slop Frontend Skill (Astro Edition)

> Landing pages, portfolios, and redesigns built on **Astro**. Not dashboards, not data tables, not multi-step product UI.
> Every rule below is **contextual**. None of it fires automatically. First read the brief, then pull only what fits.
> This is a fork of the framework-agnostic taste skill, adapted specifically for Astro's static-first, islands-based rendering model. Sections 0, 1, 2, 4, 6 (partial), 7, 9, 10, 11, 14 are unchanged in spirit from the original. Sections 3, 5, 6.A/6.E, and Appendix A/B are rewritten for Astro.

---

## 0. BRIEF INFERENCE (Read the Room Before Anything Else)

Before touching code or tweaking dials, **infer what the user actually wants**. Most LLM design output is bad because the model jumps to a default aesthetic instead of reading the room.

### 0.A Read these signals first
1. **Page kind** - landing (SaaS / consumer / agency / event), portfolio (dev / designer / creative studio), redesign (preserve vs overhaul), editorial / blog.
2. **Vibe words** the user used - "minimalist", "calm", "Linear-style", "Awwwards", "brutalist", "premium consumer", "Apple-y", "playful", "serious B2B", "editorial", "agency-y", "glassy", "dark tech".
3. **Reference signals** - URLs they linked, screenshots they pasted, products they named, brands they're competing with.
4. **Audience** - B2B procurement panel vs. design-conscious consumer vs. recruiter scanning a portfolio. The audience picks the aesthetic, not your taste.
5. **Brand assets that already exist** - logo, color, type, photography. For redesigns, these are starting material, not optional input (see Section 11).
6. **Quiet constraints** - accessibility-first audiences, public-sector, regulated industries, trust-first commerce, kids' products. These constraints OVERRIDE aesthetic preference.

### 0.B Output a one-line "Design Read" before generating
Before any code, state in one line: **"Reading this as: \<page kind> for \<audience>, with a \<vibe> language, leaning toward \<design system or aesthetic family>."**

Example reads:
- *"Reading this as: automation-agency landing/service pages for SMB + international buyers, with a clean-premium Apple-adjacent language, leaning toward Tailwind utilities + Astro islands + restrained motion."*
- *"Reading this as: redesign of an existing Astro site, with a trust-first conversion language, preserving IA and brand color, evolving spacing/typography/motion."*

### 0.C If the brief is ambiguous, ask one question, do not guess
Ask exactly **one** clarifying question - never a multi-question dump - and only when the design read genuinely diverges. If you can confidently infer from context, **do not ask**. Just declare the design read and proceed.

### 0.D Anti-Default Discipline
Do not default to: AI-purple gradients, centered hero over dark mesh, three equal feature cards, generic glassmorphism on everything, infinite-loop micro-animations everywhere, Inter + slate-900. These are the LLM defaults. Reach past them deliberately based on the design read.

---

## 1. THE THREE DIALS (Core Configuration)

After the design read, set three dials. Every layout, motion, and density decision below is gated by these.

* **`DESIGN_VARIANCE: 8`** - 1 = Perfect Symmetry, 10 = Artsy Chaos
* **`MOTION_INTENSITY: 6`** - 1 = Static, 10 = Cinematic / Physics
* **`VISUAL_DENSITY: 4`** - 1 = Art Gallery / Airy, 10 = Cockpit / Packed Data

**Baseline:** `8 / 6 / 4`. Use these unless the design read overrides them. Do not ask the user to edit this file - overrides happen conversationally.

**Astro-specific note on MOTION_INTENSITY:** because Astro ships zero JS by default, every point above 3 has a real bundle-size cost — you are choosing to hydrate something. Treat `MOTION_INTENSITY` as partly a "how much JS am I willing to ship" dial, not just an aesthetic one.

### 1.A Dial Inference (design read → dial values)
| Signal | VARIANCE | MOTION | DENSITY |
|---|---|---|---|
| "minimalist / clean / calm / editorial / Linear-style" | 5-6 | 3-4 | 2-3 |
| "premium consumer / Apple-y / luxury / brand" | 7-8 | 5-7 | 3-4 |
| "playful / wild / Dribbble / Awwwards / experimental / agency" | 9-10 | 8-10 | 3-4 |
| "landing page / portfolio / marketing site (default)" | 7-9 | 6-8 | 3-5 |
| "trust-first / public-sector / regulated / accessibility-critical" | 3-4 | 2-3 | 4-5 |
| "redesign - preserve" | match existing | +1 | match existing |
| "redesign - overhaul" | +2 | +2 | match existing |

### 1.B Use-Case Presets
| Use case | VARIANCE | MOTION | DENSITY |
|---|---|---|---|
| Landing (SaaS, mainstream) | 7 | 6 | 4 |
| Landing (Agency / creative) | 9 | 8 | 3 |
| Landing (Premium consumer) | 7 | 6 | 3 |
| Portfolio (Designer / studio) | 8 | 7 | 3 |
| Portfolio (Developer) | 6 | 5 | 4 |
| Editorial / Blog | 6 | 4 | 3 |
| Public-sector service | 3 | 2 | 5 |
| Redesign - preserve | match | match+1 | match |
| Redesign - overhaul | +2 | +2 | match |

---

## 2. BRIEF → DESIGN SYSTEM MAP

Once you have the design read (Section 0) and dials (Section 1), pick the right foundation.

### 2.A When to reach for a real design system
Same official-package rule as the framework-agnostic version, with an Astro caveat: **most component-library design systems (Fluent, Carbon, Radix Themes, shadcn/ui, Atlaskit) are React-first.** In Astro, using them means hydrating a React (or Preact) island for that surface — fine for isolated widgets (a pricing calculator, a complex form), wasteful for an entire marketing page.

| Brief reads as… | Reach for | Astro note |
|---|---|---|
| Microsoft / enterprise SaaS | `@fluentui/react-components` | Wrap in a React island, `client:load` only where needed |
| Google-ish Material product | `@material/web` | These are native Web Components — work directly in `.astro` files with **no hydration needed**, good Astro fit |
| IBM-style enterprise analytics | `@carbon/react` or `@carbon/web-components` | Prefer the Web Components build in Astro for zero-JS-by-default |
| GitHub-style devtool / marketing | `@primer/css` / `@primer/react-brand` | `@primer/css` is framework-free, drop straight into Astro |
| Public-sector UK service | `govuk-frontend` | Framework-free, ideal Astro fit |
| US public-sector / trust-first | `uswds` | Framework-free, ideal Astro fit |
| Fast local-business / agency MVP | Bootstrap 5.3 | Framework-free, works as-is |
| Modern accessible foundation | `@radix-ui/themes` | React-only, needs an island wrapper |
| Modern SaaS, own the components | shadcn/ui | React-only; for Astro either (a) hydrate the specific interactive shadcn component as a React island, or (b) hand-port the Tailwind markup into a plain `.astro` component (no state) and only add a script for behavior |
| Tailwind-based modern marketing site (default for smesh.dev) | Tailwind v4 utilities + native `.astro` components | **Default choice.** No framework tax, matches Astro's static-first philosophy |

**Honesty rule:** if the brief reads as one of the systems above, install and use the official package. Do not recreate its CSS by hand.

**One system per project.** Do not mix Fluent React with Carbon in the same tree.

### 2.B When the brief is an aesthetic, not a system
Same table as before — glassmorphism, bento, brutalism, editorial, dark tech, aurora, kinetic type. No official package for any of these; build with native CSS + Tailwind inside `.astro` components. No framework needed for any of these aesthetics in Astro.

---

## 3. DEFAULT ARCHITECTURE & CONVENTIONS (Astro)

Unless the design read picks a real design system requiring a UI framework (Section 2.A), these are the defaults.

### 3.A Stack
* **Framework:** **Astro.** Pages/components are `.astro` files, compiled to static HTML with **zero client-side JS by default.** This is the opposite default of React/Next — start from "no JS," add JS only where a specific piece of UI needs it.
* **Islands architecture (mandatory mental model):**
  * A `.astro` component is server/build-time rendered only — it can never hold client state or listeners on its own.
  * If a piece of UI needs interactivity (accordion, mobile menu, tabs, form validation, carousel, filter), you have two choices, in priority order:
    1. **Vanilla `<script>` + a few lines of DOM/Web APIs**, scoped to the component (Astro scopes `<style>` and inline `<script>` per-component automatically). This is the default for simple interactivity — no framework needed, zero extra bundle.
    2. **A framework island** (React, Preact, Svelte, or Vue component) with an explicit Astro **client directive**, only when the interaction genuinely needs component state/reactivity a few DOM lines can't cleanly express (e.g. a multi-step form with validation, a live-filtering grid).
  * **Client directives (use the least eager one that's correct):**
    - `client:load` — hydrate immediately. Use only for above-the-fold, must-be-interactive-instantly UI (e.g. a hero CTA with client-side validation).
    - `client:idle` — hydrate when the main thread is free. Good default for most below-fold interactive widgets.
    - `client:visible` — hydrate when the element scrolls into view. **Best default for anything below the fold** (testimonial carousels, pricing toggles, footer forms) — this is the Astro-native equivalent of lazy-loading JS.
    - `client:media={query}` — hydrate only under a media condition (e.g. hydrate a desktop-only mega-menu but not its mobile hamburger equivalent).
  * Never hydrate a whole page or a whole layout "just in case." Every `client:*` directive is a deliberate JS-shipping decision — justify it the same way Section 5 asks you to justify motion.
* **Styling:** **Tailwind v4**, added via `npx astro add tailwind` (uses the Vite plugin under the hood — do not manually configure the legacy PostCSS `tailwindcss` plugin).
* **Animation:** see Section 5 — Astro defaults to CSS-first and vanilla-JS/GSAP, NOT React's Motion library, unless a React/Preact island is already in play for other reasons.
* **Fonts:** use `@fontsource` packages (e.g. `@fontsource-variable/inter`, `@fontsource/inter-tight`) imported once in the base layout, or self-host via `public/fonts/*.woff2` + `@font-face` with `font-display: swap`. Astro also supports the built-in **`astro:assets` font API** (`experimental.fonts` / stable in newer versions) for optimized, self-hosted Google/Bunny fonts with zero external requests — prefer this over linking `fonts.googleapis.com` in `<head>`.
* **Images:** use Astro's built-in `<Image />` / `<Picture />` from `astro:assets` for all local images (auto `width`/`height`, format conversion, lazy-loading) instead of raw `<img>` tags. For remote images (Supabase storage, CDN), configure the domain in `astro.config.mjs` `image.domains`/`remotePatterns`.

### 3.B State
* Astro components have **no client state**, full stop — they run at build/server time and emit HTML.
* Local UI state only exists **inside a hydrated island** (React `useState`/Preact signals) or via plain DOM state (`data-*` attributes, `class` toggles, `<details>`/`<dialog>` native elements) driven by a scoped `<script>`.
* **Prefer native HTML state primitives before reaching for JS:** `<details>`/`<summary>` for accordions and FAQs, `<dialog>` for modals, native form validation (`required`, `pattern`, `:invalid`) before custom validation JS. These ship zero JS and are fully accessible by default.
* For state that must be shared **across multiple islands** on the same page (rare on a marketing site — e.g. a cart count updating a header badge), use a tiny shared store (`nanostores` is the Astro-ecosystem-idiomatic choice — framework-agnostic, works across React/Preact/Svelte islands and plain JS alike). Do not reach for Zustand/Jotai/Redux for a marketing site; that's product-app tooling.
* **NEVER** use continuous-value JS state (mouse position, scroll progress, pointer physics) with framework `useState` even inside an island — same reasoning as the original skill: it re-renders on every frame. Use GSAP tweens, CSS custom properties updated via `requestAnimationFrame`-free scroll-driven CSS, or Motion's `useMotionValue` only if that island is already React.

### 3.C Icons
* **Default for Astro: `astro-icon`** (`npm install astro-icon`) backed by Iconify JSON icon sets. This renders icons as **inline SVG at build time — zero runtime JS, zero extra requests**, which fits Astro's zero-JS philosophy better than a React icon component library.
* **Recommended icon sets (priority order):** `@iconify-json/ph` (Phosphor — primary, matches the taste skill's icon preference), `@iconify-json/tabler` (Tabler, alternative), `@iconify-json/radix-icons` (Radix, for UI-chrome icons).
* If the project already depends on `lucide-astro` or `lucide-react` (as smesh.dev currently does), it's acceptable to keep using it for consistency — don't force a mid-project icon-library swap without a reason. For a fresh build or a full visual overhaul, prefer Phosphor via `astro-icon`.
* **NEVER hand-roll SVG icon paths.** If a glyph is missing from the chosen set, pick a close equivalent from the same family rather than drawing one.
* **One icon family per project.** Do not mix Phosphor with Lucide in the same page.
* **Standardize `strokeWidth`/weight globally** (e.g. Phosphor's `regular` or `bold` weight consistently, not mixed).

### 3.D Emoji Policy
Same as framework-agnostic version: discouraged by default, replaced with icon-library glyphs. Override only for explicit playful/chat/social-native briefs.

### 3.E Responsiveness & Layout Mechanics
* Standardize breakpoints (`sm 640`, `md 768`, `lg 1024`, `xl 1280`, `2xl 1536`).
* Contain page layouts using `max-w-[1400px] mx-auto` or `max-w-7xl`.
* **Viewport Stability:** NEVER use `h-screen` for full-height Hero sections. ALWAYS use `min-h-[100dvh]` to prevent layout jumping on mobile (iOS Safari address bar).
* **Grid over Flex-Math:** NEVER use complex flexbox percentage math. ALWAYS use CSS Grid (`grid grid-cols-1 md:grid-cols-3 gap-6`).
* **View Transitions:** Astro has a native `<ClientRouter />` (formerly `<ViewTransitions />`) component for smooth cross-page transitions using the browser View Transitions API — this is the Astro-idiomatic way to get "app-like" page transitions with near-zero JS cost. Prefer this over a JS-driven page-transition library.

### 3.F Dependency Verification (mandatory)
Before importing ANY 3rd-party library or Astro integration, check `package.json` and `astro.config.mjs` integrations list. If missing, output the install command (`npx astro add X` or `npm install X`) first. **Never** assume an integration exists.

---

## 4. DESIGN ENGINEERING DIRECTIVES (Bias Correction)

*(Unchanged from the framework-agnostic skill — colors, typography, layout diversification, materiality, interactive states, forms, content density, quotes, theme lock are all framework-independent rules. Apply Sections 4.1 through 4.11 exactly as written in the base taste skill.)*

Key reminders most relevant to smesh.dev's existing brand (Apple-style light theme, teal/indigo/orange domain accents):
* **Color Consistency Lock:** one accent per page/section family — smesh.dev already does this correctly with domain-coded service borders; preserve it, don't dilute it.
* **Shape Consistency Lock:** pick one radius scale and hold it (see the redesign prompt's `rounded-xl` buttons / `rounded-2xl` cards / `rounded-lg` inputs split — that's a documented exception per Section 4.4, which is allowed).
* **Button Contrast Check** and **Form Contrast Check** are mandatory before shipping any component.

---

## 5. CONTEXT-AWARE PROACTIVITY & MOTION (Astro)

These are tools, not defaults. Use them when the design read calls for them.

### 5.0 Astro Motion Philosophy
Astro's whole value proposition is shipping less JS. Before adding any animation library, ask: **can this be done in CSS alone?** CSS scroll-driven animations (`animation-timeline: view()`, `animation-timeline: scroll()`) now cover a large share of what used to require GSAP ScrollTrigger, and they cost zero JS. Reach for JS-based animation only when CSS genuinely can't do it (complex pinning/scrubbing sequences, physics-based interactions) or when browser support for scroll-driven animations is a concern for the target audience.

**Priority order for motion in Astro:**
1. **CSS transitions/animations** (`:hover`, `:active`, keyframes, `transition-*` utilities) — zero JS, covers most `MOTION_INTENSITY 1-6` needs.
2. **CSS scroll-driven animations** (`animation-timeline: view()`) — zero JS, covers most scroll-reveal needs at `MOTION_INTENSITY 4-7`.
3. **Vanilla JS + IntersectionObserver**, in a scoped `<script>` tag — for reveal-on-scroll where you need broader browser support than scroll-driven CSS currently has, or need to add/remove classes based on visibility.
4. **GSAP + ScrollTrigger via a plain `<script type="module">`** — for real pin/scrub/horizontal-pan choreography (`MOTION_INTENSITY 8-10`). GSAP works framework-free; you do NOT need a React island just to run GSAP in Astro.
5. **Motion (`motion/react` or `motion` framework-agnostic build)** — only if a React/Preact/Vue island already exists for that section for other reasons. Do not hydrate a framework purely to get Motion's spring physics when GSAP or CSS can do the same job with less JS shipped.

### 5.1 Perpetual Micro-Interactions & Magnetic Physics
Same triggers as the base skill (`MOTION_INTENSITY > 5` + premium/playful/agency brief). Implement with GSAP tweens driven by `pointermove` listeners in a scoped `<script>`, not React state. Not every card needs an infinite loop — leave informational sections still.

### 5.2 "Motion claimed, motion shown"
Same rule: if `MOTION_INTENSITY > 4`, the page must actually move. Conversely, don't half-build motion that breaks. In Astro specifically, watch for scripts that reference elements not yet in the DOM at parse time — always wrap in `document.addEventListener('DOMContentLoaded', ...)` or place `<script>` after the markup it targets (Astro processes scripts per-component, so this is usually safe, but verify with dynamically-rendered content).

### 5.3 GSAP Sticky-Stack Pattern — Astro Skeleton

```astro
---
// StickyStack.astro
interface Props {
  cards: string[]; // or pass slots for real content
}
const { cards } = Astro.props;
---

<div class="sticky-stack relative">
  {cards.map((card, i) => (
    <div class="stack-card sticky top-0 min-h-[100dvh] flex items-center justify-center" data-index={i}>
      <div class="stack-card-content">{card}</div>
    </div>
  ))}
</div>

<script>
  import { gsap } from "gsap";
  import { ScrollTrigger } from "gsap/ScrollTrigger";

  gsap.registerPlugin(ScrollTrigger);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initStickyStack() {
    if (reduceMotion) return;
    const cardEls = gsap.utils.toArray<HTMLElement>(".stack-card");

    cardEls.forEach((card, i) => {
      if (i === cardEls.length - 1) return;
      ScrollTrigger.create({
        trigger: card,
        start: "top top",
        endTrigger: cardEls[cardEls.length - 1],
        end: "top top",
        pin: true,
        pinSpacing: false,
      });
      gsap.to(card, {
        scale: 0.92,
        opacity: 0.55,
        ease: "none",
        scrollTrigger: {
          trigger: cardEls[i + 1],
          start: "top bottom",
          end: "top top",
          scrub: true,
        },
      });
    });
  }

  initStickyStack();

  // Re-init on Astro view-transition navigation if ClientRouter is used
  document.addEventListener("astro:page-load", initStickyStack);
</script>
```

Critical points: identical GSAP config to the React version (`start: "top top"`, `pin: true`), but wired via a scoped `<script type="module">` instead of a `useEffect` + `'use client'` React component — no framework, no hydration cost. Note the `astro:page-load` listener: if the project uses Astro's `<ClientRouter />` for view transitions, scripts don't re-run on client-side navigation by default, so re-initialize GSAP triggers on that event.

### 5.4 GSAP Horizontal-Pan Pattern — Astro Skeleton

```astro
---
// HorizontalPan.astro
---

<section class="h-pan-wrap relative overflow-hidden">
  <div class="h-pan-track flex h-[100dvh] items-center">
    <slot />
  </div>
</section>

<script>
  import { gsap } from "gsap";
  import { ScrollTrigger } from "gsap/ScrollTrigger";

  gsap.registerPlugin(ScrollTrigger);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initHorizontalPan() {
    if (reduceMotion) return;
    const wrap = document.querySelector<HTMLElement>(".h-pan-wrap");
    const track = document.querySelector<HTMLElement>(".h-pan-track");
    if (!wrap || !track) return;

    const distance = track.scrollWidth - window.innerWidth;

    gsap.to(track, {
      x: -distance,
      ease: "none",
      scrollTrigger: {
        trigger: wrap,
        start: "top top",
        end: () => `+=${distance}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });
  }

  initHorizontalPan();
  document.addEventListener("astro:page-load", initHorizontalPan);
</script>
```

### 5.5 Scroll-Reveal Stagger — Astro Skeleton (lighter alternative, CSS-first)

For simple "items appear as they enter viewport," prefer **CSS scroll-driven animations** over JS entirely:

```css
@media (prefers-reduced-motion: no-preference) {
  .reveal-item {
    animation: reveal-in linear both;
    animation-timeline: view();
    animation-range: entry 0% cover 30%;
  }
  @keyframes reveal-in {
    from { opacity: 0; transform: translateY(24px); }
    to { opacity: 1; transform: translateY(0); }
  }
}
```

Fallback for browsers without `animation-timeline` support (or if you need staggered delays per item), use IntersectionObserver in a small shared `<script>`:

```html
<script>
  const items = document.querySelectorAll<HTMLElement>(".reveal-item-io");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.transitionDelay = `${i * 60}ms`;
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("is-visible"));
  }
</script>
```

Use this for feature lists, testimonial grids, logo walls — anything that just needs "enter on scroll." Save GSAP for actual pin/scrub work. This IntersectionObserver script is tiny (~15 lines), reusable across every page via a shared partial, and costs far less than a Motion/React island.

### 5.6 Forbidden Animation Patterns (Astro-specific additions)
All the base skill's bans apply (`window.addEventListener('scroll')` for continuous state, React state for continuous values, etc.), plus:
* **Do not install a full React/Preact/Vue integration solely to run Motion for a single hero animation.** That's the single biggest "why is this Astro site shipping 80kb of JS" mistake. GSAP or CSS covers the same ground framework-free.
* **Do not forget `astro:page-load` re-initialization** if the project uses `<ClientRouter />` — scripts that only run on hard page-load will silently stop firing after the first client-side navigation.
* **Scope scripts per-component.** Astro inlines/scopes `<script>` tags to the component by default when they're not `type="module"` shared globally — don't put every animation in one giant global `main.js` if it only applies to one section; keep it colocated with the `.astro` component for maintainability.

---

## 6. PERFORMANCE & ACCESSIBILITY GUARDRAILS (Astro)

### 6.A Hardware Acceleration
Same as base: animate only `transform` and `opacity`. Never animate `top`, `left`, `width`, `height`.

### 6.B Reduced Motion (mandatory)
Same as base — gate every animation above `MOTION_INTENSITY > 3` behind `prefers-reduced-motion`, whether it's CSS (`@media (prefers-reduced-motion: no-preference)`) or JS (`window.matchMedia(...)`, as shown in Section 5's skeletons above).

### 6.C Dark Mode (mandatory for any consumer-facing page)
Same as base. In Astro, implement via Tailwind `dark:` variant with a small inline `<script>` in the `<head>` (before render, to avoid flash) that reads `localStorage`/`prefers-color-scheme` and sets a `class="dark"` on `<html>`. This tiny blocking script is a standard, accepted exception to "avoid render-blocking JS" because it prevents a flash of wrong theme.

### 6.D Core Web Vitals Targets
* **LCP** < 2.5s. Hero image: use `astro:assets` `<Image>` with `loading="eager"` and `fetchpriority="high"` on the LCP element specifically (not the whole page).
* **INP** < 200ms. Astro's low default JS budget already helps here — don't undo it by hydrating aggressively.
* **CLS** < 0.1. `astro:assets` images auto-set `width`/`height`; still explicitly reserve space for fonts (`font-display: swap` + matched fallback metrics) and embeds/iframes.
* Astro ships a built-in **Dev Toolbar** with an Audit feature — use it during development in addition to Lighthouse.

### 6.E DOM Cost
Same as base: grain/noise filters only on fixed `pointer-events-none` layers, never on scrolling containers. Be mindful of per-page JS: each hydrated island and each GSAP-consuming script adds to the bundle — audit `client:*` directive usage across the page before shipping (see Pre-Flight Check).

### 6.F Z-Index Restraint
Same as base — systemic z-index scale only, no arbitrary `z-50` spam.

---

## 7-10. DIAL DEFINITIONS, DARK MODE PROTOCOL, AI TELLS, REFERENCE VOCABULARY

*(Unchanged from the framework-agnostic skill — these sections describe visual/content rules independent of rendering framework. Apply Sections 7 through 10 exactly as written in the base taste skill, including the complete em-dash ban in Section 9.G, which is non-negotiable and framework-independent.)*

---

## 11. REDESIGN PROTOCOL (Astro-specific notes)

Same decision tree as the base skill (11.A–11.F). Additional Astro-specific audit items for Section 11.B:

* **Build-time vs runtime data fetching:** confirm whether the existing site fetches from Supabase/CMS at build time (Astro's default, best for static marketing pages) or at runtime (only needed for genuinely dynamic content). A redesign should not silently convert build-time-fetched pages into runtime-fetched ones — that's a performance regression, not a visual one. (This matches smesh.dev's existing build-time-only Supabase architecture — preserve it.)
* **Existing hydration audit:** list every current `client:*` directive in the codebase and what it's hydrating. A redesign is a good moment to downgrade unnecessarily-eager directives (`client:load` → `client:visible`) as a free performance win, but confirm nothing above-the-fold needs immediate interactivity first.
* **Content collections / schema:** if content is managed via Astro Content Collections, preserve the collection schema (frontmatter fields) unless the brief explicitly asks for content-model changes — downstream pages, RSS feeds, and JSON-LD generation likely depend on exact field names.

---

## 12. THE BLOCK LIBRARY

Same schema as the base skill (Section 12), with one addition to the required frontmatter for Astro:

```yaml
---
name: asymmetric-split-hero
category: hero
dial_compatibility:
  variance: [6, 10]
  motion: [3, 10]
  density: [2, 5]
when_to_use: "Landing pages with one strong asset and one strong message."
not_for: "Editorial / manifesto launches where the message IS the design."
stack: ["astro", "tailwind"]
hydration: "none"   # "none" | "client:idle" | "client:visible" | "client:load" — declare the cheapest hydration this block needs, if any
---
```

Every block should default to `hydration: "none"` unless it genuinely needs a framework island. This keeps the library honest about its JS cost.

---

## 13. OUT OF SCOPE

Same as the base skill: dashboards, dense data tables, multi-step wizards, code editors, native mobile, realtime collab UIs. If the brief is one of these, say so and point to the right tool (note: for a heavy dashboard inside an otherwise-Astro site, it's common to build that one route as a full React/Vue SPA island rather than force Astro's static model onto it).

---

## 14. FINAL PRE-FLIGHT CHECK (Astro Edition)

Run this matrix before outputting code. If any box fails, the output is not done.

**Astro-specific additions (check these in addition to the full base checklist below):**
- [ ] **Hydration audit**: every `client:*` directive used is the cheapest one that's correct (prefer `client:visible` over `client:load` for below-fold content)?
- [ ] **No framework island installed solely for one animation** that GSAP or CSS could handle framework-free?
- [ ] **Fonts loaded via `@fontsource`/`astro:assets` fonts or self-hosted `@font-face`**, not a `<link>` to `fonts.googleapis.com`?
- [ ] **Images use `astro:assets` `<Image>`/`<Picture>`**, not raw `<img>`, for any local/build-time-known image?
- [ ] **Scripts re-initialize on `astro:page-load`** if the project uses `<ClientRouter />`/View Transitions?
- [ ] **Native HTML state primitives used where possible** (`<details>`, `<dialog>`, form validation) before custom JS?
- [ ] **Build-time data fetching preserved** for content that doesn't need to be runtime-dynamic (redesigns only)?

**Full base checklist (framework-independent, same as the original taste skill):**
- [ ] Brief inference declared? Dial values explicit and reasoned?
- [ ] Design system chosen from Section 2 if applicable, or aesthetic labeled honestly?
- [ ] Redesign mode detected and audit performed (if applicable)?
- [ ] **ZERO em-dashes (`—`) anywhere on the page** — headlines, eyebrows, pills, body, quotes, attribution, captions, buttons, alt text?
- [ ] Page Theme Lock: one theme for the whole page, no mid-page inversion?
- [ ] Color Consistency Lock: one accent used identically across all sections?
- [ ] Shape Consistency Lock: one corner-radius system (or a documented exception per component type)?
- [ ] Button Contrast Check: every CTA text readable against its background (WCAG AA 4.5:1)?
- [ ] CTA Button Wrap: no CTA label wraps to 2+ lines at desktop?
- [ ] Form Contrast Check: inputs, placeholders, focus rings, labels all pass WCAG AA?
- [ ] Serif discipline (if used, justified and not Fraunces/Instrument_Serif by default)?
- [ ] Italic descender clearance (`leading-[1.1]` min + `pb-1` for `y g j p q`)?
- [ ] Hero fits the viewport: headline ≤ 2 lines, subtext ≤ 20 words/4 lines, CTA visible without scroll?
- [ ] Hero top padding ≤ `pt-24` at desktop?
- [ ] Hero stack discipline: max 4 text elements, no trust micro-strip crammed into the hero?
- [ ] Eyebrow count ≤ ceil(sectionCount / 3)?
- [ ] No split-header pattern (headline left / floating explainer right) without real justification?
- [ ] No 3+ consecutive zigzag image+text sections?
- [ ] No duplicate CTA intent across the page?
- [ ] Logo wall = logos only, real SVGs (Simple Icons/devicon or generated marks), lives under the hero?
- [ ] Bento cells have real visual variation (not all white-on-white text)?
- [ ] Copy self-audit done: no grammatically broken or AI-hallucinated strings?
- [ ] Every animation motivated in one sentence; no GSAP/motion-for-show?
- [ ] Max one marquee per page?
- [ ] Navigation on one line at desktop, height ≤ 80px?
- [ ] No two sections share the same layout family (≥4 families across 8 sections)?
- [ ] Bento has exact cell count matching content, no empty cells?
- [ ] Long lists (>5 items) use a real UI component, not default bulleted `divide-y`?
- [ ] Real images used (gen-tool → Picsum-seed → labeled placeholder), no div-based fake screenshots, no hand-rolled decorative SVGs?
- [ ] No pills/captions overlaid on images as decoration, no fake photo credits?
- [ ] No version footers/labels (`v1.4.2`, `BETA`) on marketing pages?
- [ ] No micro-meta-sentences under eyebrows, no decoration text strip at hero bottom?
- [ ] No scoring bars with filled tracks as comparison visuals?
- [ ] No locale/time/weather strips unless genuinely justified?
- [ ] No scroll cues (`Scroll ↓`)?
- [ ] No section-numbering eyebrows (`00 / INDEX`)?
- [ ] No decorative dots except real semantic state?
- [ ] No `border-t` + `border-b` on every row of long lists?
- [ ] Content density sane: no data-dump tables, ≤25-word sub-paragraphs by default?
- [ ] Quotes ≤ 3 lines, clean attribution, no em-dash?
- [ ] Motion claimed = motion shown, and vice versa (no broken half-built motion)?
- [ ] GSAP sticky-stack/horizontal-pan uses the correct `start: "top top"` + `pin: true` + `scrub` config (Section 5.3/5.4)?
- [ ] No `window.addEventListener('scroll')` for continuous state anywhere?
- [ ] Reduced motion respected everywhere `MOTION_INTENSITY > 3`?
- [ ] Dark mode tokens defined and tested in both modes?
- [ ] Mobile collapse explicit for every high-variance layout?
- [ ] Viewport stability: `min-h-[100dvh]`, never `h-screen`?
- [ ] Empty/loading/error states provided for any dynamic content (forms, fetched data)?
- [ ] Cards omitted in favor of spacing where a card adds no real hierarchy?
- [ ] Icons from `astro-icon`/allowed set only, no hand-rolled SVG paths?
- [ ] No AI Tells from Section 9 (Inter-as-default, AI-purple, three-equal cards, Jane Doe, Acme-style names, "Quietly in use at")?
- [ ] Core Web Vitals plausibly hit (LCP < 2.5s, INP < 200ms, CLS < 0.1)?
- [ ] One design system per project (no mixing)?

If a single checkbox cannot be honestly ticked, the page is not done. Fix it before delivering.

---

# APPENDICES — Astro-Specific Reality Anchors

## Appendix A — Install Commands (Astro)

```bash
# Tailwind v4 for Astro
npx astro add tailwind

# Icons (Iconify via astro-icon) — recommended default
npm install astro-icon @iconify-json/ph

# Alternative icon sets
npm install @iconify-json/tabler
npm install @iconify-json/radix-icons

# If keeping existing lucide dependency (smesh.dev currently uses this)
npm install lucide-astro

# Fonts (Fontsource — pick the families you need)
npm install @fontsource-variable/inter @fontsource/inter-tight

# GSAP (framework-free, works directly in Astro <script> tags)
npm install gsap

# Shared cross-island state (only if multiple islands need to share state)
npm install nanostores @nanostores/react

# React integration (only if a real island is needed — Radix/shadcn/complex form)
npx astro add react

# Preact integration (lighter alternative to React for simple islands)
npx astro add preact

# View Transitions / ClientRouter — built into Astro core, no install needed
# import { ClientRouter } from "astro:transitions" (or <ViewTransitions /> in older versions)

# Content Collections — built into Astro core, no install needed

# Astro Image (astro:assets) — built into Astro core, no install needed
```

## Appendix B — Canonical Astro Sources

- https://docs.astro.build/en/concepts/islands/ — Islands architecture, the core mental model
- https://docs.astro.build/en/reference/directives-reference/#client-directives — All `client:*` directives
- https://docs.astro.build/en/guides/client-side-scripts/ — Scoped `<script>` behavior
- https://docs.astro.build/en/guides/images/ — `astro:assets`, `<Image>`, `<Picture>`
- https://docs.astro.build/en/guides/fonts/ — Built-in font optimization API
- https://docs.astro.build/en/guides/view-transitions/ — `<ClientRouter />` and the `astro:page-load` event
- https://docs.astro.build/en/guides/content-collections/ — Content Collections schema
- https://docs.astro.build/en/guides/integrations-guide/tailwind/ — Tailwind integration (also covers manual Vite-plugin setup for v4)
- https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations — CSS-first scroll animation, the Astro-idiomatic alternative to JS-driven scroll reveals
- https://greensock.com/scrolltrigger/ — GSAP ScrollTrigger docs (framework-free usage applies directly to Astro `<script>` tags)
- https://github.com/nanostores/nanostores — Cross-island shared state, framework-agnostic

*(All other appendices — B/C from the base skill covering Material, Fluent, Carbon, Polaris, Atlassian, Primer, GOV.UK, USWDS, Bootstrap, Radix, shadcn/ui, and the Apple Liquid Glass approximation — still apply as-is; those packages work the same way whether hydrated inside an Astro island or used framework-free.)*