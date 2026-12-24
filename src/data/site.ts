// All of Vikrant's content lives here. Pages read from this file, so content
// edits never need to touch the components. Replace any [BRACKETED] value.

import type { SocialIconName } from '../components/SocialIcon'

export type Social = {
  name: string
  /** Which brand mark to show (see components/SocialIcon.tsx). */
  icon: SocialIconName
  handle: string
  /** Full profile URL. Leave empty until confirmed: the tile shows without a link. */
  url: string
}

export type Insight = {
  slug: string
  category: InsightCategory
  title: string
  summary: string
  /** Full article in Markdown. Empty shows "The full article is coming soon". */
  body: string
  /** ISO date the article went live. */
  publishedAt?: string | null
}

export type Resource = {
  kind: ResourceKind
  /** Shown after the kind, e.g. the author or "Indian trader". */
  meta: string
  title: string
  summary: string
  /** External link. For books, the Amazon page (see `amazon` below). Leave
   *  empty until the link is confirmed. */
  url: string
  /** Books only: cover picture address. Empty draws a lettered cover. */
  cover?: string
}

/** An Amazon India search for a book. Swap it for the book's own Amazon page
 *  (amazon.in/dp/...) when you have it. */
const amazon = (title: string, author: string) =>
  `https://www.amazon.in/s?k=${encodeURIComponent(`${title} ${author}`).replace(/%20/g, '+')}&i=stripbooks`

export const insightCategories = [
  'Trading psychology',
  'Trading process',
  'Risk management',
  'Book lessons',
  'Trading methodology',
  'Mistakes & lessons',
] as const
export type InsightCategory = (typeof insightCategories)[number]

export const resourceKinds = ['Books', 'Traders', 'Websites'] as const
export type ResourceKind = (typeof resourceKinds)[number]

