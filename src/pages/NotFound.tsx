import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { Brand } from '@/components/Brand'

export default function NotFound() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-gutter py-16 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 size-[40rem] max-w-[130vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--primary)_22%,transparent),transparent)] blur-3xl"
      />
      <div className="relative max-w-lg">
        <Brand className="justify-center" />
        <p className="mt-10 font-label text-xs uppercase tracking-[0.18em] text-primary">404 · clip not found</p>
        <h1 className="mt-4 font-display text-[clamp(2.25rem,7vw,3.75rem)] font-extrabold leading-[0.98] tracking-[-0.045em]">
          This edit doesn’t exist.
        </h1>
        <p className="mx-auto mt-4 max-w-[36ch] text-muted-foreground">
          The link may have been cut, or the page was renamed. The reel is still where you left it.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-[var(--radius-pill)] bg-gradient-to-b from-[color-mix(in_oklch,var(--primary)_88%,white)] to-primary px-6 text-sm font-semibold text-primary-foreground transition-all duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 hover:shadow-glow"
        >
          <ArrowLeft className="size-4" strokeWidth={2} aria-hidden="true" />
          Back to Home
        </Link>
      </div>
    </main>
  )
}
