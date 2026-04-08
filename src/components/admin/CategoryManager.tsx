import { useState, type FormEvent } from 'react'
import type { Category } from '../../types/models'
import type { CategoryCreateInput } from '../../types/forum'

interface CategoryManagerProps {
  categories: Category[]
  onCreate: (payload: CategoryCreateInput) => Promise<void>
}

export function CategoryManager({ categories, onCreate }: CategoryManagerProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [visibility, setVisibility] = useState<Category['visibility']>('public')
  const [parentId, setParentId] = useState<string>('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!title.trim() || !description.trim()) {
      return
    }

    await onCreate({
      parentId: parentId || null,
      title: title.trim(),
      description: description.trim(),
      visibility,
    })

    setTitle('')
    setDescription('')
    setVisibility('public')
    setParentId('')
  }

  return (
    <div className="page-stack">
      <form className="composer-card" onSubmit={handleSubmit}>
        <div className="composer-grid composer-grid--compact">
          <label className="field">
            <span>Title</span>
            <input onChange={(event) => setTitle(event.target.value)} value={title} />
          </label>
          <label className="field">
            <span>Visibility</span>
            <select onChange={(event) => setVisibility(event.target.value as Category['visibility'])} value={visibility}>
              <option value="public">Public</option>
              <option value="premium">Premium</option>
            </select>
          </label>
        </div>
        <div className="composer-grid composer-grid--compact">
          <label className="field">
            <span>Parent category</span>
            <select onChange={(event) => setParentId(event.target.value)} value={parentId}>
              <option value="">Top level</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.title}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Description</span>
            <input onChange={(event) => setDescription(event.target.value)} value={description} />
          </label>
        </div>
        <button className="button" type="submit">
          Create category
        </button>
      </form>

      <div className="list-stack">
        {categories.map((category) => (
          <article className="list-item" key={category.id}>
            <strong>{category.title}</strong>
            <p>{category.visibility} | {category.parentId ? `Child of ${category.parentId}` : 'Top level'}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
