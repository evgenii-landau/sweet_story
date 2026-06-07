# Sweet Story

Marketing site for **Sweet Story**, a private Parisian-style pastry chef. A single-page
experience with an animated hero, a portfolio, a self-service cake-price calculator, and a
cart + order flow.

Built with **Next.js (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Requirements

- **Node.js 18.18+** (Node 20 LTS or newer recommended)
- npm (ships with Node)

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open <http://localhost:3000> in your browser. The page hot-reloads as you edit files.

> If port 3000 is already in use, Next.js will pick the next free port and print the URL in
> the terminal.

## Available scripts

| Command         | What it does                                              |
| --------------- | -------------------------------------------------------- |
| `npm run dev`   | Start the local development server with hot reload        |
| `npm run build` | Create an optimized production build                       |
| `npm run start` | Serve the production build (run `npm run build` first)     |
| `npm run lint`  | Run ESLint                                                 |

## Project structure

```
app/
  layout.tsx              Root layout, fonts, and page metadata
  page.tsx               Home page (renders the Site)
  globals.css            Global styles + keyframes + focus styles
  design-tokens.css      Colors, type scale, spacing, motion (CSS variables)
  design-components.css  Reusable component styles (.ss-* classes)
  responsive.css         Layout and breakpoint rules
  components/            Hero, NavBar, PortfolioGallery, CakeCalculator,
                         CartDrawer, AboutBand, Footer, Site (composition)
lib/
  site-data.ts           Editable content: hero stories, portfolio items, cake options
public/
  assets/                Product and ingredient imagery (WebP) and the logo
```

## Editing content

Most copy and product data lives in **`lib/site-data.ts`** (hero slides, portfolio items
and prices, and the cake calculator's sizes/fillings/decor). Brand colors, typography, and
spacing are defined as CSS variables in **`app/design-tokens.css`**.

Images are served from `public/assets/`. Reference them with a root-relative path, e.g.
`/assets/products/macaron.webp`.

## Deployment

The project produces a standard Next.js build. It runs on any Node host with:

```bash
npm run build
npm run start
```

Or deploy to a Next.js-compatible platform (e.g. Vercel) by connecting the repository; the
default build (`next build`) and start commands work without extra configuration.
