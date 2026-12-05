# Vikrant Agarwal: personal site

Two-page site (About and Contact) for Vikrant Agarwal, built with React, TypeScript, Vite and React Router.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build locally
```

## Editing content

Everything about Vikrant lives in `src/data/site.ts`: name, role, headline, stats, bio, principles, social links, contact details and the footer disclaimer. Replace each `[BRACKETED]` value with the real one.

- **Social links**: set `url` on each entry. A tile with an empty `url` renders without a link.
- **Scroll opening**: the pinned chart at the top of the About page is an image sequence in `public/media/chart-frames/`, set in `site.ts` under `story`. The text over it is the headline, intro and the four `principles`. `FLOW_PROMPTS.md` explains how to swap in a new clip.
- **Accent colour**: change `--accent` in `src/index.css`.

## Video clips

Besides the scroll opening, the site can show short silent clips in two spots (About and the call-to-action). `FLOW_PROMPTS.md` has the Google Flow prompts, the export step and the settings to switch each one on. Files go in `public/media/`.

## Motion

Scrolling is smoothed with [Lenis](https://lenis.darkroom.engineering/) (set up in `src/App.tsx`). The opening is scroll-driven: `ScrollStory` pins the stage and uses scroll position to pick the chart frame and the text panel. The rest is CSS, in the "Motion" block at the end of `src/index.css`: intro entrance, scroll reveal, hover touches and a reading-progress line. To make an element rise in on scroll, add `data-reveal` to it; put `stagger` on the parent to sequence its children. Everything is switched off for visitors who have "reduce motion" turned on.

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
  components/           Header, Footer, ScrollStory, Clip, SocialLinks
  lib/asset.ts          URL helper for /public files
  pages/                About, Contact
  index.css             design tokens and styles
```

## Deploying

**GitHub Pages (set up):** `.github/workflows/deploy.yml` builds and deploys on every push to `main`. One-time setup in the repo: Settings > Pages > Source: **GitHub Actions**. The site is then served at `https://<user>.github.io/<repo>/`, and the workflow passes that sub-path to Vite as `VITE_BASE`.

**Netlify / Vercel:** it is a client-side routed app, so the host must serve `index.html` for unknown paths. `public/_redirects` already does this on Netlify. On Vercel, add a rewrite to `/index.html`.

## Compliance notes

- The chart footage is generated and shows no real prices. Avoid adding live prices, tickers or performance numbers.
- Do not add return claims or testimonials that cannot be backed up.
- Fill in the SEBI registration line in the footer (`legal.sebi`), or state that he is not SEBI registered.
