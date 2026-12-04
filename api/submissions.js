import { Buffer } from 'node:buffer'
import { createHash } from 'node:crypto'
import process from 'node:process'
import nodemailer from 'nodemailer'
import { attachmentLimitMessage, submissionLimits as limits } from '../src/content/submissionLimits.js'
import { findJob } from '../src/content/jobs.js'
import { engagementInterests } from '../src/content/engagementGuide.js'

const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
const unavailable = 'We could not send your submission. Please try again.'
const testRecipient = 'bhaskar.m@palni.com'
const emailPattern = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/
const uuidPattern = /^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i

function readText(form, key, label, maxLength, required = false) {
  const value = form.get(key) ?? ''
  if (typeof value !== 'string' || value.length > maxLength) {
    throw new Error(`${label} must be ${maxLength} characters or fewer.`)
  }
  if (required && !value.trim()) throw new Error(`Enter ${label.toLowerCase()}.`)
  return value.trim()
}

async function readAttachments(form) {
  const resume = form.get('resume')
  if (!(resume instanceof File) || !resume.size) throw new Error('Attach your resume.')
  const supporting = form.getAll('documents').filter(file => !(file instanceof File && !file.name && !file.size))
  if (supporting.length > limits.supportingFiles) throw new Error('Attach up to two supporting documents.')
  const files = [resume, ...supporting]
  if (files.some(file => !(file instanceof File) || !file.size)) throw new Error('Each attachment must be a non-empty file.')
  if (files.reduce((total, file) => total + file.size, 0) > limits.attachmentBytes) {
    throw new Error(attachmentLimitMessage)
  }

  return Promise.all(files.map(async file => {
    const extension = /\.(pdf|doc|docx)$/i.exec(file.name)?.[1].toLowerCase()
    const bytes = Buffer.from(await file.arrayBuffer())
    const validPdf = extension === 'pdf' && bytes.subarray(0, 5).toString() === '%PDF-'
    const validDocx = extension === 'docx' && bytes.subarray(0, 4).equals(Buffer.from([80, 75, 3, 4]))
      && bytes.includes('[Content_Types].xml') && bytes.includes('word/document.xml')
    const validDoc = extension === 'doc' && bytes.subarray(0, 8).equals(Buffer.from('d0cf11e0a1b11ae1', 'hex'))
      && bytes.includes(Buffer.from('WordDocument\0', 'utf16le'))
    if (!validPdf && !validDoc && !validDocx) throw new Error('Attachments must be PDF, DOC, or DOCX files.')
    const basename = file.name.slice(0, -(extension.length + 1)).normalize('NFKC')
      .replace(/[^a-z0-9_-]+/gi, '-').slice(0, 90) || 'document'
    return { filename: `${basename}.${extension}`, content: bytes }
  }))
}

async function buildEmail(form) {
  const kind = form.get('kind')
  if (kind !== 'contact' && kind !== 'application') throw new Error('Invalid submission type.')
  const name = readText(form, 'name', 'Name', limits.name, true)
  const email = readText(form, 'email', 'Email', limits.email, true)
  if (!emailPattern.test(email)) throw new Error('Enter a valid email address.')
  const phone = readText(form, 'phone', 'Phone', limits.phone)
  const message = readText(form, 'message', 'Message', limits.message)
  const lines = [`Name: ${name}`, `Email: ${email}`, `Phone: ${phone || 'Not provided'}`]

  if (kind === 'contact') {
    const company = readText(form, 'company', 'Company', limits.company, true)
    const service = readText(form, 'service', 'Service area', 60)
    const priority = readText(form, 'priority', 'Business priority', 60)
    return {
      to: ['info@palni.com'],
      replyTo: { address: email },
      subject: 'New enquiry from the Palni website',
      text: [...lines, `Company: ${company}`, `Service area: ${service || 'Not selected'}`,
        `Business priority: ${priority || 'Not selected'}`, `SMS opt-in: ${form.get('sms') === 'on' ? 'Yes' : 'No'}`,
        '', 'Message', message || 'Not provided'].join('\n'),
    }
  }

  const slug = readText(form, 'jobSlug', 'Job posting', 100)
  const job = slug ? findJob(slug) : undefined
  if (slug && !job) throw new Error('This job opening is unavailable. Select a current opening.')
  const role = job?.title ?? readText(form, 'role', 'Role', 160, true)
  const attachments = await readAttachments(form)
  if (job) lines.push(`Posting: ${job.slug}`, `Location: ${[job.location, job.category].filter(Boolean).join(', ')}`)
  return {
    to: ['jobs@palni.com'],
    replyTo: { address: email },
    subject: 'New job application from the Palni website',
    text: [...lines, `Role: ${role}`, `Resume: ${attachments[0].filename}`, '', 'Cover letter', message || 'Not provided'].join('\n'),
    attachments,
  }
}

