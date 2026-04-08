import { Link } from 'react-router-dom'
import { Panel } from '../components/common/Panel'
import { routes } from '../config/routes'
import { usePageTitle } from '../hooks/usePageTitle'

export function NotFoundPage() {
  usePageTitle('Not found')

  return (
    <Panel eyebrow="404" title="This route does not exist">
      <div className="page-stack">
        <p>The page may have moved or the route has not been implemented yet.</p>
        <Link className="button" to={routes.home}>
          Return home
        </Link>
      </div>
    </Panel>
  )
}
