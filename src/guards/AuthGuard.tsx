import { Navigate, useLocation } from 'react-router-dom'
import type { PropsWithChildren } from 'react'
import { routes } from '../config/routes'
import { useAuth } from '../features/auth/useAuth'

export function AuthGuard({ children }: PropsWithChildren) {
  const { session, status } = useAuth()
  const location = useLocation()

  if (status === 'booting') {
    return <div className="state-panel">Restoring session...</div>
  }

  if (!session) {
    return <Navigate replace to={routes.login} state={{ from: location.pathname }} />
  }

  return <>{children}</>
}
