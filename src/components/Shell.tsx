import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react'
import { Brand } from '@/components/Brand'
import { CopyEmailButton } from '@/components/CopyEmailButton'
import { PhotoCredits } from '@/components/PhotoCredits'
import { BRAND } from '@/data/site'
import { cn } from '@/lib/utils'

/* The shell: one floating glass pill at the top, one footer. The pill holds the
   mark, the routes and the button; on a phone it keeps the mark and drops its
   links behind a glass hamburger. */

const links = [
  { label: 'Services', to: '/#services' },
  { label: 'Work', to: '/work' },
  { label: 'Pricing', to: '/#pricing' },
  { label: 'Contact', to: '/contact' },
]

function isNavActive(to: string, pathname: string, hash: string) {
  if (to.startsWith('/#')) return pathname === '/' && hash === to.slice(1)
  return pathname === to
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => setOpen(false), [pathname, hash])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="sticky top-3 z-50 px-gutter sm:top-5">
      <div className="mx-auto max-w-[var(--content-width)]">
        <div
          className={cn(
            'relative flex items-center justify-between gap-3 rounded-[var(--radius-pill)] border border-glass-border bg-popover/95 px-3 py-2 md:bg-glass md:backdrop-blur-2xl md:backdrop-saturate-150 sm:px-4',
            'shadow-[inset_0_1px_0_0_var(--glass-border-bright),0_18px_40px_-24px_oklch(0.08_0.02_50/0.9)]',
          )}
        >
          <Link to="/" className="rounded-full p-1" aria-label={`${BRAND.name}, home`}>
            <Brand />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {links.map((l) => {
              const active = isNavActive(l.to, pathname, hash)
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'inline-flex min-h-11 items-center rounded-full px-3.5 text-sm transition-colors',
                    active
                      ? 'bg-glass-strong font-medium text-primary'
                      : 'text-foreground hover:bg-glass-strong hover:text-foreground',
                  )}
                >
                  {l.label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="group hidden h-11 items-center gap-1.5 rounded-full bg-foreground pl-5 pr-3.5 text-sm font-medium text-background transition-transform duration-300 ease-[var(--ease-spring)] hover:scale-[1.03] sm:inline-flex"
            >
              Get Started
              <ArrowUpRight className="size-4 transition-transform duration-300 ease-[var(--ease-spring)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-11 place-items-center rounded-full border border-glass-border bg-glass-strong text-foreground transition-colors hover:bg-foreground hover:text-background md:hidden"
            >
              {open ? <X className="size-5" strokeWidth={1.5} aria-hidden="true" /> : <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          hidden={!open}
          className="mt-2 overflow-hidden rounded-[var(--radius-panel)] border border-glass-border bg-popover/95 p-2 shadow-lg md:hidden"
        >
          <nav aria-label="Main, mobile" className="flex flex-col bg-transparent">
            {links.map((l) => {
              const active = isNavActive(l.to, pathname, hash)
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'flex min-h-12 items-center rounded-[var(--radius)] px-4 text-base transition-colors',
                    active
                      ? 'bg-glass-strong font-medium text-primary'
                      : 'text-foreground hover:bg-glass-strong',
                  )}
                >
                  {l.label}
                </Link>
              )
            })}
            <Link
              to="/contact"
              className="mt-1 flex min-h-12 items-center justify-between rounded-[var(--radius)] bg-primary px-4 text-base font-medium text-primary-foreground"
            >
              Get Started
              <ArrowUpRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}

const footerNav = [
  { label: 'Services', to: '/#services' },
  { label: 'Work', to: '/work' },
  { label: 'Pricing', to: '/#pricing' },
  { label: 'Contact', to: '/contact' },
]

/* Only handles the owner actually has are listed: a link to youtube.com's home
   page is not a YouTube account, and it looks like one. */
const socials = [
  { label: 'Instagram', href: BRAND.instagram },
  ...(BRAND.youtube ? [{ label: 'YouTube', href: BRAND.youtube }] : []),
]

export function SiteFooter() {
  return (
    <footer className="mt-section border-t border-border/60 px-gutter">
      <div className="mx-auto max-w-[var(--content-width)] py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Brand />
            <p className="mt-4 max-w-[34ch] text-sm leading-relaxed text-muted-foreground">{BRAND.tagline}</p>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${BRAND.email}`}
                className="flex min-h-11 w-fit items-center text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-primary"
              >
                {BRAND.email}
              </a>
              <CopyEmailButton email={BRAND.email} variant="icon" />
            </div>
            {BRAND.whatsapp && (
              <a
                href={`https://wa.me/${BRAND.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex min-h-11 w-fit items-center gap-2 text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-primary"
              >
                <MessageCircle className="size-4 text-primary" strokeWidth={1.5} aria-hidden="true" />
                Chat on WhatsApp
              </a>
            )}
            {BRAND.landline && (
              <a
                href={`tel:${BRAND.landlineHref}`}
                className="block min-h-11 w-fit content-center text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-primary"
              >
                {BRAND.landline}
              </a>
            )}
          </div>
          <nav aria-label="Footer">
            <h2 className="font-label text-[0.6875rem] uppercase tracking-[0.16em] text-muted-foreground">Site</h2>
            <ul className="mt-3 flex flex-col">
              {footerNav.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="inline-flex min-h-11 items-center text-sm text-foreground transition-colors hover:text-primary"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="font-label text-[0.6875rem] uppercase tracking-[0.16em] text-muted-foreground">Elsewhere</h2>
            <ul className="mt-3 flex flex-col">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 text-sm text-foreground transition-colors hover:text-primary"
                  >
                    {s.label}
                    <ArrowUpRight className="size-3.5 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026–{Math.max(2027, new Date().getFullYear())} {BRAND.name}. All rights reserved.</p>
          <PhotoCredits />
        </div>
      </div>
    </footer>
  )
}
