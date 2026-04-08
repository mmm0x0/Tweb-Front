import { Link } from 'react-router-dom'
import { routes } from '../../config/routes'
import { useNotifications } from '../../features/notifications/useNotifications'
import { formatDateTime } from '../../utils/date'
import { Badge } from '../common/Badge'

interface NotificationDropdownProps {
  onOpenItem: (notificationId: string, link: string) => void
}

export function NotificationDropdown({ onOpenItem }: NotificationDropdownProps) {
  const { feed, markAllAsRead } = useNotifications()

  return (
    <div className="dropdown-panel">
      <div className="dropdown-panel__header">
        <div>
          <strong>Notifications</strong>
          <p>{feed.unreadCount} unread</p>
        </div>
        <button className="ghost-link" onClick={() => void markAllAsRead()} type="button">
          Mark all
        </button>
      </div>

      <div className="dropdown-panel__body">
        {feed.items.slice(0, 5).map((item) => (
          <button
            className="dropdown-item"
            key={item.id}
            onClick={() => onOpenItem(item.id, item.link)}
            type="button"
          >
            <div className="inline-list">
              <strong>{item.title}</strong>
              {!item.isRead ? <Badge tone="warning">New</Badge> : null}
            </div>
            <p>{item.body}</p>
            <span>{formatDateTime(item.createdAt)}</span>
          </button>
        ))}
      </div>

      <Link className="dropdown-panel__footer" to={routes.notifications}>
        Open notification center
      </Link>
    </div>
  )
}
