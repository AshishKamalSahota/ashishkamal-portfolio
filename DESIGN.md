# Design brief

A freelance video editor's portfolio, built to be sent to a client as a pitch. The
reference the owner supplied (a Framer template for a short-form editing agency)
gives the *language*, not the layout: dark cutting-room ground, warm amber accent,
large display type, work tiles, a timeline. Its sections — problem grid, stat
counters, agency service cards, pricing — are not reproduced.

## Palette and type

Dark, and deliberately so: an editor works with the lights down. Everything lives
in `src/theme.css`.

- Ground `--background` is a warm near-black; `--card` and `--popover` sit a step
  above it. `--foreground` is warm off-white paper. The warm hue is the point —
  a cold grey dark theme reads as a dashboard.
- `--primary` is a sunset amber. It owns the buttons, the playhead, the selected
  clip and the italic word in the headline, and it is the only saturated colour
  in the page. `--clip` is a cool blue used only for the V2 track, so the
  timeline reads as two tracks rather than one.
- The band section inverts: `--foreground` as the ground, `--background` as the
  text, with `--primary` for the icons. That inversion is the page's change of key.
- Contrast: `--muted-foreground` on `--background` and on `--card` clears 4.5:1;
  `--primary` on `--background` clears 4.5:1 for the label sizes it is used at.

Faces, all three loaded together in `src/fonts.css`:

- `--font-heading` — Instrument Serif, upright and italic. Editorial, a little
  editorial-broadcast; the italic carries one emphasised word per headline.
- `--font-body` — Instrument Sans.
- `--font-label` — JetBrains Mono, for timecodes, track names, asset names and
  small uppercase labels. It is a real monospace because this site genuinely has
  timecode in it.

The scale is fluid (`clamp`) and lives in the hero tokens; headings are set from
`--hero-size` / `--hero-mobile` and per-section clamps, never from breakpoint
overrides.

## Components

`src/components/ui` holds shadcn primitives. This page uses button, input, label
and textarea; everything else is composed. The timeline in the hero is built from
divs and inline SVG — it is the first screen's centrepiece and it is drawn in the
site's own tokens, not a picture of someone else's software.

`src/components/Shell.tsx` holds the top bar and the footer, and the `CONTACT`
object that is the site's only source for the owner's name, email and handles.

## Shell

One top bar, sticky-free: the mark and wordmark left, three in-page anchors
(Work, Process, What I cut) centre, one amber button to the brief right. The top
bar is not the navigation on a phone — the bar collapses to the mark only, and the
single primary action plus the in-page flow carry the visit. There is a footer
with the email, the handles, the credit line and the copyright. The 404 is the only
other route; it is a dead end with the mark on it.

## Brand mark

There is no studio name: the business is one freelancer, so **the wordmark is his
name, Ashish Kamal**, and copy never invents a company. `src/components/Brand.tsx`:
a rounded tile holding a playhead wedge over two clip rectangles, one amber, one
paper, beside the name set in the heading face with `Video editor` beneath it as
the label line. `public/favicon.svg` is the same mark simplified — tile,
wedge, two clips — in the same amber and paper.

**Icons are Lucide at `stroke-width: 1.5` throughout.** No other weight.

## Glass

`src/components/Glass.tsx` holds the two glass carriers — `Glass` (a panel) and
`GlassPill` — so every translucent surface is one recipe: `bg-glass`, a
`backdrop-blur` with `backdrop-saturate-150`, the `--glass-rim` gradient border
painted through a masked padding box, and an inset top highlight
(`--glass-border-bright`) so the panel has a bright edge rather than a hairline.
The carousel frame is the same rim around a smoked body (`--glass-sheen`), with a
specular sweep (`--specular`) and a reflection along the bottom edge.

## Motion

- `src/components/Reveal.tsx` is the scroll layer: one IntersectionObserver per
  reveal, `data-shown` flipping once, transform and opacity only. Three variants —
  `rise`, `fade`, `scale`, `tilt` — assigned in a cycle so no two adjacent blocks
  move identically. `revealDelay(i)` staggers a row at 90ms a step.
- The carousel is a float position in card units. Drag is 1:1, release carries the
  the gesture's velocity into an ease-out quint with a little overshoot. It
  autoplays every 6s unless hovered, dragged, focused, reduced-motion, or hidden.
- Everything respects `prefers-reduced-motion`: reveals settle instantly, the
  marquee and the drift blob stop, the count-ups paint their final figure.
- Keyframes (`drift`, `rail`, `marquee`) live in the base layer of `src/index.css`.

## Imagery

One real photograph of editing software on a monitor, used in the reel section
where the reader is choosing which piece to read about. The hero picture is the
timeline mockup, drawn in code: monospace timecodes, four video/audio tracks,
a playhead that moves when the transport is pressed. No generated images and no
illustrations — the site's subject is the cut itself.

## Voice

First person singular, always. This is one editor's site, not an agency's: the
site says *I* and *me*, never *we*, *our* or *the team*, and nothing promises a
roster of editors or a hand-off. Ashish Kamal is the only person who cuts; the
brand lockup carries his name under the wordmark and PRO's last line says so.
His history is the proof in place of an "expert editors" claim: client work at
Khushal Sky and Grey Slate Entertainments. Plain, specific about time and
process: what to send, how long it takes, how many revision rounds. No invented
client names, metrics, awards or prices; where a number would be a claim nobody
verified, the sentence is written without it.

## Open items for the owner

- `CONTACT` in `src/components/Shell.tsx`: name, email, Instagram, YouTube.
 - The reel entries and their real titles; each needs a link and a still.
- There is no backend, so the brief form hands the message to the visitor's own
  mail app rather than pretending to send it.
