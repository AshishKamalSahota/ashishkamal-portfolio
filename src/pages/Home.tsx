import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Clapperboard,
  Diamond,
  LineChart,
  History,
  MessageCircle,
  Quote,
  Scissors,
  Send,
  Target,
  Timer,
  TrendingUp,
  Upload,
  Wrench,
} from 'lucide-react'
import { Carousel } from '@/components/Carousel'
import { CopyEmailButton } from '@/components/CopyEmailButton'
import { InstagramMark } from '@/components/icons/InstagramMark'
import { TikTokMark } from '@/components/icons/TikTokMark'
import { YouTubeShortsMark } from '@/components/icons/YouTubeShortsMark'
import { Glass, GlassPill } from '@/components/Glass'
import { Reveal, revealDelay } from '@/components/Reveal'
import { SiteFooter, SiteHeader } from '@/components/Shell'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { BRAND, editingTools, faqs, services, testimonials } from '@/data/site'
import { cn } from '@/lib/utils'

/* ---------------------------------------------------------------- primitives */

function PrimaryCta({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="group relative inline-flex h-13 min-h-[3.25rem] items-center gap-2 overflow-hidden rounded-[var(--radius-pill)] bg-gradient-to-b from-[color-mix(in_oklch,var(--primary)_86%,white)] to-primary px-6 text-[0.9375rem] font-semibold text-primary-foreground shadow-[0_10px_30px_-10px_color-mix(in_oklch,var(--primary)_85%,transparent)] transition-all duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 hover:shadow-glow"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-[image:var(--sheen)] transition-transform duration-700 ease-[var(--ease-spring)] group-hover:translate-x-full motion-reduce:hidden"
      />
      <span className="relative">{children}</span>
      <ArrowRight
        className="relative size-4 transition-transform duration-300 ease-[var(--ease-spring)] group-hover:translate-x-1"
        strokeWidth={2}
        aria-hidden="true"
      />
    </Link>
  )
}

function GhostCta({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="group relative inline-flex h-13 min-h-[3.25rem] items-center gap-2 overflow-hidden rounded-[var(--radius-pill)] border border-glass-border bg-card/85 px-6 text-[0.9375rem] font-medium text-foreground transition-all duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 hover:border-glass-border-bright hover:bg-foreground/12 md:bg-glass-strong md:backdrop-blur-xl md:backdrop-saturate-150"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-foreground/45 to-transparent"
      />
      {children}
    </Link>
  )
}

/* A one-shot count-up. The figure is real text from the first paint; the
   animation only nudges it, and reduced motion gets the final number. */
