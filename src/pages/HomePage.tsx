import { Link } from 'react-router-dom'
import { Panel } from '../components/common/Panel'
import { appConfig } from '../config/appConfig'
import { routes } from '../config/routes'
import { useAuth } from '../features/auth/useAuth'
import { usePageTitle } from '../hooks/usePageTitle'

export function HomePage() {
  const { accessTier, isPremium } = useAuth()
  usePageTitle('Overview')

  return (
    <div className="page-stack">
      <section className="hero">
        <div className="hero__content">
          <p className="eyebrow">Original SaaS-style forum shell</p>
          <h2>{appConfig.productName} is a subscription-aware community platform.</h2>
          <p>
            Public discussion, premium product boards, gated downloads, notifications,
            messaging and admin workflows live inside one polished React workspace.
          </p>
          <div className="hero__actions">
            <Link className="button" to={routes.forum}>
              Explore forum
            </Link>
            <Link className="button button--ghost" to={isPremium ? routes.loader : routes.pricing}>
              {isPremium ? 'Open loader page' : 'View plans'}
            </Link>
          </div>
        </div>
        <div className="hero__metrics">
          <div className="metric-card">
            <strong>Access tier</strong>
            <span>{accessTier}</span>
          </div>
          <div className="metric-card">
            <strong>Premium zones</strong>
            <span>Instant subscriber unlock</span>
          </div>
          <div className="metric-card">
            <strong>Workspace flow</strong>
            <span>Forum, chat, billing and moderation</span>
          </div>
        </div>
      </section>

      <div className="page-grid page-grid--three">
        <Panel eyebrow="Forum" title="Public and premium sections">
          Categories, pinned threads, reply flows, search, teaser previews for locked content and
          a loader page that only opens for active subscribers.
        </Panel>
        <Panel eyebrow="State" title="Centralized access model">
          Auth, role checks, subscription checks and notifications stay coordinated through one
          clean frontend state model.
        </Panel>
        <Panel eyebrow="Product" title="Built like a real member platform">
          Navigation, gated content, conversations, account state and moderation already work as a
          coherent product surface instead of a simple splash page.
        </Panel>
      </div>
    </div>
  )
}