function buildGuideEmails(form) {
  const firstName = readText(form, 'first_name', 'First name', limits.name, true)
  const lastName = readText(form, 'last_name', 'Last name', limits.name, true)
  const email = readText(form, 'work_email', 'Work email', limits.email, true)
  if (!emailPattern.test(email)) throw new Error('Enter a valid work email address.')
  const company = readText(form, 'company', 'Company name', limits.company, true)
  const phone = readText(form, 'phone_number', 'Phone number', limits.phone, true)
  const interest = readText(form, 'area_of_interest', 'Area of interest', 60, true)
  if (!engagementInterests.includes(interest)) throw new Error('Choose an area of interest from the list.')

  const emails = [
    {
      to: ['sales@palni.com'],
      replyTo: { address: email },
      subject: 'New Engagement Models Guide request',
      text: [
        `First name: ${firstName}`, `Last name: ${lastName}`, `Work email: ${email}`,
        `Company: ${company}`, `Phone: ${phone}`, `Area of interest: ${interest}`,
      ].join('\n'),
    },
  ]

  const pdfUrl = process.env.ENGAGEMENT_GUIDE_PDF_URL ?? ''
  const pdf = URL.canParse(pdfUrl) ? new URL(pdfUrl) : null
  if (pdf?.protocol === 'https:') {
    emails.push({
      to: [{ address: email }],
      subject: 'Your Palni Engagement Models Guide',
      text: 'Thank you for requesting the Palni Engagement Models Guide. Your PDF is attached.',
      attachments: [{ href: pdf.href, filename: 'Palni-Engagement-Models-Guide.pdf' }],
    })
  }
  return emails
}

export default {
  async fetch(request) {
    if (request.method !== 'POST') {
      return new Response(null, { status: 405, headers: { Allow: 'POST' } })
    }

    const origin = request.headers.get('origin')
    if (origin && origin !== new URL(request.url).origin) return reply(403, { error: 'Invalid request origin.' })
    if (!request.headers.get('content-type')?.startsWith('multipart/form-data;')) {
      return reply(415, { error: 'Submit the form again from the website.' })
    }
    if (Number(request.headers.get('content-length')) > limits.attachmentBytes + 100_000) {
      return reply(413, { error: attachmentLimitMessage })
    }

    let form
    try {
      form = await request.formData()
    } catch {
      return reply(400, { error: 'The form could not be read. Please submit it again.' })
    }
    if (form.get('website')) return reply(400, { error: 'The submission could not be accepted.' })
    const submissionId = form.get('submissionId')
    if (typeof submissionId !== 'string' || !uuidPattern.test(submissionId)) {
      return reply(400, { error: 'Refresh the page and submit the form again.' })
    }

    const kind = form.get('kind')
    let emails
    try {
      emails = kind === 'engagement-guide' ? buildGuideEmails(form) : [await buildEmail(form)]
    } catch (error) {
      return reply(400, { error: error.message })
    }
    const { SMTP_HOST: host, SMTP_PORT, SMTP_SECURE, SMTP_USER: user, SMTP_PASS: pass } = process.env
    const secure = SMTP_SECURE === 'true'
    const port = Number(SMTP_PORT || (secure ? 465 : 587))
    if (!host || !emailPattern.test(user || '') || !pass || !Number.isInteger(port) || port < 1 || port > 65535) {
      console.error('Website SMTP sender is not configured.')
      return reply(503, { error: unavailable })
    }

    const mailer = nodemailer.createTransport({
      host,
      port,
      secure,
      requireTLS: !secure,
      auth: { user, pass },
      connectionTimeout: 8_000,
      greetingTimeout: 8_000,
      socketTimeout: 12_000,
      disableFileAccess: true,
    })
    const [notification, guide] = emails
    const send = email => {
      const fingerprint = createHash('sha256').update(JSON.stringify(email)).digest('hex')
      return mailer.sendMail({
        from: { name: 'Palni Website', address: user },
        messageId: `<website.${submissionId}.${fingerprint}@${user.split('@')[1]}>`,
        ...email,
        to: testRecipient ? [testRecipient] : email.to,
      })
    }

    try {
      const { messageId } = await send(notification)
      console.info('Website SMTP accepted the form notification.', { kind, submissionId, messageId })
    } catch (error) {
      console.error('Website SMTP server could not accept the form notification.', {
        kind, submissionId, code: error?.code, responseCode: error?.responseCode,
      })
      return reply(502, { error: unavailable })
    }

    if (guide) {
      try {
        await send(guide)
      } catch {
        console.error('Website could not send the Engagement Models Guide PDF.')
      }
    }
    return reply(200, { ok: true })
  },
}