export const site = {
  name: 'Vikrant Agarwal',
  role: 'Swing trader',
  motto: 'Process over predictions.',

  home: {
    // The scroll-driven chart at the top of Home: an image sequence cut from a
    // video clip. `crop` is the part of each 1280x720 frame that is shown
    // (it leaves out the generator's watermark in the bottom-right corner).
    frames: { dir: '/media/chart-frames', count: 96, crop: [0, 20, 1080, 580] },
    // The scroll-driven chart video at the top of Home. Off for now; set to
    // true to bring it back on wider screens (phones never get it).
    scrollVideo: false,
    principlesLabel: 'What I value',
    // The section under the scroll chart, beside the drawn trend sketch.
    // Draft copy built from the About text. Vikrant should confirm or edit it.
    craft: {
      eyebrow: 'The craft of trading',
      title: 'Process over predictions.',
      steps: [
        {
          title: 'Observation',
          body: 'Study how price and volume behave before forming a view.',
        },
        {
          title: 'Patience',
          body: 'Let the setup come to you. Often the right action is no action.',
        },
        {
          title: 'Execution',
          body: 'When the plan triggers, act on it with the risk defined first.',
        },
      ],
    },
    eyebrow: 'Notes from the markets',
    headline: ['Trade the trend.', 'Respect the risk.'],
    intro:
      "I'm Vikrant Agarwal, a swing trader focused on momentum, price action and market structure. This is my space to share thoughts, experiences and lessons from the markets.",
  },

  about: {
    tagline: 'Swing trader. A lifelong student of the markets.',
    intro:
      "I'm Vikrant Agarwal, a swing trader and a lifelong student of the markets. I am drawn to the challenge of making decisions in an environment where certainty is impossible and where discipline matters as much as knowledge.",
    sections: [
      {
        title: 'My approach to trading',
        paragraphs: [
          'My focus is swing trading, with a particular interest in momentum, price action and market structure. I study how stocks behave across different market environments, how trends develop, and how price and volume help put opportunities into context.',
          'I believe that identifying a promising setup is only one part of trading. Position sizing, risk management, patience and disciplined execution are equally important.',
        ],
      },
      {
        title: 'My background',
        paragraphs: [
          'I am also a law graduate. My academic background has encouraged me to examine evidence, question assumptions and consider the consequences of decisions. I bring that mindset to the markets, where being willing to change your view matters more than defending an opinion.',
        ],
      },
      {
        title: 'Why this website exists',
        paragraphs: [
          'This website is my personal space to document trading observations, share lessons from my experiences and organize resources that have shaped my understanding of the markets.',
          'My intention is to encourage independent thinking rather than offer trading calls or ready-made answers. I see trading as a continuous process of learning, reflection and refinement. This website is a record of that journey.',
        ],
      },
    ],
    philosophyIntro: 'My approach revolves around four fundamental principles:',
    principles: [
      { title: 'Capital preservation', body: 'Risk before reward.' },
      { title: 'Evidence over opinion', body: 'Let market behaviour challenge assumptions.' },
      { title: 'Disciplined execution', body: 'Follow a process, not an impulse.' },
      { title: 'Continuous learning', body: 'Review mistakes and refine the craft.' },
    ],
  },

  // Sample articles, used only until Supabase is connected (see README).
  // Once it is, articles come from the database and are edited at /admin.
  insights: [
    {
      slug: 'the-cost-of-needing-to-be-right',
      category: 'Trading psychology',
      title: 'The cost of needing to be right',
      summary:
        'A reflection on separating personal conviction from the evidence presented by the market.',
      body: '',
    },
    {
      slug: 'a-watchlist-is-not-a-trading-position',
      category: 'Trading process',
      title: 'A watchlist is not a trading position',
      summary: 'Identifying an opportunity and executing a plan are two different skills.',
      body: '',
    },
    {
      slug: 'know-your-downside-first',
      category: 'Risk management',
      title: 'Know your downside first',
      summary: 'Why the risk of a decision matters as much as the potential reward.',
      body: '',
    },
    {
      slug: 'lessons-from-nicolas-darvas',
      category: 'Book lessons',
      title: 'Lessons from Nicolas Darvas',
      summary: 'Studying the mistakes and discipline of a legendary trader.',
      body: '',
    },
    {
      slug: 'the-value-of-market-structure',
      category: 'Trading methodology',
      title: 'The value of market structure',
      summary: 'Observing price behaviour instead of trying to predict every move.',
      body: '',
    },
    {
      slug: 'when-doing-nothing-is-the-decision',
      category: 'Mistakes & lessons',
      title: 'When doing nothing is the decision',
      summary: 'Distinguishing patience from hesitation.',
      body: '',
    },
  ] satisfies Insight[],

  // Suggested resources, subject to Vikrant's approval.
  resources: [
    {
      kind: 'Books',
      meta: 'Jack D. Schwager',
      title: 'Market Wizards',
      summary: 'Interviews exploring the diversity of trading approaches and the role of discipline.',
      url: amazon('Market Wizards', 'Jack D. Schwager'),
    },
    {
      kind: 'Books',
      meta: 'Nicolas Darvas',
      title: 'How I Made $2,000,000 in the Stock Market',
      summary: 'A personal account of speculation, mistakes and the development of a method.',
      url: amazon('How I Made $2,000,000 in the Stock Market', 'Nicolas Darvas'),
    },
    {
      kind: 'Books',
      meta: 'Mark Minervini',
      title: 'Trade Like a Stock Market Wizard',
      summary: 'A study of momentum investing and disciplined stock selection.',
      url: amazon('Trade Like a Stock Market Wizard', 'Mark Minervini'),
    },
    {
      kind: 'Traders',
      meta: 'International trader',
      title: 'Mark Minervini',
      summary: 'Explore his approach to trading and stock selection.',
      url: 'https://www.minervini.com/',
    },
    {
      kind: 'Traders',
      meta: 'International trader',
      title: 'Qullamaggie',
      summary: 'Free trading knowledge and personal market experience.',
      url: 'https://qullamaggie.com/',
    },
    {
      kind: 'Traders',
      meta: 'Indian trader',
      title: 'Manas Arora',
      summary: 'Explore his trading framework and market tools.',
      url: '', // [LINK: confirm his official website]
    },
    {
      kind: 'Websites',
      meta: 'Market information',
      title: 'NSE India',
      summary: 'Official exchange information, announcements and market resources.',
      url: 'https://www.nseindia.com/',
    },
    {
      kind: 'Websites',
      meta: 'Charting platform',
      title: 'TradingView',
      summary: 'A platform for studying historical price behaviour and charts.',
      url: 'https://www.tradingview.com/',
    },
  ] satisfies Resource[],

  socials: [
    { name: 'Telegram', icon: 'telegram', handle: '@VikrantAgarwal', url: 'https://t.me/VikrantAgarwal' },
    { name: 'Telegram channel', icon: 'telegram', handle: '@StonkMarket', url: 'https://t.me/StonkMarket' },
    { name: 'X (Twitter)', icon: 'x', handle: '@vikrantagarwal_', url: 'https://x.com/vikrantagarwal_' },
    // Shown once a link is filled in.
    { name: 'Instagram', icon: 'instagram', handle: '[@HANDLE]', url: '' },
    { name: 'YouTube', icon: 'youtube', handle: '[@CHANNEL]', url: '' },
    { name: 'LinkedIn', icon: 'linkedin', handle: '[PROFILE URL]', url: '' },
  ] satisfies Social[],

  contact: {
    email: '', // e.g. 'hello@vikrantagarwal.com'
    city: '[CITY], India',
    replyTime: '[e.g. Within 2 working days]',
    // Optional form backend (Formspree, Getform, your own API). When empty,
    // the form opens the visitor's mail app addressed to `email` instead.
    formEndpoint: import.meta.env.VITE_FORM_ENDPOINT ?? '',
    topics: ['General question', 'Feedback on an article', 'Resource suggestion', 'Other'],
  },

  legal: {
    // [CONFIRM] Keep this line only if Vikrant is not SEBI registered. If he is,
    // replace it with his registration type and number.
    sebiStatus:
      'I am not registered with SEBI as an Investment Adviser or a Research Analyst.',
    // Short version, shown at the bottom of every page.
    summary: [
      'All content on this website is for educational and informational purposes only.',
      'Nothing here is investment advice or a recommendation to buy, sell or hold any security.',
      'Investments in the securities market are subject to market risks. Read all related documents carefully before investing.',
    ],
    // Full version, on the Disclaimer page.
    sections: [
      {
        title: 'Educational purpose only',
        body: 'Everything on this website, including articles, charts, examples, resources and links, is shared for educational and informational purposes only. It reflects my personal views and experiences as a trader and is meant to encourage independent thinking.',
      },
      {
        title: 'Not investment advice',
        body: 'Nothing on this website is investment, financial, tax or legal advice, and nothing here is a recommendation or solicitation to buy, sell or hold any security or derivative. Any stock, index or chart mentioned is used only as an example to explain a concept.',
      },
      {
        title: 'Registration',
        body: '{sebi} I do not provide trading tips, calls, portfolio management or any paid advisory service.',
      },
      {
        title: 'Market risk',
        body: 'Trading and investing in the securities market involve substantial risk, including the loss of your entire capital. Trading in derivatives (futures and options) carries a higher level of risk. Past performance is not indicative of future results, and no method or strategy guarantees profits.',
      },
      {
        title: 'Do your own research',
        body: 'You are solely responsible for your own investment and trading decisions. Please do your own research and consult a SEBI registered Investment Adviser before acting on anything you read here.',
      },
      {
        title: 'No liability',
        body: 'While I try to keep the information accurate and up to date, I make no guarantees about its completeness or accuracy. I am not liable for any loss or damage arising directly or indirectly from the use of this website or its content.',
      },
      {
        title: 'Personal positions',
        body: 'I may or may not hold positions in securities discussed on this website, at the time of writing or later. Mentions are not an indication of my current holdings.',
      },
      {
        title: 'External links',
        body: 'This website links to books, traders and websites run by others. I have no control over their content and do not endorse any product or service they offer.',
      },
      {
        title: 'Beware of impersonation',
        body: 'I never ask for money, deposits, login details or OTPs, and I do not run paid tip groups. Anyone doing so in my name is not me. Please report such accounts.',
      },
    ],
  },
}
