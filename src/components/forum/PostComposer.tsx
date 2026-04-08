import { useState, type FormEvent } from 'react'

interface PostComposerProps {
  ctaLabel?: string
  disabled?: boolean
  onSubmit: (content: string) => Promise<void>
}

export function PostComposer({
  ctaLabel = 'Reply',
  disabled = false,
  onSubmit,
}: PostComposerProps) {
  const [content, setContent] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!content.trim()) {
      return
    }

    setSubmitting(true)
    try {
      await onSubmit(content.trim())
      setContent('')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="composer-card" onSubmit={handleSubmit}>
      <label className="field">
        <span>Reply</span>
        <textarea
          onChange={(event) => setContent(event.target.value)}
          placeholder="Write a concise, useful reply."
          rows={4}
          value={content}
        />
      </label>
      <button className="button" disabled={disabled || submitting} type="submit">
        {submitting ? 'Sending...' : ctaLabel}
      </button>
    </form>
  )
}
