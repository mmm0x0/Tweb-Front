import { NavLink } from 'react-router-dom'
import { routes } from '../../config/routes'
import { useAuth } from '../../features/auth/useAuth'

export function SideNav() {
  const { user, isPremium, canAccessRole } = useAuth()

  return (
    <aside className="side-nav">
      <div className="side-nav__brand">
        <span className="side-nav__logo">VB</span>
        <div>
          <strong>VectorBoard</strong>
          <p>Forum + subscription hub</p>
        </div>
      </div>

      <nav className="side-nav__links">
        <NavLink to={routes.home}>Overview</NavLink>
        <NavLink to={routes.forum}>Forum</NavLink>
        <NavLink to={routes.pricing}>Plans</NavLink>
        {user ? <NavLink to={routes.profile}>Profile</NavLink> : null}
        {user ? <NavLink to={routes.messages}>Messages</NavLink> : null}
        {user ? <NavLink to={routes.notifications}>Alerts</NavLink> : null}
        {isPremium ? <NavLink to={routes.premium}>Premium Hub</NavLink> : null}
        {isPremium ? <NavLink to={routes.loader}>Loader</NavLink> : null}
        {canAccessRole(['moderator']) ? <NavLink to={routes.moderation}>Moderation</NavLink> : null}
        {canAccessRole(['admin']) ? <NavLink to={routes.admin}>Admin</NavLink> : null}
      </nav>
    </aside>
  )
}
