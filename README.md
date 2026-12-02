# Ammad Fareed — Full-Stack Developer

A single-page portfolio for [ammadfareed.com](https://ammadfareed.com/). React 19 + Vite 8, no backend and no database. The built output is static HTML, CSS, JS and media in `dist/`.

## Stack and requirements

- React 19, Vite 8, JavaScript, CSS, Lucide React
- Node.js 24 LTS (see `.nvmrc`) and npm 11+

```bash
nvm use
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # client build -> SSR build -> prerender
npm run preview  # serve dist/ exactly as production does
```

## How the site is prerendered

The site is a Vite SPA, so an empty `<div id="root">` would be all a crawler sees. `npm run build` therefore runs three steps:

1. **`npm run build:client`** — the normal Vite build into `dist/`.
2. **`npm run build:ssr`** — `vite build --ssr src/entry-server.jsx` compiles the same React tree for Node into `.ssr/` (a temporary folder, gitignored and deleted afterwards).
3. **`npm run prerender`** — `scripts/prerender.mjs` imports that bundle, calls `renderToString(<App />)` once, and writes the markup into `dist/index.html`. It also injects the `<title>`, `<meta name="description">` and the JSON-LD graph from `src/lib/schema.js`, so metadata and structured data are generated from the same data the page renders.

The deployed `dist/index.html` therefore contains the full H1, headings, hero copy, stats (as final values, never `0+`), every project card, and every published case study. **View Source** shows all of it; nothing is fetched later.

In the browser, `src/main.jsx` calls `hydrateRoot` when `#root` already has children, so React adopts the existing markup instead of re-rendering it. Nothing is painted twice and CLS stays at 0. Any state that depends on the browser (media queries) goes through `src/hooks/useMediaQuery.js`, which uses `useSyncExternalStore` with a server snapshot so the first client render always matches the prerendered HTML — there are no hydration warnings.

This is build-time prerendering, not SSR: there is no server to run, and the hosting stays a static bucket.

## Deploying (Cloudflare Pages)

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node version | 24 |

Environment variables to set for **both** Production and Preview:

| Variable | Purpose |
| --- | --- |
| `VITE_WEB3FORMS_ACCESS_KEY` | Contact form inbox. Required, or the form shows its error message. |
| `VITE_PLAUSIBLE_DOMAIN` | Optional. Set to `ammadfareed.com` to load Plausible; leave empty to ship no analytics at all. |

A Pages **preview deployment** of a branch is the staging link. Domain-level items that cannot be done in this repo: the `www` ↔ apex redirect (Cloudflare Redirect Rule), HTTPS enforcement, and adding the site to Google Search Console.

`public/_redirects` sends unknown paths to `/` with a 301. Static assets are matched first, so this only affects URLs that do not exist.

## Content and configuration

Everything a non-developer is likely to change lives in two files.

| Content | Edit here |
| --- | --- |
| **All page copy, headings, CTAs, stats, form labels and messages** | `src/data/copy.js` |
| **Projects: card text, case studies, tech, links, approval flag** | `src/data/projects.js` |
| Service titles, hooks and blurbs | `src/data/services.js` |
| Skill groups in the toolbox | `src/components/About.jsx` |
| Email, Calendly, LinkedIn, Upwork, GitHub | `src/config/site.js` |
| Nav items, résumé link | `src/data/navigation.js` |
| Colours, layout, animation, video framing | `src/styles/global.css` |
| Title, meta, Open Graph, JSON-LD | `src/lib/schema.js` and `index.html` |
| robots / sitemap / redirects | `public/` |

### Case studies

One array in `src/data/projects.js` drives the cards, the modals, the deep links and the JSON-LD. Adding a project is one entry — no component changes.

Each project carries `approved`. All six are `true`, so every card shows **See how it was built →**. Setting one to `false` hides that card's link and leaves its modal out of the build — useful while new copy is still being written.

A modal hides its **Result** section entirely when the project has no `result` field; placeholders are never rendered.

Deep links work both ways: opening a case study pushes `#case-<slug>` (for example `ammadfareed.com/#case-thecarblock`), loading that URL opens the modal, closing removes the hash, and the browser's back button closes the dialog.

### Video framing

The intro clip (1280×720) is framed in CSS, never re-exported, so no quality is lost. Two custom properties in `:root` control it:

```css
--vid-pos-x: 60%;   /* 54% under 768px — see the comment in global.css */
--vid-scale: 1;     /* optional zoom, keep at or below 1.15 */
```

They apply to the hero video, the hero poster and the modal player together, so all three stay framed identically. Raising `--vid-pos-x` reveals more of the right-hand side of the frame, which moves the subject towards the left of the screen. Portrait viewports crop roughly 1110px of a 1500px-wide render, so 1% there moves the subject about 11px — tune in small steps.

The poster (`public/images/hero-poster.webp`, plus a 768px variant) is a frame from the video, so it matches the framing exactly. It is preloaded, is the LCP element, and the video fades in over it once the page is interactive.

### Audio

The hero video and the intro modal are the page's two audio sources and are never audible together. Opening the modal saves the hero video's `muted` state and `currentTime`, then mutes and pauses it. Closing — via the X, the backdrop or Escape, which all run the same cleanup — pauses the modal video and restores the hero from the saved position, unmuted again if it was unmuted before. If the browser blocks resuming with sound, playback falls back to muted and the unmute button stays on screen.

### Contact form

Submits to `https://api.web3forms.com/submit` with `VITE_WEB3FORMS_ACCESS_KEY`. Required fields, email validation, a hidden honeypot, duplicate-submit protection, loading state and inline success/error messages — no page reload. Web3Forms access keys are browser-visible identifiers, not secrets; never put private tokens in a `VITE_` variable.

### Analytics

`src/lib/analytics.js` exposes `track()`, which is a no-op unless `VITE_PLAUSIBLE_DOMAIN` is set. The snippet is injected into `index.html` at build time with `defer`. Events fired: `Book Call` (with the button's location), `Resume Download`, `Intro Video Open`, `Case Study Open` (with the project name) and `Contact Form Submit` (with the outcome). Query strings are never stripped, so UTM links survive.

## Outstanding — needs Ammad

- **Résumé PDF.** Drop the file at `public/ammad-fareed-resume.pdf` and set `resumeAvailable = true` in `src/data/navigation.js`. The nav link is hidden until then so nobody hits a 404.
- **Open Graph image.** `public/og-image.png` is the existing placeholder; replace it with the 1200×630 artwork.
- **Case-study wording review.** TheCarBlock and Admittedly use Ammad's own copy. TrueClaim.ai, Muawza, JK Financial and Brainio were drafted from existing site content (no invented numbers, clients or results) and are live pending his wording review.
- **Results.** No project has a `result` yet; add the field and the section appears.
- **Upwork sub-stats.** "52 of them on Upwork" and "5,000+ logged on Upwork alone" came from the brief and have not been verified against the profile.
