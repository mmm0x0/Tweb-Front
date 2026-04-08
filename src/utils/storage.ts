const STORAGE_KEYS = {
  token: 'vectorboard.front.token',
  refreshToken: 'vectorboard.front.refreshToken',
  expiresAt: 'vectorboard.front.expiresAt',
  userId: 'vectorboard.front.userId',
}

export function getStoredToken() {
  return window.localStorage.getItem(STORAGE_KEYS.token)
}

export function getStoredUserId() {
  return window.localStorage.getItem(STORAGE_KEYS.userId)
}

export function getStoredRefreshToken() {
  return window.localStorage.getItem(STORAGE_KEYS.refreshToken)
}

export function getStoredExpiresAt() {
  return window.localStorage.getItem(STORAGE_KEYS.expiresAt)
}

export function persistSession(
  token: string,
  userId: string,
  refreshToken?: string,
  expiresAt?: string,
) {
  window.localStorage.setItem(STORAGE_KEYS.token, token)
  window.localStorage.setItem(STORAGE_KEYS.userId, userId)

  if (refreshToken) {
    window.localStorage.setItem(STORAGE_KEYS.refreshToken, refreshToken)
  } else {
    window.localStorage.removeItem(STORAGE_KEYS.refreshToken)
  }

  if (expiresAt) {
    window.localStorage.setItem(STORAGE_KEYS.expiresAt, expiresAt)
  } else {
    window.localStorage.removeItem(STORAGE_KEYS.expiresAt)
  }
}

export function clearSessionStorage() {
  window.localStorage.removeItem(STORAGE_KEYS.token)
  window.localStorage.removeItem(STORAGE_KEYS.refreshToken)
  window.localStorage.removeItem(STORAGE_KEYS.expiresAt)
  window.localStorage.removeItem(STORAGE_KEYS.userId)
}
