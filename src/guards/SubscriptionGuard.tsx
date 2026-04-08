import { Navigate, useLocation } from 'react-router-dom'
import type { PropsWithChildren } from 'react'
import { routes } from '../config/routes'
import { useAuth } from '../features/auth/useAuth'

export function SubscriptionGuard({ children }: PropsWithChildren) {
  const { session, status, isPremium } = useAuth()
  const location = useLocation()

  if (status === 'booting') {
    return <div className="state-panel">Checking subscription access...</div>
  }

  if (!session) {
    return <Navigate replace to={routes.login} state={{ from: location.pathname }} />
  }

  if (!isPremium) {
    return <Navigate replace to={routes.pricing} state={{ deniedFrom: location.pathname }} />
  }

  return <>{children}</>
}
