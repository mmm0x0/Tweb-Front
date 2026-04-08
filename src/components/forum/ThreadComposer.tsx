import { useState, type FormEvent } from 'react'
import type { Category } from '../../types/models'
import type { ThreadCreateInput } from '../../types/forum'

interface ThreadComposerProps {
  categories: Category[]
  disabled?: boolean
  defaultCategoryId?: string | null
  onSubmit: (payload: ThreadCreateInput) => Promise<void>
}

export function ThreadComposer({
  categories,
  disabled = false,
  defaultCategoryId,
  onSubmit,
}: ThreadComposerProps) {
  const [categoryId, setCategoryId] = useState(defaultCategoryId ?? categories[0]?.id ?? '')
  const [title, setTitle] = useState('')
  const [tags, setTags] = useState('')
  const [content, setContent] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!categoryId || !title.trim() || !content.trim()) {
      return
    }

    setSubmitting(true)
    try {
      await onSubmit({
        categoryId,
        title: title.trim(),
        content: content.trim(),
        tags: tags
          .split(',')
          .map((tag) => tag.trim().toLowerCase())
          .filter(Boolean),
      })
      setTitle('')
      setTags('')
      setContent('')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="composer-card" onSubmit={handleSubmit}>
      <div className="composer-grid composer-grid--compact">
        <label className="field">
          <span>Category</span>
          <select onChange={(event) => setCategoryId(event.target.value)} value={categoryId}>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.title}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Tags</span>
          <input
            onChange={(event) => setTags(event.target.value)}
            placeholder="release, support, showcase"
            value={tags}
          />
        </label>
      </div>

      <label className="field">
        <span>Thread title</span>
        <input
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Write a clear thread title"
          value={title}
        />
      </label>

      <label className="field">
        <span>Opening post</span>
        <textarea
          onChange={(event) => setContent(event.target.value)}
          placeholder="Describe the issue, idea or release note in a useful way."
          rows={6}
          value={content}
        />
      </label>

      <button className="button" disabled={disabled || submitting} type="submit">
        {submitting ? 'Publishing...' : 'Publish thread'}
      </button>
    </form>
  )
}
