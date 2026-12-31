import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

export function CopyEmailButton({
  email,
  label = 'Copy email',
  variant = 'pill',
  className,
}: {
  email: string
  label?: string
  variant?: 'pill' | 'icon'
  className?: string
}) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      // Fallback for older browsers / non-HTTPS local network origins
      const el = document.createElement('textarea')
      el.value = email
      el.setAttribute('readonly', '')
      el.style.position = 'fixed'
      el.style.opacity = '0'
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    toast.success(`Copied ${email}`)
    window.setTimeout(() => setCopied(false), 2000)
  }

  if (variant === 'icon') {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy ${email}`}
        title="Copy email address"
        className={cn(
          'grid size-9 shrink-0 place-items-center rounded-full border border-glass-border bg-glass-strong text-muted-foreground transition-colors hover:border-glass-border-bright hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          className,
        )}
      >
        {copied ? (
          <Check className="size-3.5 text-primary" strokeWidth={2} aria-hidden="true" />
        ) : (
          <Copy className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
        )}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        'inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-glass-border bg-card/85 px-5 text-[0.9375rem] font-medium text-foreground transition-all duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 hover:border-glass-border-bright md:bg-glass-strong md:backdrop-blur-xl',
        className,
      )}
    >
      {copied ? (
        <>
          <Check className="size-4 text-primary" strokeWidth={2} aria-hidden="true" />
          Copied
        </>
      ) : (
        <>
          <Copy className="size-4 text-primary" strokeWidth={1.5} aria-hidden="true" />
          {label}
        </>
      )}
    </button>
  )
}
