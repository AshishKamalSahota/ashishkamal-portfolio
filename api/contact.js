const TO_EMAIL = 'hello@ashishkamal.live'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' })
  }

  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      return res.status(400).json({ success: false, message: 'Invalid JSON body' })
    }
  }

  const name = String(body?.name ?? '').trim()
  const email = String(body?.email ?? '').trim()
  const phone = String(body?.phone ?? '—').trim() || '—'
  const social = String(body?.social ?? '—').trim() || '—'
  const service = String(body?.service ?? 'Short-form video editing').trim()
  const videosPerMonth = String(body?.videosPerMonth ?? 'Not sure yet').trim()
  const enquiryType = String(body?.enquiryType ?? 'General project').trim()
  const message = String(body?.message ?? '').trim()

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 12) {
    return res.status(400).json({ success: false, message: 'Please complete all required fields.' })
  }

  // Optional Resend integration if RESEND_API_KEY is configured in Vercel
  if (process.env.RESEND_API_KEY) {
    try {
      const from = process.env.RESEND_FROM || `Ashish Kamal Website <${TO_EMAIL}>`
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [TO_EMAIL],
          reply_to: email,
          subject: `Project enquiry from ${name} — ${service}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone / WhatsApp: ${phone}`,
            `Social / site: ${social}`,
            `Service: ${service}`,
            `Videos per month: ${videosPerMonth}`,
            `Enquiry type: ${enquiryType}`,
            '',
            message,
          ].join('\n'),
        }),
      })
      const resendData = await resendRes.json()
      if (!resendRes.ok) {
        return res.status(502).json({ success: false, message: resendData?.message || 'Resend delivery failed.' })
      }
      return res.status(200).json({ success: true, message: 'Sent' })
    } catch {
      return res.status(502).json({ success: false, message: 'Could not reach mail service.' })
    }
  }

  // Forward via FormSubmit with proper Origin/Referer so browser shields never strip them
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'www.ashishkamal.live'
  const proto = req.headers['x-forwarded-proto'] || 'https'
  const origin = `${proto}://${host}`

  try {
    const fsRes = await fetch(`https://formsubmit.co/ajax/${TO_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: origin,
        Referer: `${origin}/contact`,
      },
      body: JSON.stringify({
        name,
        email,
        _replyto: email,
        phone,
        social,
        service,
        videosPerMonth,
        enquiryType,
        message,
        _subject: `Project enquiry from ${name} — ${service}`,
        _template: 'table',
        _captcha: 'false',
      }),
    })
    const raw = await fsRes.text()
    let data = {}
    try {
      data = JSON.parse(raw)
    } catch {
      return res.status(502).json({ success: false, upstreamBlocked: true, message: 'Mail relay returned an unexpected response.' })
    }
    const ok = fsRes.ok && (data.success === true || data.success === 'true')
    return res.status(ok ? 200 : 400).json({
      success: ok,
      message: data.message || (ok ? 'Sent' : 'Could not send message.'),
    })
  } catch {
    return res.status(502).json({ success: false, upstreamBlocked: true, message: 'Could not reach mail relay.' })
  }
}
