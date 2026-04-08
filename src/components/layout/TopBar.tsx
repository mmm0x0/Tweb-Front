import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { routes } from '../../config/routes'
import { useAuth } from '../../features/auth/useAuth'
import { useNotifications } from '../../features/notifications/useNotifications'
import { Badge } from '../common/Badge'
import { NotificationDropdown } from '../notifications/NotificationDropdown'
import { UserAvatar } from '../common/UserAvatar'

export function TopBar() {
  const navigate = useNavigate()
  const { user, accessTier, logout } = useAuth()
  const { unreadCount, markAsRead } = useNotifications()
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  return (
    <header className="top-bar">
      <div>
        <p className="eyebrow">Production-ready React shell</p>
        <h1 className="top-bar__title">VectorBoard Control Surface</h1>
      </div>

      <div className="top-bar__actions">
        <Badge tone={accessTier === 'subscriber' || accessTier === 'moderator' || accessTier === 'admin' ? 'success' : 'neutral'}>
          {accessTier}
        </Badge>
        {user ? (
          <div className="top-bar__dropdown">
            <button
              className="ghost-link"
              onClick={() => setNotificationsOpen((current) => !current)}
              type="button"
            >
              Alerts {unreadCount > 0 ? `(${unreadCount})` : ''}
            </button>
            {notificationsOpen ? (
              <NotificationDropdown
                onOpenItem={async (notificationId, link) => {
                  await markAsRead(notificationId)
                  setNotificationsOpen(false)
                  navigate(link)
                }}
              />
            ) : null}
          </div>
        ) : (
          <Link className="ghost-link" to={routes.notifications}>
            Alerts
          </Link>
        )}
        {user ? <UserAvatar name={user.displayName} tone={user.avatarTone} /> : null}
        {user ? (
          <button className="button button--ghost" onClick={() => void logout()} type="button">
            Sign out
          </button>
        ) : (
          <Link className="button button--ghost" to={routes.login}>
            Sign in
          </Link>
        )}
      </div>
    </header>
  )
}
