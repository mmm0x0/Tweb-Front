import type { AdminDashboard, AuthCredentials, AuthSession, Category, ChatOverview, ForumOverview, LoaderAccess, ModerationBoard, Notification, Payment, ProfileSummary, Subscription } from '../types/models'
import type { BanUserInput, CategoryCreateInput, ForumDirectory, MessageCreateInput, ModerationWorkspace, MutationResult, NotificationFeed, PostCreateInput, ThreadCreateInput, ThreadPageData } from '../types/forum'
import { getStoredToken } from '../utils/storage'
import { hasPremiumAccess, hasRole } from '../utils/access'
import { LocalDataError } from './localError'
import * as store from '../local/workspaceStore'

const SESSION_PREFIX = 'session-'

function delay(ms = 140) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

function getCurrentUserId() {
  const token = getStoredToken()

  if (!token?.startsWith(SESSION_PREFIX)) {
    return null
  }

  return token.replace(SESSION_PREFIX, '')
}

function requireSignedIn(userId: string | null): asserts userId is string {
  if (!userId) {
    throw new LocalDataError(401, 'Sign in required.')
  }
}

function requirePremium(userId: string | null): asserts userId is string {
  requireSignedIn(userId)
  const user = store.getSafeUserById(userId)
  const subscription = store.getSubscriptionByUserId(userId)

  if (!hasPremiumAccess(user, subscription)) {
    throw new LocalDataError(403, 'Active subscription required.')
  }
}

function requireRole(userId: string | null, roles: Array<'moderator' | 'admin'>): asserts userId is string {
  requireSignedIn(userId)
  const user = store.getSafeUserById(userId)

  if (!hasRole(user, roles)) {
    throw new LocalDataError(403, 'Insufficient permissions.')
  }
}

function requireActiveAccount(userId: string | null): asserts userId is string {
  requireSignedIn(userId)
  const user = store.getSafeUserById(userId)

  if (user?.isBanned) {
    throw new LocalDataError(403, 'This account is currently restricted.')
  }
}

function createSession(userId: string, subscription: Subscription | null): AuthSession {
  return {
    token: `${SESSION_PREFIX}${userId}`,
    refreshToken: `refresh-${userId}`,
    expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 8).toISOString(),
    user: store.getSafeUserById(userId)!,
    subscription,
  }
}

