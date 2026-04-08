import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Badge } from '../components/common/Badge'
import { Panel } from '../components/common/Panel'
import { routes } from '../config/routes'
import { useAuth } from '../features/auth/useAuth'
import { usePageTitle } from '../hooks/usePageTitle'
import { forumService } from '../services/forumService'
import type { ForumOverview } from '../types/models'
import { formatDate, fromNowLabel } from '../utils/date'

export function PremiumHubPage() {
  const { subscription } = useAuth()
  const [overview, setOverview] = useState<ForumOverview | null>(null)
  usePageTitle('Premium Hub')

  useEffect(() => {
    let active = true
    forumService.getOverview().then((data) => {
      if (active) {
        setOverview(data)
      }
    })

    return () => {
      active = false
    }
  }, [])

  const premiumCategories =
    overview?.categories.filter((category) => category.visibility === 'premium') ?? []

  return (
    <div className="page-stack">
      <Panel eyebrow="Premium access" title="Private boards unlocked">
        <div className="split-list">
          <div>
            <strong>{subscription ? `Ends ${formatDate(subscription.endsAt)}` : 'Moderator access'}</strong>
            <p>
              {subscription
                ? `Your premium access remains active ${fromNowLabel(subscription.endsAt)}.`
                : 'Moderator and admin roles bypass premium restrictions when they review private content.'}
            </p>
          </div>
          <div className="inline-list">
            <Badge tone="success">Premium enabled</Badge>
            <Link className="ghost-link" to={routes.loader}>
              Go to loader downloads
            </Link>
          </div>
        </div>
      </Panel>

      <Panel eyebrow="Private categories" title="Subscriber-only content">
        <div className="category-grid">
          {premiumCategories.map((category) => (
            <article className="category-card" key={category.id}>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <div className="thread-list">
                {category.latestThreads.map((thread) => (
                  <div className="thread-row" key={thread.id}>
                    <div>
                      <strong>{thread.title}</strong>
                      <p>{thread.excerpt}</p>
                    </div>
                    <Badge tone="success">{thread.replyCount} replies</Badge>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Panel>
    </div>
  )
}
