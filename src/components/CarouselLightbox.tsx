import { useEffect } from 'react'
import { ArrowUpRight, Play, X } from 'lucide-react'
import type { Clip } from '@/data/site'
import { ClipPlayer, clipIsSquare, clipIsWide } from '@/components/ClipPlayer'
import { cn } from '@/lib/utils'

/* The selected clip plays in the embedded YouTube player or from a local video file. */
export function CarouselLightbox({ clip, onClose }: { clip: Clip; onClose: () => void }) {
  useEffect(() => {
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [])

  const youtubeUrl = clip.link || (clip.embed ? `https://www.youtube.com/watch?v=${clip.embed}` : null)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={clip.title}
      className="fixed inset-0 z-[90] grid place-items-center bg-background/85 p-4 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        className={cn(
          'relative flex max-h-[calc(100dvh-2rem)] w-full flex-col overflow-hidden rounded-[22px] border border-glass-border-bright bg-card shadow-raised',
          clipIsWide(clip)
            ? 'max-h-full max-w-[min(44rem,94vw)]'
            : clipIsSquare(clip)
              ? 'max-h-full max-w-[min(32rem,92vw)]'
              : 'max-h-full max-w-[min(24rem,90vw)]',
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* the frame keeps the whole top of the dialog and its own controls clear;
            the caption sits below it rather than over the video's progress bar */}
        <ClipPlayer clip={clip} className="max-h-[calc(100dvh-12rem)]" />

        <div className="border-t border-glass-border bg-card p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-lg font-bold tracking-[-0.03em] text-foreground">{clip.title}</p>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 text-xs text-glass-ink">
                <span>{clip.platform}</span>
                <span>{clip.format}</span>
                <span className="inline-flex items-center gap-1 text-primary">
                  <Play className="size-3.5" fill="currentColor" strokeWidth={0} aria-hidden="true" />
                  {clip.embed || clip.video ? 'Plays here' : 'Still preview'}
                </span>
              </div>
            </div>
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
          {!clip.video && !clip.embed && (
            <p className="mt-3 text-[0.6875rem] leading-relaxed text-muted-foreground">
              The video file is not included yet, so this cut cannot play on the site.
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          autoFocus
          className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full border border-glass-border-bright bg-glass-strong text-foreground backdrop-blur-md transition-colors hover:bg-foreground hover:text-background"
        >
          <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
          <span className="sr-only">Close</span>
        </button>
      </div>
    </div>
  )
}
