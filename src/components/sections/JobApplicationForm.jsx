import { useLayoutEffect, useRef } from 'react'
import { attachmentLimitMessage, resumeTypes, submissionLimits as limits } from '../../content/submissionLimits'
import useFormSubmission from './useFormSubmission'

function validateUploads(data) {
  const resume = data.get('resume')
  if (!(resume instanceof File) || !resume.size) return 'Attach a non-empty resume.'
  if (!/\.(pdf|doc|docx)$/i.test(resume.name)) return 'Use a PDF, DOC, or DOCX resume.'
  if (resume.size > limits.attachmentBytes) return attachmentLimitMessage
  return ''
}

export default function JobApplicationForm({ job }) {
  const { submit, status, error, reset } = useFormSubmission('application')
  const confirmation = useRef(null)

  useLayoutEffect(() => {
    if (status === 'sent') confirmation.current?.focus()
  }, [status])

  return (
    <section className="application-section" id="application" aria-labelledby="application-title">
      <h2 className="h3d" id="application-title">Apply to Palni</h2>
      {status === 'sent' ? (
        <div className="done" role="status" tabIndex={-1} ref={confirmation}>
          <h3>Application submitted</h3>
          <p>Thank you for applying. Your application and attachments were sent to our recruiting team.</p>
          <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>Start another application</button>
        </div>
      ) : (
        <form className="form" method="post" aria-labelledby="application-title" aria-busy={status === 'sending'} onSubmit={event => submit(event, validateUploads)}>
          <div className="field-w full">
            <label htmlFor="application-role">Role</label>
            <input id="application-role" value={job.title} readOnly />
            <input type="hidden" name="jobSlug" value={job.slug} />
          </div>
          <div className="field-w">
            <label htmlFor="application-name">Full name</label>
            <input id="application-name" name="name" autoComplete="name" maxLength={limits.name} required />
          </div>
          <div className="field-w">
            <label htmlFor="application-email">Email</label>
            <input id="application-email" name="email" type="email" autoComplete="email" maxLength={limits.email} required />
          </div>
          <div className="field-w">
            <label htmlFor="application-phone">Phone <span className="opt">(optional)</span></label>
            <input id="application-phone" name="phone" type="tel" autoComplete="tel" maxLength={limits.phone} />
          </div>
          <div className="field-w full">
            <label htmlFor="application-resume">Resume</label>
            <input id="application-resume" name="resume" type="file" accept={resumeTypes} aria-describedby="application-file-guidance" required />
            <p id="application-file-guidance" className="small muted">Allowed Type(s): .pdf, .doc, .docx · Maximum size: 3 MB</p>
          </div>
          <div className="field-w full">
            <label htmlFor="application-cover-letter">Cover letter <span className="opt">(optional)</span></label>
            <textarea id="application-cover-letter" name="message" maxLength={limits.message} />
          </div>
          <input type="text" name="website" autoComplete="off" tabIndex={-1} hidden />
          <div className="field-w full">
            {error && <p className="submission-error" role="alert">{error}</p>}
            <p className="small muted">Read our <a href="/privacy-policy">Privacy Policy</a> for information about how Palni handles your personal information.</p>
            <div className="btns">
              <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Submitting…' : 'Submit application'}
              </button>
            </div>
          </div>
        </form>
      )}
    </section>
  )
}
