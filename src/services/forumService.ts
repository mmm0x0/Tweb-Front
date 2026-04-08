import { localHub } from '../data/localHub'
import type { ForumOverview, Post } from '../types/models'
import type { ForumDirectory, PostCreateInput, ThreadCreateInput, ThreadPageData } from '../types/forum'

export const forumService = {
  getOverview() {
    return localHub.forum.getOverview() as Promise<ForumOverview>
  },
  getDirectory() {
    return localHub.forum.getDirectory() as Promise<ForumDirectory>
  },
  getThreadBySlug(slug: string) {
    return localHub.forum.getThreadBySlug(slug) as Promise<ThreadPageData>
  },
  createThread(payload: ThreadCreateInput) {
    return localHub.forum.createThread(payload) as Promise<ThreadPageData>
  },
  createPost(threadId: string, payload: Omit<PostCreateInput, 'threadId'>) {
    return localHub.forum.createPost(threadId, payload) as Promise<Post>
  },
}
