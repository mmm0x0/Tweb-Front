import type {
  AdminDashboard,
  BanRecord,
  ChatOverview,
  ForumOverview,
  LoaderAccess,
  ModerationBoard,
  ProfileSummary,
  SessionUser,
  User,
  Subscription,
  Payment,
  Category,
  ForumThread,
  Post,
  Notification,
  Chat,
  Message,
  LoaderPackage,
} from '../types/models'
import type {
  BanUserInput,
  CategoryCreateInput,
  ForumDirectory,
  MessageCreateInput,
  ModerationWorkspace,
  MutationResult,
  NotificationFeed,
  PostCreateInput,
  ThreadCreateInput,
  ThreadPageData,
} from '../types/forum'
import { hasPremiumAccess, isSubscriptionActive } from '../utils/access'

let users: User[] = [
  { id: 'user-echo', username: 'echo', displayName: 'Echo Lane', email: 'echo@vectorboard.io', password: 'member12345', role: 'member', title: 'Community member', bio: 'Tracks public release notes and onboarding.', joinedAt: '2025-10-03T10:00:00.000Z', avatarTone: '#ff8f5c', isBanned: false, banReason: null, stats: { threadsCount: 2, repliesCount: 8, reputation: 64 } },
  { id: 'user-nova', username: 'nova', displayName: 'Nova Hart', email: 'nova@vectorboard.io', password: 'premium12345', role: 'member', title: 'Subscriber', bio: 'Uses private boards and premium downloads weekly.', joinedAt: '2025-08-16T09:00:00.000Z', avatarTone: '#4fd8c3', isBanned: false, banReason: null, stats: { threadsCount: 9, repliesCount: 27, reputation: 192 } },
  { id: 'user-rhea', username: 'rhea', displayName: 'Rhea Cole', email: 'rhea@vectorboard.io', password: 'mod12345', role: 'moderator', title: 'Forum moderator', bio: 'Keeps support threads clean and actionable.', joinedAt: '2025-04-21T07:30:00.000Z', avatarTone: '#8eb6ff', isBanned: false, banReason: null, stats: { threadsCount: 12, repliesCount: 103, reputation: 410 } },
  { id: 'user-atlas', username: 'atlas', displayName: 'Atlas Reed', email: 'atlas@vectorboard.io', password: 'admin12345', role: 'admin', title: 'Platform administrator', bio: 'Owns billing, access control and system health.', joinedAt: '2025-01-12T08:15:00.000Z', avatarTone: '#f5d76e', isBanned: false, banReason: null, stats: { threadsCount: 4, repliesCount: 33, reputation: 520 } },
]

let subscriptions: Subscription[] = [
  { id: 'sub-echo-001', userId: 'user-echo', plan: 'monthly', status: 'expired', startedAt: '2026-01-01T00:00:00.000Z', endsAt: '2026-03-18T00:00:00.000Z', autoRenew: false, loaderAccess: false },
  { id: 'sub-nova-001', userId: 'user-nova', plan: 'annual', status: 'active', startedAt: '2025-12-20T00:00:00.000Z', endsAt: '2026-04-08T00:00:00.000Z', autoRenew: true, loaderAccess: true },
]

let payments: Payment[] = [
  { id: 'pay-1001', userId: 'user-echo', subscriptionId: 'sub-echo-001', plan: 'monthly', amount: 19, currency: 'USD', status: 'paid', provider: 'VectorPay', paidAt: '2026-02-18T12:11:00.000Z' },
  { id: 'pay-1002', userId: 'user-echo', subscriptionId: 'sub-echo-001', plan: 'monthly', amount: 19, currency: 'USD', status: 'failed', provider: 'VectorPay', paidAt: '2026-03-18T12:11:00.000Z' },
  { id: 'pay-2001', userId: 'user-nova', subscriptionId: 'sub-nova-001', plan: 'annual', amount: 179, currency: 'USD', status: 'paid', provider: 'VectorPay', paidAt: '2025-12-20T15:20:00.000Z' },
]

