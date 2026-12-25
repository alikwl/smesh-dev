// Phase 5 — Resources hub content. Dated December 26, 2026.
// Honesty note: the Before/After panels are real files rendered on December 26, 2026
// with HTML + headless Chrome. They are worked examples of the structure each prompt
// asks for. They were not captured from a signed-in Gemini or Claude session, and the
// page says so.

export const checkedOn = 'December 26, 2026';

export type PromptCard = {
  id: string;
  title: string;
  use: string;
  prompt: string;
};

export type Walkthrough = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tool: string;
  summary: string;
  audience: string;
  time: string;
  mascot: 'working' | 'thinking' | 'pointing';
  costs: { tool: string; free: string; paid: string }[];
  prerequisites: string[];
  steps: { title: string; body: string; promptId?: string }[];
  prompts: PromptCard[];
  troubleshooting: { problem: string; fix: string }[];
  service: { href: string; label: string };
  demo: { href: string; label: string };
  packId: string;
};

export const walkthroughs: Walkthrough[] = [
  {
    slug: 'photo-to-ad-with-voiceover',
    number: '01',
    title: 'Photo-to-ad with voiceover using Gemini and Google AI Studio',
    shortTitle: 'Photo-to-ad with voiceover',
    tool: 'Gemini · Google AI Studio',
    summary:
      'Turn one raw product photo into a 9:16 short ad: a hook, a four-scene storyboard, a voiceover script, captions, and a final vertical export.',
    audience: 'Shop owners and small brands with product photos but no video editor on the team.',
    time: 'About 45–60 minutes for a first ad',
    mascot: 'working',
    costs: [
      {
        tool: 'Google AI Studio (Gemini chat)',
        free: 'Free to use in available regions with a Google account. Gemini Flash models are free of charge on the free tier, within rate limits.',
        paid: 'Optional. A paid Gemini API key raises limits. Gemini 3.8 Flash is $0.75 per 1M input tokens and $3.75 per 1M output tokens through December 31, 2026, then $1.50 and $7.50 from January 1, 2027.',
      },
      {
        tool: 'Gemini text-to-speech (voiceover)',
        free: 'Gemini 3.8 Flash TTS and Gemini 3.8 Flash-Lite TTS are free of charge on the free tier.',
        paid: 'Paid tier: 3.8 Flash TTS audio output is $9.00 per 1M tokens through December 31, 2026 (about $0.00225 per 10 seconds of audio).',
      },
      {
        tool: 'AI video clips (optional)',
        free: 'Not needed. This walkthrough animates your own photo with slow zooms and pans, which costs nothing. Google Flow has offered a daily free credit allowance for short clips; check your balance before relying on it.',
        paid: 'Gemini Omni 1.2 Flash video on the Gemini API is paid tier only: about $0.07 per second at 720p (about $0.70 for a 10-second clip). In the Gemini app, video needs a paid Google AI plan. Veo was replaced by Gemini Omni in the Gemini app.',
      },
      {
        tool: 'Video editor for assembly and captions',
        free: 'CapCut or Clipchamp can place clips on a 9:16 timeline and generate auto captions on their free tiers. Check for watermarks or Pro-only templates before exporting.',
        paid: 'Optional Pro plans remove limits. Not required for this walkthrough.',
      },
    ],
    prerequisites: [
      'A Google account and access to Google AI Studio (aistudio.google.com).',
      'One clear product photo, ideally well lit, with the product filling most of the frame.',
      'Two or three true facts about the product: what it is, what makes it different, and where to order.',
      'A free video editor (CapCut, Clipchamp, or similar) that can export 1080×1920.',
    ],
    steps: [
      {
        title: 'Prepare the photo and the facts',
        body: 'Pick the sharpest photo you have. Write down only facts you can stand behind: product name, ingredients or materials, origin, price if you want it shown, and the order link. Do not let the model invent claims, discounts, or reviews.',
      },
      {
        title: 'Upload the photo to Google AI Studio',
        body: 'Open a new chat prompt in Google AI Studio and choose a Gemini Flash model. Attach the product photo with the add-file button, then paste the hook and storyboard prompt below.',
        promptId: 'ad-storyboard',
      },
      {
        title: 'Choose one hook',
        body: 'Ask for five hooks, then pick the one that names a real benefit in under eight words. If every hook sounds generic, reply: “Make the hooks specific to what is visible in the photo.”',
        promptId: 'ad-hooks',
      },
      {
        title: 'Lock the four-scene storyboard',
        body: 'The storyboard should have four scenes: hook (0–3s), problem (3–8s), proof (8–15s), and call to action (15–20s). Each scene needs a visual, a voiceover line, and a short caption. Keep captions under seven words so they stay readable on a phone.',
      },
      {
        title: 'Write the voiceover script',
        body: 'Join the four voiceover lines into one script of about 45–55 words, which reads in roughly 20 seconds. Paste the voiceover prompt into a Gemini text-to-speech model in Google AI Studio and download the audio.',
        promptId: 'ad-voiceover',
      },
      {
        title: 'Build the 9:16 timeline',
        body: 'In your editor, create a 1080×1920 project. Place the product photo (or cropped details of it) for each scene, and add a slow zoom or pan so the still photo feels alive. Lay the voiceover on the audio track and trim each scene to match its line.',
      },
      {
        title: 'Add captions and export',
        body: 'Generate auto captions, then correct any product names by hand. Keep captions inside the middle of the frame, away from the top and bottom areas where app buttons sit. Export as MP4 at 1080×1920, then watch it once on your phone with sound on.',
      },
    ],
    prompts: [
      {
        id: 'ad-storyboard',
        title: 'Hook + storyboard from a product photo',
        use: 'Attach the product photo, then paste this.',
        prompt: `You are a short-form ad writer for small product brands.

Attached is one raw product photo. Product facts (use only these, do not invent claims, prices, reviews, or discounts):
- Product: [product name]
- What it is: [one sentence]
- What makes it different: [one or two true details]
- Where to order: [website or WhatsApp]

Task:
1. Write 5 hook options, each under 8 words, based on what is visible in the photo.
2. Build a 4-scene storyboard for a 9:16 vertical ad of about 20 seconds:
   Scene 1 Hook (0–3s), Scene 2 Problem (3–8s), Scene 3 Proof (8–15s), Scene 4 Call to action (15–20s).
3. For each scene give: Visual (how to crop or move the photo), On-screen text, Voiceover line, Caption (max 7 words).
4. End with the full voiceover script as one paragraph of 45–55 words.

Return the answer as a table with columns: Scene | Time | Visual | On-screen text | Voiceover | Caption.`,
      },
      {
        id: 'ad-hooks',
        title: 'Sharper hooks',
        use: 'Use when the first hooks feel generic.',
        prompt: `Here are the hooks you wrote:
[paste hooks]

Rewrite them so each one:
- names something specific that is visible in the product photo,
- is under 8 words,
- sounds like a person talking, not a slogan generator,
- makes no claim that is not in these facts: [paste product facts].

Then mark the single strongest hook and explain why in one sentence.`,
      },
      {
        id: 'ad-voiceover',
        title: 'Voiceover direction for Gemini TTS',
        use: 'Paste into a Gemini text-to-speech model with your script.',
        prompt: `Read this ad script aloud in a warm, confident voice, medium pace, like a friendly shop owner recommending a product. Pause briefly between sentences. Do not add or skip words.

Script:
[paste the 45–55 word voiceover script]`,
      },
    ],
    troubleshooting: [
      { problem: 'The model invents ingredients, awards, or discounts.', fix: 'Reply: “Remove every claim that is not in my product facts.” Then check each line yourself before recording.' },
      { problem: 'The storyboard asks for footage you do not have.', fix: 'Reply: “Use only the attached photo. Describe crops, zooms, and pans instead of new footage.”' },
      { problem: 'The voiceover runs longer than the video.', fix: 'Cut the script to 45 words, or slow the scene changes. Do not speed the voice up so much that it sounds rushed.' },
      { problem: 'Captions are hidden behind app buttons.', fix: 'Move captions toward the vertical centre and keep them away from the bottom fifth of the frame.' },
      { problem: 'You hit a free-tier rate limit.', fix: 'Wait for the limit to reset, or shorten the conversation. Video generation models are paid; the photo-animation route in this guide is not.' },
    ],
    service: { href: '/services/video-creation/', label: 'Video Creation service' },
    demo: { href: '/demos/#shikarpuri-achar-ad', label: 'Shikarpuri Achar product ad demo' },
    packId: 'ad-script-hook-pack',
  },
  {
    slug: 'customer-enquiry-handling-with-claude',
    number: '02',
    title: 'Customer enquiry handling with Claude',
    shortTitle: 'Customer enquiry handling',
    tool: 'Claude',
    summary:
      'Set up a structured enquiry-triage prompt and a small knowledge base in Claude, so WhatsApp and email leads get a fast, accurate draft reply, with clear rules for when a human takes over.',
    audience: 'Owners and small teams who answer the same pricing, availability, and order questions every day.',
    time: 'About 30–45 minutes to set up',
    mascot: 'thinking',
    costs: [
      {
        tool: 'Claude (web, desktop, mobile)',
        free: 'Free plan: $0, with limited usage every 5 hours and every week. Enough to draft and test the triage prompt.',
        paid: 'Claude Pro: $20 per month billed monthly, or $17 per month billed annually ($200 up front). Pro gives more usage. Claude Max is $100 per month for all-day work.',
      },
      {
        tool: 'Claude API (optional)',
        free: 'Not needed. This walkthrough is a copy-and-paste workflow in the Claude app.',
        paid: 'Only relevant if a developer later connects Claude to your inbox or WhatsApp automatically. The API is billed separately by usage.',
      },
      {
        tool: 'WhatsApp and email',
        free: 'The WhatsApp Business app and a normal email inbox are free to use for manual replies.',
        paid: 'Automated sending through the WhatsApp Business Platform is priced separately by Meta. Not required here.',
      },
    ],
    prerequisites: [
      'A Claude account (free plan is fine).',
      'Your real answers to common questions: prices or price ranges, delivery times, service areas, payment methods, and opening hours.',
      'Five to ten recent enquiries, with names and phone numbers removed.',
      'A decision on who handles handoffs, and how quickly.',
    ],
    steps: [
      {
        title: 'Write your knowledge base',
        body: 'In a plain document, list what you sell, prices or ranges, delivery or turnaround times, service areas, payment methods, and anything you never promise. If a fact is missing, write “unknown” rather than guessing. Claude should only answer from this list.',
      },
      {
        title: 'Start a Claude Project or a fresh chat',
        body: 'If your plan offers Projects, create one and paste the knowledge base into the project knowledge. Otherwise, keep the knowledge base at the top of the chat. Paste the triage instructions prompt below as the first message.',
        promptId: 'enquiry-triage',
      },
      {
        title: 'Define the triage fields',
        body: 'Every enquiry should come back in the same shape: intent, urgency, known facts, missing details, lead temperature (hot, warm, cold), suggested reply, and whether a human must take over.',
      },
      {
        title: 'Test with real, anonymised enquiries',
        body: 'Paste five past enquiries one at a time. Check that prices match your knowledge base exactly, that the reply sounds like you, and that unclear requests get a question instead of a guess.',
        promptId: 'enquiry-test',
      },
      {
        title: 'Handle pricing questions safely',
        body: 'If the customer asks for a price that is in the knowledge base, Claude may quote it. If the price depends on scope, the reply should ask qualifying questions and say the owner will confirm the quote.',
      },
      {
        title: 'Set human handoff rules',
        body: 'Hand off to a person when the customer is angry, asks for a refund or complaint handling, asks for a custom quote, shares payment details, or when Claude would need a fact that is not in the knowledge base.',
        promptId: 'enquiry-handoff',
      },
      {
        title: 'Reply, then follow up',
        body: 'Copy the suggested reply into WhatsApp or email, edit anything that does not sound like you, and send it yourself. If the lead goes quiet, use the follow-up prompt after one or two days.',
        promptId: 'enquiry-followup',
      },
    ],
    prompts: [
      {
        id: 'enquiry-triage',
        title: 'Enquiry triage instructions',
        use: 'First message in a new Claude chat or Project.',
        prompt: `You are the enquiry assistant for [business name]. You draft replies for a human to review and send. You never send messages yourself.

KNOWLEDGE BASE (answer only from this; if a fact is missing, say the owner will confirm):
- What we sell: [products or services]
- Prices: [exact prices or ranges]
- Delivery / turnaround: [times]
- Service area: [areas]
- Payment methods: [methods]
- Never promise: [e.g. same-day delivery, discounts]

For each customer enquiry I paste, reply in exactly this format:
1. Intent: what the customer wants, in one line.
2. Urgency: low / medium / high, with the reason.
3. Known facts: details the customer gave.
4. Missing details: what we still need to qualify them.
5. Lead temperature: hot / warm / cold.
6. Suggested reply: under 80 words, friendly, in our voice, ending with one clear question.
7. Human handoff: yes or no, and why.

Rules:
- Never invent prices, dates, or policies.
- Ask at most two qualifying questions in one reply.
- Keep the customer's language if they write in a language other than English.

Reply "Ready" and wait for the first enquiry.`,
      },
      {
        id: 'enquiry-test',
        title: 'Test the triage on past enquiries',
        use: 'After the instructions, paste anonymised enquiries.',
        prompt: `Customer enquiry (via [WhatsApp/email]):
"[paste the enquiry, with names and phone numbers removed]"

Triage it using the format and rules above.`,
      },
      {
        id: 'enquiry-handoff',
        title: 'Human handoff check',
        use: 'Use when you are unsure whether to reply or escalate.',
        prompt: `Review this enquiry and your suggested reply:
Enquiry: "[paste enquiry]"
Suggested reply: "[paste reply]"

Should a human take over before this reply is sent? Answer yes or no.
Hand off if the customer is upset, asks about refunds or complaints, needs a custom quote, shares payment details, or if answering needs a fact that is not in the knowledge base.
If yes, write a short holding reply that tells the customer a person will respond, without giving a time you cannot keep.`,
      },
      {
        id: 'enquiry-followup',
        title: 'Polite follow-up',
        use: 'When a qualified lead goes quiet.',
        prompt: `Write one polite follow-up message for this lead who has not replied in [1–2] days.
Last message we sent: "[paste]"
What they asked about: "[paste]"

Rules: under 45 words, no pressure, no fake urgency, no discount unless it is in the knowledge base, end with one easy question.`,
      },
    ],
    troubleshooting: [
      { problem: 'Claude quotes a price you never gave it.', fix: 'Add “Never invent prices” to the knowledge base and list every price explicitly. Re-test the same enquiry.' },
      { problem: 'Replies are too long for WhatsApp.', fix: 'Add “Suggested reply under 60 words” to the instructions.' },
      { problem: 'Replies sound robotic.', fix: 'Paste two replies you wrote yourself and say: “Match this tone.”' },
      { problem: 'You reach the free plan usage limit.', fix: 'Wait for the limit to reset, batch similar enquiries, or consider Claude Pro if you triage every day.' },
      { problem: 'Customer data is sensitive.', fix: 'Remove names, phone numbers, addresses, and payment details before pasting anything into Claude.' },
    ],
    service: { href: '/services/auto-lead-handling/', label: 'Auto Lead Handling service' },
    demo: { href: '/demos/#lead-handling-demo', label: 'Simulated lead-handling demo' },
    packId: 'enquiry-triage-pack',
  },
  {
    slug: 'one-page-shop-with-claude',
    number: '03',
    title: 'No-code one-page shop site with Claude',
    shortTitle: 'No-code one-page shop',
    tool: 'Claude Artifacts',
    summary:
      'Generate a clean, responsive one-page shop in Claude Artifacts, add direct WhatsApp order buttons, and publish it free on Cloudflare Pages or GitHub Pages.',
    audience: 'Small shops that take orders on WhatsApp or Instagram and need one link for their bio.',
    time: 'About 1–2 hours, including publishing',
    mascot: 'pointing',
    costs: [
      {
        tool: 'Claude Artifacts',
        free: 'Free plan: $0, includes creating Artifacts, with limited usage every 5 hours and every week.',
        paid: 'Claude Pro: $20 per month billed monthly, or $17 per month billed annually, for more usage while you iterate.',
      },
      {
        tool: 'Cloudflare Pages hosting',
        free: 'Free plan for static sites. Gives a free your-project.pages.dev address and supports custom domains.',
        paid: 'Not required for a one-page static shop.',
      },
      {
        tool: 'GitHub Pages hosting',
        free: 'Free for public repositories on GitHub Free.',
        paid: 'Note: GitHub says Pages is not intended as free hosting for online businesses or sites primarily directed at commercial transactions. For a shop, prefer Cloudflare Pages.',
      },
      {
        tool: 'Custom domain (optional)',
        free: 'Not required. The free pages.dev address works.',
        paid: 'A domain such as .com or .pk is bought yearly from a registrar. Prices vary by registrar.',
      },
    ],
    prerequisites: [
      'A Claude account (free plan is fine).',
      'Your shop name, three to eight products, prices, delivery details, and your WhatsApp number in international format.',
      'A free Cloudflare account (or GitHub account) for publishing.',
      'Product photos you own, if you want photos on the page.',
    ],
    steps: [
      {
        title: 'Collect the shop details',
        body: 'Write your shop name, a one-line description, products with prices, delivery time and area, payment method, and WhatsApp number. Use only real details.',
      },
      {
        title: 'Generate the page in Claude',
        body: 'Open Claude, make sure Artifacts are enabled in your settings if you do not see a preview, and paste the shop prompt below. Claude writes the HTML and shows a live preview beside the chat.',
        promptId: 'shop-generate',
      },
      {
        title: 'Check it on a phone-sized preview',
        body: 'Use the preview size toggle in the artifact to see the mobile layout. Text should be readable without zooming, and every order button should be easy to tap.',
        promptId: 'shop-mobile-fix',
      },
      {
        title: 'Wire the WhatsApp order buttons',
        body: 'Each button should open https://wa.me/<countrycode><number> with a pre-filled message naming the product, for example ?text=Hi%2C%20I%20want%20to%20order%20the%20Rose%20candle. Use digits only, no plus sign or spaces.',
        promptId: 'shop-whatsapp',
      },
      {
        title: 'Download the code',
        body: 'Copy the artifact code, or use its download option, and save it as index.html on your computer. Open it in your browser and tap each order button to confirm the right product message appears.',
      },
      {
        title: 'Publish free on Cloudflare Pages',
        body: 'In the Cloudflare dashboard, open Workers & Pages, create a Pages project, choose direct upload, and upload the folder that contains index.html. Your shop goes live on a free your-project.pages.dev address. You can attach your own domain later.',
      },
      {
        title: 'Or publish on GitHub Pages',
        body: 'Create a public repository, upload index.html, then open Settings → Pages and deploy from the main branch. Remember GitHub’s note that Pages is not intended for sites primarily directed at commercial transactions, so Cloudflare Pages is the safer choice for a shop.',
      },
    ],
    prompts: [
      {
        id: 'shop-generate',
        title: 'One-page shop generator',
        use: 'First message in Claude, to create the artifact.',
        prompt: `Build a one-page shop website as a single HTML file with embedded CSS. Show it as an artifact.

Shop details:
- Shop name: [name]
- One-line description: [description]
- Products (name, short description, price): [list]
- Delivery: [time and area]
- Payment: [e.g. cash on delivery]
- WhatsApp number (digits only, with country code): [e.g. 923001234567]

Requirements:
- Mobile-first and responsive, readable on a 390px-wide phone.
- Sections: header with shop name and an "Order on WhatsApp" button, hero with headline and short intro, product cards, "How ordering works", footer.
- Each product card has its own "Order on WhatsApp" button linking to https://wa.me/[number]?text= followed by a URL-encoded message naming that product.
- Warm, clean design: cream background #F3E7DC, deep navy text #0B1220, one crimson accent #D91E2A for buttons.
- No external images, fonts, scripts, or tracking. Use simple CSS shapes if no photo is provided.
- Buttons at least 48px tall. Good colour contrast.
- Do not invent reviews, ratings, or discounts.

Return only the HTML.`,
      },
      {
        id: 'shop-mobile-fix',
        title: 'Mobile layout check',
        use: 'Use after the first version appears.',
        prompt: `Review the page as if it were shown on a 390px-wide phone.
Fix anything that causes horizontal scrolling, text smaller than 16px, buttons shorter than 48px, or cramped spacing.
Keep the same content, colours, and WhatsApp links. Return the full updated HTML.`,
      },
      {
        id: 'shop-whatsapp',
        title: 'WhatsApp order button check',
        use: 'Use to verify every order link.',
        prompt: `List every WhatsApp link in the page as a table: Button label | Full link | Decoded message.
Check that each link uses https://wa.me/ followed by digits only, and that the decoded message names the correct product.
Fix any wrong links and return the full updated HTML.`,
      },
    ],
    troubleshooting: [
      { problem: 'Claude shows code but no preview.', fix: 'Check that Artifacts are turned on in Claude settings, then ask: “Show this as an artifact.”' },
      { problem: 'The WhatsApp button opens an error page.', fix: 'Remove the plus sign, spaces, and leading zeros from the number. Use country code + number, digits only.' },
      { problem: 'The page looks fine on desktop but cramped on mobile.', fix: 'Use the mobile-layout prompt, then check the preview at phone size again.' },
      { problem: 'Cloudflare upload shows a file listing instead of the page.', fix: 'Make sure the file is named index.html and sits at the top level of the uploaded folder.' },
      { problem: 'You run out of free Claude usage while editing.', fix: 'Ask for several fixes in one message, or wait for the usage limit to reset.' },
    ],
    service: { href: '/services/web-apps-saas/', label: 'Web Apps & SaaS service' },
    demo: { href: '/demos/#before-after', label: 'Before / after design slider demo' },
    packId: 'shop-launch-pack',
  },
];

