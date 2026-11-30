import { useRef, useState } from 'react'
import { attachmentLimitMessage } from '../../content/submissionLimits'

export default function useFormSubmission(kind) {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const pending = useRef(false)
  const submissionId = useRef(null)

  async function submit(event, validate) {
    event.preventDefault()
    if (pending.current) return false
    const form = event.currentTarget
    const data = new FormData(form)
    const issue = validate?.(data)
    if (issue) {
      setError(issue)
      return false
    }

    pending.current = true
    setError('')
    setStatus('sending')
    try {
      submissionId.current ??= crypto.randomUUID()
      data.set('kind', kind)
      data.set('submissionId', submissionId.current)
      const response = await fetch('/api/submissions', { method: 'POST', body: data })
      const result = await response.json().catch(() => null)
      if (!response.ok || result?.ok !== true) {
        setError(result?.error || (response.status === 413 ? attachmentLimitMessage : 'We could not send your submission. Please try again.'))
        setStatus('idle')
        return false
      }

      form.reset()
      submissionId.current = null
      setStatus('sent')
      return true
    } catch {
      setError('We could not send your submission. Please try again.')
      setStatus('idle')
      return false
    } finally {
      pending.current = false
    }
  }

  return { submit, status, error, reset: () => setStatus('idle') }
}
