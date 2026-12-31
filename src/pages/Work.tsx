import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight, Pause, Play, X } from 'lucide-react'
import { ClipPlayer, clipIsSquare, clipIsWide } from '@/components/ClipPlayer'
import { Reveal, revealDelay } from '@/components/Reveal'
import { SiteFooter, SiteHeader } from '@/components/Shell'
import { clips, type Clip } from '@/data/site'
import { cn } from '@/lib/utils'

/* Optional category filter pills — kept self-contained here so they can be
   easily tweaked or removed later. */
type FilterId = 'all' | 'reels' | 'widescreen' | 'studio' | 'gaming'

const filterOptions: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'reels', label: 'Reels / Shorts' },
  { id: 'widescreen', label: 'YouTube 16:9' },
  { id: 'studio', label: 'Studio / BTS' },
  { id: 'gaming', label: 'Gaming' },
]

function matchesFilter(clip: Clip, filter: FilterId): boolean {
  if (filter === 'all') return true
  if (filter === 'reels') return clip.platform === 'Reels' || clip.format === '9:16'
  if (filter === 'widescreen') return clipIsWide(clip)
  if (filter === 'studio') return clip.title.toLowerCase().includes('intercut')
  if (filter === 'gaming') return clip.title.toLowerCase().includes('gaming')
  return true
}

/* Selecting a reel card opens its embedded YouTube player or local video in-page. */