let categories: Category[] = [
  { id: 'cat-general', parentId: null, slug: 'general-discussion', title: 'General Discussion', description: 'Public space for setup tips, showcase posts and questions.', visibility: 'public', accent: '#7ad1ff', sortOrder: 1, threadCount: 26, postCount: 188, lastActivityAt: '2026-03-31T16:30:00.000Z' },
  { id: 'cat-announcements', parentId: null, slug: 'news-updates', title: 'News & Updates', description: 'Official release notes and maintenance alerts.', visibility: 'public', accent: '#f4be5c', sortOrder: 2, threadCount: 8, postCount: 52, lastActivityAt: '2026-03-31T12:20:00.000Z' },
  { id: 'cat-support', parentId: null, slug: 'support-desk', title: 'Support Desk', description: 'Troubleshooting, compatibility notes and account support.', visibility: 'public', accent: '#a4ff87', sortOrder: 3, threadCount: 13, postCount: 91, lastActivityAt: '2026-03-30T20:05:00.000Z' },
  { id: 'cat-builds', parentId: null, slug: 'premium-build-notes', title: 'Premium Build Notes', description: 'Private build breakdowns and binary changes.', visibility: 'premium', accent: '#ff8f5c', sortOrder: 4, threadCount: 17, postCount: 144, lastActivityAt: '2026-03-31T14:45:00.000Z' },
  { id: 'cat-lab', parentId: 'cat-builds', slug: 'subscriber-lab', title: 'Subscriber Lab', description: 'Private research threads and advanced workflows.', visibility: 'premium', accent: '#dca6ff', sortOrder: 5, threadCount: 11, postCount: 75, lastActivityAt: '2026-03-31T11:00:00.000Z' },
]

let threads: ForumThread[] = [
  { id: 'thread-101', categoryId: 'cat-announcements', slug: 'march-platform-update', title: 'March platform update and stability roadmap', excerpt: 'Release cadence, dashboard refresh and fixes rolling out this week.', authorId: 'user-atlas', tags: ['release', 'roadmap'], isPinned: true, isLocked: false, previewLocked: false, isFlagged: false, replyCount: 12, viewCount: 938, lastPostAuthorId: 'user-rhea', lastPostAt: '2026-03-31T12:20:00.000Z', createdAt: '2026-03-28T12:20:00.000Z', updatedAt: '2026-03-31T12:20:00.000Z' },
  { id: 'thread-102', categoryId: 'cat-general', slug: 'show-your-workspace', title: 'Show your workspace and launcher layout', excerpt: 'A public thread to share setups, scripts and polished dashboards.', authorId: 'user-echo', tags: ['showcase', 'workspace'], isPinned: false, isLocked: false, previewLocked: false, isFlagged: false, replyCount: 19, viewCount: 702, lastPostAuthorId: 'user-nova', lastPostAt: '2026-03-31T16:30:00.000Z', createdAt: '2026-03-25T18:00:00.000Z', updatedAt: '2026-03-31T16:30:00.000Z' },
  { id: 'thread-103', categoryId: 'cat-support', slug: 'driver-conflict-on-first-launch', title: 'Driver conflict on first launch after update', excerpt: 'Collected workarounds and confirmed fixes from moderation.', authorId: 'user-rhea', tags: ['support', 'drivers'], isPinned: false, isLocked: false, previewLocked: false, isFlagged: true, replyCount: 7, viewCount: 311, lastPostAuthorId: 'user-rhea', lastPostAt: '2026-03-30T20:05:00.000Z', createdAt: '2026-03-27T09:35:00.000Z', updatedAt: '2026-03-30T20:05:00.000Z' },
  { id: 'thread-201', categoryId: 'cat-builds', slug: 'private-build-7-3-breakdown', title: 'Private build 7.3 breakdown and loader notes', excerpt: 'Hotfix details, private branch notes and compatibility changes.', authorId: 'user-atlas', tags: ['premium', 'builds', 'loader'], isPinned: true, isLocked: false, previewLocked: false, isFlagged: false, replyCount: 22, viewCount: 1104, lastPostAuthorId: 'user-nova', lastPostAt: '2026-03-31T14:45:00.000Z', createdAt: '2026-03-29T08:00:00.000Z', updatedAt: '2026-03-31T14:45:00.000Z' },
  { id: 'thread-202', categoryId: 'cat-lab', slug: 'advanced-routing-macros', title: 'Advanced routing macros for subscriber automation', excerpt: 'Deep dive into premium workflow templates and guarded distribution.', authorId: 'user-nova', tags: ['premium', 'automation'], isPinned: false, isLocked: false, previewLocked: false, isFlagged: false, replyCount: 14, viewCount: 489, lastPostAuthorId: 'user-atlas', lastPostAt: '2026-03-31T11:00:00.000Z', createdAt: '2026-03-24T17:00:00.000Z', updatedAt: '2026-03-31T11:00:00.000Z' },
]

