import { Link, useLocation } from 'react-router-dom'
import { Panel } from '../components/common/Panel'
import { routes } from '../config/routes'
import { usePageTitle } from '../hooks/usePageTitle'

export function AccessDeniedPage() {
  const location = useLocation()
  const deniedFrom = (location.state as { deniedFrom?: string } | null)?.deniedFrom
  usePageTitle('Access denied')

  return (
    <Panel eyebrow="Guard response" title="This area requires a stronger role">
      <div className="page-stack">
        <p>{deniedFrom ? `You were redirected from ${deniedFrom}.` : 'This route is protected.'}</p>
        <div className="inline-list">
          <Link className="button" to={routes.forum}>
            Go to forum
          </Link>
          <Link className="button button--ghost" to={routes.pricing}>
            View plans
          </Link>
        </div>
      </div>
    </Panel>
  )
}
