import { localHub } from '../data/localHub'
import type { Notification } from '../types/models'
import type { MutationResult, NotificationFeed } from '../types/forum'

export const notificationService = {
  getMine() {
    return localHub.notifications.getList() as Promise<Notification[]>
  },
  getFeed() {
    return localHub.notifications.getFeed() as Promise<NotificationFeed>
  },
  markRead(notificationId: string) {
    return localHub.notifications.markRead(notificationId) as Promise<MutationResult>
  },
  markAllRead() {
    return localHub.notifications.markAllRead() as Promise<MutationResult>
  },
}
