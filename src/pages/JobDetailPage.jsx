import { useLayoutEffect } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import PageLayout from '../components/composed/PageLayout'
import JobApplicationForm from '../components/sections/JobApplicationForm'
import { findJob, jobPostingDate } from '../content/jobs'
import careers from '../data/pages/careers'
import { initSite } from '../vendor/site'

const openingsPath = '/careers#openroles'

export default function JobDetailPage() {
  const { slug } = useParams()
  const { hash } = useLocation()
  const job = findJob(slug)
  const title = job?.title ?? 'Job opening unavailable'
  const posted = job && jobPostingDate(job)

  useLayoutEffect(() => {
    document.body.dataset.svc = 'brand'
    return initSite()
  }, [])

  useLayoutEffect(() => {
    document.title = `${title} | Palni Careers`
    const description = document.querySelector('meta[name="description"]')
    if (description) description.content = job?.summary ?? 'Browse current job openings at Palni.'
  }, [job, title])

  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(hash.slice(1))
      if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' })
      else window.scrollTo({ top: 0, behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [slug, hash])

  return (
    <PageLayout content={careers.content}>
      <section className="hero sub policy-hero" data-tone="brand" aria-labelledby="job-title">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span aria-hidden="true">/</span>
            <Link to={openingsPath}>Careers</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{title}</span>
          </nav>
          <h1 id="job-title">{title}</h1>
        </div>
      </section>
      {job ? (
        <div className="wrap job-detail job-detail-grid">
          <article className="job-copy" aria-labelledby="job-title">
            <dl className="job-facts">
              <div><dt>Job Category</dt><dd>{job.category}</dd></div>
              <div><dt>Job Type</dt><dd>{job.type}</dd></div>
              <div><dt>Job Location</dt><dd>{job.location || 'City unspecified'}</dd></div>
              {posted && <div><dt>Posted</dt><dd>{posted}</dd></div>}
            </dl>
            <section className="job-section">
              <h2>Job Description</h2>
              <div dangerouslySetInnerHTML={{ __html: job.description }} />
            </section>
            <section className="job-section">
              <h2>Responsibilities</h2>
              <div dangerouslySetInnerHTML={{ __html: job.responsibilities }} />
            </section>
            <section className="job-section">
              <h2>Qualifications</h2>
              <div dangerouslySetInnerHTML={{ __html: job.qualifications }} />
            </section>
            {job.notes && (
              <section className="job-section">
                <h2>Additional information</h2>
                <div dangerouslySetInnerHTML={{ __html: job.notes }} />
              </section>
            )}
          </article>
          <JobApplicationForm key={job.slug} job={job} />
          <Link className="link" to={openingsPath}>Back to job openings</Link>
        </div>
      ) : (
        <div className="wrap job-detail"><Link className="link" to={openingsPath}>Browse current job openings</Link></div>
      )}
    </PageLayout>
  )
}
