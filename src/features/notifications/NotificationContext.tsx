import {
  createContext,
  startTransition,
  useContext,
  useEffect,
  useEffectEvent,
  useState,
  type PropsWithChildren,
} from 'react'
import type { Notification } from '../../types/models'
import type { NotificationFeed } from '../../types/forum'
import { notificationService } from '../../services/notificationService'
import { useAuth } from '../auth/useAuth'

interface NotificationContextValue {
  items: Notification[]
  feed: NotificationFeed
  unreadCount: number
  markAllAsRead: () => Promise<void>
  markAsRead: (notificationId: string) => Promise<void>
  refresh: () => Promise<void>
}

const NotificationContext = createContext<NotificationContextValue | undefined>(undefined)

export function NotificationProvider({ children }: PropsWithChildren) {
  const { session } = useAuth()
  const [feed, setFeed] = useState<NotificationFeed>({
    items: [],
    unreadCount: 0,
  })

  const refresh = useEffectEvent(async () => {
    if (!session) {
      setFeed({
        items: [],
        unreadCount: 0,
      })
      return
    }

    const nextFeed = await notificationService.getFeed()
    startTransition(() => {
      setFeed(nextFeed)
    })
  })

  useEffect(() => {
    void refresh()
  }, [session?.user.id])

  async function markAsRead(notificationId: string) {
    await notificationService.markRead(notificationId)
    await refresh()
  }

  async function markAllAsRead() {
    await notificationService.markAllRead()
    await refresh()
  }

  return (
    <NotificationContext.Provider
      value={{
        items: feed.items,
        feed,
        unreadCount: feed.unreadCount,
        markAllAsRead,
        markAsRead,
        refresh,
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotificationContext() {
  const context = useContext(NotificationContext)

  if (!context) {
    throw new Error('useNotificationContext must be used within NotificationProvider')
  }

  return context
}
