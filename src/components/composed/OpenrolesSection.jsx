import { useState } from 'react'
import { Link } from 'react-router-dom'
import { jobPath, jobPostingDate, jobs } from '../../content/jobs'

const allRoles = 'All roles'
const categories = [...new Set(jobs.map(job => job.department))].sort()
const pageSize = 6
const searchText = job => [
  job.title, job.department, job.category, job.location, job.type, job.description, job.responsibilities, job.qualifications,
].join(' ').replace(/<[^>]+>/g, ' ').toLowerCase()

export default function OpenrolesSection({ content }) {
  const [category, setCategory] = useState(allRoles)
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState(jobs[0]?.slug)
  const [shown, setShown] = useState(pageSize)
  const terms = query.trim().toLowerCase().split(/\s+/)
  const matches = jobs.filter(job => {
    const text = searchText(job)
    return terms.every(term => text.includes(term))
  })
  const visible = category === allRoles ? matches : matches.filter(job => job.department === category)
  const displayed = visible.slice(0, shown)

  return (
    <section {...content.sectionProps}>
      <div {...content.divProps}>
        <div {...content.divProps2}>
          <div {...content.divProps3}>
            <h2 {...content.h2Props}>{content.heading}</h2>
          </div>
          <p {...content.pProps}>{content.description}</p>
        </div>
        <div className="roles-bar">
          <div className="filters" role="group" aria-label="Filter roles by category">
            {[allRoles, ...categories].map(name => (
              <button className="c-brand" key={name} type="button" aria-pressed={name === category} onClick={() => {
                if (name === category) return
                setCategory(name)
                setShown(pageSize)
              }}>
                {name} <span className="n">{name === allRoles ? matches.length : matches.filter(job => job.department === name).length}</span>
              </button>
            ))}
          </div>
          <label className="search">
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M20.5 20.5l-4.5-4.5" />
            </svg>
            <input id="role-q" type="search" aria-label="Search roles" placeholder="Search roles, locations, skills" value={query} onChange={event => {
              setQuery(event.target.value)
              setShown(pageSize)
            }} />
          </label>
        </div>
        <div className="roles">
          {displayed.map(job => {
            const isOpen = expanded === job.slug
            const panelId = 'role-' + job.slug
            const posted = jobPostingDate(job)
            return (
              <div className="role" key={job.slug} data-open={isOpen ? '' : undefined}>
                <button type="button" id={panelId + '-trigger'} aria-expanded={isOpen} aria-controls={panelId} onClick={() => setExpanded(isOpen ? null : job.slug)}>
                  <span className="t">
                    {job.title}
                    {posted && <span className="job-posted">Posted {posted}</span>}
                  </span>
                  <span className="m">{job.category}</span>
                  <span className="m loc">{job.location || job.category}</span>
                  <span className="m">{job.type}</span>
                  <span className="pm">
                    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14" /></svg>
                  </span>
                </button>
                <div className="detail" id={panelId} hidden={!isOpen}>
                  <p>{job.summary}</p>
                  <div className="btns">
                    <Link className="btn btn-primary btn-sm" to={jobPath(job) + '#application'}>Apply for This Role</Link>
                    <Link className="btn btn-ghost btn-sm" to={jobPath(job)}>Read Full Description</Link>
                  </div>
                </div>
              </div>
            )
          })}
          {visible.length === 0 && <p className="roles-empty" role="status">No roles match your search.</p>}
        </div>
        {shown < visible.length && (
          <button type="button" className="btn btn-ghost roles-more" onClick={() => {
            const next = visible[shown]
            setShown(shown + pageSize)
            requestAnimationFrame(() => document.getElementById('role-' + next.slug + '-trigger')?.focus())
          }}>Load more jobs</button>
        )}
      </div>
    </section>
  )
}
