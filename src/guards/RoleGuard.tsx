import type { PropsWithChildren } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import type { UserRole } from '../types/models'
import { routes } from '../config/routes'
import { useAuth } from '../features/auth/useAuth'

interface RoleGuardProps extends PropsWithChildren {
  roles: UserRole[]
}

export function RoleGuard({ roles, children }: RoleGuardProps) {
  const { session, status, canAccessRole } = useAuth()
  const location = useLocation()

  if (status === 'booting') {
    return <div className="state-panel">Checking role access...</div>
  }

  if (!session) {
    return <Navigate replace to={routes.login} state={{ from: location.pathname }} />
  }

  if (!canAccessRole(roles)) {
    return <Navigate replace to={routes.accessDenied} state={{ deniedFrom: location.pathname }} />
  }

  return <>{children}</>
}
