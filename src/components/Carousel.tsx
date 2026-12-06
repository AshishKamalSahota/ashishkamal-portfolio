import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { clips, type Clip } from '@/data/site'
import { CarouselLightbox } from '@/components/CarouselLightbox'
import { cn } from '@/lib/utils'

/* A draggable cover flow.

   Position is a float in card units: 0 is the centre card, 1 is one card right.
   Dragging moves it 1:1 with the pointer; releasing continues with the velocity
   the gesture ended at and eases back to whole cards.

   The depth is built the way a physical rack would be: each card is a 3D box in
   one shared perspective, rotated about its own edge, pushed back along Z and
   dimmed as it leaves the centre. The two cards beside the centre bleed off the
   viewport edges, which is what makes the row read as a wall rather than a row of
   thumbnails. */

const CARD_W = 244
const CARD_H = 434
const GAP = CARD_W * 0.9
// Eight clips total in the reel.
const carouselClips = clips
const DRAG_THRESHOLD = 6
const STEP_MS = 6000

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

function useViewportLayout() {
  const [layout, setLayout] = useState(() => {
    if (typeof window === 'undefined') return { mobile: false, width: 1024 }
    return { mobile: window.innerWidth < 640, width: window.innerWidth }
  })
  useEffect(() => {
    const onResize = () => setLayout({ mobile: window.innerWidth < 640, width: window.innerWidth })
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return layout
}

export function Carousel() {
  const [pos, setPos] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [paused, setPaused] = useState(false)
  const hoverPaused = useRef(false)
  const [inView, setInView] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)
  const [motion, setMotion] = useState(false)
  const [lightbox, setLightbox] = useState<Clip | null>(null)
  const [tickKey, setTickKey] = useState(0)
  const reduced = useReducedMotion()
  const viewport = useViewportLayout()

  const start = useRef({ x: 0, y: 0, pos: 0, moved: 0, t: 0, captured: false, pointerId: -1 })
  const spring = useRef<number | null>(null)
  const posRef = useRef(0)
  posRef.current = pos

  const n = carouselClips.length
  const active = ((Math.round(pos) % n) + n) % n

  /* Stop wherever the spring got to, then set off from there. */
  const settle = useCallback(
    (target: number, velocity = 0) => {
      if (spring.current) cancelAnimationFrame(spring.current)
      const from = posRef.current
      if (reduced || from === target || Math.abs(velocity) < 0.15) {
        setMotion(false)
        setPos(target)
        return
      }
      const t0 = performance.now()
      const dur = Math.min(900, 480 + Math.abs(target - from) * 80)
      const kick = Math.max(-0.5, Math.min(0.5, velocity * 0.05))
      setMotion(true)
      const tick = (now: number) => {
        const t = Math.min(1, (now - t0) / dur)
        // ease-out quint with a little overshoot from the throw
        const e = 1 - Math.pow(1 - t, 5)
        const overshoot = Math.sin(t * Math.PI) * kick
        setPos(from + (target - from) * e + overshoot)
        if (t < 1) spring.current = requestAnimationFrame(tick)
        else {
          setPos(target)
          setMotion(false)
        }
      }
      spring.current = requestAnimationFrame(tick)
    },
    [reduced],
  )

  const step = useCallback((dir: number) => settle(Math.round(posRef.current) + dir), [settle])

  function onPointerDown(e: React.PointerEvent) {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    if (spring.current) cancelAnimationFrame(spring.current)
    /* Leave vertical gestures to native page scrolling. Only claim a deliberate
       horizontal swipe after its direction is clear. */
    start.current = { x: e.clientX, y: e.clientY, pos: posRef.current, moved: 0, t: performance.now(), captured: false, pointerId: e.pointerId }
  }

  function onPointerMove(e: React.PointerEvent) {
    const dx = e.clientX - start.current.x
    const dy = e.clientY - start.current.y
    if (!start.current.captured && Math.abs(dx) > DRAG_THRESHOLD && Math.abs(dx) > Math.abs(dy) * 1.2) {
      start.current.captured = true
      e.currentTarget.setPointerCapture(e.pointerId)
      setDragging(true)
      setPaused(true)
    }
    if (!start.current.captured) return
    start.current.moved = Math.max(start.current.moved, Math.abs(dx))
    if (e.currentTarget.hasPointerCapture(e.pointerId) && !reduced) setPos(start.current.pos - dx / GAP)
  }

  function onPointerUp(e: React.PointerEvent) {
    if (start.current.pointerId !== e.pointerId || !start.current.captured) return
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
    const dt = Math.max(1, performance.now() - start.current.t)
    const carried = (posRef.current - start.current.pos) / (dt / 1000)
    setDragging(false)
    if (!hoverPaused.current && !document.hidden) {
      setPaused(false)
    }
    setTickKey((k) => k + 1)
    /* a press that never became a drag is handled by the card's onClick */
    if (start.current.moved <= DRAG_THRESHOLD) {
      return
    }
    const target = Math.round(posRef.current + Math.sign(carried) * Math.min(0.6, Math.abs(carried) * 0.12))
    settle(target, carried)
  }

  /* Autoplay — runs every STEP_MS unless paused, dragging, reduced motion, lightbox open, or not in view */
  useEffect(() => {
    if (paused || dragging || reduced || lightbox || !inView) return
    const id = window.setInterval(() => {
      step(1)
      setTickKey((k) => k + 1)
    }, STEP_MS)
    return () => window.clearInterval(id)
  }, [paused, dragging, reduced, lightbox, inView, tickKey, step])

  /* IntersectionObserver to pause when scrolled out of view and resume when in view */
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onVis = () => setPaused(document.hidden || hoverPaused.current)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  useEffect(
    () => () => {
      if (spring.current) cancelAnimationFrame(spring.current)
    },
    [],
  )

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setLightbox(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      step(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      step(-1)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setLightbox(carouselClips[active])
    }
  }

  /* Signed distance to the centre card, wrapped to the shortest way round. */
  function offsetOf(i: number) {
    let d = i - pos
    while (d > n / 2) d -= n
    while (d < -n / 2) d += n
    return d
  }

  return (
    <div className="relative">
      {/* a lamp behind the wall: the glass has something warm to refract */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[32rem] w-[44rem] -translate-x-1/2 -translate-y-1/2 bg-[image:var(--glass-caustic)] sm:w-[74rem] md:blur-3xl md:[animation:drift_22s_ease-in-out_infinite] motion-reduce:animate-none"
      />

      <div
        ref={containerRef}
        role="group"
        aria-roledescription="carousel"
        aria-label="Recent short-form work. Drag, or use the left and right arrow keys."
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        onMouseEnter={() => { hoverPaused.current = true; setPaused(true) }}
        onMouseLeave={() => { hoverPaused.current = false; if (!document.hidden) setPaused(false) }}
        onFocus={(e) => { if (e.target.matches(':focus-visible')) setPaused(true) }}
        onBlur={() => { if (!hoverPaused.current && !document.hidden) setPaused(false) }}
        className={cn(
          'relative flex h-[460px] touch-pan-y select-none items-center overflow-hidden [perspective:1100px] [perspective-origin:50%_42%] sm:h-[clamp(360px,72vw,500px)] sm:overflow-visible sm:[perspective:1600px]',
          dragging ? 'cursor-grabbing' : 'cursor-grab',
        )}
      >
        {/* the floor: a reflected glow under the wall, so the cards sit on something */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[18%] bottom-6 h-10 rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--primary)_26%,transparent),transparent)] md:blur-2xl"
        />

        {carouselClips.map((clip, i) => {
          const d = offsetOf(i)
          const ad = Math.abs(d)
          const mobile = viewport.mobile
          if (ad > (mobile ? 1.8 : 2.7)) return null

          /* the arc: rotate about the card's inner edge, recede in Z, dim out */
          const dir = Math.sign(d)
          const rotY = Math.max(-58, Math.min(58, -d * 28))
          const scale = Math.max(0.6, 1 - ad * 0.16)
          const opacity = ad > 2.4 ? 0 : Math.max(0.22, 1 - ad * 0.34)
          const cardWidth = mobile ? Math.min(CARD_W, viewport.width * 0.72) : CARD_W
          const cardHeight = mobile ? cardWidth * (CARD_H / CARD_W) : CARD_H
          const spacing = mobile ? cardWidth * 0.78 : GAP
          const x = d * spacing
          const z = mobile ? -ad * 75 : -ad * 190
          const y = ad * 16
          const isActive = ad < 0.5
          const near = ad < 1.2

          return (
            <button
              key={clip.slug}
              type="button"
              tabIndex={isActive ? 0 : -1}
              aria-label={`${clip.title}, ${clip.platform} — ${clip.creator}`}
              aria-current={active === i ? 'true' : undefined}
              onClick={() => {
                if (start.current.captured || start.current.moved > DRAG_THRESHOLD) return
                if (ad < 0.4) setLightbox(clip)
                else settle(Math.round(pos) + d)
              }}
              style={{
                width: cardWidth,
                height: cardHeight,
                transformOrigin: dir >= 0 ? 'left center' : 'right center',
                transform: `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), ${z}px) rotateY(${rotY}deg) scale(${scale})`,
                opacity,
                zIndex: 30 - Math.round(ad * 4),
                transition: dragging || motion ? 'none' : 'transform 780ms var(--ease-spring), opacity 620ms var(--ease-spring)',
              }}
              className="group absolute left-1/2 top-1/2"
            >
              {/* the glass frame: rim, specular, then the frame inside it */}
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-[22px] p-px [background-image:var(--glass-rim)]"
              >
                <span className="block size-full rounded-[21px] bg-card/60" />
              </span>

              <span
                className={cn(
                  'absolute inset-px block overflow-hidden rounded-[21px] bg-card',
                  'shadow-lg md:shadow-[0_50px_70px_-32px_oklch(0.08_0.02_45/0.95)]',
                  isActive ? 'ring-1 ring-inset ring-glass-border-bright' : '',
                )}
              >
                <img
                  src={clip.poster}
                  alt=""
                  width={clip.width}
                  height={clip.height}
                  loading={near ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                  className={cn(
                    'absolute inset-0 size-full object-contain transition-opacity duration-500 ease-[var(--ease-spring)] md:transition-[filter,transform] md:duration-700',
                    isActive ? 'opacity-100 md:brightness-105' : 'opacity-65 md:opacity-100 md:brightness-[0.62] md:saturate-[0.85]',
                    isActive && !dragging && 'md:group-hover:scale-[1.03]',
                  )}
                />
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-scrim" />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden bg-specular opacity-70 mix-blend-overlay md:block"
                />
                {/* the reflection along the bottom edge */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-[image:var(--mirror)]"
                />

                <span className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between">
                  <span className="rounded-full border border-glass-border bg-card/85 px-2 py-1 font-label text-[0.625rem] uppercase tracking-[0.14em] text-foreground md:bg-glass-sheen md:backdrop-blur-md">
                    {clip.platform}
                  </span>
                  <span
                    className={cn(
                      'grid size-8 place-items-center rounded-full border border-glass-border-bright bg-card/85 text-foreground transition-all duration-500 ease-[var(--ease-spring)] md:bg-glass-strong md:backdrop-blur-md',
                      isActive ? 'opacity-100' : 'scale-75 opacity-0',
                    )}
                  >
                    <Play className="size-3.5 translate-x-px" fill="currentColor" strokeWidth={0} aria-hidden="true" />
                  </span>
                </span>

                <span className="absolute inset-x-3 bottom-3 block rounded-[0.9rem] border border-glass-border-deep bg-card/90 px-3 py-2 text-left md:bg-glass-sheen md:backdrop-blur-xl">
                  <span className="block text-[0.8125rem] font-semibold leading-tight text-foreground">{clip.title}</span>
                  <span className="mt-0.5 flex items-center justify-between gap-2 text-[0.6875rem] text-glass-ink">
                    <span className="truncate">{clip.creator}</span>
                    <span className="shrink-0 tabular-nums text-primary">{clip.format}</span>
                  </span>
                </span>

                {/* the active card's edge light, only while it is the centre */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute inset-0 rounded-[21px] transition-opacity duration-500',
                    isActive ? 'opacity-100' : 'opacity-0',
                  )}
                  style={{ backgroundImage: 'var(--card-light)' }}
                />
              </span>

              {/* the caught highlight, which only a still card holds */}
              <span
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute -inset-px rounded-[23px] transition-opacity duration-500',
                  isActive && !dragging ? 'opacity-100' : 'opacity-0',
                )}
                style={{
                  backgroundImage: 'var(--caught-light)',
                  border: '1px solid transparent',
                  WebkitMask: 'linear-gradient(var(--background) 0 0) content-box, linear-gradient(var(--background) 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              />
            </button>
          )
        })}
      </div>

      {/* the rail: a scrub bar, the count, and the two step buttons */}
      <div className="mt-7 flex items-center justify-center gap-4 px-gutter sm:gap-6 sm:px-0">
        <button
          type="button"
          onClick={() => {
            step(-1)
            setTickKey((k) => k + 1)
          }}
          aria-label="Previous clip"
          className="grid size-11 shrink-0 place-items-center rounded-full border border-glass-border bg-card/90 text-foreground transition-all duration-300 ease-[var(--ease-spring)] hover:-translate-x-0.5 hover:border-glass-border-bright hover:bg-foreground hover:text-background md:bg-glass-strong md:backdrop-blur-xl"
        >
          <ChevronLeft className="size-4" strokeWidth={1.5} aria-hidden="true" />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Choose a clip">
          {clips.map((c, i) => (
            <button
              key={c.slug}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-label={`${c.title}${i === active ? ', selected' : ''}`}
              onClick={() => {
                settle(Math.round(pos) + offsetOf(i))
                setTickKey((k) => k + 1)
              }}
              className={cn(
                'relative h-2 rounded-full transition-all duration-500 ease-[var(--ease-spring)] before:absolute before:-inset-x-2 before:-inset-y-3',
                active === i ? 'w-8 bg-primary' : 'w-2 bg-foreground/55 hover:bg-foreground/80',
              )}
            >
              {active === i && !reduced && !paused && inView && (
                <span
                  key={`${active}-${tickKey}`}
                  aria-hidden="true"
                  className="absolute inset-0 origin-left rounded-full bg-primary-foreground/50 [animation:rail_6s_linear_infinite] motion-reduce:hidden"
                />
              )}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            step(1)
            setTickKey((k) => k + 1)
          }}
          aria-label="Next clip"
          className="grid size-11 shrink-0 place-items-center rounded-full border border-glass-border bg-card/90 text-foreground transition-all duration-300 ease-[var(--ease-spring)] hover:translate-x-0.5 hover:border-glass-border-bright hover:bg-foreground hover:text-background md:bg-glass-strong md:backdrop-blur-xl"
        >
          <ChevronRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <p className="mt-4 px-gutter text-center font-label text-[0.625rem] uppercase tracking-[0.2em] text-glass-ink sm:px-0">
        <span className="tabular-nums text-foreground">{String(active + 1).padStart(2, '0')}</span>
        {' / '}
        {String(n).padStart(2, '0')} · {motion || dragging ? 'in motion' : 'drag to browse'}
      </p>

      {lightbox && <CarouselLightbox clip={lightbox} onClose={() => setLightbox(null)} />}
    </div>
  )
}
