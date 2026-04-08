import { localHub } from '../data/localHub'
import type { AdminDashboard, Category, ModerationBoard } from '../types/models'
import type { BanUserInput, CategoryCreateInput, ModerationWorkspace, MutationResult } from '../types/forum'

export const adminService = {
  getDashboard() {
    return localHub.admin.getDashboard() as Promise<AdminDashboard>
  },
  getModerationBoard() {
    return localHub.moderation.getOverview() as Promise<ModerationBoard>
  },
  getModerationWorkspace() {
    return localHub.moderation.getWorkspace() as Promise<ModerationWorkspace>
  },
  resolveThread(threadId: string) {
    return localHub.moderation.resolveThread(threadId) as Promise<MutationResult>
  },
  removePost(postId: string) {
    return localHub.moderation.removePost(postId) as Promise<MutationResult>
  },
  banUser(payload: BanUserInput) {
    return localHub.moderation.banUser(payload) as Promise<MutationResult>
  },
  getCategories() {
    return localHub.admin.getCategories() as Promise<Category[]>
  },
  createCategory(payload: CategoryCreateInput) {
    return localHub.admin.createCategory(payload) as Promise<Category>
  },
}
