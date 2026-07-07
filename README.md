# Kanav Gupta — Portfolio

Cinematic, NUDOT-inspired (rebuilt from scratch) portfolio for an AI Specialist & Developer.
Next.js App Router · TypeScript · Tailwind v4 · Framer Motion · React Three Fiber.

## Run it

```bash
npm install      # already done during scaffold
npm run dev      # http://localhost:3000
npm run build    # production build (verified passing)
npm start        # serve the production build
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. On [vercel.com/new](https://vercel.com/new), import the repo — framework auto-detects as Next.js. No config needed.

Or from the CLI: `npx vercel` in this directory.

The footer&apos;s &ldquo;When are we starting?&rdquo; CTA links straight to a `mailto:` — no backend or env vars required.

## Where to edit things

| Want to change… | File |
|---|---|
| Name, roles, hero one-liner | `src/components/HeroIntro.tsx` |
| Stack cards (tools + descriptions) | `src/components/StackOverview.tsx` |
| "THE SYSTEMS" floating cards / stats | `src/components/SystemsSection.tsx` |
| Quote cube fragments | `src/components/QuoteCube.tsx` (FACES) + `QuoteCubeSection.tsx` (WORDS) |
| AI model bench | `src/components/ModelGridSection.tsx` |
| "What you can expect" bands | `src/components/ExpectationSection.tsx` |
| Project archive cards | `src/components/ArchiveSection.tsx` (BUILDS) |
| Word clouds / dot-matrix word | `src/components/WordCloudSection.tsx` |
| Email, CTA, footer copy | `src/components/FooterSection.tsx` |
| Ticker text | `src/components/TickerBand.tsx` |
| **Colors / themes** | `src/app/globals.css` (`:root` = dark, `[data-theme="light"]` = light) |
| Brand logos | `public/logos/*.svg` (monochrome, from Simple Icons) |
| SEO / metadata | `src/app/layout.tsx` |

## Notes

- **Cursor glow** is desktop-only (`hover:hover` + `pointer:fine`); disabled on touch.
- **3D scenes** (hero K, quote cube) lazy-load, drop sphere count on mobile, and fall back to a static gradient/metal mark if WebGL is unavailable.
- **`prefers-reduced-motion`** disables marquees, parallax, drift, and freezes the cube.
- All copy is original; brand marks are official CC0 SVGs; abstract tiles are procedural (no scraped images).
