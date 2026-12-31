import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, Pause, Play, X } from 'lucide-react'
import type { Clip } from '@/data/site'
import { ClipPlayer, clipIsSquare, clipIsWide } from '@/components/ClipPlayer'
import { cn } from '@/lib/utils'

/* The selected clip plays in the embedded YouTube player or from a local video file. */
export function CarouselLightbox({ clip, onClose }: { clip: Clip; onClose: () => void }) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [playerState, setPlayerState] = useState<number | null>(null)

  useEffect(() => {
    setPlayerState(null)
  }, [clip.slug])

  useEffect(() => {
    const originalBodyOverflow = document.body.style.overflow
    const originalHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = originalBodyOverflow
      document.documentElement.style.overflow = originalHtmlOverflow
    }
  }, [])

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
      aria-label={clip.title}
      className="fixed inset-0 z-[90] overflow-y-auto overscroll-contain bg-background/95 md:bg-background/85 md:backdrop-blur-xl"
      onClick={onClose}
    >
      <div className="flex min-h-full w-full items-center justify-center p-3 sm:p-4">
      <div
        className={cn(
          'relative flex w-full flex-col rounded-[22px] border border-glass-border-bright bg-card shadow-raised',
          clipIsWide(clip)
            ? 'player-modal-wide'
            : clipIsSquare(clip)
              ? 'player-modal-square'
              : 'player-modal-vertical',
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 rounded-t-[21px] border-b border-glass-border bg-card px-3.5 py-2.5 sm:px-4">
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
            <span className="sr-only">Close</span>
          </button>
        </div>

        <ClipPlayer
          clip={clip}
          iframeRef={iframeRef}
          onPlayerStateChange={setPlayerState}
        />

        <div className="shrink-0 rounded-b-[21px] border-t border-glass-border bg-card p-3.5 sm:p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-base font-bold tracking-[-0.03em] text-foreground sm:text-lg">{clip.title}</p>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 text-xs text-glass-ink">
                <span>{clip.platform}</span>
                <span>{clip.format}</span>
                <span className="inline-flex items-center gap-1 text-primary">
                  <Play className="size-3.5" fill="currentColor" strokeWidth={0} aria-hidden="true" />
                  {clip.embed || clip.video ? 'Plays here' : 'Still preview'}
                </span>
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
          {!clip.video && !clip.embed && (
            <p className="mt-3 text-[0.6875rem] leading-relaxed text-muted-foreground">
              The video file is not included yet, so this cut cannot play on the site.
            </p>
          )}
        </div>
      </div>
      </div>
    </div>,
    document.body,
  )
}
