import type {
  Category,
  ForumThread,
  Post,
  SessionUser,
  Notification,
  ChatOverview,
  Message,
  BanRecord,
} from './models'

export interface ForumDirectory {
  categories: Category[]
  threads: ForumThread[]
  featuredTags: string[]
  trendingThreads: ForumThread[]
  stats: {
    members: number
    activeThreads: number
    premiumSections: number
    onlineNow: number
  }
}

export interface ThreadPageData {
  thread: ForumThread
  category: Category
  posts: Post[]
  participants: SessionUser[]
  relatedThreads: ForumThread[]
}

export interface ThreadCreateInput {
  categoryId: string
  title: string
  content: string
  tags: string[]
}

export interface PostCreateInput {
  threadId: string
  parentPostId: string | null
  content: string
}

export interface CategoryCreateInput {
  parentId: string | null
  title: string
  description: string
  visibility: Category['visibility']
}

export interface CategoryTreeNode extends Category {
  children: CategoryTreeNode[]
}

export interface MessageCreateInput {
  chatId: string
  content: string
}

export interface BanUserInput {
  targetUserId: string
  reason: string
  durationDays?: number | null
}

export interface MarkNotificationInput {
  notificationId: string
}

export interface MutationResult {
  success: boolean
  message: string
}

export interface NotificationFeed {
  items: Notification[]
  unreadCount: number
}

export interface MessagingWorkspace {
  chats: ChatOverview[]
  activeChatId: string | null
  activeMessages: Message[]
}

export interface ModerationWorkspace {
  flaggedThreads: ForumThread[]
  flaggedPosts: Post[]
  bans: BanRecord[]
  categoryCount: number
}
