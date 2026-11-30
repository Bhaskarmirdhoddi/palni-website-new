import { Buffer } from 'node:buffer'
import { createHash } from 'node:crypto'
import process from 'node:process'
import { attachmentLimitMessage, submissionLimits as limits } from '../src/content/submissionLimits.js'
import { findJob } from '../src/content/jobs.js'

const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
const unavailable = 'We could not send your submission. Please try again.'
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
    return { filename: `${basename}.${extension}`, content: bytes.toString('base64') }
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
      to: [process.env.CONTACT_TO || 'bhaskar.m@palni.com'],
      reply_to: email,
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
    to: [process.env.HR_TO || 'jobs@palni.com'],
    reply_to: email,
    subject: 'New job application from the Palni website',
    text: [...lines, `Role: ${role}`, `Resume: ${attachments[0].filename}`, '', 'Cover letter', message || 'Not provided'].join('\n'),
    attachments,
  }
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

    let email
    try {
      email = await buildEmail(form)
    } catch (error) {
      return reply(400, { error: error.message })
    }

    const apiKey = process.env.RESEND_API_KEY
    const from = process.env.MAIL_FROM
    if (!apiKey || !from) {
      console.error('Website email sender is not configured.')
      return reply(503, { error: unavailable })
    }

    const body = JSON.stringify({ from, ...email })
    const fingerprint = createHash('sha256').update(body).digest('hex')
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': `website/${submissionId}/${fingerprint}`,
        },
        body,
        signal: AbortSignal.timeout(12_000),
      })
      if (response.ok && (await response.json()).id) return reply(200, { ok: true })
      console.error('Website email provider rejected the request.', response.status)
    } catch {
      console.error('Website email provider could not confirm the request.')
    }
    return reply(502, { error: unavailable })
  },
}
