import {
  createContext,
  startTransition,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren,
} from 'react'
import type { AuthCredentials, AuthSession, SessionUser, Subscription, UserRole } from '../../types/models'
import { authService } from '../../services/authService'
import { clearSessionStorage, getStoredToken, getStoredUserId, persistSession } from '../../utils/storage'
import { getAccessTier, hasPremiumAccess, hasRole } from '../../utils/access'

interface AuthContextValue {
  status: 'booting' | 'ready'
  session: AuthSession | null
  user: SessionUser | null
  subscription: Subscription | null
  isPremium: boolean
  accessTier: ReturnType<typeof getAccessTier>
  login: (credentials: AuthCredentials) => Promise<void>
  logout: () => Promise<void>
  applySession: (nextSession: AuthSession) => void
  refreshSession: () => Promise<void>
  canAccessRole: (roles: UserRole[]) => boolean
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: PropsWithChildren) {
  const [status, setStatus] = useState<'booting' | 'ready'>('booting')
  const [session, setSession] = useState<AuthSession | null>(null)

  useEffect(() => {
    let isCancelled = false
    const token = getStoredToken()
    const userId = getStoredUserId()

    if (!token || !userId) {
      setStatus('ready')
      return
    }

    authService
      .restoreSession()
      .then((restoredSession) => {
        if (isCancelled) {
          return
        }

        startTransition(() => {
          setSession(restoredSession)
          setStatus('ready')
        })
      })
      .catch(() => {
        clearSessionStorage()

        if (!isCancelled) {
          startTransition(() => {
            setSession(null)
            setStatus('ready')
          })
        }
      })

    return () => {
      isCancelled = true
    }
  }, [])

  async function login(credentials: AuthCredentials) {
    const nextSession = await authService.login(credentials)
    applySession(nextSession)
  }

  function applySession(nextSession: AuthSession) {
    persistSession(
      nextSession.token,
      nextSession.user.id,
      nextSession.refreshToken,
      nextSession.expiresAt,
    )

    startTransition(() => {
      setSession(nextSession)
      setStatus('ready')
    })
  }

  async function logout() {
    try {
      await authService.logout()
    } finally {
      clearSessionStorage()
      startTransition(() => {
        setSession(null)
        setStatus('ready')
      })
    }
  }

  async function refreshSession() {
    const nextSession = await authService.restoreSession()
    applySession(nextSession)
  }

  const user = session?.user ?? null
  const subscription = session?.subscription ?? null

  return (
    <AuthContext.Provider
      value={{
        status,
        session,
        user,
        subscription,
        isPremium: hasPremiumAccess(user, subscription),
        accessTier: getAccessTier(user, subscription),
        login,
        logout,
        applySession,
        refreshSession,
        canAccessRole: (roles) => hasRole(user, roles),
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider')
  }

  return context
}
