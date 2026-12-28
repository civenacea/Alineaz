'use server'

import { z } from 'zod'
import { contact } from '@/lib/site'
import { pick, type Locale } from '@/lib/i18n'
import { ui } from '@/lib/content/ui'

export type InquiryField = 'name' | 'email' | 'projectType' | 'message' | 'phone' | 'location'

export type InquiryState = {
  status: 'idle' | 'error' | 'sent' | 'draft'
  /** Values are error keys resolved to localized copy on the client. */
  fieldErrors?: Partial<Record<InquiryField, string>>
  mailto?: string
}

const projectTypeIds = [
  'residential',
  'commercial',
  'highRise',
  'mixedUse',
  'urbanDevelopment',
  'cultural',
  'institutional',
  'other',
] as const

const scaleIds = ['undecided', 's', 'm', 'l', 'xl', 'xxl'] as const

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^\+?[\d\s().-]{6,}$/

const inquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().max(160),
  email: z.string().trim().max(254).regex(emailPattern),
  phone: z.string().trim().max(40).refine((value) => value === '' || phonePattern.test(value)),
  projectType: z.enum(projectTypeIds),
  location: z.string().trim().min(2).max(160),
  scale: z.enum(scaleIds).or(z.literal('')),
  message: z.string().trim().min(20).max(4000),
  locale: z.enum(['en', 'fa']),
})

const fieldKeys: InquiryField[] = ['name', 'email', 'projectType', 'message', 'phone', 'location']

/**
 * Validates a project inquiry on the server.
 * Delivery: if RESEND_API_KEY and CONTACT_INBOX_EMAIL are configured the inquiry is
 * emailed to the team; otherwise a pre-filled mailto draft is returned so the visitor's
 * own email app can send it to the address stored in lib/site.ts.
 */
export async function submitInquiry(_previous: InquiryState, formData: FormData): Promise<InquiryState> {
  const value = (key: string) => String(formData.get(key) ?? '')

  // Honeypot field — accept silently and discard automated submissions.
  if (value('website').trim() !== '') {
    return { status: 'sent' }
  }

  const parsed = inquirySchema.safeParse({
    name: value('name'),
    company: value('company'),
    email: value('email'),
    phone: value('phone'),
    projectType: value('projectType'),
    location: value('location'),
    scale: value('scale'),
    message: value('message'),
    locale: value('locale') === 'fa' ? 'fa' : 'en',
  })

  if (!parsed.success) {
    const fieldErrors: Partial<Record<InquiryField, string>> = {}
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? '')
      if (fieldKeys.includes(key as InquiryField)) {
        const field = key as InquiryField
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.code === 'too_big' ? 'tooLong' : field
        }
      }
    }
    return { status: 'error', fieldErrors }
  }

  const data = parsed.data
  const locale: Locale = data.locale
  const typeLabel = pick(ui.form.projectTypes[data.projectType], locale)
  const scaleLabel = data.scale
    ? pick(ui.form.scales[data.scale as (typeof scaleIds)[number]], locale)
    : ''

  const subject =
    locale === 'fa' ? `درخواست پروژه — ${data.name}` : `Project inquiry — ${data.name}`

  const rows: [string, string][] = [
    [pick(ui.form.name, locale), data.name],
    [pick(ui.form.company, locale), data.company],
    [pick(ui.form.email, locale), data.email],
    [pick(ui.form.phone, locale), data.phone],
    [pick(ui.form.projectType, locale), typeLabel],
    [pick(ui.form.projectLocation, locale), data.location],
    [pick(ui.form.projectScale, locale), scaleLabel],
  ]

  const text = [
    ...rows.filter(([, fieldValue]) => fieldValue).map(([label, fieldValue]) => `${label}: ${fieldValue}`),
    '',
    `${pick(ui.form.message, locale)}:`,
    data.message,
  ].join('\n')

  const mailto = `mailto:${contact.email.address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`

  const apiKey = process.env.RESEND_API_KEY
  const inbox = process.env.CONTACT_INBOX_EMAIL

  if (apiKey && inbox) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || 'ALINEA Website <onboarding@resend.dev>',
          to: [inbox],
          reply_to: data.email,
          subject,
          text,
        }),
      })
      if (response.ok) {
        return { status: 'sent' }
      }
    } catch (error) {
      console.error('[v0] Inquiry email delivery failed, returning mailto draft:', error)
    }
  }

  return { status: 'draft', mailto }
}
