import type { Category, Post } from '../types/models'
import type { CategoryTreeNode } from '../types/forum'

export interface PostTreeNode extends Post {
  children: PostTreeNode[]
}

export function buildCategoryTree(categories: Category[]) {
  const nodes = new Map<string, CategoryTreeNode>()

  categories
    .slice()
    .sort((left, right) => left.sortOrder - right.sortOrder)
    .forEach((category) => {
      nodes.set(category.id, {
        ...category,
        children: [],
      })
    })

  const tree: CategoryTreeNode[] = []

  nodes.forEach((node) => {
    if (node.parentId && nodes.has(node.parentId)) {
      nodes.get(node.parentId)!.children.push(node)
      return
    }

    tree.push(node)
  })

  return tree
}

export function buildPostTree(posts: Post[]) {
  const nodes = new Map<string, PostTreeNode>()
  const tree: PostTreeNode[] = []

  posts.forEach((post) => {
    nodes.set(post.id, {
      ...post,
      children: [],
    })
  })

  posts.forEach((post) => {
    const node = nodes.get(post.id)!

    if (post.parentPostId && nodes.has(post.parentPostId)) {
      nodes.get(post.parentPostId)!.children.push(node)
      return
    }

    tree.push(node)
  })

  return tree
}