export type PromptPack = {
  id: string;
  title: string;
  workflow: string;
  walkthroughSlug: string;
  intro: string;
  prompts: PromptCard[];
  before: { src: string; alt: string; width: number; height: number; text: string };
  after: { src: string; alt: string; width: number; height: number; text: string };
  stamp: string;
};

const honestyStamp =
  'Rendered with HTML + headless Chrome · December 26, 2026 · Worked example of the structure this prompt asks for, not a capture from a signed-in Gemini or Claude session.';

export const promptPacks: PromptPack[] = [
  {
    id: 'ad-script-hook-pack',
    title: 'Ad Script & Hook Pack',
    workflow: 'Photo-to-ad with voiceover',
    walkthroughSlug: 'photo-to-ad-with-voiceover',
    intro: 'Three prompts: turn a product photo into hooks and a storyboard, sharpen weak hooks, and direct the voiceover.',
    prompts: walkthroughs[0].prompts,
    before: {
      src: '/images/resources/ad-before.webp',
      alt: 'Before: a raw product photo of mangoes, chillies, ginger, garlic, carrots, and lemon, with a sticky note reading “pickle stuff photo, make an ad?? vertical for insta, say its tasty and order online, maybe voice”',
      width: 900,
      height: 900,
      text: 'One raw product photo and a vague note: “make an ad?? vertical for insta… maybe voice”.',
    },
    after: {
      src: '/images/resources/ad-storyboard-after.webp',
      alt: 'After: a four-scene storyboard for a 9:16 ad with hook, problem, proof, and call to action, each with visual direction, voiceover line, and caption',
      width: 1440,
      height: 900,
      text: 'A four-scene storyboard: hook, problem, proof, and call to action, each with timing, visual, voiceover, and caption.',
    },
    stamp: honestyStamp,
  },
  {
    id: 'enquiry-triage-pack',
    title: 'Enquiry Triage & Follow-up Pack',
    workflow: 'Customer enquiry handling',
    walkthroughSlug: 'customer-enquiry-handling-with-claude',
    intro: 'Four prompts: triage instructions with your knowledge base, a test enquiry, a human handoff check, and a polite follow-up.',
    prompts: walkthroughs[1].prompts,
    before: {
      src: '/images/resources/enq-before.webp',
      alt: 'Before: a sample WhatsApp chat with short messages: “hi”, “do u make websites?? how much”, a note about slow WhatsApp replies, “urgent pls reply”, and “hello??”',
      width: 900,
      height: 900,
      text: 'A messy WhatsApp thread with two requests, no budget, and two impatient follow-ups.',
    },
    after: {
      src: '/images/resources/enq-after.webp',
      alt: 'After: a structured triage card showing intent, urgency, known facts, missing details, a suggested reply draft, and a human handoff decision',
      width: 1200,
      height: 900,
      text: 'A triage card with intent, urgency, known facts, missing details, a reply draft, and a human handoff decision.',
    },
    stamp: honestyStamp,
  },
  {
    id: 'shop-launch-pack',
    title: 'One-Page Shop Launch Pack',
    workflow: 'No-code one-page shop',
    walkthroughSlug: 'one-page-shop-with-claude',
    intro: 'Three prompts: generate the shop page, fix the mobile layout, and verify every WhatsApp order link.',
    prompts: walkthroughs[2].prompts,
    before: {
      src: '/images/resources/shop-before.webp',
      alt: 'Before: handwritten-style shop notes listing three candles with prices, WhatsApp-only orders, delivery across Pakistan, and an undecided shop name',
      width: 900,
      height: 900,
      text: 'Rough notes: three candles and prices, WhatsApp-only orders, delivery details, and a tentative shop name.',
    },
    after: {
      src: '/images/resources/shop-after.webp',
      alt: 'After: a responsive one-page shop for the fictional brand Noor and Wick shown in desktop and mobile frames, with WhatsApp order buttons',
      width: 1440,
      height: 900,
      text: 'A responsive one-page shop for the fictional brand Noor & Wick, shown on desktop and mobile, with WhatsApp order buttons.',
    },
    stamp: honestyStamp,
  },
];