function CountUp({ to, suffix = '', prefix = '' }: { to: number; suffix?: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(to)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const tick = (now: number) => {
          const t = Math.min(1, (now - t0) / 1200)
          setValue(Math.round(to * (1 - Math.pow(1 - t, 3))))
          if (t < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [to])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  )
}

/* ---------------------------------------------------------------- 1 · hero */

function Hero() {
  return (
    <section className="relative overflow-hidden pb-12 pt-10 sm:pt-14">
      {/* warm ground: a lamp high above the carousel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 -z-10 h-[70rem] bg-[radial-gradient(60%_40%_at_50%_4%,color-mix(in_oklch,var(--primary)_22%,transparent),transparent_70%)]"
      />

      <div className="mx-auto max-w-[var(--content-width)] px-gutter">
        <div className="mx-auto max-w-[46rem] text-center">
          <Reveal variant="fade" immediate>
            <GlassPill className="text-xs text-foreground">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-70 motion-reduce:hidden" />
                <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
              </span>
              Trusted by creators &amp; brands
            </GlassPill>
          </Reveal>

          <Reveal immediate>
            <h1 className="mt-7 text-balance font-display text-[length:var(--hero-mobile)] font-extrabold leading-[0.94] tracking-[-0.045em] sm:text-[length:var(--hero-size)]">
              Short-form video editing that actually{' '}
              <span className="bg-gradient-to-br from-[color-mix(in_oklch,var(--primary)_78%,white)] to-primary bg-clip-text text-transparent">
                gets results
              </span>
            </h1>
          </Reveal>

          <Reveal immediate>
            <p className="mx-auto mt-6 max-w-[38rem] text-[0.9375rem] leading-relaxed text-muted-foreground sm:text-base">
               I turn your raw clips into Reels, TikToks and Shorts built to hold attention — hooks, pacing and captions
               by hand, back in 24–48 hours.
            </p>
          </Reveal>

          <Reveal immediate>
            <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <PrimaryCta to="/contact">Start a Project</PrimaryCta>
              <GhostCta to="/work">See the Work</GhostCta>
            </div>
          </Reveal>
        </div>

        <div className="relative -mx-gutter mt-12 sm:mx-0 sm:mt-14">
          <Carousel />
        </div>

        <Reveal variant="fade" delay={120}>
          <ul className="mx-auto mt-10 flex max-w-[52rem] flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-[var(--radius-pill)] border border-glass-border bg-card/85 px-4 py-2.5 text-sm text-foreground md:bg-glass md:backdrop-blur-xl md:backdrop-saturate-150 shadow-[inset_0_1px_0_0_var(--glass-border-bright)] sm:gap-x-4 sm:px-6">
            {[
              { Icon: Scissors, label: 'Short Video Editing' },
              { Icon: Target, label: 'Content Strategy' },
              { Icon: TrendingUp, label: 'Growth Optimization' },
            ].map(({ Icon, label }, i) => (
              <li key={label} className="flex items-center gap-3 sm:gap-4">
                {i > 0 && <Diamond className="size-2.5 text-primary" fill="currentColor" strokeWidth={0} aria-hidden="true" />}
                <span className="inline-flex items-center gap-2">
                  <Icon className="size-4 text-primary" strokeWidth={1.5} aria-hidden="true" />
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

/* A quiet running strip: the vocabulary of the work, scrolling slowly. It is
   decoration with a job — it separates the hero from the argument below. */
const strip = [
  'Hook in the first 0:01',
  'Captions burned in',
  'Any aspect ratio · Any format',
  'Beat-matched cuts',
  '24–48 hour turnaround',
  'Three hook options',
  'Sound-led openings',
]

function Strip() {
  return (
    <div aria-hidden="true" className="relative overflow-hidden border-y border-border/60 py-3.5">
      <div className="flex w-max animate-[marquee_38s_linear_infinite] motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {strip.map((item) => (
              <li
                key={`${copy}-${item}`}
                className="flex items-center gap-6 whitespace-nowrap px-6 font-label text-[0.6875rem] uppercase tracking-[0.2em] text-muted-foreground"
              >
                {item}
                <Diamond className="size-2 text-primary" fill="currentColor" strokeWidth={0} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- 1b · worked with */

const experienceGroups = [
  {
    category: 'Creator & Studio',
    Icon: Clapperboard,
    items: [
      { name: 'Khushal Sky', detail: '100K+ followers on Instagram' },
      { name: 'Intercut Studios', detail: 'Production studio' },
    ],
  },
  {
    category: 'Agencies',
    Icon: Building2,
    items: [
      { name: 'Grey Slate Entertainment', detail: 'Agency' },
      { name: 'Second State Agency', detail: 'Agency' },
    ],
  },
  {
    category: 'Brands',
    Icon: Award,
    items: [
      { name: 'AJIO', detail: 'Brand' },
      { name: 'Rizvol', detail: 'Brand' },
    ],
  },
]

const clientWordmarks = [
  'KHUSHAL SKY',
  'INTERCUT STUDIOS',
  'GREY SLATE',
  'SECOND STATE',
  'AJIO',
  'RIZVOL',
]

function WorkedWith() {
  return (
    <section aria-labelledby="worked-with-heading" className="relative px-gutter pt-section pb-6">
      <div className="mx-auto max-w-[var(--content-width)]">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[36rem]">
            <p className="font-label text-xs uppercase tracking-[0.18em] text-primary">Worked with</p>
            <h2
              id="worked-with-heading"
              className="mt-4 font-display text-[clamp(1.85rem,4vw,3rem)] font-extrabold leading-[1.03] tracking-[-0.04em]"
            >
              Creators, studios, agencies &amp; brands
            </h2>
          </div>
          <p className="max-w-[36ch] text-sm text-muted-foreground">
            From a 100K+ Instagram creator and a production studio to two agencies and brands.
          </p>
        </Reveal>

        {/* Monochrome wordmark strip */}
        <Reveal variant="fade" delay={80}>
          <ul
            aria-label="Client wordmarks"
            className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-y border-border/60 py-5"
          >
            {clientWordmarks.map((name) => (
              <li
                key={name}
                className="font-display text-sm font-extrabold tracking-[0.06em] text-foreground/65 transition-colors hover:text-foreground sm:text-base"
              >
                {name}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
          {experienceGroups.map(({ category, Icon, items }, i) => (
            <Reveal key={category} variant="tilt" delay={revealDelay(i)}>
              <Glass className="flex h-full flex-col overflow-hidden p-5 transition-transform duration-500 ease-[var(--ease-spring)] hover:-translate-y-1 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-label text-[0.6875rem] uppercase tracking-[0.16em] text-primary">
                    {category}
                  </span>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-glass-border bg-glass-strong text-primary">
                    <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </div>
                <ul className="mt-5 flex flex-1 flex-col divide-y divide-border/70 border-t border-border/70">
                  {items.map((item) => (
                    <li key={item.name} className="flex flex-col gap-1 py-4 last:pb-0">
                      <span className="font-display text-lg font-bold leading-tight tracking-[-0.025em] text-foreground">
                        {item.name}
                      </span>
                      <span className="text-xs text-muted-foreground">{item.detail}</span>
                    </li>
                  ))}
                </ul>
              </Glass>
            </Reveal>
          ))}
        </div>

        {/* Renders automatically once real client quotes are added to `testimonials` in src/data/site.ts */}
        {testimonials.length > 0 && (
          <div className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
            {testimonials.map((t, i) => (
              <Reveal key={t.author} variant="fade" delay={revealDelay(i)}>
                <Glass className="flex h-full flex-col p-5 sm:p-6">
                  <Quote className="size-5 text-primary/75" strokeWidth={1.5} aria-hidden="true" />
                  <p className="mt-4 text-sm leading-relaxed text-foreground">“{t.quote}”</p>
                  <div className="mt-auto pt-5 border-t border-border/60">
                    <p className="text-sm font-semibold text-foreground">{t.author}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </Glass>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- 2 · problem */

function RetentionChart() {
  return (
    <svg viewBox="0 0 240 90" className="h-24 w-full" role="img" aria-label="Retention collapses from 100 percent to about 12 percent within four seconds, then stays flat">
      <defs>
        <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--primary)" stopOpacity="0.35" />
          <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 1, 2].map((i) => (
        <line key={i} x1="0" x2="240" y1={18 + i * 28} y2={18 + i * 28} stroke="var(--border)" strokeWidth="1" strokeDasharray="2 4" />
      ))}
      <path d="M2 8 6 32 10 52 16 66 24 74 34 77 46 78 58 79 70 80 90 82 120 84 160 85 200 85 238 86 V90 H2Z" fill="url(#fade)" />
      <path d="M2 8 6 32 10 52 16 66 24 74 34 77 46 78 58 79 70 80 90 82 120 84 160 85 200 85 238 86" fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="74" r="3.5" fill="var(--primary)" />
      <line x1="24" x2="24" y1="74" y2="90" stroke="var(--primary)" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
    </svg>
  )
}

function EngagementChart() {
  const bars = [46, 62, 58, 74, 66, 88, 54]
  return (
    <svg viewBox="0 0 240 90" className="h-24 w-full" role="img" aria-label="Engagement spikes on two posts then falls back to a flat line">
      {bars.map((h, i) => (
        <rect
          key={i}
          x={6 + i * 34}
          y={90 - h}
          width="20"
          height={h}
          rx="4"
          fill={i === 5 ? 'var(--primary)' : 'color-mix(in oklch, var(--foreground) 22%, transparent)'}
        />
      ))}
      <line x1="0" x2="240" y1="89.5" y2="89.5" stroke="var(--border)" />
    </svg>
  )
}

function ConsistencyChart() {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  const posted = [true, false, true, false, false, true, false]
  return (
    <div className="flex h-24 items-end gap-2">
      {days.map((d, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-2">
          <div
            className={cn(
              'w-full rounded-md transition-colors',
              posted[i] ? 'bg-primary' : 'border border-dashed border-border bg-transparent',
            )}
            style={{ height: posted[i] ? 34 + (i % 3) * 14 : 22 }}
          />
          <span className={cn('text-[0.6875rem]', posted[i] ? 'text-foreground' : 'text-muted-foreground')}>{d}</span>
        </div>
      ))}
    </div>
  )
}

const problems = [
  {
    title: 'Views that don’t convert',
    body: 'Your videos get views, but no real engagement or business impact.',
    figure: '−88%',
    figureLabel: 'retention by 0:04',
    chart: <RetentionChart />,
  },
  {
    title: 'Likes don’t pay the bills',
    body: 'Viral moments feel good, but they don’t build a sustainable audience.',
    figure: '0.9%',
    figureLabel: 'saves per reach',
    chart: <EngagementChart />,
  },
  {
    title: 'No system, no consistency',
    body: 'Posting randomly without a system leads to inconsistent results and no real growth.',
    figure: '32%',
    figureLabel: 'weeks you posted all 7',
    chart: <ConsistencyChart />,
  },
]

function Problem() {
  return (
    <section className="relative px-gutter py-section">
      <div className="mx-auto max-w-[var(--content-width)]">
        <Reveal className="max-w-[42rem]">
          <p className="font-label text-xs uppercase tracking-[0.18em] text-primary">The problem</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.6vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
            Great content, but no real growth?
          </h2>
          <p className="mt-5 max-w-[52ch] text-muted-foreground">
            You’re spending hours creating videos, but the results just don’t match the effort. The problem isn’t
            consistency — it’s what happens after people hit play.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3 md:gap-5">
          {problems.map((p, i) => (
            <Reveal key={p.title} variant="tilt" delay={revealDelay(i)}>
              <Glass className="group flex h-full flex-col overflow-hidden p-5 transition-transform duration-500 ease-[var(--ease-spring)] hover:-translate-y-1.5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-[2rem] font-extrabold leading-none tracking-[-0.04em] text-foreground">{p.figure}</span>
                  <span className="text-right text-[0.6875rem] leading-tight text-muted-foreground">{p.figureLabel}</span>
                </div>
                <div className="mt-5">{p.chart}</div>
                <h3 className="mt-6 text-base font-semibold tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                <span className="mt-auto pt-5 font-label text-[0.6875rem] tabular-nums text-muted-foreground">
                  0{i + 1} / 03
                </span>
              </Glass>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- 3 · solution */

const stats = [
  { value: 3, suffix: '×', label: 'Avg. engagement lift', note: 'More comments, shares and saves — not just views.', Icon: TrendingUp },
  { value: 24, suffix: 'h', label: 'Turnaround', note: 'Send clips today. Get your video back tomorrow.', Icon: Timer },
]

function Solution() {
  return (
    <section className="relative px-gutter py-section">
      <div className="mx-auto max-w-[var(--content-width)]">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal>
            <p className="font-label text-xs uppercase tracking-[0.18em] text-primary">How I fix it</p>
            <h2 className="mt-4 max-w-[26ch] font-display text-[clamp(2rem,4.6vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
              One editor, from raw clips to ready to post
            </h2>
          </Reveal>
          <Reveal delay={120} className="lg:pb-2">
            <p className="max-w-[46ch] text-muted-foreground">
               No account managers, no handoffs. You send the clips, I cut them, and the person who chose the hook is the
               same person who answers your message.
            </p>
            <Link
              to="/work"
              className="group mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary"
            >
              See the work
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
          {stats.map(({ value, suffix, label, note, Icon }, i) => (
            <Reveal key={label} variant="scale" delay={revealDelay(i, 110)}>
              <Glass className="flex h-full flex-col overflow-hidden p-4 sm:p-6">
                <Icon className="size-5 text-primary" strokeWidth={1.5} aria-hidden="true" />
                <p className="mt-6 font-display text-[clamp(1.9rem,5vw,2.75rem)] font-extrabold leading-none tracking-[-0.045em]">
                  <CountUp to={value} suffix={suffix} />
                </p>
                <p className="mt-2 text-sm font-medium text-foreground">{label}</p>
                <p className="mt-2 hidden text-[0.8125rem] leading-relaxed text-muted-foreground sm:block">{note}</p>
              </Glass>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- 4 · services */

function WhatWeDo() {
  return (
    <section id="services" className="relative overflow-hidden px-gutter py-section">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/4 -z-10 h-96 bg-[radial-gradient(50%_50%_at_20%_50%,color-mix(in_oklch,var(--primary)_16%,transparent),transparent)] md:blur-2xl"
      />
      <div className="mx-auto max-w-[var(--content-width)]">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-[30rem]">
            <p className="font-label text-xs uppercase tracking-[0.18em] text-primary">What I do</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.6vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
              Short-form editing, from raw clips to ready to post
            </h2>
          </Reveal>
          <Reveal delay={120} className="max-w-[34ch] text-sm text-muted-foreground">
             Whether you post for your own channel or cut for a few clients, it is the same pair of hands on every video
             — sized for each platform’s rules, not one export stretched three ways.
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-3 md:gap-5">
          {services.map((s, i) => (
            <Reveal as="li" key={s.id} delay={revealDelay(i)}>
              <Glass className="group flex h-full flex-col overflow-hidden p-6 transition-all duration-500 ease-[var(--ease-spring)] hover:-translate-y-1.5 hover:border-glass-border-bright">
                <span className="grid size-11 place-items-center rounded-[0.85rem] border border-glass-border bg-glass-strong">
                  {s.name === 'YouTube Shorts' ? (
                    <YouTubeShortsMark aria-hidden="true" className="size-5" />
                  ) : s.name === 'Instagram Reels' ? (
                    <InstagramMark aria-hidden="true" className="size-5" />
                  ) : (
                    <TikTokMark aria-hidden="true" className="size-5" />
                  )}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.03em]">{s.name}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                <p className="mt-5 border-t border-border/70 pt-4 text-[0.8125rem] text-foreground">{s.resolves}</p>
              </Glass>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- 5 · benefits */

const benefits = [
  { Icon: Timer, title: 'Fast delivery', body: 'Edited and delivered in 24–48 hours, every time.' },
  { Icon: LineChart, title: 'Built for growth', body: 'Every edit is engineered for hooks, retention and platform reach.' },
  { Icon: History, title: 'Proof, not a pitch', body: 'I’ve cut work for Khushal Sky (100K+ on Instagram), Intercut Studios, Grey Slate Entertainment, Second State Agency, and brands like AJIO and Rizvol.' },
]

function Benefits() {
  return (
    <section className="relative px-gutter py-section">
      <div className="mx-auto max-w-[var(--content-width)]">
        <Reveal variant="scale">
          <Glass className="relative overflow-hidden p-6 sm:p-10 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--primary)_38%,transparent),transparent)] md:blur-2xl"
            />
            <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
              <div>
                <h2 className="font-display text-[clamp(2rem,4.4vw,3.25rem)] font-extrabold leading-[1.0] tracking-[-0.04em]">
                  More content, less chaos
                </h2>
                <p className="mt-5 max-w-[42ch] text-muted-foreground">
                   Hand off the editing. I send back polished, platform-ready videos while you get on with filming and
                   the rest of your week.
                </p>
                <div className="mt-8">
                  <PrimaryCta to="/contact">Start Growing Today</PrimaryCta>
                </div>
              </div>
              <ul className="flex flex-col divide-y divide-border/70 border-t border-border/70">
                {benefits.map(({ Icon, title, body }, i) => (
                  <Reveal as="li" key={title} delay={revealDelay(i)} className="flex gap-4 py-5 first:pt-5">
                    <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-glass-border bg-glass-strong text-primary">
                      <Icon className="size-4" strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[0.9375rem] font-semibold tracking-[-0.015em]">{title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{body}</p>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </Glass>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- 5b · about */

function AboutAshish() {
  return (
    <section id="about" aria-labelledby="about-heading" className="relative px-gutter py-section">
      <div className="mx-auto max-w-[var(--content-width)]">
        <Reveal variant="fade">
          <Glass className="overflow-hidden p-5 sm:p-8 lg:p-10">
            <div className="grid items-center gap-8 md:grid-cols-[0.82fr_1.18fr] lg:gap-12">
              <div className="relative mx-auto w-full max-w-[26rem] overflow-hidden rounded-[calc(var(--radius-panel)-6px)] border border-glass-border bg-background md:max-w-none">
                <img
                  src="/images/ashish-portrait.jpg"
                  alt="Ashish Kamal standing on desert dunes at sunset"
                  width={1024}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full object-cover object-center"
                />
              </div>
              <div>
                <p className="font-label text-xs uppercase tracking-[0.18em] text-primary">About</p>
                <h2
                  id="about-heading"
                  className="mt-4 font-display text-[clamp(1.9rem,4.2vw,3.1rem)] font-extrabold leading-[1.02] tracking-[-0.04em]"
                >
                  Hi, I’m {BRAND.owner}
                </h2>
                <p className="mt-5 max-w-[52ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
                  I’m a solo video editor who cuts every frame myself — no account managers, no agency handoffs. From
                  creator reels for Khushal Sky (100K+ on Instagram) and shoots with Intercut Studios to work for Grey
                  Slate Entertainment, Second State Agency, AJIO, and Rizvol, I focus on hooks, clean pacing, sound, and
                  cuts built to hold attention in any ratio or format.
                </p>

                <div className="mt-7 border-t border-border/70 pt-6">
                  <p className="inline-flex items-center gap-2 font-label text-[0.6875rem] uppercase tracking-[0.16em] text-muted-foreground">
                    <Wrench className="size-3.5 text-primary" strokeWidth={1.5} aria-hidden="true" />
                    Tools &amp; craft
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {editingTools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-full border border-glass-border bg-glass-strong px-3.5 py-1.5 text-xs font-medium text-foreground"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Glass>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- 6 · process */

const process = [
  { title: 'Send clips', body: 'Drop the raw footage in a shared folder with the deadline and the account it is for.', Icon: Upload },
  { title: 'I edit', body: 'I pick the hook, cut for pace and caption every line by hand.', Icon: Scissors },
  { title: 'Go live', body: 'You get a review link, then the final files sized for each platform in 24–48 hours.', Icon: Send },
]

function Process() {
  return (
    <section className="px-gutter py-section">
      <div className="mx-auto max-w-[var(--content-width)]">
        <Reveal className="text-center">
          <h2 className="font-display text-[clamp(2rem,4.6vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
            How it works
          </h2>
        </Reveal>
        <ol className="relative mt-12 grid gap-4 md:grid-cols-3 md:gap-5">
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-[16%] top-11 hidden h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent md:block" />
          {process.map(({ title, body, Icon }, i) => (
            <Reveal as="li" key={title} delay={revealDelay(i, 130)} className="relative">
              <Glass className="h-full p-6 pt-8">
                <div className="flex items-center justify-between">
                  <span className="grid size-8 place-items-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <Icon className="size-5 text-primary" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.03em]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </Glass>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- 7 · results */

/* Two retention curves, drawn from the same footage. The Before curve is the
   shape of the analytics screenshot the owner sent: nothing holds, it is almost
   vertical in the first second and down to about 15% within four, which is the
   hook failing rather than the pacing. The After curve is the re-cut: an S — it
   holds near full for the opening, bends down through the middle, and flattens
   onto the 46% line, so nearly half the audience is still there at the last frame. */
const retention = [
  {
    key: 'before',
    label: 'Before',
    note: 'Uncut · 0:46',
    path: 'M4 34 9 92 15 150 23 190 33 206 46 212 58 213 68 214 80 216 92 240 104 249 120 253 140 256 160 256 180 258 200 258 220 257 240 257 260 257 280 256 300 256 320 257 336 257',
    end: [336, 257] as const,
  },
  {
    key: 'after',
    label: 'After',
    note: 'Re-cut · 0:29 · 46% reach the end',
    path: 'M4 34 C 40 38 62 52 84 68 C 108 86 132 96 180 100 C 228 104 250 106 268 108 C 286 111 302 120 314 130 C 322 137 330 144 336 150',
    end: [336, 150] as const,
  },
]

function RetentionCurve({ point, tone }: { point: (typeof retention)[number]; tone: 'muted' | 'primary' }) {
  const stroke = tone === 'primary' ? 'var(--primary)' : 'color-mix(in oklch, var(--foreground) 42%, transparent)'
  return (
    <svg viewBox="0 0 340 300" className="w-full" aria-hidden="true">
      {[34, 128, 222].map((y, i) => (
        <line
          key={y}
          x1="4"
          x2="336"
          y1={y}
          y2={y}
          stroke="var(--border)"
          strokeWidth="1"
          strokeDasharray={i === 0 ? undefined : '2 5'}
        />
      ))}
      <path d={`${point.path} V290 H4 Z`} fill={stroke} opacity="0.12" />
      <path
        d={point.path}
        fill="none"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={point.end[0]} cy={point.end[1]} r="4.5" fill={stroke} />
    </svg>
  )
}

function RetentionGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-5">
      {retention.map((point, i) => (
        <Reveal key={point.key} variant={i === 0 ? 'tilt' : 'scale'} delay={revealDelay(i, 120)}>
          <Glass
            className={cn(
              'flex h-full flex-col overflow-hidden p-5 transition-transform duration-500 ease-[var(--ease-spring)] hover:-translate-y-1.5 sm:p-6',
              point.key === 'after' && 'bg-[color-mix(in_oklch,var(--primary)_7%,var(--card))]',
            )}
          >
            <div className="flex items-baseline justify-between gap-3">
              <p
                className={cn(
                  'font-label text-xs uppercase tracking-[0.18em]',
                  point.key === 'after' ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                {point.label}
              </p>
              <p className="font-label text-[0.6875rem] text-muted-foreground">{point.note}</p>
            </div>
            <div className="relative mt-5">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex flex-col justify-between py-[0.55rem] font-label text-[0.625rem] text-muted-foreground">
                <span>100%</span>
                <span>50%</span>
                <span>0%</span>
              </div>
              <div className="pl-9">
                <RetentionCurve point={point} tone={point.key === 'after' ? 'primary' : 'muted'} />
              </div>
            </div>
            <div className="mt-2 flex justify-between pl-9 font-label text-[0.625rem] text-muted-foreground">
              <span>0:00</span>
              <span>{point.key === 'after' ? '0:29' : '0:46'}</span>
            </div>
          </Glass>
        </Reveal>
      ))}
    </div>
  )
}

function Results() {
  return (
    <section className="relative overflow-hidden px-gutter py-section">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-[radial-gradient(70%_100%_at_50%_100%,color-mix(in_oklch,var(--primary)_14%,transparent),transparent)]"
      />
      <div className="mx-auto max-w-[var(--content-width)]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <p className="font-label text-xs uppercase tracking-[0.18em] text-primary">Results</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.6vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
              The same clip, watched to the end
            </h2>
          </Reveal>
          <Reveal delay={120} className="sm:self-auto">
            <Link
              to="/work"
              className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-foreground"
            >
              The full reel
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10">
          <RetentionGrid />
        </div>

      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- 8 · pricing */

/* Two ways to buy the same work: one video at a time, or a monthly slot. */
const rates = [
  {
    name: 'Per video',
    kicker: 'Pay as you post',
    price: 'By the clip',
    unit: 'one invoice per video',
    summary: 'For a single launch, a campaign week, or testing whether a new format works before you commit.',
    features: [
      'One edit in any ratio or format, hook included',
      'Three hook options to choose from',
      'Captions burned in by hand',
      'One revision round',
      'Back within 48 hours',
    ],
    cta: 'Send one clip',
    featured: false,
  },
  {
    name: 'Month to month',
    kicker: 'A slot kept open',
    price: 'Per month',
    unit: 'cancel any month',
    summary: 'For accounts that post weekly — the volume is set with you, and the same slot is kept free every month.',
    features: [
      'A set number of edits each month',
      '24-hour turnaround on every cut',
      'Two revision rounds per video',
      'Exports in any ratio or format',
      'A shared folder and project board',
    ],
    cta: 'Book a month',
    featured: true,
  },
]

function Pricing() {
  return (
    <section id="pricing" className="px-gutter py-section">
      <div className="mx-auto max-w-[var(--content-width)]">
        <Reveal className="max-w-[36rem]">
          <h2 className="font-display text-[clamp(2rem,4.6vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.04em]">
            Two ways to pay
          </h2>
          <p className="mt-5 text-muted-foreground">
            Pay for the videos you actually need, one at a time — or keep a monthly slot so a week never goes out empty.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-5">
          {rates.map((rate, i) => (
            <Reveal key={rate.name} variant={i === 0 ? 'rise' : 'tilt'} delay={revealDelay(i, 120)}>
              <Glass
                className={cn(
                  'flex h-full flex-col p-6 transition-transform duration-500 ease-[var(--ease-spring)] hover:-translate-y-1 sm:p-8',
                  rate.featured &&
                    'border-primary/45 bg-[color-mix(in_oklch,var(--primary)_8%,var(--card))] shadow-glow',
                )}
              >
                <p className="font-label text-xs uppercase tracking-[0.18em] text-primary">{rate.kicker}</p>
                <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em]">{rate.name}</h3>
                <p className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-[clamp(2.25rem,6vw,3rem)] font-extrabold leading-none tracking-[-0.045em]">
                    {rate.price}
                  </span>
                  <span className="text-sm text-muted-foreground">{rate.unit}</span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{rate.summary}</p>
                <ul className="mt-6 flex flex-col gap-2.5 border-t border-border/70 pt-6 text-sm">
                  {rate.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-foreground">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-7">
                  <Link
                    to={`/contact?inquiry=${rate.featured ? 'monthly' : 'per-video'}`}
                    className={cn(
                      'inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-pill)] text-sm font-semibold transition-all duration-300 ease-[var(--ease-spring)]',
                      rate.featured
                        ? 'bg-gradient-to-b from-[color-mix(in_oklch,var(--primary)_88%,white)] to-primary text-primary-foreground hover:shadow-glow'
                        : 'border border-glass-border bg-glass-strong text-foreground hover:border-glass-border-bright hover:bg-foreground/12',
                    )}
                  >
                    {rate.cta}
                    <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>
              </Glass>
            </Reveal>
          ))}
        </div>
        <Reveal variant="fade">
          <p className="mt-6 text-xs text-muted-foreground">
            Exact numbers depend on how much footage you send and how many accounts it is for, so they are confirmed in
            the reply — not on a card.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- 8b · faq */

function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="px-gutter py-section">
      <div className="mx-auto max-w-[var(--content-width)]">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="max-w-[28rem]">
            <p className="font-label text-xs uppercase tracking-[0.18em] text-primary">FAQ</p>
            <h2
              id="faq-heading"
              className="mt-4 font-display text-[clamp(2rem,4.4vw,3.25rem)] font-extrabold leading-[1.02] tracking-[-0.04em]"
            >
              Common questions
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Quick answers about sending footage, turnaround, revisions, and how we work together.
            </p>
          </Reveal>

          <Reveal variant="fade" delay={100}>
            <Glass className="p-2 sm:px-7 sm:py-3">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((item, i) => (
                  <AccordionItem key={item.q} value={`faq-${i}`} className="border-border/70 px-3 sm:px-0">
                    <AccordionTrigger className="py-5 text-left font-display text-base font-bold tracking-[-0.02em] text-foreground hover:no-underline hover:text-primary sm:text-lg [&>svg]:text-primary">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Glass>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- 9 · cta */

function FinalCta() {
  return (
    <section className="px-gutter pb-section">
      <div className="mx-auto max-w-[var(--content-width)]">
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-[var(--radius-panel)] border border-primary/35 bg-[linear-gradient(140deg,color-mix(in_oklch,var(--primary)_36%,var(--background)),var(--background)_60%)] px-6 py-14 text-center sm:px-12 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 size-[36rem] max-w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--primary)_50%,transparent),transparent)] md:blur-3xl"
            />
            <div className="relative">
              <h2 className="mx-auto max-w-[22ch] font-display text-[clamp(2rem,5vw,3.75rem)] font-extrabold leading-[0.98] tracking-[-0.045em]">
                Ready to grow with better edits?
              </h2>
              <p className="mx-auto mt-5 max-w-[40ch] text-muted-foreground">
                Send one clip this week. If the cut is not the version you would have posted, you owe nothing.
              </p>
              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <PrimaryCta to="/contact">Start a Project</PrimaryCta>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex min-h-[3.25rem] items-center justify-center rounded-[var(--radius-pill)] border border-glass-border bg-card/85 px-6 text-[0.9375rem] font-medium text-foreground transition-colors hover:border-glass-border-bright md:bg-glass-strong md:backdrop-blur-xl"
                >
                  {BRAND.email}
                </a>
                <CopyEmailButton email={BRAND.email} label="Copy email" />
                {BRAND.whatsapp && (
                  <a
                    href={`https://wa.me/${BRAND.whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-glass-border bg-card/85 px-5 text-[0.9375rem] font-medium text-foreground transition-colors hover:border-glass-border-bright md:bg-glass-strong md:backdrop-blur-xl"
                  >
                    <MessageCircle className="size-4 text-primary" strokeWidth={1.5} aria-hidden="true" />
                    WhatsApp
                  </a>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- page */

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Strip />
        <WorkedWith />
        <Problem />
        <Solution />
        <WhatWeDo />
        <Benefits />
        <AboutAshish />
        <Process />
        <Results />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}
