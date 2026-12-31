import { cn } from '@/lib/utils'

/* The liquid glass, in one place.

   A glass panel is four stacked layers, not a background colour:
     1. a smoked body, blurred and slightly saturated from what is behind it;
     2. a specular sweep from the top-left, as if a soft light sat above it;
     3. a rim gradient — bright at the lit corner, gone at the far one — drawn on
        a masked border so it follows the corner radius;
     4. an inner hairline and lift shadow that seat it above the page.
   Colours come from the tokens in theme.css; nothing here is a literal. */

/** The rim. Wrap a panel in this and give the inner element the radius + padding. */
export function GlassFrame({
  className,
  innerClassName,
  children,
}: {
  className?: string
  innerClassName?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn('relative overflow-hidden rounded-[inherit] p-px', className)}
      style={{ backgroundImage: 'var(--glass-rim)' }}
    >
      <div
        className={cn(
          'relative h-full overflow-hidden rounded-[calc(var(--radius-panel)-1px)]',
          'bg-glass backdrop-blur-2xl backdrop-saturate-150',
          innerClassName,
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[image:var(--glass-highlight)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-glass-border-bright to-transparent"
        />
        <div className="relative">{children}</div>
      </div>
    </div>
  )
}

/** A panel with the site's standard glass: rounded corners, rim, lift. */
export function Glass({
  className,
  innerClassName,
  children,
}: {
  className?: string
  innerClassName?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        'relative rounded-[var(--radius-panel)] border border-glass-border bg-card/85 md:bg-glass md:backdrop-blur-xl',
        'shadow-[inset_0_1px_0_0_var(--glass-border-bright),inset_0_-1px_0_0_oklch(1_0_0/0.04),var(--glass-lift)]',
        className,
      )}
    >
      {/* The lit edge is clipped to the panel's own rounded box, so it can never
          paint a stray band past the border no matter what the parent does. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      >
        <span className="absolute inset-0 rounded-[inherit] bg-[image:var(--glass-highlight)]" />
        <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-glass-border-bright to-transparent" />
      </span>
      <div className={cn('relative flex flex-1 flex-col', innerClassName)}>{children}</div>
    </div>
  )
}

/** A small glass control — badge, pill, chip. */
export function GlassPill({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        'relative inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-glass-border bg-card/85 px-3.5 py-1.5',
        'md:bg-glass-strong md:backdrop-blur-xl md:backdrop-saturate-150',
        'shadow-[inset_0_1px_0_0_var(--glass-border-bright)]',
        className,
      )}
    >
      {children}
    </span>
  )
}