export type GalleryItem = {
  id: string;
  industry: 'food' | 'ecommerce-saas' | 'seasonal' | 'tech';
  industryLabel: string;
  videoId: string;
  title: string;
  label: string;
  vertical: string;
  landscape: string;
  posterVertical: string;
  posterLandscape: string;
  duration: string;
  breakdown: string[];
};

export const galleryIndustries = [
  { id: 'all', label: 'All' },
  { id: 'food', label: 'Food & CPG' },
  { id: 'ecommerce-saas', label: 'E-commerce & SaaS' },
  { id: 'seasonal', label: 'Seasonal & Retail' },
  { id: 'tech', label: 'Tech & Services' },
] as const;

export const galleryItems: GalleryItem[] = [
  {
    id: 'gallery-shikarpuri',
    industry: 'food',
    industryLabel: 'Food & CPG',
    videoId: 'shikarpuri-achar-ad',
    title: 'Shikarpuri Achar product ad',
    label: 'Concept sample',
    vertical: '/media/demos/shikarpuri-achar-ad-vertical.mp4',
    landscape: '/media/demos/shikarpuri-achar-ad-landscape.mp4',
    posterVertical: '/media/demos/shikarpuri-achar-ad-vertical.webp',
    posterLandscape: '/media/demos/shikarpuri-achar-ad-landscape.webp',
    duration: '27s',
    breakdown: [
      'Opens on a sensory hook: “One spoon changes the whole plate.”',
      'Names the problem with ordinary store-bought pickle before showing the product.',
      'Proves quality with real ingredients and the since-1974 Sukkur story.',
    ],
  },
  {
    id: 'gallery-marketio',
    industry: 'ecommerce-saas',
    industryLabel: 'E-commerce & SaaS',
    videoId: 'marketio-ad',
    title: 'Marketio pipeline ad',
    label: 'Concept sample',
    vertical: '/media/demos/marketio-ad-vertical.mp4',
    landscape: '/media/demos/marketio-ad-landscape.mp4',
    posterVertical: '/media/demos/marketio-ad-vertical.webp',
    posterLandscape: '/media/demos/marketio-ad-landscape.webp',
    duration: '26s',
    breakdown: [
      'Leads with a business pain: pipeline waiting on another sales hire.',
      'Explains what the product does in one sentence, then how it fits the workflow.',
      'Closes with a sharp contrast line and a single destination.',
    ],
  },
  {
    id: 'gallery-seasonal',
    industry: 'seasonal',
    industryLabel: 'Seasonal & Retail',
    videoId: 'seasonal-offer-ad',
    title: 'Seasonal offer ad',
    label: 'Concept sample',
    vertical: '/media/demos/seasonal-offer-ad-vertical.mp4',
    landscape: '/media/demos/seasonal-offer-ad-landscape.mp4',
    posterVertical: '/media/demos/seasonal-offer-ad-vertical.webp',
    posterLandscape: '/media/demos/seasonal-offer-ad-landscape.webp',
    duration: '22s',
    breakdown: [
      'One hero product, one add-on, and one reason to order now.',
      'Keeps the price, the deadline, and the button visible on screen.',
      'No clutter, so the next step is obvious.',
    ],
  },
  {
    id: 'gallery-tech',
    industry: 'tech',
    industryLabel: 'Tech & Services',
    videoId: 'tech-website-explainer',
    title: 'Web app and AI engineering explainer',
    label: 'Studio explainer',
    vertical: '/media/demos/tech-website-explainer-vertical.mp4',
    landscape: '/media/demos/tech-website-explainer-landscape.mp4',
    posterVertical: '/media/demos/tech-website-explainer-vertical.webp',
    posterLandscape: '/media/demos/tech-website-explainer-landscape.webp',
    duration: '23s',
    breakdown: [
      'Starts with a point of view: a website should do more than look finished.',
      'Walks through scope, data model, screens, and a reviewable repository.',
      'Ends with one clear call to action: book a scoping call.',
    ],
  },
  {
    id: 'gallery-leads',
    industry: 'tech',
    industryLabel: 'Tech & Services',
    videoId: 'auto-lead-walkthrough',
    title: 'Auto lead-handling walkthrough',
    label: 'Concept sample',
    vertical: '/media/demos/auto-lead-walkthrough-vertical.mp4',
    landscape: '/media/demos/auto-lead-walkthrough-landscape.mp4',
    posterVertical: '/media/demos/auto-lead-walkthrough-vertical.webp',
    posterLandscape: '/media/demos/auto-lead-walkthrough-landscape.webp',
    duration: '22s',
    breakdown: [
      'Shows the cost of a slow reply: an enquiry that goes cold.',
      'Follows one enquiry from arrival to qualifying questions to owner summary.',
      'Makes the owner’s next step explicit at the end.',
    ],
  },
];

