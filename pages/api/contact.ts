import type { NextApiRequest, NextApiResponse } from 'next'
import siteMetadata from '@/data/siteMetadata'

/**
 * Contact form -> Resend.
 *
 * Env vars (set in your hosting provider, never commit them):
 *   RESEND_API_KEY     required  re_... key from https://resend.com/api-keys
 *   CONTACT_TO_EMAIL   optional  inbox that receives messages (default: siteMetadata.email)
 *   CONTACT_FROM_EMAIL optional  verified sender, e.g. "Portfolio <hello@yourdomain.com>"
 *                                (default: Resend's test sender, which can only deliver to
 *                                the email address that owns the Resend account)
 */

const EMAIL_RE = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/
const LIMITS = { name: 100, email: 200, service: 120, message: 5000 }

type Body = {
  name?: unknown
  email?: unknown
  service?: unknown
  message?: unknown
  company?: unknown // honeypot: real visitors never fill this in
}

const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/[\r\n]+/g, ' ').trim().slice(0, max) : ''

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const body = (req.body ?? {}) as Body

  // Silently accept bot submissions so they don't retry.
  if (typeof body.company === 'string' && body.company.trim()) {
    return res.status(200).json({ ok: true })
  }

  const name = clean(body.name, LIMITS.name)
  const email = clean(body.email, LIMITS.email)
  const service = clean(body.service, LIMITS.service)
  const message =
    typeof body.message === 'string' ? body.message.trim().slice(0, LIMITS.message) : ''

  if (!name || !message || !EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Please include your name, a valid email and a message.' })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('Contact form: RESEND_API_KEY is not set')
    return res.status(500).json({ error: 'Email is not configured on the server.' })
  }

  const to = process.env.CONTACT_TO_EMAIL || siteMetadata.email
  const from = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>'

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New inquiry from ${name}${service ? ` · ${service}` : ''}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          service ? `Looking for: ${service}` : null,
          '',
          message,
          '',
          '-- Sent from the contact form on your portfolio. Reply to answer them directly.',
        ]
          .filter((l) => l !== null)
          .join('\n'),
      }),
    })

    if (!r.ok) {
      const detail = await r.text()
      console.error('Contact form: Resend error', r.status, detail)
      return res.status(502).json({ error: 'The email service rejected the message.' })
    }

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Contact form: request to Resend failed', err)
    return res.status(502).json({ error: 'Could not reach the email service.' })
  }
}
