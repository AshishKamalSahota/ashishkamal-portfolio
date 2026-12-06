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
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = originalOverflow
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
      className="fixed inset-0 z-[90] grid place-items-center bg-background/95 p-3 sm:p-4 md:bg-background/85 md:backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        className={cn(
          'relative flex max-h-[calc(100dvh-1.5rem)] w-full flex-col overflow-hidden rounded-[22px] border border-glass-border-bright bg-card shadow-raised sm:max-h-[calc(100dvh-2rem)]',
          clipIsWide(clip)
            ? 'max-w-[min(44rem,94vw)]'
            : clipIsSquare(clip)
              ? 'max-w-[min(32rem,92vw,calc(100dvh-11rem))]'
              : 'max-w-[min(24rem,90vw,calc((100dvh-11rem)*9/16))]',
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <ClipPlayer
          clip={clip}
          iframeRef={iframeRef}
          onPlayerStateChange={setPlayerState}
        />

        <div className="border-t border-glass-border bg-card p-3.5 sm:p-4">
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

        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full border border-glass-border-bright bg-card/90 text-foreground transition-colors hover:bg-foreground hover:text-background md:bg-glass-strong md:backdrop-blur-md"
        >
          <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
          <span className="sr-only">Close</span>
        </button>
      </div>
    </div>,
    document.body,
  )
}
