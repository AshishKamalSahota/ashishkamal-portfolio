# Ashish Kamal — Portfolio

React 19 + Vite 8 + TypeScript + Tailwind CSS v4 + React Router 8 + Vercel Analytics.

```sh
npm install
npm run dev          # http://localhost:5173
npm run build        # typecheck (tsc --noEmit), then dist/
npm run preview      # preview production build locally
npm run check:bundle # verify fonts link and bundled stylesheet
```

## Key files

- `src/data/site.ts` — single source of truth for `BRAND`, the 9 `clips` (YouTube embeds + poster stills), `services`, `editingTools`, `testimonials`, and `faqs`.
- `src/pages/Home.tsx` — hero carousel, worked-with section (wordmarks + experience cards + optional testimonials), problem/solution, services, benefits, about, process, retention curves, pricing, FAQ accordion, and final CTA.
- `src/pages/Work.tsx` — 9-clip grid with category/format filters and in-page YouTube/video player modal.
- `src/pages/Contact.tsx` — project enquiry form submitting via Web3Forms (with honeypot spam check and `mailto:` fallback) plus one-click copy email.
- `src/components/ClipPlayer.tsx` — responsive padding-ratio embed wrapper hardened for mobile browsers and WebViews.
- `src/theme.css` — warm dark cutting-room palette, glass surface tokens, typography, and spacing scale.
- `public/images/` — clip thumbnails (never re-compressed).
- `public/og-image.png` & `public/sitemap.xml` — social preview banner and sitemap for `https://ashishkamal.live`.
