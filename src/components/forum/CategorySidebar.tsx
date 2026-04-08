import { Badge } from '../common/Badge'
import type { Category } from '../../types/models'
import type { CategoryTreeNode } from '../../types/forum'

interface CategorySidebarProps {
  activeCategoryId: string | null
  tree: CategoryTreeNode[]
  onSelectCategory: (categoryId: string | null) => void
}

interface CategoryNodeProps {
  activeCategoryId: string | null
  node: CategoryTreeNode
  onSelectCategory: (categoryId: string | null) => void
}

function CategoryNode({ activeCategoryId, node, onSelectCategory }: CategoryNodeProps) {
  const isActive = activeCategoryId === node.id

  return (
    <div className="category-nav__node">
      <button
        className={`category-nav__button${isActive ? ' category-nav__button--active' : ''}`}
        onClick={() => onSelectCategory(node.id)}
        type="button"
      >
        <span>{node.title}</span>
        <Badge tone={node.visibility === 'premium' ? 'warning' : 'neutral'}>{node.threadCount}</Badge>
      </button>
      {node.children.length > 0 ? (
        <div className="category-nav__children">
          {node.children.map((child) => (
            <CategoryNode
              activeCategoryId={activeCategoryId}
              key={child.id}
              node={child}
              onSelectCategory={onSelectCategory}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}

export function CategorySidebar({
  activeCategoryId,
  tree,
  onSelectCategory,
}: CategorySidebarProps) {
  return (
    <aside className="category-nav">
      <button
        className={`category-nav__button${activeCategoryId === null ? ' category-nav__button--active' : ''}`}
        onClick={() => onSelectCategory(null)}
        type="button"
      >
        <span>All threads</span>
        <Badge>Browse</Badge>
      </button>

      {tree.map((node) => (
        <CategoryNode
          activeCategoryId={activeCategoryId}
          key={node.id}
          node={node}
          onSelectCategory={onSelectCategory}
        />
      ))}
    </aside>
  )
}

export function resolveCategorySelection(
  categories: Category[],
  activeCategoryId: string | null,
) {
  if (!activeCategoryId) {
    return null
  }

  return categories.find((category) => category.id === activeCategoryId) ?? null
}
