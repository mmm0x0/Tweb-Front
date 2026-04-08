import type { AccessTier, SessionUser, Subscription, UserRole } from '../types/models'
import { daysUntil } from './date'

const roleRank: Record<UserRole, number> = {
  member: 1,
  moderator: 2,
  admin: 3,
}

export function isSubscriptionActive(subscription: Subscription | null) {
  if (!subscription) {
    return false
  }

  return subscription.status === 'active' && daysUntil(subscription.endsAt) >= 0
}

export function hasRole(user: SessionUser | null, roles: UserRole[]) {
  if (!user) {
    return false
  }

  return roles.some((role) => roleRank[user.role] >= roleRank[role])
}

export function hasPremiumAccess(user: SessionUser | null, subscription: Subscription | null) {
  if (!user) {
    return false
  }

  if (user.role === 'moderator' || user.role === 'admin') {
    return true
  }

  return isSubscriptionActive(subscription)
}

export function getAccessTier(
  user: SessionUser | null,
  subscription: Subscription | null,
): AccessTier {
  if (!user) {
    return 'guest'
  }

  if (user.role === 'admin') {
    return 'admin'
  }

  if (user.role === 'moderator') {
    return 'moderator'
  }

  if (isSubscriptionActive(subscription)) {
    return 'subscriber'
  }

  return 'member'
}

export function subscriptionStatusLabel(subscription: Subscription | null) {
  if (!subscription) {
    return 'No subscription'
  }

  if (isSubscriptionActive(subscription)) {
    return `${subscription.plan} plan active`
  }

  return `${subscription.plan} plan expired`
}

export function subscriptionEndsSoon(subscription: Subscription | null, threshold = 5) {
  if (!subscription || !isSubscriptionActive(subscription)) {
    return false
  }

  return daysUntil(subscription.endsAt) <= threshold
}
