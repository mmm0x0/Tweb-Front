import type { PropsWithChildren } from 'react'
import { Navigate } from 'react-router-dom'
import { routes } from '../config/routes'
import { useAuth } from '../features/auth/useAuth'

export function GuestOnlyGuard({ children }: PropsWithChildren) {
  const { session, status } = useAuth()

  if (status === 'booting') {
    return <div className="state-panel">Preparing sign in...</div>
  }

  if (session) {
    return <Navigate replace to={routes.forum} />
  }

  return <>{children}</>
}