export const localHub = {
  auth: {
    async login(credentials: AuthCredentials) {
      await delay()
      const user = store.findUserByCredentials(credentials.username, credentials.password)

      if (!user) {
        throw new LocalDataError(401, 'Invalid credentials.')
      }

      if (user.isBanned) {
        throw new LocalDataError(403, `Account restricted. Reason: ${user.banReason ?? 'moderation action'}.`)
      }

      return createSession(user.id, store.getSubscriptionByUserId(user.id))
    },
    async logout() {
      await delay()
      return { success: true }
    },
    async restoreSession() {
      await delay()
      const userId = getCurrentUserId()
      requireSignedIn(userId)
      return createSession(userId, store.getSubscriptionByUserId(userId))
    },
    async getQuickAccessProfiles() {
      await delay()
      return store.listStarterAccounts()
    },
  },
  forum: {
    async getOverview() {
      await delay()
      return store.buildForumOverview(getCurrentUserId()) as ForumOverview
    },
    async getDirectory() {
      await delay()
      return store.buildForumDirectory(getCurrentUserId()) as ForumDirectory
    },
    async getThreadBySlug(slug: string) {
      await delay()
      return store.getThreadPageBySlug(slug, getCurrentUserId()) as ThreadPageData
    },
    async createThread(payload: ThreadCreateInput) {
      await delay()
      const userId = getCurrentUserId()
      requireActiveAccount(userId)

      if (!store.canUserAccessCategory(userId, payload.categoryId)) {
        throw new LocalDataError(403, 'Premium access required for this category.')
      }

      return store.createThread(userId, payload) as ThreadPageData
    },
    async createPost(threadId: string, payload: Omit<PostCreateInput, 'threadId'>) {
      await delay()
      const userId = getCurrentUserId()
      requireActiveAccount(userId)

      if (!store.canUserAccessThread(userId, threadId)) {
        throw new LocalDataError(403, 'Premium access required for this thread.')
      }

      return store.createPost(userId, {
        ...payload,
        threadId,
      })
    },
  },
  profile: {
    async getMine() {
      await delay()
      const userId = getCurrentUserId()
      requireSignedIn(userId)
      return store.getProfileSummary(userId) as ProfileSummary
    },
  },
  subscriptions: {
    async getCurrent() {
      await delay()
      const userId = getCurrentUserId()
      requireSignedIn(userId)
      return store.getSubscriptionByUserId(userId) as Subscription | null
    },
    async getPayments() {
      await delay()
      const userId = getCurrentUserId()
      requireSignedIn(userId)
      return store.getPaymentsByUserId(userId) as Payment[]
    },
    async getPlans() {
      await delay()
      return store.getPlanCatalog()
    },
    async getLoaderAccess() {
      await delay()
      const userId = getCurrentUserId()
      requirePremium(userId)
      return store.getLoaderAccessByUserId(userId) as LoaderAccess
    },
    async activatePlan(plan: Subscription['plan']) {
      await delay()
      const userId = getCurrentUserId()
      requireActiveAccount(userId)
      const subscription = store.activateSubscription(userId, plan)
      return createSession(userId, subscription)
    },
  },
  notifications: {
    async getList() {
      await delay()
      const userId = getCurrentUserId()
      requireSignedIn(userId)
      return store.getNotificationsByUserId(userId) as Notification[]
    },
    async getFeed() {
      await delay()
      const userId = getCurrentUserId()
      requireSignedIn(userId)
      return store.getNotificationFeed(userId) as NotificationFeed
    },
    async markRead(notificationId: string) {
      await delay()
      const userId = getCurrentUserId()
      requireSignedIn(userId)
      return store.markNotificationRead(userId, notificationId) as MutationResult
    },
    async markAllRead() {
      await delay()
      const userId = getCurrentUserId()
      requireSignedIn(userId)
      return store.markAllNotificationsRead(userId) as MutationResult
    },
  },
  messages: {
    async getChats() {
      await delay()
      const userId = getCurrentUserId()
      requireSignedIn(userId)
      return store.getChatOverviewByUserId(userId) as ChatOverview[]
    },
    async send(chatId: string, payload: Omit<MessageCreateInput, 'chatId'>) {
      await delay()
      const userId = getCurrentUserId()
      requireActiveAccount(userId)

      if (!store.isChatParticipant(userId, chatId)) {
        throw new LocalDataError(403, 'Chat access denied.')
      }

      return store.sendChatMessage(userId, {
        ...payload,
        chatId,
      })
    },
    async markRead(chatId: string) {
      await delay()
      const userId = getCurrentUserId()
      requireSignedIn(userId)

      if (!store.isChatParticipant(userId, chatId)) {
        throw new LocalDataError(403, 'Chat access denied.')
      }

      return store.markChatAsRead(userId, chatId) as MutationResult
    },
  },
  moderation: {
    async getOverview() {
      await delay()
      const userId = getCurrentUserId()
      requireRole(userId, ['moderator', 'admin'])
      return store.getModerationBoard() as ModerationBoard
    },
    async getWorkspace() {
      await delay()
      const userId = getCurrentUserId()
      requireRole(userId, ['moderator', 'admin'])
      return store.getModerationWorkspace() as ModerationWorkspace
    },
    async resolveThread(threadId: string) {
      await delay()
      const userId = getCurrentUserId()
      requireRole(userId, ['moderator', 'admin'])
      return store.resolveThreadFlag(threadId) as MutationResult
    },
    async removePost(postId: string) {
      await delay()
      const userId = getCurrentUserId()
      requireRole(userId, ['moderator', 'admin'])
      return store.removeFlaggedPost(postId) as MutationResult
    },
    async banUser(payload: BanUserInput) {
      await delay()
      const userId = getCurrentUserId()
      requireRole(userId, ['moderator', 'admin'])
      return store.banUser(userId, payload) as MutationResult
    },
  },
  admin: {
    async getDashboard() {
      await delay()
      const userId = getCurrentUserId()
      requireRole(userId, ['admin'])
      return store.getAdminDashboard() as AdminDashboard
    },
    async getCategories() {
      await delay()
      const userId = getCurrentUserId()
      requireRole(userId, ['admin'])
      return store.getAdminCategories() as Category[]
    },
    async createCategory(payload: CategoryCreateInput) {
      await delay()
      const userId = getCurrentUserId()
      requireRole(userId, ['admin'])
      return store.createCategory(payload) as Category
    },
  },
}
