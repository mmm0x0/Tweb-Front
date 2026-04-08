export type UserRole = 'member' | 'moderator' | 'admin'
export type AccessTier = 'guest' | 'member' | 'subscriber' | 'moderator' | 'admin'
export type CategoryVisibility = 'public' | 'premium'
export type SubscriptionPlan = 'monthly' | 'quarterly' | 'semiAnnual' | 'annual'
export type SubscriptionStatus = 'active' | 'expired' | 'cancelled'
export type PaymentStatus = 'paid' | 'failed' | 'refunded'
export type NotificationType = 'message' | 'reply' | 'subscription' | 'system'
export type NotificationSeverity = 'info' | 'success' | 'warning' | 'critical'
export type ChatType = 'direct' | 'group'

export interface UserForumStats {
  threadsCount: number
  repliesCount: number
  reputation: number
}

export interface User {
  id: string
  username: string
  displayName: string
  email: string
  password: string
  role: UserRole
  title: string
  bio: string
  joinedAt: string
  avatarTone: string
  isBanned: boolean
  banReason: string | null
  stats: UserForumStats
}

export type SessionUser = Omit<User, 'password'>

export interface Subscription {
  id: string
  userId: string
  plan: SubscriptionPlan
  status: SubscriptionStatus
  startedAt: string
  endsAt: string
  autoRenew: boolean
  loaderAccess: boolean
}

export interface Payment {
  id: string
  userId: string
  subscriptionId: string
  plan: SubscriptionPlan
  amount: number
  currency: string
  status: PaymentStatus
  provider: string
  paidAt: string
}

export interface Category {
  id: string
  parentId: string | null
  slug: string
  title: string
  description: string
  visibility: CategoryVisibility
  accent: string
  sortOrder: number
  threadCount: number
  postCount: number
  lastActivityAt: string
}

export interface ForumThread {
  id: string
  categoryId: string
  slug: string
  title: string
  excerpt: string
  authorId: string
  tags: string[]
  isPinned: boolean
  isLocked: boolean
  previewLocked: boolean
  isFlagged: boolean
  replyCount: number
  viewCount: number
  lastPostAuthorId: string
  lastPostAt: string
  createdAt: string
  updatedAt: string
}

export interface Post {
  id: string
  threadId: string
  authorId: string
  parentPostId: string | null
  content: string
  createdAt: string
  updatedAt: string
  isSolution: boolean
  isFlagged: boolean
}

export interface Notification {
  id: string
  userId: string
  type: NotificationType
  severity: NotificationSeverity
  title: string
  body: string
  link: string
  createdAt: string
  isRead: boolean
}

export interface Chat {
  id: string
  type: ChatType
  name: string
  participantIds: string[]
  lastMessageId: string
}

export interface Message {
  id: string
  chatId: string
  senderId: string
  content: string
  createdAt: string
  readByUserIds: string[]
}

export interface BanRecord {
  id: string
  userId: string
  reason: string
  createdAt: string
  expiresAt: string | null
  createdById: string
}

export interface LoaderPackage {
  id: string
  name: string
  version: string
  channel: 'stable' | 'beta'
  sizeMb: number
  releasedAt: string
  notes: string
}

export interface CategoryThreadPreview extends Category {
  latestThreads: ForumThread[]
}

export interface ForumOverview {
  categories: CategoryThreadPreview[]
  featuredTags: string[]
  trendingThreads: ForumThread[]
  stats: {
    members: number
    activeThreads: number
    premiumSections: number
    onlineNow: number
  }
}

export interface AuthCredentials {
  username: string
  password: string
}

export interface AuthSession {
  token: string
  refreshToken?: string
  expiresAt?: string
  user: SessionUser
  subscription: Subscription | null
}

export interface LoaderAccess {
  allowed: boolean
  expiresAt: string | null
  planLabel: string
  packages: LoaderPackage[]
}

export interface ProfileSummary {
  user: SessionUser
  subscription: Subscription | null
  payments: Payment[]
  recentThreads: ForumThread[]
  recentReplies: Post[]
}

export interface ChatOverview {
  chat: Chat
  participants: SessionUser[]
  messages: Message[]
  unreadCount: number
}

export interface AdminDashboard {
  stats: {
    users: number
    activeSubscriptions: number
    publicThreads: number
    premiumThreads: number
    flaggedPosts: number
  }
  recentUsers: SessionUser[]
  recentPayments: Payment[]
  moderationQueue: ForumThread[]
}

export interface ModerationBoard {
  flaggedThreads: ForumThread[]
  flaggedPosts: Post[]
  bannedUsers: SessionUser[]
}
