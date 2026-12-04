import { useEffect, useRef } from 'react'
import { engagementInterests } from '../../content/engagementGuide'
import { submissionLimits as limits } from '../../content/submissionLimits'
import { iconPaths } from '../../data/iconPaths'
import useFormSubmission from './useFormSubmission'

const fields = [
  { name: 'first_name', label: 'First Name', autoComplete: 'given-name', maxLength: limits.name },
  { name: 'last_name', label: 'Last Name', autoComplete: 'family-name', maxLength: limits.name },
  { name: 'work_email', label: 'Work Email', type: 'email', autoComplete: 'email', maxLength: limits.email, wide: true },
  { name: 'company', label: 'Company Name', autoComplete: 'organization', maxLength: limits.company },
  { name: 'phone_number', label: 'Phone Number', type: 'tel', autoComplete: 'tel', maxLength: limits.phone },
]

export default function EngagementGuideSection({ content }) {
  const { submit, status, error } = useFormSubmission('engagement-guide')
  const confirmation = useRef(null)
  const canUseLegacyForm = !['palni.com', 'www.palni.com'].includes(window.location.hostname)

  useEffect(() => {
    if (status === 'sent') confirmation.current?.focus()
  }, [status])

  return (
    <section className="sec" id="form" data-tone="sf" aria-labelledby="guide-heading">
      <div className="wrap split">
        <div className="body">
          <span className="icb" aria-hidden="true">
            <svg className="ic" viewBox="0 0 24 24" focusable="false"><path d={iconPaths.book} /></svg>
          </span>
          <h2 id="guide-heading">{content.heading}</h2>
          <p>{content.description}</p>
          <p>{content.supportingText}</p>
        </div>
        <div className="contact-form-card">
          {status === 'sent' ? (
            <div className="done" role="status" tabIndex={-1} ref={confirmation}>
              <h3>Request submitted</h3>
              <p className="muted">Thank you for requesting the Engagement Models Guide.</p>
            </div>
          ) : (
            <form className="form contact-form-compact" aria-labelledby="guide-heading" aria-busy={status === 'sending'} method="post" onSubmit={submit}>
              {fields.map(({ label, wide, ...input }) => (
                <div className={wide ? 'field-w full' : 'field-w'} key={input.name}>
                  <label htmlFor={`guide-${input.name}`}>{label}</label>
                  <input {...input} id={`guide-${input.name}`} placeholder={label} required />
                </div>
              ))}
              <div className="field-w full">
                <label htmlFor="guide-interest">Area of Interest</label>
                <select id="guide-interest" name="area_of_interest" defaultValue="" required>
                  <option value="" disabled>Choose an area of interest</option>
                  {engagementInterests.map(interest => <option key={interest}>{interest}</option>)}
                </select>
              </div>
              <input name="website" autoComplete="off" tabIndex={-1} hidden />
              {error && (
                <div className="field-w full">
                  <p className="submission-error" role="alert">{error}</p>
                  {canUseLegacyForm && <p><a href={content.legacyFormUrl}>Use the existing guide request form</a></p>}
                </div>
              )}
              <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
