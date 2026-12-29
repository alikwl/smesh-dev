import type { BlogPost } from './blog-types';

export const blogPostsPart1: BlogPost[] = [
  {
    number: '01',
    slug: 'turn-product-photo-into-vertical-video-ad',
    title: 'How to turn one product photo into a vertical video ad',
    seoTitle: 'Turn One Product Photo Into a Vertical Video Ad | Smesh.dev',
    description:
      'Turn a single product photo into a 9:16 video ad using a four-scene script, readable captions, natural voiceover pacing, and a clear pre-publish checklist.',
    category: 'Video & Ads',
    audience: 'Small shop owners and food brands with product photos but no video team.',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-26',
    readingMinutes: 6,
    tags: ['video ads', 'vertical video', 'product photography', 'voiceover', 'e-commerce'],
    ogSlug: 'blog-turn-product-photo-into-vertical-video-ad',
    ogTheme: 'navy',
    ogPose: 'pointing',
    ogHeadline: 'One product photo, *four tight scenes.*',
    shortAnswer:
      'You can turn one sharp product photo into a usable 9:16 video ad by locking the hook first, mapping four short scenes around the photo (hook, problem, proof, CTA), writing a voiceover under roughly 55 words, placing captions inside the social safe zone, and finishing on a single order action.',
    keyTakeaways: [
      'A single well-lit photo with clean edges supports slow zoom, pan, crop, and callout motion without looking like a slideshow.',
      'Write the first spoken line and the first visual frame together so viewers know what the product is within three seconds.',
      'Keep captions clear of the bottom caption bar and right-side icon rail in Reels, Shorts, and TikTok.',
      'Check pronunciation of brand and product names in the voiceover before rendering the final export.',
    ],
    sections: [
      {
        id: 'why-first-three-seconds-matter',
        heading: 'Why the first three seconds decide whether a product ad gets watched',
        blocks: [
          {
            type: 'p',
            text: 'On vertical feeds, viewers swipe past slow intros long before a logo animation finishes. When you only have one product photo, the biggest mistake is opening with a static fade-in and generic greeting like "Welcome to our store" or "Looking for quality?" Neither line tells the viewer what they are looking at or why they should stop.',
          },
          {
            type: 'p',
            text: 'Start straight on the product at high contrast with one specific, concrete hook. That could be a sensory detail for a food brand, a packaging problem your product solves, or a direct use case. Motion helps immediately: even a gentle 1.00 to 1.08 scale push over two seconds paired with crisp headline text signals that the video is alive.',
          },
          {
            type: 'callout',
            label: 'Field rule',
            text: 'Mute test your opening frame. If someone scrolls past with sound off, can they identify the product category and the core promise in under two seconds from the photo and headline alone?',
          },
        ],
      },
      {
        id: 'four-scene-structure',
        heading: 'A four-scene structure: hook, problem, proof, call to action',
        blocks: [
          {
            type: 'diagram',
            key: 'photo-to-video-pipeline',
            label: 'System Diagram · 4-Scene Pipeline',
            caption: 'How one clean product photo maps across a 20-second vertical cut while keeping text clear of social app UI overlays.',
            alt: 'Diagram showing one source product photo turning into four timed scenes (Hook 0–3s, Problem 3–9s, Proof 9–16s, CTA 16–20s) beside a 9:16 safe-zone phone frame.',
          },
          {
            type: 'p',
            text: 'Before generating visuals, lock your message with the [five-line AI video ad brief](/blog/how-to-brief-an-ai-video-ad/) so the script sounds like your brand instead of generic ad copy. If viewers tap straight through to buy, pair this video with a fast [one-page WhatsApp shop](/blog/one-page-shop-whatsapp-ordering/) or review our [Video Creation service](/services/video-creation/).',
          },
          {
            type: 'p',
            text: 'With one hero photo, you do not need ten camera angles. You need four intentional beats where each scene gives the eye a different crop, framing, or supporting visual element. Using a 1080×1920 canvas with a deliberate color system keeps all four frames feeling like one cohesive ad rather than unrelated slides.',
          },
          {
            type: 'table',
            caption: 'Four-scene timeline for a 20-second vertical product ad (1080×1920)',
            headers: ['Scene', 'Time', 'Visual treatment from one photo', 'Job of the line'],
            rows: [
              ['1. Hook', '0.0–3.5s', 'Tight hero frame, slow push-in, large headline', 'Name the product or craving immediately'],
              ['2. Problem', '3.5–9.0s', 'Subtle re-frame or darkened background with clean bullets', 'Call out the common frustration with alternatives'],
              ['3. Proof', '9.0–15.5s', 'Close-up crop highlighting jar, texture, or label detail', 'Show real ingredients, specs, or process facts only'],
              ['4. CTA', '15.5–20.0s', 'Full photo locked beside brand mark and single action', 'State one exact next step (WhatsApp, link, or DM)'],
            ],
          },
          {
            type: 'p',
            text: 'Notice that every visual shift corresponds to a spoken beat. On a concept sample like the Shikarpuri Achar product ad on our Demos page, keeping one strong photo anchored while moving typography, proof tags, and zoom targets creates pace without inventing fake lifestyle footage or misleading product claims.',
          },
        ],
      },
      {
        id: 'writing-voiceover-script',
        heading: 'Writing a voiceover script that fits in about 20 seconds',
        blocks: [
          {
            type: 'p',
            text: 'Natural conversational speech lands around 2.5 to 2.8 words per second once you leave room for clean pauses between scenes. That means a 20-second ad should hold roughly 48 to 55 words total. Cramming 85 words into 20 seconds forces the voiceover to rush and leaves zero breathing room for sound effects or visual reveals.',
          },
          {
            type: 'code',
            label: 'Reusable 4-line script template (concept structure)',
            lang: 'text',
            code: `[0.0–3.5s · HOOK]
One concrete detail about the product — 8 to 11 words.

[3.5–9.0s · PROBLEM]
The everyday compromise buyers deal with right now — 12 to 15 words.

[9.0–15.5s · PROOF]
Two or three verifiable facts: ingredients, batch, size, or origin — 14 to 17 words.

[15.5–20.0s · CTA]
One order action and where to tap or message — 9 to 12 words.`,
          },
          {
            type: 'p',
            text: 'If you generate a neural voiceover, always check proper nouns, regional dish names, and brand names by ear. Text-to-speech engines frequently misread South Asian words, acronyms, and coined brand names. Keep exact spelling in your on-screen captions, and pass a phonetic respelling strictly to the TTS input string so both audio and captions stay accurate.',
          },
          {
            type: 'ul',
            items: [
              'Avoid stacking adjectives ("premium, authentic, world-class, delicious"). Pick one concrete fact instead.',
              'Leave 0.3 to 0.5 seconds of quiet room before the closing CTA so the action lands cleanly.',
              'Duck any background music bed well under the voiceover so spoken consonants remain crisp on phone speakers.',
              'Add subtle transition cues (soft whoosh, low thump on the headline, light chime on the CTA) locked to visual cuts, not scattered randomly.',
            ],
          },
        ],
      },
      {
        id: 'caption-safe-zones',
        heading: 'Caption placement that stays readable inside social apps',
        blocks: [
          {
            type: 'p',
            text: 'Instagram Reels, TikTok, and YouTube Shorts all overlay interface buttons over your exported 1080×1920 video. Placing body text in the bottom 250 pixels or against the right edge guarantees that usernames, audio tickers, and like buttons cover your price or WhatsApp number.',
          },
          {
            type: 'table',
            caption: 'Practical 1080×1920 safe margins before publishing',
            headers: ['Edge', 'Minimum clearance', 'What sits there inside social apps'],
            rows: [
              ['Top', '160 px', 'Account chrome, back button, Reels/Shorts header'],
              ['Bottom', '280–340 px', 'Caption preview, username, audio track ticker'],
              ['Right', '140 px', 'Like, comment, share, and save icon rail'],
              ['Left', '72 px', 'Comfortable visual margin away from screen bezel'],
            ],
          },
          {
            type: 'p',
            text: 'Use high contrast between text and background. On a busy product photo, do not drop white text directly onto bright packaging without a backing scrim or solid panel. Short lines of four to six words read faster on a phone screen than wide paragraphs spanning the full width.',
          },
        ],
      },
      {
        id: 'pre-publish-checklist',
        heading: 'A checklist before you publish: facts, sound, and one clear next step',
        blocks: [
          {
            type: 'p',
            text: 'Before exporting or uploading, watch the full video twice on a phone: once with sound completely off, and once on normal speaker volume without headphones.',
          },
          {
            type: 'ol',
            items: [
              'Facts check: every price, weight, ingredient, turnaround time, and delivery region matches what you actually offer today.',
              'Label check: if the video is a concept sample or mock layout, mark it honestly so viewers never mistake it for a customer testimonial.',
              'Audio check: no clipped peaks, background music never fights the voice, and brand names are pronounced correctly.',
              'Readability check: headline, captions, and order link sit inside the safe zone and stay visible long enough to read aloud.',
              'Single CTA check: end with one action — either message on WhatsApp, tap the link, or send a DM — not three competing instructions.',
            ],
          },
          {
            type: 'p',
            text: 'Once that single vertical export looks solid, adapt the same script and visual assets to a 16:9 landscape cut for websites, YouTube, or WhatsApp status headers. You reuse the voiceover and message while matching each container natively.',
          },
        ],
      },
    ],
    service: {
      href: '/services/video-creation/',
      label: 'Video Creation',
      pitch: 'Need a short vertical and landscape product video scripted, voiced, captioned, and exported cleanly?',
    },
    demo: {
      href: '/demos/#shikarpuri-achar-ad',
      label: 'Shikarpuri Achar product ad',
      note: 'Concept sample built with pronunciation-locked voiceover, beat-synced sound cues, and safe-zone typography.',
    },
    walkthrough: {
      href: '/resources/photo-to-ad-with-voiceover/',
      label: 'Photo-to-ad step-by-step walkthrough (Gemini & Google AI Studio)',
    },
    featuredAlt: 'One product photo, four tight scenes — Smesh.dev vertical video ad guide',
    resources: [
      {
        filename: 'product-photo-video-script-template.md',
        title: '4-Scene Vertical Video Script Template',
        format: 'MD',
        description: 'Ready-to-fill 20-second script matrix, 9:16 safe-zone pixel coordinates, and pre-publish QA checklist.',
        includes: ['4-beat timing table (0–20s)', '1080×1920 safe-zone margins', '6-point publish checklist'],
      },
      {
        filename: 'video-ad-shotlist-schema.json',
        title: 'Video Ad Shotlist JSON Schema',
        format: 'JSON',
        description: 'Structured storyboard configuration mapping each scene, voiceover line, caption, and SFX cue.',
        includes: ['4 timed scene objects', 'Safe-zone coordinates', 'Voiceover guardrails'],
      },
    ],
    relatedSlugs: ['how-to-brief-an-ai-video-ad', 'one-page-shop-whatsapp-ordering', 'demo-to-production-gap'],
  },
  {
    number: '02',
    slug: 'ai-customer-enquiry-replies-human-handoff',
    title: 'What an AI should reply to enquiries — and when a human takes over',
    seoTitle: 'AI Enquiry Replies & Human Handoff Rules | Smesh.dev',
    description:
      'Learn how to ground AI enquiry replies in a verified knowledge base, define structured triage fields, avoid invented pricing, and enforce human handoff rules.',
    category: 'AI Systems',
    audience: 'Owners who answer WhatsApp and email enquiries themselves.',
    publishedAt: '2026-12-11',
    updatedAt: '2026-12-26',
    readingMinutes: 7,
    tags: ['AI assistants', 'lead handling', 'knowledge base', 'human handoff', 'WhatsApp'],
    ogSlug: 'blog-ai-customer-enquiry-replies-human-handoff',
    ogTheme: 'cream',
    ogPose: 'thinking',
    ogHeadline: 'Grounded replies. *Clear human handoffs.*',
    shortAnswer:
      'An AI assistant should answer only from facts stored in your approved knowledge base, collect two or three qualifying details into a structured summary, and immediately hand off to a human for complaints, custom quotes, payment or refund details, sensitive disputes, or any question the knowledge base cannot verify.',
    keyTakeaways: [
      'Grounding beats clever prompting: write explicit "unknown" markers so the model never fills gaps with guesses.',
      'Force every triage result into a predictable JSON schema so your inbox alert and follow-up flow stay simple.',
      'Never let a model invent discounts, delivery deadlines, or custom project quotes.',
      'Five hard handoff rules protect customer trust far better than long style instructions.',
    ],
    sections: [
      {
        id: 'grounded-knowledge-base',
        heading: 'Building a knowledge base the assistant is not allowed to go beyond',
        blocks: [
          {
            type: 'p',
            text: 'Most broken customer-reply bots fail for a simple reason: someone pasted a marketing blurb into a system prompt and told the model to "be helpful and close the sale." When a customer asks about Saturday delivery, bulk discounts, or warranties, the model happily invents a confident answer that your business does not honor.',
          },
          {
            type: 'p',
            text: 'Keep your knowledge base short, structured, and strictly factual. Organize it into explicit sections: what you sell, exact prices or starting ranges, turnaround times, areas you serve, accepted payment methods, policies you never bend, and a short "Do not promise" list. Whenever a policy is undecided or varies per client, write "requires human quote" instead of leaving it blank.',
          },
          {
            type: 'ul',
            items: [
              'Offer catalog: product or service name, one-sentence scope, and starting price (or "quoted after brief").',
              'Fulfillment facts: realistic delivery windows, revision counts, business hours, and timezone.',
              'Exclusions: things you explicitly do not build, ship, or discount.',
              'Unknown rule: if the answer is absent from the approved document, state that you will check with the owner rather than speculating.',
            ],
          },
        ],
      },
      {
        id: 'triage-fields',
        heading: 'The triage fields every enquiry should produce',
        blocks: [
          {
            type: 'diagram',
            key: 'ai-enquiry-handoff-flow',
            label: 'Architecture Diagram · Intake & Handoff Gate',
            caption: 'Every inbound message passes through an approved knowledge base and strict JSON schema before a fail-closed gate decides between auto-reply and human escalation.',
            alt: 'Flowchart showing Inbound Enquiry -> Approved KB -> Strict Triage JSON -> Gate splitting into Grounded Auto-Reply (confidence >= 0.85) or Fail-Closed Human Owner Queue.',
          },
          {
            type: 'p',
            text: 'If you are deciding whether automation even makes sense at your current enquiry volume, compare options in [WhatsApp lead bot vs. manual replies](/blog/whatsapp-lead-bot-vs-manual-replies/). Before putting any AI reply workflow live for real buyers, run the five hardening checks in [The Demo-to-Production Gap](/blog/demo-to-production-gap/) — or scope it directly through [Auto Lead Handling](/services/auto-lead-handling/).',
          },
          {
            type: 'p',
            text: 'Before an assistant drafts a reply, have it classify the incoming message into fixed structured fields. Even if you start by pasting messages manually into Claude or another model, structured output turns messy chat threads into scannable records you can review in seconds.',
          },
          {
            type: 'code',
            label: 'Structured enquiry triage payload',
            lang: 'json',
            code: `{
  "intent": "quote_request | product_question | order_status | complaint | spam",
  "urgency": "low | normal | high",
  "known_facts": ["Interested in MVP sprint", "Needs web login and admin view"],
  "missing_details": ["Target launch date", "Budget range"],
  "lead_temperature": "hot | warm | cold",
  "handoff_required": true,
  "handoff_reason": "Custom scope pricing requested",
  "draft_reply": "Thanks for sharing the overview. I have passed the details to Haider for a scoped reply..."
}`,
          },
          {
            type: 'p',
            text: 'Notice how useful handoff_required and handoff_reason are. Instead of hoping the model writes a polite disclaimer buried in paragraph three, your application logic — or your own quick glance — sees a hard boolean flag before anything is sent.',
          },
          {
            type: 'p',
            text: 'When you wire this into a real backend webhook later, validate the model output against a strict schema before saving or replying. If JSON parsing fails, if an enum value falls outside your allowed list, or if handoff_required is missing, fail closed: store the raw enquiry, send yourself an alert, and never fire an unvalidated draft straight to the customer.',
          },
        ],
      },
      {
        id: 'handling-pricing-questions',
        heading: 'Handling pricing questions without inventing numbers',
        blocks: [
          {
            type: 'p',
            text: 'Pricing is the single most common enquiry and the easiest place for an assistant to damage credibility. Separate fixed published prices from variable custom quotes inside your knowledge base.',
          },
          {
            type: 'p',
            text: 'If you have published starting prices (for example, a sprint starting at $450 or a fixed-price product jar), the assistant can quote that exact number along with what it includes. If the buyer asks for custom work, bundles, rush deadlines, or discounts, the assistant should share the published starting floor if appropriate, ask one or two clarifying scope questions, and flag the conversation for your direct quote.',
          },
          {
            type: 'callout',
            label: 'Practical guardrail',
            text: 'Test your prompt against tricky edge cases before going live: "Can you do 40% off for a bulk order?", "Promise me it will ship tomorrow", and "My last order arrived damaged." Every single one should trigger safe wording and a handoff flag.',
          },
        ],
      },
      {
        id: 'five-handoff-rules',
        heading: 'Five clear human handoff rules',
        blocks: [
          {
            type: 'p',
            text: 'Good automation reduces repetitive typing without trapping frustrated customers in a bot loop. Put these five triggers into code or your triage rubric from day one:',
          },
          {
            type: 'ol',
            items: [
              'Complaints, errors, or refund requests: acknowledge neutrally, promise no financial outcome, and alert a human immediately.',
              'Custom pricing, contracts, or discounts: share only published starting ranges and escalate the final quote.',
              'Payment confirmations, bank details, and invoices: keep financial instructions verified by a person or official checkout link, never improvised in chat.',
              'Missing knowledge-base facts: whenever confidence is low or the detail is not documented, stop guessing and route to the owner.',
              'Direct request for a person: if someone asks "Are you a bot?" or "Can I talk to the founder?", answer honestly and hand over right away.',
            ],
          },
        ],
      },
      {
        id: 'following-up-without-pressure',
        heading: 'Following up with quiet leads without pressure',
        blocks: [
          {
            type: 'p',
            text: 'Most enquiries do not go silent because the buyer rejected you — they simply got busy between messages. A polite, low-frequency follow-up cadence recovers genuine interest without sounding pushy or automated.',
          },
          {
            type: 'table',
            caption: 'Calm follow-up cadence for qualified enquiries',
            headers: ['Step', 'Timing', 'Goal of the message', 'Stop condition'],
            rows: [
              ['Reply 1', 'Immediate', 'Answer verified facts, ask max 2 missing details', 'Customer responds or opts out'],
              ['Check-in', '24–48 hours', 'Short one-line nudge referencing their exact topic', 'Customer responds or asks to pause'],
              ['Close loop', '5–7 days', 'Offer to keep the thread open whenever timing fits', 'Stop automated nudges completely'],
            ],
          },
          {
            type: 'p',
            text: 'Never stack daily "Just checking in!" reminders. Two calm touchpoints referencing the actual question outperform aggressive drip sequences and protect your sender reputation on WhatsApp and email.',
          },
        ],
      },
      {
        id: 'common-failure-modes',
        heading: 'Common mistakes that break AI enquiry replies in production',
        blocks: [
          {
            type: 'p',
            text: 'Even with a solid knowledge base, a handful of avoidable wiring mistakes make enquiry assistants feel unreliable within their first week of real traffic. Treat these as pre-launch gates before connecting any live inbox or WhatsApp number.',
          },
          {
            type: 'ul',
            items: [
              'Letting the model edit its own facts from customer claims: if a user writes "Your site said $200," the assistant must re-verify against the knowledge base rather than agreeing politely.',
              'Hiding bot identity: never pretend to be a named employee typing live. A brief honest label ("Automated assistant for quick triage") builds more trust and keeps handoffs smooth.',
              'Sending multi-paragraph walls of text on mobile chat: cap automated draft replies around two short sentences plus one direct question so buyers can scan instantly.',
              'Skipping a fallback alert: if the AI API times out or returns malformed JSON, log the error and route the raw message straight to the owner instead of dropping the lead silently.',
            ],
          },
        ],
      },
    ],
    service: {
      href: '/services/auto-lead-handling/',
      label: 'Auto Lead Handling',
      pitch: 'Want structured enquiry capture, safe draft replies, and clear owner alerts built around your real facts?',
    },
    demo: {
      href: '/demos/#lead-handling-demo',
      label: 'Simulated lead-handling demo',
      note: 'Try typing a sample enquiry to see intent triage, temperature tagging, and handoff routing in action.',
    },
    walkthrough: {
      href: '/resources/customer-enquiry-handling-with-claude/',
      label: 'Customer enquiry handling walkthrough with Claude',
    },
    featuredAlt: 'Grounded replies and clear human handoffs — Smesh.dev AI enquiry systems guide',
    resources: [
      {
        filename: 'ai-enquiry-triage-schema.json',
        title: 'AI Enquiry Triage JSON Schema',
        format: 'JSON',
        description: 'Strict JSON contract validating intent, urgency, KB sources, confidence score, and handoff flags before any reply sends.',
        includes: ['Enum-locked intents & reasons', 'Confidence >= 0.85 gate', 'Owner summary contract'],
      },
      {
        filename: 'human-handoff-rules-checklist.md',
        title: 'Grounded KB & Human Handoff Checklist',
        format: 'MD',
        description: 'Five mandatory escalation rules, approved KB scope checklist, quiet-lead follow-up scripts, and smoke tests.',
        includes: ['5 fail-closed handoff rules', '2 zero-pressure follow-ups', '5 production smoke tests'],
      },
    ],
    relatedSlugs: ['whatsapp-lead-bot-vs-manual-replies', 'internal-ops-console-what-to-replace-first', 'demo-to-production-gap'],
  },
  {
    number: '03',
    slug: 'one-page-shop-whatsapp-ordering',
    title: 'Is a one-page shop with WhatsApp ordering enough to start selling?',
    seoTitle: 'One-Page Shop With WhatsApp Ordering Guide | Smesh.dev',
    description:
      'Find out when a fast one-page shop with WhatsApp order buttons beats a full storefront, what cards must show, and the signs you have outgrown one page.',
    category: 'Web Apps',
    audience: 'Small shops that sell through WhatsApp or Instagram messages.',
    publishedAt: '2026-12-14',
    updatedAt: '2026-12-26',
    readingMinutes: 6,
    tags: ['one-page shop', 'WhatsApp ordering', 'static sites', 'small business', 'web performance'],
    ogSlug: 'blog-one-page-shop-whatsapp-ordering',
    ogTheme: 'navy',
    ogPose: 'working',
    ogHeadline: 'Start fast on *one clear page.*',
    shortAnswer:
      'Yes — for a focused catalogue of roughly 3 to 15 products, a fast single-page site with honest prices, delivery details, and pre-filled WhatsApp order links is often enough to start taking real orders, because it removes account creation, cart abandonment, and maintenance overhead while customers confirm payment directly.',
    keyTakeaways: [
      'A one-page shop replaces repetitive "Price please?" DMs with a shareable, scannable link.',
      'Pre-filled WhatsApp URLs remove typing friction and pass the exact product name and size straight into your chat.',
      'Static hosting (Cloudflare Pages or GitHub Pages) runs fast, stays free at small scale, and needs zero database upkeep.',
      'Move to a full store or custom web app only when inventory sync, automated checkout, or multi-step fulfillment becomes the real bottleneck.',
    ],
    sections: [
      {
        id: 'what-one-page-shop-needs',
        heading: 'What a one-page shop needs, and what it can leave out',
        blocks: [
          {
            type: 'p',
            text: 'When a small brand sells through Instagram or WhatsApp, buyers usually tap a link on their phone with limited patience. Building user accounts, wishlist drawers, mega-menus, and blog sidebars before your first hundred orders only adds clutter and monthly fees.',
          },
          {
            type: 'table',
            caption: 'MVP one-page shop essentials vs features to skip at launch',
            headers: ['Include on day one', 'Leave out until volume justifies it'],
            rows: [
              ['One-line hero explaining what you sell & where you deliver', 'Full-screen autoplay carousels'],
              ['Clean product cards with photo, price, and size/variant', 'User accounts, passwords, and loyalty points'],
              ['Pre-filled WhatsApp order button on every product', 'Complex multi-step checkout if cash-on-delivery dominates'],
              ['Short delivery, exchange, and payment-method note', 'Live recommendation widgets and pop-up wheels'],
              ['Contact block with city, hours, and social handles', 'Multi-page CMS before you even have 20 products'],
            ],
          },
        ],
      },
      {
        id: 'product-cards-that-answer-questions',
        heading: 'Writing product cards that answer price and delivery questions',
        blocks: [
          {
            type: 'p',
            text: 'Think of every question a buyer currently asks inside DMs before buying. Usually it is the same four items: what is inside, how big is it, how much does it cost, and how fast does it arrive? Putting those directly on the card eliminates half the back-and-forth before the WhatsApp chat even opens.',
          },
          {
            type: 'ul',
            items: [
              'Show the exact currency and unit (for example, "Rs 1,800 · 250g jar"), never "DM for price."',
              'Use one honest line describing the product rather than vague hype.',
              'State delivery timing and coverage once in a clear strip right below the grid (plus shipping fee if flat-rate).',
              'Keep aspect ratios identical across all photos with explicit width and height attributes so the page never jumps as images load on mobile.',
            ],
          },
        ],
      },
      {
        id: 'prefilled-whatsapp-links',
        heading: 'Setting up WhatsApp order links with pre-filled product messages',
        blocks: [
          {
            type: 'diagram',
            key: 'one-page-shop-whatsapp',
            label: 'Conversion Flow · One-Page Shop to WhatsApp',
            caption: 'Five friction-free steps take a visitor from a social bio link straight to a pre-filled WhatsApp order message without cart abandonment.',
            alt: 'Five-step horizontal flow from Bio/Ad Link to Product Card to wa.me Builder to Ready Message to Owner Closes order confirmation.',
          },
          {
            type: 'p',
            text: 'Pair your shop link with a crisp 20-second promo cut using [How to turn one product photo into a vertical video ad](/blog/turn-product-photo-into-vertical-video-ad/). Once orders outgrow chat confirmations, review [what a 14-day MVP should include](/blog/what-14-day-mvp-should-include/) or browse our [Web Apps & SaaS builds](/services/web-apps-saas/).',
          },
          {
            type: 'p',
            text: 'Instead of linking every button to a blank chat where the buyer has to type "Hi, I want to order…", URL-encode a concise pre-filled message containing the product name and price. You receive structured intent immediately, and the customer only has to tap send and add their address.',
          },
          {
            type: 'code',
            label: 'Pre-filled WhatsApp order link pattern (HTML)',
            lang: 'html',
            code: `<a
  href="https://wa.me/923000000000?text=Hi%2C%20I%20would%20like%20to%20order%20Oudh%20Candle%20(Rs%201%2C800).%20Qty%3A%201"
  target="_blank"
  rel="noopener noreferrer"
>
  Order Oudh on WhatsApp
</a>`,
          },
          {
            type: 'p',
            text: 'Use your full international number with no plus sign, spaces, or dashes inside wa.me/. Always run dynamic message text through encodeURIComponent() if generating links from JavaScript, and label placeholder numbers clearly while testing (just like our Noor & Wick concept sample in the Resources section).',
          },
          {
            type: 'p',
            text: 'Pair every WhatsApp link with basic page hygiene so buyers clicking from Instagram or mobile search do not bounce before the button loads: compress product photos to WebP under roughly 100 KB each, keep total page weight small with zero heavy JS bundles, give every button a minimum 48 px tap height, and place a short sticky order or WhatsApp anchor bar only if it never obscures prices on narrow 390 px screens.',
          },
        ],
      },
      {
        id: 'hosting-and-domain',
        heading: 'Free hosting options and when a custom domain is worth it',
        blocks: [
          {
            type: 'p',
            text: 'A static HTML/CSS page (or a lightweight Astro build) deploys in seconds on Cloudflare Pages or GitHub Pages with HTTPS enabled automatically and zero server bills. For a shop testing demand, that beats paying for a bloated plugin stack every month.',
          },
          {
            type: 'p',
            text: 'Buy a short custom domain early once you know you will keep selling under that brand name. It is easier to read aloud, builds more confidence in ad links than a generic subdomain, and lets you move hosting later without breaking every link saved in old WhatsApp chats or Instagram bios.',
          },
          {
            type: 'table',
            caption: 'Quick launch comparison for a first one-page shop',
            headers: ['Approach', 'Recurring hosting cost', 'Best fit'],
            rows: [
              ['Static HTML / Astro on GitHub Pages or Cloudflare Pages', '$0 at low-to-medium traffic', 'Fastest page load, total ownership, simple WhatsApp ordering'],
              ['Custom domain pointing to static host', 'Domain renewal only (typically yearly)', 'Ad links, printed packaging QR codes, long-term brand trust'],
              ['Full custom storefront or web app', 'Hosting + DB usage as volume grows', 'Multi-item carts, online checkout, live stock, staff fulfillment'],
            ],
          },
        ],
      },
      {
        id: 'signs-you-outgrew-one-page',
        heading: 'Signs you have outgrown one page and need a full store or web app',
        blocks: [
          {
            type: 'p',
            text: 'Starting simple does not lock you in. Upgrade when your daily workflow shows real friction that a single page cannot solve:',
          },
          {
            type: 'ol',
            items: [
              'Orders involve 3+ items per basket frequently, so buyers want a cart with live shipping calculation.',
              'Stock sells out fast enough that manual "out of stock" edits leave customers ordering unavailable variants.',
              'Online card or wallet checkout is required because buyers live outside your cash-on-delivery area.',
              'You pass 20–30 SKUs across distinct categories where filtering and search save real time.',
              'Multiple team members fulfill orders and need order statuses, courier tracking, and an audit trail rather than scrolling a shared phone.',
            ],
          },
          {
            type: 'p',
            text: 'At that point, you have validated demand, real customer questions, and product photos ready — which makes scoping a proper storefront or custom web app faster and far less risky.',
          },
        ],
      },
      {
        id: 'launch-day-checklist',
        heading: 'Ten-minute mobile QA check before sharing your shop link',
        blocks: [
          {
            type: 'p',
            text: 'Most small shop traffic arrives from an Instagram bio, story sticker, or forwarded WhatsApp message — almost entirely on mid-range Android phones over mobile data. Run this quick check on your own phone before posting the link publicly.',
          },
          {
            type: 'ol',
            items: [
              'Tap every single WhatsApp order button and confirm the exact product name, variant, and price land cleanly inside the pre-filled chat draft.',
              'Check image loading on a normal cellular connection: crisp photos, zero stretched crops, and no layout jump while cards appear.',
              'Verify prices, shipping fee rules, delivery cities, and cash-on-delivery notes match your current stock sheet word for word.',
              'Test readability at arm’s length in daylight: high contrast between text and card background, readable font size, and generous spacing around buttons.',
              'Paste the URL into a WhatsApp chat to yourself and confirm the link preview title, description, and image display properly. Need a clean, accessible UI without burning sprint days on color picking? Copy one of our [6 WCAG-verified SaaS UI color & font systems](/blog/saas-ui-color-type-systems/).',
            ],
          },
        ],
      },
    ],
    service: {
      href: '/services/web-apps-saas/',
      label: 'Web Apps & SaaS',
      pitch: 'Ready to move beyond a single static page into a fast custom storefront, portal, or multi-user web app you own outright?',
    },
    demo: {
      href: '/demos/#before-after',
      label: 'Before / after design slider',
      note: 'Compare a cluttered starter layout against a focused, mobile-first conversion layout.',
    },
    walkthrough: {
      href: '/resources/one-page-shop-with-claude/',
      label: 'No-code one-page shop walkthrough with Claude',
    },
    featuredAlt: 'Start fast on one clear page — Smesh.dev one-page WhatsApp shop guide',
    resources: [
      {
        filename: 'whatsapp-order-link-builder.js',
        title: 'WhatsApp Order Link Builder (JS)',
        format: 'JS',
        description: 'Zero-dependency helper function that generates clean, URL-encoded wa.me order links with product, variant, quantity, and city.',
        includes: ['Copy-paste ES module function', 'Clean newline encoding', 'Working usage example'],
      },
      {
        filename: 'one-page-shop-launch-qa.md',
        title: 'One-Page Shop Spec & Mobile QA Sheet',
        format: 'MD',
        description: 'Minimum viable section spec, 10-minute real-phone QA check, and clear signals for when to upgrade to a custom app.',
        includes: ['4-section page blueprint', '8 mobile QA checks', 'Upgrade trigger scorecard'],
      },
    ],
    relatedSlugs: ['what-14-day-mvp-should-include', 'turn-product-photo-into-vertical-video-ad', 'whatsapp-lead-bot-vs-manual-replies'],
  },
  {
    number: '04',
    slug: 'what-14-day-mvp-should-include',
    title: 'What a 14-day MVP should include before you build the full product',
    seoTitle: 'What a 14-Day MVP Should Actually Include | Smesh.dev',
    description:
      'Scope a real 14-day MVP sprint: pick one core workflow, keep auth and ownership inside v1, cut non-essential features safely, and review progress weekly.',
    category: 'MVP Sprints',
    audience: 'Founders deciding how much to build for a first release.',
    publishedAt: '2026-12-17',
    updatedAt: '2026-12-26',
    readingMinutes: 7,
    tags: ['MVP', 'product engineering', 'scoping', 'code ownership', 'SaaS'],
    ogSlug: 'blog-what-14-day-mvp-should-include',
    ogTheme: 'cream',
    ogPose: 'pointing',
    ogHeadline: 'One real workflow. *Zero bloat.*',
    shortAnswer:
      'A production 14-day MVP should deliver exactly one end-to-end workflow that real users can complete, backed by real data persistence, minimal authentication, a clean deployment, and a Git repository you own 100% — while deferring billing tiers, theme editors, admin analytics suites, and secondary integrations until usage proves what matters.',
    keyTakeaways: [
      'A clickable prototype validates taste; a deployed thin vertical slice validates behavior and willingness to use the tool.',
      'If a feature does not sit directly on the happy path of your core workflow, cut it from the first two weeks.',
      'Repository access, environment variable docs, and deploy scripts belong inside v1 — not as a post-launch add-on.',
      'Decide v2 strictly from observed friction during week three, not from your original wish list.',
    ],
    sections: [
      {
        id: 'choosing-one-workflow',
        heading: 'Choosing the one workflow the MVP must prove',
        blocks: [
          {
            type: 'p',
            text: 'Two weeks disappears fast if you split it across five half-finished screens. Before writing code, reduce the product to a single sentence: "A [role] logs in, performs [core action], and gets [verifiable output]." That sentence defines the vertical slice your sprint builds end to end.',
          },
          {
            type: 'p',
            text: 'For example, if you are building a client review tool, the core workflow is creating a project link, uploading an asset, and collecting an approved/revision status with comments — not automated invoice reminders, custom white-label domains, and Slack digests. Prove that a real user completes that loop without hand-holding.',
          },
          {
            type: 'p',
            text: 'Write down three concrete acceptance checks for that core loop before day one ends: who can start the flow, what state persists safely in the database across a browser refresh, and what clear error message appears if an upload or form field fails validation. Those three checks stop mid-sprint scope creep far better than a vague twenty-page product spec.',
          },
        ],
      },
      {
        id: 'what-to-cut',
        heading: 'What to cut without weakening the test',
        blocks: [
          {
            type: 'diagram',
            key: 'mvp-14-day-boundary',
            label: 'Planning Diagram · 14-Day Scope Boundary',
            caption: 'Protect a tight 14-day delivery calendar by locking one end-to-end workflow in the navy lane and parking nice-to-haves explicitly in V2.',
            alt: 'Two-lane diagram comparing In-Scope 14-day MVP milestones (Days 1–2 Lock, 3–6 Core Slice, 7–11 Harden & QA, 12–14 Ship & Own) against Cut-to-V2 items.',
          },
          {
            type: 'p',
            text: 'Once your core slice is running in staging, do not skip launch hardening: run every check in [The Demo-to-Production Gap](/blog/demo-to-production-gap/) before inviting real customers. If you are building specifically for an internal team, start with [what an internal operations console should replace first](/blog/internal-ops-console-what-to-replace-first/) — or explore our [MVP Sprints](/services/mvp-sprints/) and [representative work](/work/).',
          },
          {
            type: 'p',
            text: 'Cutting scope does not mean shipping broken software. It means separating production reliability on the core path from convenience features you can handle manually for your first ten users.',
          },
          {
            type: 'table',
            caption: 'Keep inside the 14-day MVP vs defer to v2',
            headers: ['Keep in v1 (core reliability)', 'Defer to v2 (manual or later)'],
            rows: [
              ['One working core workflow with real database writes', 'Complex role hierarchies beyond basic owner/user'],
              ['Simple secure sign-in and session protection', 'SSO, SAML, and multi-provider OAuth matrices'],
              ['Clear empty, loading, and error states', 'Custom theme builders and drag-and-drop layouts'],
              ['Basic CSV export or owner notification email', 'Full charting dashboards and scheduled PDF reports'],
              ['Production deploy URL and clean Git repository', 'Multi-region failover or premature microservices'],
            ],
          },
          {
            type: 'callout',
            label: 'Manual concierge trick',
            text: 'Billing, onboarding emails, and edge-case refunds can often stay manual for your first five pilot users. Send an invoice link directly while you watch whether people actually keep returning to the core workflow.',
          },
        ],
      },
      {
        id: 'repo-and-deployment-in-v1',
        heading: 'Why the repository and deployment path belong in the first release',
        blocks: [
          {
            type: 'p',
            text: 'An MVP trapped inside a vendor-locked demo account or an undocumented folder on someone else’s laptop forces a full rewrite the moment real traction arrives. Production ownership should exist from commit one.',
          },
          {
            type: 'ul',
            items: [
              'Git repository owned by you (or transferred cleanly at handoff) with readable commit history.',
              'Single .env.example documenting every required secret key without committing real credentials.',
              'Schema migrations checked into version control so a second developer can spin up a fresh database predictably.',
              'One repeatable deploy path (CI or documented CLI command) with health check verification.',
              'Short architecture README explaining folders, data flow, and where business logic lives.',
            ],
          },
        ],
      },
      {
        id: 'weekly-review-rhythm',
        heading: 'How to review progress week by week',
        blocks: [
          {
            type: 'p',
            text: 'Waiting until day 14 to see the product is how expectations drift. Run a simple two-week cadence with concrete deployed checkpoints:',
          },
          {
            type: 'code',
            label: '14-day MVP milestone schedule',
            lang: 'text',
            code: `Days 1–2   · Lock scope, data model, and wireframe states; initialize repo & CI
Days 3–5   · Auth, core database schema, and main write/read API paths
Days 6–7   · Checkpoint 1: click through the unpolished live workflow on staging
Days 8–10  · Polish UI states, validation, mobile layout, and error handling
Days 11–12 · Edge-case fixes, basic automated checks, real seed data test
Days 13–14 · Production deploy, docs, walkthrough video, and full repo handoff`,
          },
          {
            type: 'p',
            text: 'Checkpoint 1 is where founders save weeks of frustration. Seeing real data flow through a live URL on day 7 immediately exposes missing edge cases while there is still half the sprint left to fix them cleanly.',
          },
          {
            type: 'p',
            text: 'At day 14, keep the handoff meeting practical: walk through the live app with real inputs, verify environment variables and backup rules, rotate any temporary staging passwords, and confirm you can deploy a one-line change yourself from the repository. A clean handoff proves ownership immediately instead of discovering missing access weeks later.',
          },
        ],
      },
      {
        id: 'deciding-what-to-build-next',
        heading: 'Deciding what to build next from real usage',
        blocks: [
          {
            type: 'p',
            text: 'After handing the MVP to five to ten real users, watch what happens without guiding them over a call. Log three simple signals: where users hesitate, what manual workaround they ask you for twice, and what they stop touching after day one.',
          },
          {
            type: 'p',
            text: 'Your v2 backlog should come straight from repeated friction in those logs. Fixing a bottleneck real users hit beats building speculative features you imagined before launch — and because you already own a clean, deployable codebase, adding the next slice is straightforward engineering rather than a rescue job.',
          },
          {
            type: 'p',
            text: 'Keep a simple rule when reviewing post-launch requests: only pull an item into the next sprint if at least two real users hit the same blocker, or if it directly unlocks paid conversion or operational safety. Everything else waits cleanly in the backlog while the core workflow proves itself in daily use.',
          },
        ],
      },
      {
        id: 'mvp-red-flags',
        heading: 'Four warning signs your MVP scope is drifting too wide',
        blocks: [
          {
            type: 'p',
            text: 'Founders rarely blow past a two-week target because of one giant mistake. It happens through five "tiny extras" added casually on day six. Watch for these four signals while reviewing your sprint scope.',
          },
          {
            type: 'ul',
            items: [
              'You start debating pricing tiers, coupon logic, or annual billing discounts before a single pilot user has finished the core workflow once.',
              'Two unrelated user portals appear on the roadmap ("Let’s also build a full vendor marketplace dashboard for day one"). Keep secondary roles minimal or handle them in a thin internal table first.',
              'You spend days chasing pixel-perfect marketing animations inside logged-in screens while core form validation or empty states remain unfinished.',
              'Nobody can state in one sentence what success looks like on day 21. Clear launch goals keep engineering sharp and prevent endless polishing.',
            ],
          },
        ],
      },
    ],
    service: {
      href: '/services/mvp-sprints/',
      label: '14-Day Production MVP Sprints',
      pitch: 'Want a locked-scope first release deployed in a clean repository you own 100%, working directly with the engineer?',
    },
    demo: {
      href: '/demos/#tech-website-explainer',
      label: 'Web app and AI engineering explainer',
      note: 'Quick overview of how Smesh.dev structures architecture, execution, and handoff.',
    },
    featuredAlt: 'One real workflow, zero bloat — Smesh.dev 14-day MVP scoping guide',
    resources: [
      {
        filename: '14-day-mvp-scope-template.md',
        title: '14-Day MVP Scope & Cut-List Template',
        format: 'MD',
        description: 'One-sentence workflow lock, explicit In-Scope vs. Cut-to-V2 table, day-by-day sprint rhythm, and drift warning signs.',
        includes: ['Single workflow definition', 'V1 vs V2 boundary table', 'Days 1–14 execution plan'],
      },
      {
        filename: 'mvp-handoff-repo-checklist.md',
        title: 'Repository & Ownership Handoff Checklist',
        format: 'MD',
        description: 'Everything required to transfer 100% ownership cleanly: repo setup, env boundaries, DNS/backups, and ops health checks.',
        includes: ['Repo ownership checks', 'Env separation gates', 'Backup & alert sign-off'],
      },
    ],
    relatedSlugs: ['demo-to-production-gap', 'internal-ops-console-what-to-replace-first', 'one-page-shop-whatsapp-ordering'],
  },
];
