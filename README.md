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

- **Trading Insights**: written and managed at `/admin` once Supabase is connected (see "Blog admin" below). Until then, the sample articles in `insights` are shown. Each article has its own page at `/insights/<slug>`.
- **Other Resources**: add an entry to `resources` with `kind` of Books, Traders or Websites. Cards with a `url` link out; books without one show "Reading suggestion".
- **Theme**: colours and fonts are the variables at the top of `src/index.css`. Fonts are Libre Caslon Text (headings), IBM Plex Sans (body) and IBM Plex Mono (small labels), loaded in `index.html`.

## Motion

Scrolling is smoothed with [Lenis](https://lenis.darkroom.engineering/) (set up in `src/App.tsx`). The top of Home can be scroll-driven: `ScrollStory` pins a chart clip (an image sequence in `public/media/chart-frames/`, set under `home.frames` in `site.ts`) and plays it as you scroll, while the headline and the four principles take turns over it. The footage is colour-graded warm in code (`GRADE` in `ScrollStory.tsx`), and `crop` hides the generator's watermark. The video is switched off for now (`home.scrollVideo: false` in `site.ts`), so on every screen the opening is the intro with the principles listed under it and no frames are downloaded. Set it to `true` to bring the video back on wider screens; phones (760px wide or less) never get it (`showChart` in `ScrollStory.tsx`). The rest is CSS, in the "Motion" block at the end of `src/index.css`: page entrance, the trend sketch under the chart drawing itself, and cards rising in on scroll (`data-reveal`). Everything is switched off for visitors who have "reduce motion" turned on.

## Blog admin (Supabase)

Articles live in a free [Supabase](https://supabase.com) database. Vikrant signs in at `/admin` to write, edit, publish, unpublish and delete them. Changes show on the site straight away, with no rebuild.

### One-time setup

1. **Create a project** at supabase.com (free plan). Pick a region close to India, such as Mumbai.
2. **Connect the site:** *Project Settings > API*, copy the **Project URL** and the **anon / publishable key**. In GitHub open *Settings > Secrets and variables > Actions > Variables* and add:
   - `VITE_SUPABASE_URL` = the Project URL
   - `VITE_SUPABASE_ANON_KEY` = the anon / publishable key

   For local work, put the same two lines in `.env.local` (see `.env.example`).
3. **Let GitHub run the database migrations:** in the same GitHub page, under the **Secrets** tab (not Variables), add:
   - `SUPABASE_ACCESS_TOKEN` = a personal access token from [supabase.com/dashboard/account/tokens](https://supabase.com/dashboard/account/tokens)
   - `SUPABASE_DB_PASSWORD` = the database password you chose when creating the project (reset it under *Project Settings > Database* if you have lost it)

   Then open *Actions > Database migrations > Run workflow*. It creates every table, rule and the picture folder (see "Database migrations" below). It also runs by itself whenever a new migration reaches `main`.
4. **Turn off public sign-ups:** *Authentication > Sign In / Providers*, switch off "Allow new users to sign up". Only people you add can log in.
5. **Create Vikrant's login:** *Authentication > Users > Add user > Create new user*. Enter his email and a strong password, and tick "Auto Confirm User".
6. **Make someone an admin:** in *SQL Editor*, run (with his email):
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'vikrant@example.com';
   ```
   A signed-in account that is not on this list can see the admin page but cannot change anything; the database refuses it. (This is data, not structure, so it stays a one-off command rather than a migration.)
7. **Password reset links:** *Authentication > URL Configuration*. Set *Site URL* to the live site address, and add `<site address>/admin` under *Redirect URLs*.
8. Re-run the "Deploy to GitHub Pages" workflow (or push to `main`) so the site picks up the variables.

The anon key is meant to be public: it is built into the site, and the access rules in the migrations decide what it can do (read published articles only). Never put the `service_role` / secret key in the site or in GitHub variables. The access token and database password go only in GitHub **Secrets**.

### Database migrations

Every change to the database lives in `supabase/migrations/` as a numbered SQL file, applied in order:

- `20261219120000_blog.sql`: the `insights` and `admins` tables, access rules and the six sample articles.
- `20261219120100_article_media.sql`: the public `article-media` picture folder that only admins can upload to.
- `20261219120200_resources.sql`: the `resources` table with the current books, traders and websites. Until it has run, the site shows the list in `src/data/site.ts`.
- `20261221120000_book_covers.sql`: a cover picture for each book on Recommended Reads.

The "Database migrations" workflow (`.github/workflows/db-migrate.yml`) uses the Supabase CLI to apply any file the project has not had yet, and Supabase records which ones have run, so each runs once. If the two secrets are missing the workflow skips with a warning instead of failing.

To change the database, never edit a migration that has already run. Add a new file instead:

```
npx supabase migration new add_something   # creates supabase/migrations/<timestamp>_add_something.sql
```

Write the SQL in it, commit, and merge to `main`. The files are written so they are safe to run again, so they can also be pasted into the dashboard's *SQL Editor* by hand if needed.

### Recommended Reads and Other Resources

Books appear on the *Recommended Reads* page (`/recommended-reads`) as a shelf of covers, each with a "Buy on Amazon" button. Traders and websites appear on *Other Resources*. Both come from the same list. In the admin, the *Books & resources* tab lists everything. Each item can be edited, moved up or down, hidden (without deleting it) or deleted. Choose the type "Books" to put an item on Recommended Reads.

For a book:

- **Cover picture:** upload it with *Upload cover*, or paste a picture address. A tall 2:3 picture looks best. Without one, the site draws a plain lettered cover.
- **Amazon affiliate link:** in Amazon Associates, open the book on amazon.in and use the SiteStripe "Get link" bar at the top of the page. Paste the short `amzn.to` link or the full link with your `tag=`. The editor warns if an Amazon link has no affiliate tag. Buttons are marked `rel="sponsored"`, and the page shows the Amazon Associates disclosure that the programme requires.

### Writing

The editor works like a word processor. Its toolbar has headings, bold, italic, underline, strikethrough, lists, quotes, divider lines, links, pictures and YouTube videos, plus the usual shortcuts (Ctrl/⌘ + B, I, U). Pictures can be uploaded with the Picture button, or pasted or dragged straight into the article. They are stored in Supabase Storage (JPG, PNG, WebP or GIF, up to 5 MB each). Articles are saved as HTML; older ones written in Markdown are converted when opened. Everything is cleaned before it is shown, so pasted scripts never run, and YouTube is the only embed allowed.

### Free plan limits

The free plan is far more than a blog needs (500 MB database, 50,000 monthly active users). Supabase pauses free projects after a week with no activity; visits to the site count as activity, and a paused project is restored with one click in the dashboard.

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
  lib/                  supabase, insights (data + admin actions), auth, useTitle, useFilter, asset
  pages/                Home, About, Insights, Article, RecommendedReads, Resources, Disclaimer, Contact
  pages/admin/          sign-in, article list, editor (loaded only on /admin)
  index.css             theme and styles
supabase/
  migrations/           database tables, access rules and storage, in order
  config.jsonc          Supabase CLI settings
```

## Deploying

**GitHub Pages (set up):** `.github/workflows/deploy.yml` builds and deploys on every push to `main`. One-time setup in the repo: Settings > Pages > Source: **GitHub Actions**. The site is then served at `https://<user>.github.io/<repo>/`, and the workflow passes that sub-path to Vite as `VITE_BASE`.

**Netlify / Vercel:** it is a client-side routed app, so the host must serve `index.html` for unknown paths. `public/_redirects` already does this on Netlify. On Vercel, add a rewrite to `/index.html`.

## Compliance notes

- The home page chart footage is generated and shows no real prices. Avoid adding live prices, tickers or performance numbers.
- Do not add return claims or testimonials that cannot be backed up.
- Fill in the SEBI registration line in the footer (`legal.sebi`), or state that he is not SEBI registered.
