import { Link } from 'react-router-dom'
import { routes } from '../../config/routes'

export function PremiumTeaser() {
  return (
    <div className="premium-teaser">
      <strong>Premium content locked</strong>
      <p>Upgrade to unlock the full thread, private categories and loader downloads.</p>
      <Link className="button" to={routes.pricing}>
        Upgrade access
      </Link>
    </div>
  )
}
