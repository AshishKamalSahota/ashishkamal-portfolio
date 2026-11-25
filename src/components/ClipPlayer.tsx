import type { Clip } from '@/data/site'
import { cn } from '@/lib/utils'

/* Play a supplied local MP4 or an official YouTube embed in the in-page player. */

export function clipIsWide(clip: Clip) {
  return clip.width > clip.height
}

export function clipIsSquare(clip: Clip) {
  return clip.format === '1:1' || clip.width === clip.height
}

export function ClipPlayer({ clip, className }: { clip: Clip; className?: string }) {
  const box = clipIsWide(clip) ? 'aspect-video' : clipIsSquare(clip) ? 'aspect-square' : 'aspect-[9/16]'

  return (
    <div className={cn('relative w-full overflow-hidden bg-background', box, className)}>
      {clip.embed ? (
        <iframe
          className="absolute inset-0 size-full border-0 bg-background"
          src={`https://www.youtube.com/embed/${encodeURIComponent(clip.embed)}?autoplay=1&playsinline=1&rel=0&origin=${encodeURIComponent(window.location.origin)}&enablejsapi=1&widget_referrer=${encodeURIComponent(window.location.href)}`}
          title={`${clip.title} — YouTube video player`}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : clip.video ? (
        <video
          className="absolute inset-0 size-full bg-background object-contain"
          src={clip.video}
          poster={clip.poster}
          controls
          playsInline
          preload="metadata"
          aria-label={clip.title}
        />
      ) : (
        <>
          <img
            src={clip.poster}
            alt={clip.alt}
            width={clip.width}
            height={clip.height}
            className="absolute inset-0 size-full bg-background object-contain"
          />
          <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(to_top,color-mix(in_oklch,var(--background)_88%,transparent),transparent_75%)] p-6 text-center">
            <p className="max-w-[28ch] rounded-[0.9rem] border border-glass-border-deep bg-glass-sheen px-4 py-3 text-sm text-foreground backdrop-blur-xl">
              This clip has no embedded player or local video file yet.
            </p>
          </div>
        </>
      )}
    </div>
  )
}
