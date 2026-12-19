# Vikrant Agarwal: personal site

Personal site (Home, About Me, Trading Insights, Other Resources and Contact) for Vikrant Agarwal, built with React, TypeScript, Vite and React Router.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build locally
```

## Editing content

Everything lives in `src/data/site.ts`: home headline, About text and principles, articles, resources, social links, contact details and the footer disclaimer.

- **Trading Insights**: add an entry to `insights`. `category` must be one of `insightCategories` (the filter pills). Put the article's paragraphs in `body`; while it is empty the article page says "coming soon". Each article gets its own page at `/insights/<slug>`.
- **Other Resources**: add an entry to `resources` with `kind` of Books, Traders or Websites. Cards with a `url` link out; books without one show "Reading suggestion".
- **Theme**: colours and fonts are the variables at the top of `src/index.css`. Fonts are Libre Caslon Text (headings), IBM Plex Sans (body) and IBM Plex Mono (small labels), loaded in `index.html`.

## Motion

Scrolling is smoothed with [Lenis](https://lenis.darkroom.engineering/) (set up in `src/App.tsx`). The top of Home is scroll-driven: `ScrollStory` pins a chart clip (an image sequence in `public/media/chart-frames/`, set under `home.frames` in `site.ts`) and plays it as you scroll, while the headline and the four principles take turns over it. The footage is colour-graded warm in code (`GRADE` in `ScrollStory.tsx`), and `crop` hides the generator's watermark. The rest is CSS, in the "Motion" block at the end of `src/index.css`: page entrance, the trend sketch under the chart drawing itself, and cards rising in on scroll (`data-reveal`). Everything is switched off for visitors who have "reduce motion" turned on.

## Contact form

With no backend set, submitting the form opens the visitor's mail app addressed to `contact.email`.

To collect messages properly, create a form endpoint (Formspree, Getform, or your own API) and add it to `.env`:

```
VITE_FORM_ENDPOINT=https://formspree.io/f/your-id
```

The form then POSTs `{ name, email, topic, message }` as JSON.

## Structure

```
src/
  data/site.ts          all content
  components/           Header, Footer, ScrollStory, HeroChart, PageHead, Filters, cards
  lib/                  useTitle, useFilter, asset
  pages/                Home, About, Insights, Article, Resources, Contact
  index.css             theme and styles
```

## Deploying

**GitHub Pages (set up):** `.github/workflows/deploy.yml` builds and deploys on every push to `main`. One-time setup in the repo: Settings > Pages > Source: **GitHub Actions**. The site is then served at `https://<user>.github.io/<repo>/`, and the workflow passes that sub-path to Vite as `VITE_BASE`.

**Netlify / Vercel:** it is a client-side routed app, so the host must serve `index.html` for unknown paths. `public/_redirects` already does this on Netlify. On Vercel, add a rewrite to `/index.html`.

## Compliance notes

- The home page chart footage is generated and shows no real prices. Avoid adding live prices, tickers or performance numbers.
- Do not add return claims or testimonials that cannot be backed up.
- Fill in the SEBI registration line in the footer (`legal.sebi`), or state that he is not SEBI registered.
