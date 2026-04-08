import type { PropsWithChildren } from 'react'
import { AuthProvider } from '../../features/auth/AuthContext'
import { NotificationProvider } from '../../features/notifications/NotificationContext'

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <AuthProvider>
      <NotificationProvider>{children}</NotificationProvider>
    </AuthProvider>
  )
}