let posts: Post[] = [
  { id: 'post-1', threadId: 'thread-101', authorId: 'user-atlas', parentPostId: null, content: 'We are shipping a cleaner support flow, new pricing copy and a more resilient moderation queue.', createdAt: '2026-03-28T12:20:00.000Z', updatedAt: '2026-03-28T12:20:00.000Z', isSolution: false, isFlagged: false },
  { id: 'post-2', threadId: 'thread-102', authorId: 'user-echo', parentPostId: null, content: 'Posting my dashboard with split layouts for public boards and quick payment history access.', createdAt: '2026-03-25T18:00:00.000Z', updatedAt: '2026-03-25T18:00:00.000Z', isSolution: false, isFlagged: false },
  { id: 'post-3', threadId: 'thread-102', authorId: 'user-nova', parentPostId: 'post-2', content: 'I also added a widget for expiring subscription alerts.', createdAt: '2026-03-26T08:00:00.000Z', updatedAt: '2026-03-26T08:00:00.000Z', isSolution: false, isFlagged: false },
  { id: 'post-4', threadId: 'thread-103', authorId: 'user-rhea', parentPostId: null, content: 'Confirmed fix: reinstall the latest runtime package and clear the stale cache directory.', createdAt: '2026-03-27T09:35:00.000Z', updatedAt: '2026-03-27T09:35:00.000Z', isSolution: true, isFlagged: true },
  { id: 'post-5', threadId: 'thread-201', authorId: 'user-atlas', parentPostId: null, content: 'Build 7.3 updates protected modules and refreshes the download bundles.', createdAt: '2026-03-29T08:00:00.000Z', updatedAt: '2026-03-29T08:00:00.000Z', isSolution: false, isFlagged: false },
]

let notifications: Notification[] = [
  { id: 'notif-1', userId: 'user-echo', type: 'subscription', severity: 'warning', title: 'Subscription expired', body: 'Renew to restore premium sections and loader downloads instantly.', link: '/pricing', createdAt: '2026-03-18T12:15:00.000Z', isRead: false },
  { id: 'notif-2', userId: 'user-echo', type: 'reply', severity: 'info', title: 'New reply in your workspace thread', body: 'Nova replied with a dashboard tip on your public showcase topic.', link: '/forum', createdAt: '2026-03-26T08:05:00.000Z', isRead: true },
  { id: 'notif-3', userId: 'user-nova', type: 'subscription', severity: 'warning', title: 'Subscription renews soon', body: 'Your annual plan renews soon. Premium access stays active without interruption.', link: '/pricing', createdAt: '2026-03-31T07:30:00.000Z', isRead: false },
  { id: 'notif-4', userId: 'user-nova', type: 'message', severity: 'success', title: 'New message in Subscriber Lounge', body: 'Moderator team posted a follow-up about build 7.3 rollout.', link: '/messages', createdAt: '2026-03-31T10:10:00.000Z', isRead: false },
  { id: 'notif-5', userId: 'user-rhea', type: 'system', severity: 'critical', title: '2 posts waiting moderation', body: 'A flagged support thread and one premium reply need review.', link: '/moderation', createdAt: '2026-03-31T09:00:00.000Z', isRead: false },
]

let chats: Chat[] = [
  { id: 'chat-direct-1', type: 'direct', name: 'Echo / Nova', participantIds: ['user-echo', 'user-nova'], lastMessageId: 'msg-3' },
  { id: 'chat-group-1', type: 'group', name: 'Subscriber Lounge', participantIds: ['user-nova', 'user-rhea', 'user-atlas'], lastMessageId: 'msg-6' },
]

let messages: Message[] = [
  { id: 'msg-1', chatId: 'chat-direct-1', senderId: 'user-echo', content: 'Did your loader access refresh immediately after checkout?', createdAt: '2026-03-30T15:10:00.000Z', readByUserIds: ['user-echo', 'user-nova'] },
  { id: 'msg-2', chatId: 'chat-direct-1', senderId: 'user-nova', content: 'Yes. Premium boards and downloads unlocked in the same session.', createdAt: '2026-03-30T15:12:00.000Z', readByUserIds: ['user-echo', 'user-nova'] },
  { id: 'msg-3', chatId: 'chat-direct-1', senderId: 'user-echo', content: 'Perfect. I am wiring that access flow into the forum shell now.', createdAt: '2026-03-30T15:15:00.000Z', readByUserIds: ['user-echo'] },
  { id: 'msg-4', chatId: 'chat-group-1', senderId: 'user-rhea', content: 'Flagged one support post and one premium reply for manual review.', createdAt: '2026-03-31T08:20:00.000Z', readByUserIds: ['user-rhea', 'user-atlas'] },
  { id: 'msg-5', chatId: 'chat-group-1', senderId: 'user-atlas', content: 'Build 7.3 bundle is live. Loader package metadata is refreshed.', createdAt: '2026-03-31T09:55:00.000Z', readByUserIds: ['user-atlas'] },
  { id: 'msg-6', chatId: 'chat-group-1', senderId: 'user-nova', content: 'Confirmed. Premium download page shows the new stable and beta packages.', createdAt: '2026-03-31T10:10:00.000Z', readByUserIds: ['user-nova'] },
]

