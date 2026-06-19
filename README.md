# Aaryan Raj — Portfolio

Dark, glassmorphism portfolio for a full-stack / DevOps engineer. Built with
**React + Vite + TypeScript + Tailwind + Framer Motion**. Static, deploy-ready.

TrueStake is the hero case study; other projects, skills, about and contact follow.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the production build
```

## Lighthouse (production build)

Performance **91**, Accessibility **100**, Best Practices **100** (CLS 0, TBT 0 ms).

## Customizing content

All copy/data lives in `src/data/`:

- `src/data/truestake.ts` — the TrueStake case study (problem, stack, features, challenge, diagram nodes).
- `src/data/content.ts` — other projects, skills, socials, about paragraphs.

Assets in `public/`:

- `aaryan.jpg` — headshot (used in About; swap to replace).
- `Aaryan_Raj_Resume.docx` — résumé behind the "Download résumé" button. To use a
  PDF instead, drop `Aaryan_Raj_Resume.pdf` in `public/` and update the link in
  `src/components/Hero.tsx`.

### Adding real TrueStake screenshots

The feature cards in `src/components/TrueStakeCaseStudy.tsx` currently show styled
placeholder slots ("… · screenshot"). Capture 4 images from the live site, put
them in `public/`, and replace each placeholder `<div>` with:

```tsx
<img src="/feature-1.png" alt="…" loading="lazy" decoding="async"
     className="aspect-video w-full border-b border-white/10 object-cover" />
```

## Deploy

It's a static SPA — any static host works:

- **Vercel / Netlify:** framework "Vite", build `npm run build`, output `dist`.
- **GitHub Pages / S3 / nginx:** serve the `dist/` folder.

## Notes

- Single accent family (indigo→violet) — defined in `tailwind.config.js`.
- Hero entrance is pure CSS (keeps the LCP text fast); below-the-fold reveals use
  Framer via `LazyMotion`, code-split into an async chunk.
- Custom cursor + parallax are desktop-only (`hover: hover` + `pointer: fine`) and
  disabled under `prefers-reduced-motion`.
- `sharp` is a dev-only dependency used once to optimize the headshot.
