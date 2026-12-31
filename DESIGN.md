# Design Notes

Portfolio website for freelance video editor **Ashish Kamal**, built around a dark cutting-room palette with a warm amber accent.

## Palette & Typography

Tokens live in `src/theme.css`:

- Ground `--background` is a warm near-black (`oklch(0.16 0.014 52)`); `--card` and `--popover` sit a step above it; `--foreground` is warm off-white paper.
- `--primary` is a sunset amber used for primary buttons, active states, and section labels.
- Fonts load via `<link rel="stylesheet">` in `index.html` for fast FCP/LCP:
  - `--font-heading`: **Bricolage Grotesque** (600–800)
  - `--font-body`: **Inter** (400–600)
  - `--font-label`: system monospace (`ui-monospace, SFMono-Regular, monospace`)
- Icons: Lucide at `strokeWidth={1.5}` (1.75–2 for primary button/close glyphs).

## Shell & Routes

- Sticky floating glass pill header (`src/components/Shell.tsx`) using SPA `<Link>` navigation (`Services`, `Work`, `Pricing`, `Contact`, plus mobile menu) with active route/hash highlighting.
- Routes (`src/App.tsx`): `/` (`Home`), `/work` (`Work`), `/contact` (`Contact`), and `*` (`NotFound`).
- Footer displays brand tagline, email with one-click copy toast (`sonner`), optional WhatsApp link (when `BRAND.whatsapp` is set), phone, site navigation, socials, and dynamic copyright `© 2026–{year}`.

## Video Player & Modals

- `src/components/ClipPlayer.tsx` uses a classic `height: 0; padding-bottom` ratio wrapper (`56.25%` / `100%` / `177.7778%`) with `isolation: isolate`, explicit `100%` iframe dimensions, and `vh` → `@supports (height: 100dvh)` modal sizing fallbacks for mobile browser/WebView reliability.
- Both `CarouselLightbox.tsx` and `Work.tsx` place the close `X` button in a slim header bar above the video frame so it never overlaps YouTube's top-right player controls.

## Glass, Motion & Form

- `src/components/Glass.tsx` provides `Glass` (with a flex-column inner wrapper so `mt-auto` / `flex-1` pin cleanly) and `GlassPill`.
- `src/components/Reveal.tsx` handles scroll reveals via `IntersectionObserver` with full `prefers-reduced-motion` support.
- `src/pages/Contact.tsx` validates inputs client-side and submits to Web3Forms with a hidden `botcheck` honeypot input and a `mailto:` fallback.

## Voice & Open Items

- First-person singular throughout (`I` / `me`, solo editor cutting every video personally).
- Optional owner-provided additions live in `src/data/site.ts`: `BRAND.whatsapp`, `BRAND.youtube`, and real client quotes in `testimonials`.
