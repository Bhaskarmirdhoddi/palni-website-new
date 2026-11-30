import openings from '../data/jobs.json' with { type: 'json' }

export const jobs = openings
export const jobPath = job => `/careers/jobs/${job.slug}`
export const findJob = slug => jobs.find(job => job.slug === slug)

export function jobPostingDate(job) {
  const title = job.title.toLowerCase()
  return jobs.some(other => other.slug !== job.slug && other.title.toLowerCase() === title) ? job.posted : undefined
}
