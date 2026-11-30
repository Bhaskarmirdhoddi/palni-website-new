import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { submissionLimits as limits } from '../../content/submissionLimits'
import useFormSubmission from '../sections/useFormSubmission'

export default function CompactContactForm({ content }) {
  const { submit, status, error, reset } = useFormSubmission('contact')
  const { hash } = useLocation()
  const matchingService = content.serviceOptions.find(({ value }) => hash === `#${value}`)
  const selectedService = matchingService?.value ?? ''
  const confirmation = useRef(null)
  const fullName = useRef(null)
  const focusNameOnReset = useRef(false)

  useLayoutEffect(() => {
    if (status === 'sent') confirmation.current?.focus()
    if (status === 'idle' && focusNameOnReset.current) {
      focusNameOnReset.current = false
      fullName.current?.focus()
    }
  }, [status])

  return (
    <div className="contact-form-card">
      <form
        className="form contact-form-compact"
        aria-label="Contact us"
        method="post"
        onSubmit={submit}
        hidden={status === 'sent'}
        aria-busy={status === 'sending'}
      >
        <input ref={fullName} name="name" autoComplete="name" placeholder="Full name" aria-label="Full name" maxLength={limits.name} required />
        <input name="company" autoComplete="organization" placeholder="Company Name" aria-label="Company name" maxLength={limits.company} required />
        <input className="contact-form-wide" name="email" type="email" autoComplete="email" placeholder="Work Email" aria-label="Work email" maxLength={limits.email} required />
        <input className="contact-form-wide" name="phone" type="tel" autoComplete="tel" placeholder="Phone number" aria-label="Phone number" maxLength={limits.phone} />
        <div className="contact-form-select contact-form-wide">
          <select key={selectedService} name="service" aria-label="Service interest" defaultValue={selectedService}>
            <option value="">Service Interest</option>
            {content.serviceOptions.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>
        <textarea className="contact-form-wide" name="message" placeholder="Project Details" aria-label="Project details" maxLength={limits.message} />
        <label className="consent contact-form-wide">
          <input type="checkbox" name="sms" />
          <span>{content.smsConsent}</span>
        </label>
        <div className="contact-form-legal contact-form-wide">
          {content.legalLinks.map(({ href, label }, index) => (
            <span key={href}>
              {index > 0 && <span aria-hidden="true"> | </span>}
              <a href={href} target="_blank" rel="noopener">{label}</a>
            </span>
          ))}
        </div>
        <input type="text" name="website" autoComplete="off" tabIndex={-1} hidden />
        {error && <p className="contact-form-wide submission-error" role="alert">{error}</p>}
        <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Submit'}
        </button>
      </form>
      <div className="done" hidden={status !== 'sent'} tabIndex={-1} role="status" ref={confirmation}>
        <h2 className="h3d">{content.confirmationTitle}</h2>
        <p className="muted">{content.confirmationMessage}</p>
        <div>
          <button
            className="btn btn-ghost btn-sm"
            type="button"
            onClick={() => {
              focusNameOnReset.current = true
              reset()
            }}
          >
            {content.resetLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
