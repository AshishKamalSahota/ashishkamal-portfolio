import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'
import { Check, Clock, Loader2, Mail, MessageCircle, Phone, Send } from 'lucide-react'
import { CopyEmailButton } from '@/components/CopyEmailButton'
import { Reveal } from '@/components/Reveal'
import { SiteFooter, SiteHeader } from '@/components/Shell'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { BRAND, services } from '@/data/site'

/* The enquiry form validates and submits directly to Ashish's inbox via
   Web3Forms, with a fallback mailto link if the network request fails. */

const WEB3FORMS_ACCESS_KEY = '49b20f07-6979-4b4b-b029-429b2650d1cd'

type Errors = Partial<Record<'name' | 'email' | 'message', string>>

const videoVolumes = [
  { id: '1-video', label: 'Just 1 video' },
  { id: '4-8', label: '4–8 videos / month' },
  { id: '12-plus', label: '12+ videos / month' },
  { id: 'not-sure', label: 'Not sure yet' },
]

export default function Contact() {
  const [searchParams] = useSearchParams()
  const inquiry = searchParams.get('inquiry')
  const inquiryType = inquiry === 'monthly' ? 'monthly' : inquiry === 'per-video' ? 'per-video' : null
  const defaultVolume = inquiryType === 'monthly' ? '4-8' : inquiryType === 'per-video' ? '1-video' : 'not-sure'
  const starterMessage = inquiryType === 'monthly'
    ? 'Hi Ashish, I’m interested in booking a monthly editing slot. I expect to need [number] videos per month, for [account/platform], starting around [date]. Please let me know the monthly options and next steps.'
    : inquiryType === 'per-video'
      ? 'Hi Ashish, I’d like to enquire about editing one video. The footage is for [account/platform], and I’m aiming for a deadline of [date]. Please let me know what you need from me and the price for this cut.'
      : ''
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    social: '',
    service: services[0].id as string,
    volume: defaultVolume,
    message: starterMessage,
  })
  const [botcheck, setBotcheck] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [sending, setSending] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (inquiryType && starterMessage) {
      setForm((f) => ({ ...f, message: starterMessage, volume: defaultVolume }))
    }
  }, [inquiryType, starterMessage, defaultVolume])

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key as keyof Errors]) setErrors((e) => ({ ...e, [key]: undefined }))
    if (submitError) setSubmitError(null)
  }

  const service = services.find((s) => s.id === form.service) ?? services[0]
  const volumeLabel = videoVolumes.find((v) => v.id === form.volume)?.label ?? 'Not sure yet'
  const inquiryLabel = inquiryType === 'monthly' ? 'Monthly editing slot' : inquiryType === 'per-video' ? 'Single video edit' : 'General project'

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    const next: Errors = {}
    if (!form.name.trim()) next.name = 'Tell me who you are so the reply has a name on it.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'I need a working email address to reply to.'
    if (form.message.trim().length < 12) next.message = 'A sentence about the footage and the deadline is enough.'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setSending(true)
    setSubmitError(null)
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Project enquiry from ${form.name.trim()} — ${service.name}`,
          from_name: form.name.trim(),
          replyto: form.email.trim(),
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim() || '—',
          social: form.social.trim() || '—',
          service: service.name,
          videos_per_month: volumeLabel,
          enquiry_type: inquiryLabel,
          message: form.message.trim(),
          botcheck,
        }),
      })
      const raw = await res.text()
      let data: { success?: boolean; message?: string } = {}
      try {
        data = JSON.parse(raw) as { success?: boolean; message?: string }
      } catch {
        throw new Error('Mail service returned an unexpected response.')
      }
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Could not send message.')
      }
      setSent(true)
    } catch (err) {
      const msg = err instanceof Error ? err.message : ''
      if (msg) {
        setSubmitError(`${msg} You can also send it using your mail app below.`)
      } else {
        setSubmitError('Could not send directly right now. Please try again or use your mail app below.')
      }
    } finally {
      setSending(false)
    }
  }

  const subject = encodeURIComponent(`Project enquiry — ${service.name}`)
  const body = encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nPhone / WhatsApp: ${form.phone || '—'}\nSocial / site: ${form.social || '—'}\nService: ${service.name}\nVideos per month: ${volumeLabel}\nEnquiry type: ${inquiryLabel}\n\n${form.message}`,
  )
  const mailto = `mailto:${BRAND.email}?subject=${subject}&body=${body}`

  const field =
    'h-12 rounded-[var(--radius)] border-glass-border bg-glass-strong px-4 text-foreground placeholder:text-muted-foreground/70 focus-visible:border-primary'

  return (
    <>
      <SiteHeader />
      <main className="px-gutter pb-section pt-12 sm:pt-16">
        <div className="mx-auto grid max-w-[var(--content-width)] gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <p className="font-label text-xs uppercase tracking-[0.18em] text-primary">Contact</p>
            <h1 className="mt-4 font-display text-[clamp(2.25rem,5.4vw,4rem)] font-extrabold leading-[0.96] tracking-[-0.045em]">
              Start a project
            </h1>
            {inquiryType && (
              <p className="mt-4 inline-flex rounded-full border border-glass-border bg-glass-strong px-4 py-2 text-sm text-foreground">
                {inquiryType === 'monthly' ? 'Monthly editing enquiry' : 'Single video enquiry'}
              </p>
            )}
            <p className="mt-5 max-w-[38ch] text-muted-foreground">
              A few quick details. The more you tell me about the account and the deadline, the better the first cut is.
            </p>

            <dl className="mt-10 flex flex-col gap-5 border-t border-border/70 pt-8 text-sm">
              <div>
                <dt className="font-label text-[0.6875rem] uppercase tracking-[0.16em] text-muted-foreground">Email</dt>
                <dd className="mt-1.5 flex flex-wrap items-center gap-2">
                  <a href={`mailto:${BRAND.email}`} className="inline-flex min-h-11 items-center gap-2 text-foreground underline decoration-border underline-offset-4 hover:decoration-primary">
                    <Mail className="size-4 text-primary" strokeWidth={1.5} aria-hidden="true" />
                    {BRAND.email}
                  </a>
                  <CopyEmailButton email={BRAND.email} variant="icon" />
                </dd>
              </div>
              {BRAND.whatsapp && (
                <div>
                  <dt className="font-label text-[0.6875rem] uppercase tracking-[0.16em] text-muted-foreground">WhatsApp</dt>
                  <dd className="mt-1.5">
                    <a
                      href={`https://wa.me/${BRAND.whatsapp.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 text-foreground underline decoration-border underline-offset-4 hover:decoration-primary"
                    >
                      <MessageCircle className="size-4 text-primary" strokeWidth={1.5} aria-hidden="true" />
                      Chat on WhatsApp
                    </a>
                  </dd>
                </div>
              )}
              {BRAND.landline && (
                <div>
                  <dt className="font-label text-[0.6875rem] uppercase tracking-[0.16em] text-muted-foreground">Landline</dt>
                  <dd className="mt-1.5">
                    <a href={`tel:${BRAND.landlineHref}`} className="inline-flex min-h-11 items-center gap-2 text-foreground underline decoration-border underline-offset-4 hover:decoration-primary">
                      <Phone className="size-4 text-primary" strokeWidth={1.5} aria-hidden="true" />
                      {BRAND.landline}
                    </a>
                  </dd>
                </div>
              )}
              <div>
                <dt className="font-label text-[0.6875rem] uppercase tracking-[0.16em] text-muted-foreground">Reply time</dt>
                <dd className="mt-1.5 inline-flex items-center gap-2 text-foreground">
                  <Clock className="size-4 text-primary" strokeWidth={1.5} aria-hidden="true" />
                  Within one working day
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal variant="fade" immediate>
          <div className="relative overflow-hidden rounded-[var(--radius-panel)] border border-glass-border bg-card/90 p-5 shadow-[inset_0_1px_0_0_var(--glass-border-bright)] md:bg-glass md:backdrop-blur-xl md:backdrop-saturate-150 sm:p-8">
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-foreground/45 to-transparent" />
            {sent ? (
              <div className="flex flex-col items-start">
                <span className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-display text-2xl font-bold tracking-[-0.035em]">Message sent</h2>
                <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-muted-foreground">
                  Thanks for reaching out — your enquiry has been delivered to{' '}
                  <span className="text-foreground">{BRAND.email}</span>. I’ll get back to you within one working day.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false)
                      setForm({
                        name: '',
                        email: '',
                        phone: '',
                        social: '',
                        service: services[0].id as string,
                        volume: defaultVolume,
                        message: '',
                      })
                    }}
                    className="inline-flex h-12 items-center rounded-[var(--radius-pill)] border border-glass-border bg-glass-strong px-5 text-sm font-medium text-foreground transition-colors hover:border-glass-border-bright"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="flex flex-col gap-5">
                {/* Hidden honeypot field for spam bots */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="pointer-events-none fixed -left-[9999px] size-px opacity-0"
                />
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      value={form.name}
                      autoComplete="name"
                      onChange={(e) => set('name', e.target.value)}
                      aria-invalid={errors.name ? true : undefined}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      className={field}
                    />
                    {errors.name && <p id="name-error" className="text-xs text-destructive">{errors.name}</p>}
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => set('email', e.target.value)}
                      aria-invalid={errors.email ? true : undefined}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={field}
                    />
                    {errors.email && <p id="email-error" className="text-xs text-destructive">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="phone">Phone / WhatsApp (optional)</Label>
                    <Input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      placeholder="+91 98765 43210"
                      onChange={(e) => set('phone', e.target.value)}
                      className={field}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="social">Social handle or website</Label>
                    <Input
                      id="social"
                      value={form.social}
                      placeholder="@yourhandle"
                      onChange={(e) => set('social', e.target.value)}
                      className={field}
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="service">Service you’re interested in</Label>
                    <Select value={form.service} onValueChange={(v) => set('service', v)}>
                      <SelectTrigger
                        id="service"
                        className="h-12 w-full rounded-[var(--radius)] border border-glass-border bg-glass-strong px-4 text-sm text-foreground transition-colors hover:border-glass-border-bright focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg:not([class*='text-'])]:text-muted-foreground"
                      >
                        <SelectValue placeholder="Choose a service" />
                      </SelectTrigger>
                      <SelectContent
                        position="popper"
                        sideOffset={6}
                        className="min-w-[var(--radix-select-trigger-width)] rounded-[var(--radius)] border border-glass-border bg-popover p-1 text-popover-foreground shadow-card backdrop-blur-xl"
                      >
                        {services.map((s) => (
                          <SelectItem
                            key={s.id}
                            value={s.id}
                            className="py-2.5 pr-9 pl-3 text-sm text-card-foreground focus:bg-primary focus:text-primary-foreground [&_svg]:text-primary focus:[&_svg]:text-primary-foreground"
                          >
                            {s.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label htmlFor="volume">How many videos per month?</Label>
                    <Select value={form.volume} onValueChange={(v) => set('volume', v)}>
                      <SelectTrigger
                        id="volume"
                        className="h-12 w-full rounded-[var(--radius)] border border-glass-border bg-glass-strong px-4 text-sm text-foreground transition-colors hover:border-glass-border-bright focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg:not([class*='text-'])]:text-muted-foreground"
                      >
                        <SelectValue placeholder="Choose volume" />
                      </SelectTrigger>
                      <SelectContent
                        position="popper"
                        sideOffset={6}
                        className="min-w-[var(--radix-select-trigger-width)] rounded-[var(--radius)] border border-glass-border bg-popover p-1 text-popover-foreground shadow-card backdrop-blur-xl"
                      >
                        {videoVolumes.map((v) => (
                          <SelectItem
                            key={v.id}
                            value={v.id}
                            className="py-2.5 pr-9 pl-3 text-sm text-card-foreground focus:bg-primary focus:text-primary-foreground [&_svg]:text-primary focus:[&_svg]:text-primary-foreground"
                          >
                            {v.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    placeholder="How much footage, the deadline, and the account it is for."
                    onChange={(e) => set('message', e.target.value)}
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className="rounded-[var(--radius)] border-glass-border bg-glass-strong px-4 text-foreground placeholder:text-muted-foreground/70 focus-visible:border-primary"
                  />
                  {errors.message && <p id="message-error" className="text-xs text-destructive">{errors.message}</p>}
                </div>

                {submitError && (
                  <div className="rounded-[var(--radius)] border border-destructive/40 bg-destructive/10 p-3 text-xs text-foreground">
                    <p>{submitError}</p>
                    <a
                      href={mailto}
                      className="mt-2 inline-flex items-center gap-1.5 font-medium text-primary underline underline-offset-4"
                    >
                      Open in your mail app <Send className="size-3.5" strokeWidth={2} aria-hidden="true" />
                    </a>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-pill)] bg-gradient-to-b from-[color-mix(in_oklch,var(--primary)_88%,white)] to-primary px-6 text-sm font-semibold text-primary-foreground transition-all duration-300 ease-[var(--ease-spring)] hover:-translate-y-0.5 hover:shadow-glow disabled:pointer-events-none disabled:opacity-60"
                  >
                    {sending ? (
                      <>
                        Sending… <Loader2 className="size-4 animate-spin" strokeWidth={2} aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        Submit <Send className="size-4" strokeWidth={2} aria-hidden="true" />
                      </>
                    )}
                  </button>
                  <p className="text-xs text-muted-foreground">Sent directly to {BRAND.email}</p>
                </div>
              </form>
            )}
          </div>
          </Reveal>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
