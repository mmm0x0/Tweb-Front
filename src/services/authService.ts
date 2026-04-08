import { localHub } from '../data/localHub'
import type { AuthCredentials, AuthSession } from '../types/models'

export const authService = {
  login(credentials: AuthCredentials) {
    return localHub.auth.login(credentials) as Promise<AuthSession>
  },
  logout() {
    return localHub.auth.logout()
  },
  restoreSession() {
    return localHub.auth.restoreSession() as Promise<AuthSession>
  },
  getQuickAccessProfiles() {
    return localHub.auth.getQuickAccessProfiles() as Promise<
      Array<{ username: string; password: string; role: string; label: string }>
    >
  },
}
