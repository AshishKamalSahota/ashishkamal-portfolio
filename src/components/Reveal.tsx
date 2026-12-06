import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

/* Scroll reveals.

   One observer per element, and it disconnects the moment the element has been
   revealed, so a long page costs a handful of observers that stop existing as
   you read it. The content is in the DOM and readable from the first paint —
   this only moves it into place.

   Reduced motion opts out of everything: no transform, no transition, no
   observer. It is a CSS media query check, so it never flashes. */

const EASE = 'cubic-bezier(0.2, 0.8, 0.2, 1)'

type RevealProps = {
  children: React.ReactNode
  className?: string
  /** rise | fade | scale | tilt — how the element arrives */
  variant?: 'rise' | 'fade' | 'scale' | 'tilt'
  /** ms to wait before this element starts */
  delay?: number
  /** the element it becomes — a div by default; use `<Reveal as="li">` inside lists */
  as?: 'div' | 'li' | 'section' | 'span' | 'article'
  /** how much of the element must be visible before it plays */
  threshold?: number
  /** render visible immediately on first paint (ideal for above-the-fold LCP) */
  immediate?: boolean
}

const hidden: Record<NonNullable<RevealProps['variant']>, string> = {
  rise: 'opacity-0 translate-y-6 md:translate-y-10',
  fade: 'opacity-0',
  scale: 'opacity-0 scale-[0.96] md:scale-[0.94]',
  tilt: 'opacity-0 translate-y-6 md:translate-y-8 md:[transform:perspective(1000px)_rotateX(9deg)]',
}

export function Reveal({
  children,
  className,
  variant = 'rise',
  delay = 0,
  as: Tag = 'div',
  threshold = 0.15,
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (immediate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.dataset.revealed = 'true'
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          el.dataset.revealed = 'true'
          io.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, immediate])

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      data-revealed={immediate ? 'true' : undefined}
      className={cn(
        'transition-[opacity,transform] duration-[550ms] md:duration-[700ms]',
        'data-[revealed=true]:translate-y-0 data-[revealed=true]:scale-100 data-[revealed=true]:opacity-100',
        variant === 'tilt' && 'data-[revealed=true]:md:[transform:perspective(1000px)_rotateX(0deg)]',
        'motion-reduce:transform-none motion-reduce:transition-none motion-reduce:opacity-100',
        !immediate && hidden[variant],
        className,
      )}
      style={{ transitionTimingFunction: EASE, transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}

/* A grid or list whose children arrive one after another. The stagger is passed
   as an index to `Reveal`, so the order in the markup is the order on screen. */
export const revealDelay = (i: number, step = 90) => Math.min(i * step, 540)