export type BlogOutline = {
  number: string;
  title: string;
  audience: string;
  thesis: string;
  sections: string[];
  service: { href: string; label: string };
  demo: { href: string; label: string };
};

export const blogOutlines: BlogOutline[] = [
  {
    number: '01',
    title: 'How do you turn one product photo into a vertical video ad?',
    audience: 'Small shop owners and food brands with product photos but no video team.',
    thesis:
      'You can turn one product photo into a short vertical ad by writing a hook first, planning four scenes around the photo, adding a clear voiceover and captions, and ending on one order action.',
    sections: [
      'Why the first three seconds decide whether a product ad gets watched',
      'A four-scene structure: hook, problem, proof, call to action',
      'Writing a voiceover script that fits in about 20 seconds',
      'Caption placement that stays readable inside social apps',
      'A checklist before you publish: facts, sound, and one clear next step',
    ],
    service: { href: '/services/video-creation/', label: 'Video Creation' },
    demo: { href: '/demos/#shikarpuri-achar-ad', label: 'Shikarpuri Achar product ad' },
  },
  {
    number: '02',
    title: 'What should an AI reply to a customer enquiry, and when should a human take over?',
    audience: 'Owners who answer WhatsApp and email enquiries themselves.',
    thesis:
      'An AI assistant should draft replies only from facts you provide, ask a small number of qualifying questions, and hand off to a person for complaints, custom quotes, payment details, or anything missing from your knowledge base.',
    sections: [
      'Building a knowledge base the assistant is not allowed to go beyond',
      'The triage fields every enquiry should produce',
      'Handling pricing questions without inventing numbers',
      'Five clear human handoff rules',
      'Following up with quiet leads without pressure',
    ],
    service: { href: '/services/auto-lead-handling/', label: 'Auto Lead Handling' },
    demo: { href: '/demos/#lead-handling-demo', label: 'Simulated lead-handling demo' },
  },
  {
    number: '03',
    title: 'Is a one-page shop with WhatsApp ordering enough to start selling online?',
    audience: 'Small shops that sell through WhatsApp or Instagram messages.',
    thesis:
      'For a small catalogue, one fast page with clear products, prices, and direct WhatsApp order buttons is often enough to start, because it removes steps between seeing a product and sending an order.',
    sections: [
      'What a one-page shop needs, and what it can leave out',
      'Writing product cards that answer price and delivery questions',
      'Setting up WhatsApp order links with pre-filled product messages',
      'Free hosting options and when a custom domain is worth it',
      'Signs you have outgrown one page and need a full store or web app',
    ],
    service: { href: '/services/web-apps-saas/', label: 'Web Apps & SaaS' },
    demo: { href: '/demos/#before-after', label: 'Before / after design slider' },
  },
  {
    number: '04',
    title: 'What should a 14-day MVP include before you spend on a full product?',
    audience: 'Founders deciding how much to build for a first release.',
    thesis:
      'A 14-day MVP should include one core workflow that real users can complete, the data and sign-in it depends on, and a repository you own, while leaving secondary features for later.',
    sections: [
      'Choosing the one workflow the MVP must prove',
      'What to cut without weakening the test',
      'Why the repository and deployment path belong in the first release',
      'How to review progress week by week',
      'Deciding what to build next from real usage',
    ],
    service: { href: '/services/mvp-sprints/', label: '14-Day Production MVP Sprints' },
    demo: { href: '/demos/#tech-website-explainer', label: 'Web app and AI engineering explainer' },
  },
  {
    number: '05',
    title: 'How do you brief an AI video ad so it sounds like your brand?',
    audience: 'Marketing leads at SaaS and e-commerce companies.',
    thesis:
      'An AI-assisted ad sounds like your brand when the brief fixes the audience, the one pain point, the proof you can show, and the words you never use, before any script is generated.',
    sections: [
      'The five lines every ad brief should contain',
      'Turning a public product offer into a single message',
      'Keeping claims accurate and labelling concept work honestly',
      'Reviewing hooks, pacing, and the closing line',
      'Exporting vertical and landscape cuts from one script',
    ],
    service: { href: '/services/video-creation/', label: 'Video Creation' },
    demo: { href: '/demos/#marketio-ad', label: 'Marketio pipeline ad' },
  },
  {
    number: '06',
    title: 'When does a business need a WhatsApp lead bot instead of faster manual replies?',
    audience: 'Service businesses that receive repeated questions on WhatsApp.',
    thesis:
      'A WhatsApp lead bot makes sense when the same questions repeat, replies are delayed at busy times, and the owner needs a structured summary, while unusual or sensitive conversations should still reach a person.',
    sections: [
      'Signs that manual replies are losing enquiries',
      'Which questions a bot can answer safely',
      'Qualifying questions that help without annoying customers',
      'What a useful owner alert should contain',
      'Keeping a human handoff for edge cases',
    ],
    service: { href: '/services/ai-automation-whatsapp-bots/', label: 'AI Automation & WhatsApp Bots' },
    demo: { href: '/demos/#auto-lead-walkthrough', label: 'Auto lead-handling walkthrough' },
  },
  {
    number: '07',
    title: 'What should an internal operations console replace first?',
    audience: 'Operations managers running daily work across spreadsheets and chat threads.',
    thesis:
      'An internal operations console should first replace the most repeated manual handoff, such as copying orders or requests between sheets and messages, before it tries to cover every process.',
    sections: [
      'Finding the handoff that costs the most time each week',
      'Deciding which data needs roles and permissions',
      'Designing screens around the operator’s daily tasks',
      'Keeping an audit trail on sensitive changes',
      'Rolling out one workflow before adding the next',
    ],
    service: { href: '/services/ops-consoles-custom-tools/', label: 'Internal Ops Consoles & Custom Tools' },
    demo: { href: '/demos/#before-after', label: 'Before / after design slider' },
  },
];
