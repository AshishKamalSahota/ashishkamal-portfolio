import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight, Pause, Play, X } from 'lucide-react'
import { ClipPlayer, clipIsSquare, clipIsWide } from '@/components/ClipPlayer'
import { Reveal, revealDelay } from '@/components/Reveal'
import { SiteFooter, SiteHeader } from '@/components/Shell'
import { Meta } from '@/components/Meta'
import { clips, type Clip } from '@/data/site'
import { cn } from '@/lib/utils'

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
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = originalOverflow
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
      className="fixed inset-0 z-[90] grid place-items-center bg-background/95 p-3 sm:p-6 md:bg-background/80 md:backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        className={cn(
          'relative flex max-h-[calc(100dvh-1.5rem)] w-full flex-col overflow-hidden rounded-[var(--radius-panel)] border border-glass-border-bright bg-card shadow-raised sm:max-h-[calc(100dvh-3rem)]',
          clipIsWide(clip)
            ? 'max-w-[min(46rem,94vw)]'
            : clipIsSquare(clip)
              ? 'max-w-[min(32rem,92vw,calc(100dvh-11rem))]'
              : 'max-w-[min(22rem,88vw,calc((100dvh-11rem)*9/16))]',
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <ClipPlayer
          clip={clip}
          iframeRef={iframeRef}
          onPlayerStateChange={setPlayerState}
        />
        <div className="border-t border-glass-border bg-card p-3.5 sm:p-5">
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
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full border border-glass-border-bright bg-card/90 text-foreground transition-colors hover:bg-foreground hover:text-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:bg-background/70 md:backdrop-blur-xl"
        >
          <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
          <span className="sr-only">Close preview</span>
        </button>
      </div>
    </div>,
    document.body,
  )
}

export default function Work() {
  const [open, setOpen] = useState<Clip | null>(null)
  const [lead, ...rest] = clips

  return (
    <>
      <Meta title="Work — short-form edits by Ashish Kamal" description="Browse short-form edits by Ashish Kamal, including creator reels and gaming intros. Preview each still and open the original video on YouTube." />
      <SiteHeader />
      <main className="px-gutter pb-section pt-12 sm:pt-16">
        <div className="mx-auto max-w-[var(--content-width)]">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <Reveal>
              <p className="font-label text-xs uppercase tracking-[0.18em] text-primary">Work</p>
              <h1 className="mt-4 max-w-[20ch] font-display text-[clamp(2.25rem,5.4vw,4.25rem)] font-extrabold leading-[0.96] tracking-[-0.045em]">
                Eight pieces, in the order they came to me
              </h1>
            </Reveal>
            <Reveal delay={120} className="max-w-[42ch] text-muted-foreground lg:pb-2">
                 A collection of edits across talking-head Reels, YouTube intros and Shorts. The gaming video intro is displayed in its original widescreen 16:9 format. Tap any card to preview its still, then open the original cut directly on YouTube.
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            <Reveal className="sm:col-span-2 sm:row-span-2">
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
                className={cn('w-full bg-card object-contain transition-transform duration-700 ease-[var(--ease-spring)] group-hover:scale-[1.03]', clipIsWide(lead) ? 'aspect-video object-contain' : 'aspect-[4/5] object-top sm:aspect-[3/4]')}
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

            {rest.map((clip, i) => (
              <Reveal key={clip.slug} delay={revealDelay(i, 80)}>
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
                  className={cn('w-full bg-card object-contain transition-transform duration-700 ease-[var(--ease-spring)] group-hover:scale-[1.04]', clipIsWide(clip) ? 'aspect-video' : 'aspect-[3/4]')}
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
