import { useEffect, useRef } from 'react'
import type { Clip } from '@/data/site'
import { cn } from '@/lib/utils'

/* Play a supplied local MP4 or an official YouTube embed in the in-page player. */

export function clipIsWide(clip: Clip) {
  return clip.width > clip.height
}

export function clipIsSquare(clip: Clip) {
  return clip.format === '1:1'
}

export function ClipPlayer({
  clip,
  className,
  onPlayerStateChange,
  iframeRef: externalRef,
}: {
  clip: Clip
  className?: string
  onPlayerStateChange?: (state: number) => void
  iframeRef?: React.RefObject<HTMLIFrameElement | null>
}) {
  const internalRef = useRef<HTMLIFrameElement>(null)
  const iframeRef = externalRef ?? internalRef
  // Classic padding-bottom ratio box (rather than aspect-ratio inside flex-col)
  // avoids mobile WebView / older browser sizing collapses on cross-origin iframes.
  const paddingBottom = clipIsWide(clip) ? '56.25%' : clipIsSquare(clip) ? '100%' : '177.7778%'

  useEffect(() => {
    if (!clip.embed || !onPlayerStateChange) return
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== 'https://www.youtube.com' && e.origin !== 'https://www.youtube-nocookie.com') return
      try {
        const data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data
        if (data?.info && typeof data.info.playerState === 'number') {
          onPlayerStateChange(data.info.playerState)
        }
      } catch {
        // Ignore non-JSON messages
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [clip.embed, onPlayerStateChange])

  function registerListener() {
    const win = iframeRef.current?.contentWindow
    if (!win) return
    win.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*')
  }

  return (
    <div className={cn('w-full shrink-0 bg-black', className)}>
      <div
        className="relative isolate w-full overflow-hidden bg-black"
        style={{ height: 0, paddingBottom }}
      >
        {clip.embed ? (
          <iframe
            key={clip.slug}
            ref={iframeRef}
            onLoad={registerListener}
            width="100%"
            height="100%"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              height: '100%',
              minWidth: '100%',
              minHeight: '100%',
              maxWidth: 'none',
              maxHeight: 'none',
              display: 'block',
              border: 0,
              margin: 0,
              padding: 0,
              backgroundColor: '#000',
            }}
            src={`https://www.youtube.com/embed/${encodeURIComponent(clip.embed)}?autoplay=1&controls=1&playsinline=1&rel=0&modestbranding=1&origin=${encodeURIComponent(window.location.origin)}&enablejsapi=1&widget_referrer=${encodeURIComponent(window.location.href)}`}
            title={`${clip.title} — YouTube video player`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : clip.video ? (
          <video
            className="absolute inset-0 block h-full w-full bg-black object-contain"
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
              className="absolute inset-0 block h-full w-full bg-background object-contain"
            />
            <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(to_top,color-mix(in_oklch,var(--background)_88%,transparent),transparent_75%)] p-6 text-center">
              <p className="max-w-[28ch] rounded-[0.9rem] border border-glass-border-deep bg-glass-sheen px-4 py-3 text-sm text-foreground backdrop-blur-xl">
                This clip has no embedded player or local video file yet.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