function Player({ clip, onClose }: { clip: Clip; onClose: () => void }) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [playerState, setPlayerState] = useState<number | null>(null)

  useEffect(() => {
    setPlayerState(null)
  }, [clip.slug])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const originalBodyOverflow = document.body.style.overflow
    const originalHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = originalBodyOverflow
      document.documentElement.style.overflow = originalHtmlOverflow
    }
  }, [onClose])

  const youtubeUrl = clip.link || (clip.embed ? `https://www.youtube.com/watch?v=${clip.embed}` : null)
  const isPlaying = playerState === 1

  function togglePlayback() {
    const win = iframeRef.current?.contentWindow
    if (!win) return
    win.postMessage(
      JSON.stringify({ event: 'command', func: isPlaying ? 'pauseVideo' : 'playVideo', args: [] }),
      '*',
    )
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${clip.title} — preview`}
      className="fixed inset-0 z-[90] overflow-y-auto overscroll-contain bg-background/95 md:bg-background/80 md:backdrop-blur-xl"
      onClick={onClose}
    >
      <div className="flex min-h-full w-full items-center justify-center p-3 sm:p-6">
      <div
        className={cn(
          'relative flex w-full flex-col rounded-[var(--radius-panel)] border border-glass-border-bright bg-card shadow-raised',
          clipIsWide(clip)
            ? 'player-modal-wide-work'
            : clipIsSquare(clip)
              ? 'player-modal-square'
              : 'player-modal-vertical-work',
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 rounded-t-[calc(var(--radius-panel)-1px)] border-b border-glass-border bg-card px-3.5 py-2.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2 text-xs text-muted-foreground">
            <span className="truncate font-label uppercase tracking-[0.14em] text-primary">{clip.creator}</span>
            <span aria-hidden="true">·</span>
            <span className="shrink-0">{clip.format}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-9 shrink-0 place-items-center rounded-full border border-glass-border bg-glass-strong text-foreground transition-colors hover:border-glass-border-bright hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="size-4" strokeWidth={1.75} aria-hidden="true" />
            <span className="sr-only">Close preview</span>
          </button>
        </div>

        <ClipPlayer
          clip={clip}
          iframeRef={iframeRef}
          onPlayerStateChange={setPlayerState}
        />
        <div className="shrink-0 rounded-b-[calc(var(--radius-panel)-1px)] border-t border-glass-border bg-card p-3.5 sm:p-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-base font-bold tracking-[-0.03em] sm:text-lg">{clip.title}</p>
              <div className="mt-1 flex flex-wrap gap-x-3 text-xs text-glass-ink">
                <span>{clip.platform}</span>
                <span>{clip.format}</span>
                <span>{clip.creator}</span>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {clip.embed && playerState !== null && (
                <button
                  type="button"
                  onClick={togglePlayback}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-glass-border bg-glass-strong px-3.5 text-xs font-medium text-foreground transition-colors hover:border-glass-border-bright hover:bg-foreground hover:text-background"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="size-3.5" fill="currentColor" strokeWidth={0} aria-hidden="true" />
                      Play
                    </>
                  )}
                </button>
              )}
              {youtubeUrl && (
                <a
                  href={youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-glass-border bg-glass-strong px-3.5 text-xs font-medium text-foreground transition-colors hover:border-glass-border-bright hover:bg-foreground hover:text-background"
                >
                  Open on YouTube
                  <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
          {!clip.video && (
            <p className="mt-3 text-[0.6875rem] leading-relaxed text-muted-foreground">
              {clip.embed ? 'Embedded YouTube player' : 'Still preview — add a video file or embed ID to play this cut here.'}
            </p>
          )}
        </div>
      </div>
      </div>
    </div>,
    document.body,
  )
}

export default function Work() {
  const [open, setOpen] = useState<Clip | null>(null)
  const [filter, setFilter] = useState<FilterId>('all')

  const counts = useMemo(
    () =>
      Object.fromEntries(
        filterOptions.map((opt) => [opt.id, clips.filter((c) => matchesFilter(c, opt.id)).length]),
      ) as Record<FilterId, number>,
    [],
  )

  const filtered = useMemo(() => clips.filter((c) => matchesFilter(c, filter)), [filter])
  const [lead, ...rest] = filtered
  const showHeroLead = filter === 'all' && lead

  return (
    <>
      <SiteHeader />
      <main className="px-gutter pb-section pt-12 sm:pt-16">
        <div className="mx-auto max-w-[var(--content-width)]">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <Reveal>
              <p className="font-label text-xs uppercase tracking-[0.18em] text-primary">Work</p>
              <h1 className="mt-4 max-w-[20ch] font-display text-[clamp(2.25rem,5.4vw,4.25rem)] font-extrabold leading-[0.96] tracking-[-0.045em]">
                Nine pieces, in the order they came to me
              </h1>
            </Reveal>
            <Reveal delay={120} className="max-w-[42ch] text-muted-foreground lg:pb-2">
              A collection of edits across behind-the-scenes cuts, talking-head Reels, YouTube intros, and gaming videos in their original ratios. Tap any card to play it right here or open it on YouTube.
            </Reveal>
          </div>

          {/* Category / format filters (easy to keep or remove) */}
          <Reveal delay={160}>
            <div
              role="group"
              aria-label="Filter work by category or format"
              className="mt-10 flex flex-wrap items-center gap-2"
            >
              {filterOptions.map((opt) => {
                const active = filter === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(opt.id)}
                    className={cn(
                      'inline-flex h-10 items-center gap-2 rounded-full border px-4 text-xs font-medium transition-all duration-300 ease-[var(--ease-spring)] sm:text-sm',
                      active
                        ? 'border-primary bg-primary text-primary-foreground shadow-glow'
                        : 'border-glass-border bg-card/85 text-foreground hover:border-glass-border-bright hover:bg-glass-strong md:bg-glass md:backdrop-blur-md',
                    )}
                  >
                    <span>{opt.label}</span>
                    <span
                      className={cn(
                        'font-label text-[0.6875rem] tabular-nums',
                        active ? 'text-primary-foreground/80' : 'text-muted-foreground',
                      )}
                    >
                      {counts[opt.id]}
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {showHeroLead && (
              <Reveal key={lead.slug} className="sm:col-span-2 sm:row-span-2">
                <button
                  type="button"
                  onClick={() => setOpen(lead)}
                  className="group relative size-full overflow-hidden rounded-[var(--radius-panel)] border border-glass-border text-left shadow-card transition-transform duration-500 ease-[var(--ease-spring)] hover:-translate-y-1.5"
                >
                  <img
                    src={lead.poster}
                    alt={lead.alt}
                    width={lead.width}
                    height={lead.height}
                    className={cn(
                      'w-full bg-card transition-transform duration-700 ease-[var(--ease-spring)] group-hover:scale-[1.03]',
                      clipIsWide(lead)
                        ? 'aspect-video object-contain'
                        : lead.width === lead.height
                          ? 'aspect-square object-cover object-top'
                          : 'aspect-[4/5] object-contain object-top sm:aspect-[3/4]',
                    )}
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_oklch,var(--background)_92%,transparent),transparent_55%)]" />
                  <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                    <span className="min-w-0">
                      <span className="block font-display text-2xl font-bold tracking-[-0.03em] text-foreground">{lead.title}</span>
                      <span className="mt-1 block text-xs text-glass-ink">
                        {lead.platform} · {lead.format.split(' · ')[0]} · {lead.creator}
                      </span>
                    </span>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:scale-110">
                      <Play className="size-4 translate-x-px" fill="currentColor" strokeWidth={0} aria-hidden="true" />
                    </span>
                  </span>
                </button>
              </Reveal>
            )}

            {(showHeroLead ? rest : filtered).map((clip, i) => (
              <Reveal key={`${filter}-${clip.slug}`} delay={revealDelay(i, 60)}>
                <button
                  type="button"
                  onClick={() => setOpen(clip)}
                  className="group relative size-full overflow-hidden rounded-[var(--radius-panel)] border border-glass-border text-left transition-transform duration-500 ease-[var(--ease-spring)] hover:-translate-y-1.5"
                >
                  <img
                    src={clip.poster}
                    alt={clip.alt}
                    width={clip.width}
                    height={clip.height}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      'w-full bg-card transition-transform duration-700 ease-[var(--ease-spring)] group-hover:scale-[1.04]',
                      clipIsWide(clip)
                        ? 'aspect-video object-contain'
                        : clip.width === clip.height
                          ? 'aspect-square object-cover object-top'
                          : 'aspect-[3/4] object-contain',
                    )}
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_oklch,var(--background)_92%,transparent),transparent_60%)]" />
                  <span className="absolute inset-x-3 bottom-3">
                    <span className="block text-sm font-semibold text-foreground">{clip.title}</span>
                    <span className="mt-0.5 block text-[0.6875rem] text-glass-ink">
                      {clip.platform} · {clip.format} · {clip.embed || clip.video ? 'plays here' : 'still preview'}
                    </span>
                  </span>
                  {(clip.embed || clip.video) && (
                    <span className="absolute left-3 top-3 rounded-full border border-glass-border-deep bg-card/85 px-2 py-1 font-label text-[0.5625rem] uppercase tracking-[0.14em] text-foreground md:bg-glass-sheen md:backdrop-blur-md">
                      Video
                    </span>
                  )}
                  <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-full border border-glass-border bg-card/85 text-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:bg-glass-strong md:backdrop-blur-md">
                    <Play className="size-3 translate-x-px" fill="currentColor" strokeWidth={0} aria-hidden="true" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>

          <Reveal variant="fade">
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[var(--radius-panel)] border border-glass-border bg-card/85 p-6 shadow-[inset_0_1px_0_0_var(--glass-border-bright)] md:bg-glass md:backdrop-blur-xl md:backdrop-saturate-150 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-[-0.035em]">Your clip next</h2>
              <p className="mt-1.5 max-w-[44ch] text-sm text-muted-foreground">
                Send one piece of footage and the account it is for. You will have a first cut the next working morning.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-[var(--radius-pill)] bg-gradient-to-b from-[color-mix(in_oklch,var(--primary)_88%,white)] to-primary px-6 text-sm font-semibold text-primary-foreground transition-all duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 hover:shadow-glow"
            >
              Start a Project <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
          </Reveal>
        </div>
      </main>
      <SiteFooter />
      {open && <Player clip={open} onClose={() => setOpen(null)} />}
    </>
  )
}
