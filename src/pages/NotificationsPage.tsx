import { Link } from 'react-router-dom'
import { Badge } from '../components/common/Badge'
import { Panel } from '../components/common/Panel'
import { useNotifications } from '../features/notifications/useNotifications'
import { usePageTitle } from '../hooks/usePageTitle'
import { formatDateTime } from '../utils/date'

export function NotificationsPage() {
  const { items, markAllAsRead, markAsRead } = useNotifications()
  usePageTitle('Notifications')

  return (
    <div className="page-stack">
      <Panel
        actions={
          <button className="button button--ghost" onClick={() => void markAllAsRead()} type="button">
            Mark all as read
          </button>
        }
        eyebrow="Alert center"
        title="System, reply and billing notifications"
      >
        <div className="list-stack">
          {items.map((item) => (
            <article className="notification-row" key={item.id}>
              <div>
                <div className="inline-list">
                  <strong>{item.title}</strong>
                  <Badge
                    tone={
                      item.severity === 'critical'
                        ? 'danger'
                        : item.severity === 'warning'
                          ? 'warning'
                          : 'neutral'
                    }
                  >
                    {item.type}
                  </Badge>
                </div>
                <p>{item.body}</p>
              </div>
              <div className="notification-row__meta">
                <span>{formatDateTime(item.createdAt)}</span>
                {!item.isRead ? (
                  <button
                    className="ghost-link"
                    onClick={() => void markAsRead(item.id)}
                    type="button"
                  >
                    Mark read
                  </button>
                ) : null}
                <Link className="ghost-link" to={item.link}>
                  Open
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Panel>
    </div>
  )
}
