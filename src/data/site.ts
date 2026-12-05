// All of Vikrant's details live here. Replace every [BRACKETED] value with
// the real one. Nothing else in the codebase needs to change for content edits.

export type Social = {
  name: string
  handle: string
  /** Full profile URL. Leave empty until confirmed: the tile shows without a link. */
  url: string
}

export const site = {
  name: 'Vikrant Agarwal',
  initials: 'VA',
  role: '[ROLE: e.g. Equity trader and market educator]',
  // The middle part is shown in the accent colour.
  headline: ['Reading the market with ', 'process', ', not prediction.'],
  intro:
    'Clear, no-noise breakdowns of stocks, trends and risk for people who want to understand the market before they put money in it.',

  // Photos. Each id is an Unsplash photo (free to use). To use your own image,
  // put the file in /public/images and set id to its path, e.g. '/images/desk.jpg'.
  images: {
    hero: {
      id: 'photo-1639917714192-557a6143f788',
      alt: 'A monitor showing a price chart on a tidy desk',
    },
    about: {
      id: 'photo-1743712578499-7266d3d89dc3',
      alt: 'The Bombay Stock Exchange tower seen from the street',
      caption: 'Dalal Street, Mumbai',
    },
    approach: {
      id: 'photo-1767424412548-1a1ac7f4b9bc',
      alt: 'Candlestick charts on a tablet in front of trading screens',
    },
    skyline: { id: 'photo-1666843527155-14ec5f016802' },
  },

  // Only real, verifiable numbers. Remove an item if there is nothing to show.
  stats: [
    { value: '[X] yrs', label: 'in the markets' },
    { value: '[X]k+', label: 'community across platforms' },
    { value: '[X]', label: 'sessions and workshops delivered' },
  ],

  about: {
    paragraphs: [
      "I'm Vikrant Agarwal. [2 TO 3 LINES: how you started in the markets, what you trade or invest in, and who you help.]",
      '[BACKGROUND: qualifications, firms you have worked with, certifications such as NISM, and SEBI registration if any.]',
    ],
    facts: [
      'Based in [CITY]',
      'Focus: [EQUITIES / F&O / SWING / LONG TERM]',
      'In markets since [YEAR]',
    ],
  },

  // Draft copy written for him. He should confirm or replace these.
  principles: [
    {
      title: 'Risk first',
      body: 'Every position starts with the exit. Capital that survives gets to compound.',
    },
    {
      title: 'Process over prediction',
      body: "Nobody knows tomorrow's close. A repeatable process matters more than one good call.",
    },
    {
      title: 'Size with intent',
      body: 'How much you put in decides the outcome more often than which stock you pick.',
    },
    {
      title: 'Review everything',
      body: 'A trade journal turns wins and losses into lessons instead of stories.',
    },
  ],

  socials: [
    { name: 'Instagram', handle: '[@HANDLE]', url: '' },
    { name: 'YouTube', handle: '[@CHANNEL]', url: '' },
    { name: 'X (Twitter)', handle: '[@HANDLE]', url: '' },
    { name: 'LinkedIn', handle: '[PROFILE URL]', url: '' },
    { name: 'Telegram', handle: '[CHANNEL LINK]', url: '' },
    { name: 'WhatsApp Channel', handle: '[CHANNEL LINK]', url: '' },
  ] satisfies Social[],

  contact: {
    email: '', // e.g. 'hello@vikrantagarwal.com'
    phone: '[NUMBER, if he wants it public]',
    city: '[CITY], India',
    replyTime: '[e.g. Within 2 working days]',
    // Optional form backend (Formspree, Getform, your own API). When empty,
    // the form opens the visitor's mail app addressed to `email` instead.
    formEndpoint: import.meta.env.VITE_FORM_ENDPOINT ?? '',
    topics: [
      'General question',
      'Workshop or mentoring',
      'Speaking request',
      'Collaboration',
    ],
  },

  legal: {
    sebi: '[REG. NAME AND NUMBER, or "Not SEBI registered"]',
    disclaimer:
      'Content on this website and linked social channels is for educational and informational purposes only. It is not investment advice or a recommendation to buy or sell any security. Investments in the securities market are subject to market risks. Read all related documents carefully before investing. Past performance is not indicative of future results. Please consult a SEBI registered adviser before making investment decisions.',
  },
}