let bans: BanRecord[] = []

const loaderPackages: LoaderPackage[] = [
  { id: 'loader-stable', name: 'Vector Loader', version: '7.3.1', channel: 'stable', sizeMb: 128, releasedAt: '2026-03-31T09:45:00.000Z', notes: 'Primary production package with updated startup checks.' },
  { id: 'loader-beta', name: 'Vector Loader Beta', version: '7.4.0-beta2', channel: 'beta', sizeMb: 131, releasedAt: '2026-03-29T19:20:00.000Z', notes: 'Preview build for subscribers who want early test access.' },
]

function clone<T>(value: T): T {
  return structuredClone(value)
}

function sanitizeUser(user: User): SessionUser {
  const { password, ...safeUser } = user
  void password
  return clone(safeUser)
}

function findThreadById(threadId: string) {
  return threads.find((thread) => thread.id === threadId)
}

function findCategoryById(categoryId: string) {
  return categories.find((category) => category.id === categoryId)
}

function getUserById(userId: string) {
  return users.find((user) => user.id === userId)
}

function addNotification(
  userId: string,
  payload: Omit<Notification, 'id' | 'userId' | 'createdAt' | 'isRead'>,
) {
  notifications.unshift({
    id: `notif-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    userId,
    createdAt: new Date().toISOString(),
    isRead: false,
    ...payload,
  })
}

function premiumAllowed(userId?: string | null) {
  if (!userId) {
    return false
  }

  const user = getSafeUserById(userId)
  const subscription = getSubscriptionByUserId(userId)
  return hasPremiumAccess(user, subscription)
}

function createUniqueSlug(source: string, existingSlugs: string[]) {
  const baseSlug = source
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'untitled'

  if (!existingSlugs.includes(baseSlug)) {
    return baseSlug
  }

  let attempt = 2
  while (existingSlugs.includes(`${baseSlug}-${attempt}`)) {
    attempt += 1
  }

  return `${baseSlug}-${attempt}`
}

function canAccessCategory(category: Category, userId?: string | null) {
  return category.visibility === 'public' || premiumAllowed(userId)
}

function canAccessThread(thread: ForumThread, userId?: string | null) {
  const category = findCategoryById(thread.categoryId)
  return category ? canAccessCategory(category, userId) : false
}

function updateCategoryStats(categoryId: string) {
  const category = findCategoryById(categoryId)
  if (!category) {
    return
  }

  const relatedThreads = threads.filter((thread) => thread.categoryId === categoryId)
  const relatedPosts = posts.filter((post) => relatedThreads.some((thread) => thread.id === post.threadId))

  category.threadCount = relatedThreads.length
  category.postCount = relatedPosts.length
  category.lastActivityAt =
    relatedThreads.sort((left, right) => new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime())[0]
      ?.updatedAt ?? category.lastActivityAt
}

function updateThreadStats(threadId: string) {
  const thread = findThreadById(threadId)
  if (!thread) {
    return
  }

  const threadPosts = posts
    .filter((post) => post.threadId === threadId)
    .sort((left, right) => new Date(left.createdAt).getTime() - new Date(right.createdAt).getTime())

  const lastPost = threadPosts.at(-1)
  thread.replyCount = Math.max(threadPosts.length - 1, 0)
  thread.lastPostAuthorId = lastPost?.authorId ?? thread.authorId
  thread.lastPostAt = lastPost?.createdAt ?? thread.createdAt
  thread.updatedAt = thread.lastPostAt
  updateCategoryStats(thread.categoryId)
}

function maskPremiumThread(thread: ForumThread): ForumThread {
  return { ...thread, excerpt: 'Unlock this discussion with an active subscription to view the full thread.', previewLocked: true }
}

export function listStarterAccounts() {
  return users.map((user) => ({ username: user.username, password: user.password, role: user.role, label: `${user.displayName} (${user.role})` }))
}

export function findUserByCredentials(username: string, password: string) {
  const normalized = username.trim().toLowerCase()
  return users.find((user) => (user.username.toLowerCase() === normalized || user.email.toLowerCase() === normalized) && user.password === password)
}

export function getSafeUserById(userId: string) {
  const user = getUserById(userId)
  return user ? sanitizeUser(user) : null
}

export function getSubscriptionByUserId(userId: string) {
  const subscription = subscriptions.find((item) => item.userId === userId)
  return subscription ? clone(subscription) : null
}

export function canUserAccessCategory(userId: string | null, categoryId: string) {
  const category = findCategoryById(categoryId)
  return category ? canAccessCategory(category, userId) : false
}

export function canUserAccessThread(userId: string | null, threadId: string) {
  const thread = findThreadById(threadId)
  return thread ? canAccessThread(thread, userId) : false
}

export function isChatParticipant(userId: string, chatId: string) {
  return chats.some((chat) => chat.id === chatId && chat.participantIds.includes(userId))
}

export function getPaymentsByUserId(userId: string) {
  return clone(payments.filter((item) => item.userId === userId).sort((a, b) => new Date(b.paidAt).getTime() - new Date(a.paidAt).getTime()))
}

export function buildForumOverview(userId?: string | null): ForumOverview {
  const canAccessPremium = premiumAllowed(userId)

  const categoryPreviews = categories.map((category) => ({
    ...clone(category),
    latestThreads: threads
      .filter((thread) => thread.categoryId === category.id)
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, 3)
      .map((thread) => (category.visibility === 'premium' && !canAccessPremium ? maskPremiumThread(thread) : clone(thread))),
  }))

  return {
    categories: categoryPreviews,
    featuredTags: Array.from(new Set(threads.flatMap((thread) => thread.tags))).slice(0, 8),
    trendingThreads: threads.slice().sort((a, b) => b.viewCount - a.viewCount).slice(0, 4).map((thread) => {
      const category = categories.find((item) => item.id === thread.categoryId)
      return category?.visibility === 'premium' && !canAccessPremium ? maskPremiumThread(thread) : clone(thread)
    }),
    stats: { members: users.length * 143, activeThreads: threads.length, premiumSections: categories.filter((item) => item.visibility === 'premium').length, onlineNow: 38 },
  }
}

export function getNotificationsByUserId(userId: string) {
  return clone(notifications.filter((item) => item.userId === userId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()))
}

export function getChatOverviewByUserId(userId: string): ChatOverview[] {
  return chats.filter((chat) => chat.participantIds.includes(userId)).map((chat) => ({
    chat: clone(chat),
    participants: chat.participantIds.map((id) => getSafeUserById(id)).filter((item): item is SessionUser => item !== null),
    messages: clone(messages.filter((message) => message.chatId === chat.id).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())),
    unreadCount: messages.filter((message) => message.chatId === chat.id && message.senderId !== userId && !message.readByUserIds.includes(userId)).length,
  }))
}

export function getLoaderAccessByUserId(userId: string): LoaderAccess {
  const user = getSafeUserById(userId)
  const subscription = getSubscriptionByUserId(userId)
  const allowed = hasPremiumAccess(user, subscription)
  return { allowed, expiresAt: subscription?.endsAt ?? null, planLabel: subscription ? `${subscription.plan} plan` : 'Moderator access', packages: allowed ? clone(loaderPackages) : [] }
}

export function getProfileSummary(userId: string): ProfileSummary {
  const user = getSafeUserById(userId)
  if (!user) throw new Error('User not found.')
  return {
    user,
    subscription: getSubscriptionByUserId(userId),
    payments: getPaymentsByUserId(userId),
    recentThreads: clone(threads.filter((thread) => thread.authorId === userId).slice(0, 5)),
    recentReplies: clone(posts.filter((post) => post.authorId === userId).slice(0, 5)),
  }
}

export function getAdminDashboard(): AdminDashboard {
  return {
    stats: {
      users: users.length,
      activeSubscriptions: subscriptions.filter((item) => isSubscriptionActive(item)).length,
      publicThreads: threads.filter((thread) => categories.find((item) => item.id === thread.categoryId)?.visibility === 'public').length,
      premiumThreads: threads.filter((thread) => categories.find((item) => item.id === thread.categoryId)?.visibility === 'premium').length,
      flaggedPosts: posts.filter((post) => post.isFlagged).length,
    },
    recentUsers: users.slice().sort((a, b) => new Date(b.joinedAt).getTime() - new Date(a.joinedAt).getTime()).map(sanitizeUser),
    recentPayments: clone(payments).sort((a, b) => new Date(b.paidAt).getTime() - new Date(a.paidAt).getTime()),
    moderationQueue: clone(threads.filter((thread) => thread.isFlagged)),
  }
}

export function getModerationBoard(): ModerationBoard {
  return {
    flaggedThreads: clone(threads.filter((thread) => thread.isFlagged)),
    flaggedPosts: clone(posts.filter((post) => post.isFlagged)),
    bannedUsers: users.filter((user) => user.isBanned).map(sanitizeUser),
  }
}

export function getPlanCatalog() {
  return [
    { id: 'monthly', title: '1 month', price: '$19', description: 'Quick access for launch testing and short-term evaluation.' },
    { id: 'quarterly', title: '3 months', price: '$49', description: 'Balanced plan for active members who need private boards every week.' },
    { id: 'semiAnnual', title: '6 months', price: '$89', description: 'Lower monthly cost with longer premium continuity.' },
    { id: 'annual', title: '12 months', price: '$179', description: 'Best value with uninterrupted private access and loader downloads.' },
  ]
}

export function activateSubscription(
  userId: string,
  plan: Subscription['plan'],
): Subscription {
  const planDurations: Record<Subscription['plan'], number> = {
    monthly: 30,
    quarterly: 90,
    semiAnnual: 180,
    annual: 365,
  }

  const planPrices: Record<Subscription['plan'], number> = {
    monthly: 19,
    quarterly: 49,
    semiAnnual: 89,
    annual: 179,
  }

  const now = new Date()
  const existing = subscriptions.find((item) => item.userId === userId)
  const endsAt = new Date(now.getTime() + planDurations[plan] * 86400000).toISOString()

  if (existing) {
    existing.plan = plan
    existing.status = 'active'
    existing.startedAt = now.toISOString()
    existing.endsAt = endsAt
    existing.autoRenew = true
    existing.loaderAccess = true
  } else {
    subscriptions.push({
      id: `sub-${Date.now()}`,
      userId,
      plan,
      status: 'active',
      startedAt: now.toISOString(),
      endsAt,
      autoRenew: true,
      loaderAccess: true,
    })
  }

  const subscription = subscriptions.find((item) => item.userId === userId)!
  payments.unshift({
    id: `pay-${Date.now()}`,
    userId,
    subscriptionId: subscription.id,
    plan,
    amount: planPrices[plan],
    currency: 'USD',
    status: 'paid',
    provider: 'VectorPay',
    paidAt: now.toISOString(),
  })

  addNotification(userId, {
    type: 'subscription',
    severity: 'success',
    title: 'Subscription activated',
    body: `Your ${plan} plan is now active and premium access unlocked immediately.`,
    link: '/premium',
  })

  return clone(subscription)
}

export function buildForumDirectory(userId?: string | null): ForumDirectory {
  const canAccessPremium = premiumAllowed(userId)

  return {
    categories: clone(categories).sort((left, right) => left.sortOrder - right.sortOrder),
    threads: threads
      .slice()
      .sort((left, right) => {
        if (left.isPinned !== right.isPinned) {
          return left.isPinned ? -1 : 1
        }

        return new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime()
      })
      .map((thread) => {
        const category = findCategoryById(thread.categoryId)
        return category?.visibility === 'premium' && !canAccessPremium ? maskPremiumThread(thread) : clone(thread)
      }),
    featuredTags: Array.from(new Set(threads.flatMap((thread) => thread.tags))).slice(0, 12),
    trendingThreads: threads.slice().sort((left, right) => right.viewCount - left.viewCount).slice(0, 4).map((thread) => {
      const category = findCategoryById(thread.categoryId)
      return category?.visibility === 'premium' && !canAccessPremium ? maskPremiumThread(thread) : clone(thread)
    }),
    stats: {
      members: users.length * 143,
      activeThreads: threads.length,
      premiumSections: categories.filter((category) => category.visibility === 'premium').length,
      onlineNow: 38,
    },
  }
}

export function getThreadPageBySlug(slug: string, userId?: string | null): ThreadPageData {
  const thread = threads.find((item) => item.slug === slug)
  if (!thread) {
    throw new Error('Thread not found.')
  }

  const category = findCategoryById(thread.categoryId)
  if (!category) {
    throw new Error('Category not found.')
  }

  const locked = category.visibility === 'premium' && !premiumAllowed(userId)
  const threadPosts = locked ? [] : posts.filter((post) => post.threadId === thread.id)
  const participantIds = Array.from(new Set([thread.authorId, ...threadPosts.map((post) => post.authorId)]))

  return {
    thread: locked ? maskPremiumThread(thread) : clone(thread),
    category: clone(category),
    posts: clone(threadPosts),
    participants: participantIds
      .map((participantId) => getSafeUserById(participantId))
      .filter((participant): participant is SessionUser => participant !== null),
    relatedThreads: threads
      .filter((item) => item.categoryId === category.id && item.id !== thread.id)
      .slice(0, 4)
      .map((item) => (locked ? maskPremiumThread(item) : clone(item))),
  }
}

export function createThread(userId: string, input: ThreadCreateInput) {
  const author = getUserById(userId)
  const category = findCategoryById(input.categoryId)
  if (!author || !category) {
    throw new Error('Unable to create thread.')
  }

  if (!input.title.trim() || !input.content.trim()) {
    throw new Error('Thread title and content are required.')
  }

  if (!canAccessCategory(category, userId)) {
    throw new Error('Premium access is required for this category.')
  }

  const now = new Date().toISOString()
  const slug = createUniqueSlug(
    input.title,
    threads.map((thread) => thread.slug),
  )

  const threadId = `thread-${Date.now()}`
  const rootPostId = `post-${Date.now()}`

  threads.unshift({
    id: threadId,
    categoryId: category.id,
    slug,
    title: input.title,
    excerpt: input.content.slice(0, 150),
    authorId: userId,
    tags: input.tags,
    isPinned: false,
    isLocked: false,
    previewLocked: false,
    isFlagged: false,
    replyCount: 0,
    viewCount: 1,
    lastPostAuthorId: userId,
    lastPostAt: now,
    createdAt: now,
    updatedAt: now,
  })

  posts.push({
    id: rootPostId,
    threadId,
    authorId: userId,
    parentPostId: null,
    content: input.content,
    createdAt: now,
    updatedAt: now,
    isSolution: false,
    isFlagged: false,
  })

  author.stats.threadsCount += 1
  author.stats.reputation += 4
  updateThreadStats(threadId)

  return getThreadPageBySlug(slug, userId)
}

export function createPost(userId: string, input: PostCreateInput) {
  const author = getUserById(userId)
  const thread = findThreadById(input.threadId)
  if (!author || !thread) {
    throw new Error('Unable to publish reply.')
  }

  if (!input.content.trim()) {
    throw new Error('Reply content is required.')
  }

  if (!canAccessThread(thread, userId)) {
    throw new Error('Premium access is required for this thread.')
  }

  if (thread.isLocked) {
    throw new Error('Thread is locked.')
  }

  if (input.parentPostId) {
    const parentPost = posts.find((post) => post.id === input.parentPostId)
    if (!parentPost || parentPost.threadId !== thread.id) {
      throw new Error('Parent reply is invalid.')
    }
  }

  const now = new Date().toISOString()
  const nextPost: Post = {
    id: `post-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    threadId: input.threadId,
    authorId: userId,
    parentPostId: input.parentPostId,
    content: input.content,
    createdAt: now,
    updatedAt: now,
    isSolution: false,
    isFlagged: false,
  }

  posts.push(nextPost)
  author.stats.repliesCount += 1
  author.stats.reputation += 2
  updateThreadStats(thread.id)

  const parentPost = input.parentPostId ? posts.find((post) => post.id === input.parentPostId) : null
  const targetUserId = parentPost?.authorId ?? thread.authorId
  if (targetUserId !== userId) {
    addNotification(targetUserId, {
      type: 'reply',
      severity: 'info',
      title: 'New reply in one of your threads',
      body: `${author.displayName} replied to "${thread.title}".`,
      link: `/forum/threads/${thread.slug}`,
    })
  }

  return clone(nextPost)
}

export function getNotificationFeed(userId: string): NotificationFeed {
  const items = notifications
    .filter((item) => item.userId === userId)
    .sort((left, right) => new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime())

  return {
    items: clone(items),
    unreadCount: items.filter((item) => !item.isRead).length,
  }
}

export function markNotificationRead(userId: string, notificationId: string): MutationResult {
  const item = notifications.find((notification) => notification.userId === userId && notification.id === notificationId)
  if (item) {
    item.isRead = true
  }

  return { success: true, message: 'Notification marked as read.' }
}

export function markAllNotificationsRead(userId: string): MutationResult {
  notifications = notifications.map((notification) =>
    notification.userId === userId ? { ...notification, isRead: true } : notification,
  )

  return { success: true, message: 'All notifications marked as read.' }
}

export function sendChatMessage(userId: string, input: MessageCreateInput) {
  const chat = chats.find((item) => item.id === input.chatId)
  const sender = getUserById(userId)
  if (!chat || !sender) {
    throw new Error('Unable to send message.')
  }

  if (!chat.participantIds.includes(userId)) {
    throw new Error('You do not have access to this chat.')
  }

  if (!input.content.trim()) {
    throw new Error('Message content is required.')
  }

  const nextMessage: Message = {
    id: `msg-${Date.now()}`,
    chatId: input.chatId,
    senderId: userId,
    content: input.content,
    createdAt: new Date().toISOString(),
    readByUserIds: [userId],
  }

  messages.push(nextMessage)
  chat.lastMessageId = nextMessage.id

  chat.participantIds.filter((participantId) => participantId !== userId).forEach((participantId) => {
    addNotification(participantId, {
      type: 'message',
      severity: 'success',
      title: `New message from ${sender.displayName}`,
      body: input.content.slice(0, 96),
      link: '/messages',
    })
  })

  return clone(nextMessage)
}

export function markChatAsRead(userId: string, chatId: string): MutationResult {
  if (!isChatParticipant(userId, chatId)) {
    return {
      success: false,
      message: 'Chat access denied.',
    }
  }

  messages.forEach((message) => {
    if (message.chatId === chatId && !message.readByUserIds.includes(userId)) {
      message.readByUserIds.push(userId)
    }
  })

  return {
    success: true,
    message: 'Chat marked as read.',
  }
}

export function getModerationWorkspace(): ModerationWorkspace {
  return {
    flaggedThreads: clone(threads.filter((thread) => thread.isFlagged)),
    flaggedPosts: clone(posts.filter((post) => post.isFlagged)),
    bans: clone(bans),
    categoryCount: categories.length,
  }
}

export function resolveThreadFlag(threadId: string): MutationResult {
  const thread = findThreadById(threadId)
  if (thread) {
    thread.isFlagged = false
  }

  return {
    success: true,
    message: 'Thread removed from moderation queue.',
  }
}

export function removeFlaggedPost(postId: string): MutationResult {
  const post = posts.find((item) => item.id === postId)
  if (!post) {
    return { success: false, message: 'Post not found.' }
  }

  if (post.parentPostId === null) {
    const thread = findThreadById(post.threadId)
    posts = posts.filter((item) => item.threadId !== post.threadId)
    threads = threads.filter((thread) => thread.id !== post.threadId)
    if (thread) {
      updateCategoryStats(thread.categoryId)
    }

    return {
      success: true,
      message: 'Root post removed and thread archived from the forum.',
    }
  }

  posts = posts.filter((item) => item.id !== postId)
  updateThreadStats(post.threadId)

  return {
    success: true,
    message: 'Post removed successfully.',
  }
}

export function banUser(actorId: string, input: BanUserInput): MutationResult {
  const target = getUserById(input.targetUserId)
  if (!target) {
    return { success: false, message: 'User not found.' }
  }

  target.isBanned = true
  target.banReason = input.reason
  bans.unshift({
    id: `ban-${Date.now()}`,
    userId: target.id,
    reason: input.reason,
    createdAt: new Date().toISOString(),
    expiresAt: input.durationDays ? new Date(Date.now() + input.durationDays * 86400000).toISOString() : null,
    createdById: actorId,
  })

  addNotification(target.id, {
    type: 'system',
    severity: 'critical',
    title: 'Account moderated',
    body: `Your account was restricted. Reason: ${input.reason}`,
    link: '/profile',
  })

  return {
    success: true,
    message: `${target.displayName} was banned.`,
  }
}

export function getAdminCategories() {
  return clone(categories).sort((left, right) => left.sortOrder - right.sortOrder)
}

export function createCategory(input: CategoryCreateInput) {
  const nextCategory: Category = {
    id: `cat-${Date.now()}`,
    parentId: input.parentId,
    slug: createUniqueSlug(
      input.title,
      categories.map((category) => category.slug),
    ),
    title: input.title,
    description: input.description,
    visibility: input.visibility,
    accent: input.visibility === 'premium' ? '#ff9d72' : '#72b8ff',
    sortOrder: Math.max(0, ...categories.map((category) => category.sortOrder)) + 1,
    threadCount: 0,
    postCount: 0,
    lastActivityAt: new Date().toISOString(),
  }

  categories.push(nextCategory)
  return clone(nextCategory)
}

