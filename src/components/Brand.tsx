import { cn } from '@/lib/utils'
import { BRAND } from '@/data/site'

/* The mark: a cut — a play wedge knocked out of a rounded tile, with an orange
   slice through it. Reads at 20px in the navbar and at 56px on the 404. */
export function Brand({ className, name = true }: { className?: string; name?: boolean }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span className="relative grid size-8 shrink-0 place-items-center overflow-hidden rounded-[0.6rem] bg-gradient-to-br from-primary to-primary/70 shadow-[0_6px_18px_-6px_color-mix(in_oklch,var(--primary)_70%,transparent)]">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4" fill="none">
          <path d="M8.5 6.2 18 12l-9.5 5.8z" fill="var(--primary-foreground)" />
          <rect x="4" y="17.4" width="16" height="2.2" rx="1.1" fill="var(--primary-foreground)" opacity="0.55" />
        </svg>
      </span>
       {name && (
        /* His name is the wordmark; the line under it says what he is. */
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.15rem] font-bold tracking-[-0.04em]">{BRAND.name}</span>
          <span className="mt-1 hidden font-label text-[0.625rem] uppercase tracking-[0.14em] text-muted-foreground sm:block">
            Video editor
          </span>
        </span>
      )}
    </span>
  )
}
