export type DemoVideo = {
  id: string;
  title: string;
  kind: string;
  label: string;
  summary: string;
  vertical: string;
  landscape: string;
  posterVertical: string;
  posterLandscape: string;
  duration: string;
  transcript: string[];
  services: string[];
};

export const demoVideos: DemoVideo[] = [
  {
    id: 'marketio-ad',
    title: 'Marketio pipeline ad',
    kind: 'Brand / SaaS ad',
    label: 'Concept sample',
    summary: 'A concept ad for marketio.net, built from its public offer: AI agents that prospect across LinkedIn, email, and social, then book meetings for established marketing agencies.',
    vertical: '/media/demos/marketio-ad-vertical.mp4',
    landscape: '/media/demos/marketio-ad-landscape.mp4',
    posterVertical: '/media/demos/marketio-ad-vertical.webp',
    posterLandscape: '/media/demos/marketio-ad-landscape.webp',
    duration: '25s',
    services: ['video-creation'],
    transcript: [
      'Your pipeline should not wait on another sales hire.',
      'Marketio is built for established marketing agencies.',
      'It deploys AI agents that prospect across LinkedIn, email, and social, then book meetings while your team focuses on closing.',
      'Deliverability runs underneath, and replies sync into your CRM.',
      'Stop building a sales team.',
      'Deploy one.',
      'Visit marketio.net.',
    ],
  },
  {
    id: 'shikarpuri-achar-ad',
    title: 'Shikarpuri Achar product ad',
    kind: 'E-commerce product ad',
    label: 'Concept sample',
    summary: 'Adapted from the Shikarpuri Achar carousel: mixed golden pickle, pure mustard oil, and the since-1974 Sukkur story, cut as a product ad.',
    vertical: '/media/demos/shikarpuri-achar-ad-vertical.mp4',
    landscape: '/media/demos/shikarpuri-achar-ad-landscape.mp4',
    posterVertical: '/media/demos/shikarpuri-achar-ad-vertical.webp',
    posterLandscape: '/media/demos/shikarpuri-achar-ad-landscape.webp',
    duration: '26s',
    services: ['video-creation'],
    transcript: [
      'One spoon changes the whole plate.',
      'Store-bought achar is oil, salt, and shortcuts.',
      'Shikarpuri Achar is mixed golden pickle in pure mustard oil, with mango, carrot, lemon, green chilli, ginger, garlic, and signature spices.',
      'Crafted in Sukkur since 1974.',
      'Bring real Shikarpuri flavor to your table.',
      'Order at ShikarpuriAchar.pk.',
    ],
  },
  {
    id: 'seasonal-offer-ad',
    title: 'Seasonal offer ad',
    kind: 'E-commerce offer ad',
    label: 'Concept sample',
    summary: 'A fictional limited-time bundle. The offer, the add-on, and the order window stay visible. No real shop or discount is claimed.',
    vertical: '/media/demos/seasonal-offer-ad-vertical.mp4',
    landscape: '/media/demos/seasonal-offer-ad-landscape.mp4',
    posterVertical: '/media/demos/seasonal-offer-ad-vertical.webp',
    posterLandscape: '/media/demos/seasonal-offer-ad-landscape.webp',
    duration: '21s',
    services: ['video-creation'],
    transcript: [
      'A limited bundle, made for the season.',
      'This concept sample shows a clear offer: one hero product, one add-on, and one reason to order now.',
      'No clutter.',
      'The price, the deadline, and the button stay on screen.',
      'When the offer is easy to see, the next step is easy to take.',
      'Concept sample by Smesh.dev.',
    ],
  },
  {
    id: 'tech-website-explainer',
    title: 'Web app and AI engineering explainer',
    kind: 'Technology explainer',
    label: 'Studio explainer',
    summary: 'How Smesh.dev scopes and builds production web apps, SaaS products, and AI features, with the repository handed over.',
    vertical: '/media/demos/tech-website-explainer-vertical.mp4',
    landscape: '/media/demos/tech-website-explainer-landscape.mp4',
    posterVertical: '/media/demos/tech-website-explainer-vertical.webp',
    posterLandscape: '/media/demos/tech-website-explainer-landscape.webp',
    duration: '22s',
    services: ['web-apps-saas', 'mvp-sprints', 'ai-products-agents'],
    transcript: [
      'A website should do more than look finished.',
      'Smesh.dev builds production web apps, SaaS products, and AI features for founders who want to own the code.',
      'Scope comes first.',
      'Then the data model, the screens, and a working repository you can review.',
      'You work directly with the engineer.',
      'Book a free 30-minute scoping call at smesh.dev.',
    ],
  },
  {
    id: 'auto-lead-walkthrough',
    title: 'Auto lead-handling walkthrough',
    kind: 'Conversion walkthrough',
    label: 'Concept sample',
    summary: 'An enquiry arrives, gets qualified, and becomes a structured owner alert. The flow is a studio sample, not a client result.',
    vertical: '/media/demos/auto-lead-walkthrough-vertical.mp4',
    landscape: '/media/demos/auto-lead-walkthrough-landscape.mp4',
    posterVertical: '/media/demos/auto-lead-walkthrough-vertical.webp',
    posterLandscape: '/media/demos/auto-lead-walkthrough-landscape.webp',
    duration: '21s',
    services: ['auto-lead-handling', 'ai-automation-whatsapp-bots'],
    transcript: [
      'An enquiry arrives on your site or on WhatsApp.',
      'If nobody answers quickly, that lead goes cold.',
      'Auto lead handling captures the message, asks the qualifying questions, and sends the owner a clear summary right away.',
      'The owner sees who wrote, what they need, and what to do next.',
      'See the simulated demo at smesh.dev.',
    ],
  },
];
