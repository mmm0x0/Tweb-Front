import { localHub } from '../data/localHub'
import type { AuthSession, LoaderAccess, Payment, Subscription, SubscriptionPlan } from '../types/models'

export const subscriptionService = {
  getCurrent() {
    return localHub.subscriptions.getCurrent() as Promise<Subscription | null>
  },
  getPayments() {
    return localHub.subscriptions.getPayments() as Promise<Payment[]>
  },
  getPlans() {
    return localHub.subscriptions.getPlans() as Promise<Array<{ id: SubscriptionPlan; title: string; price: string; description: string }>>
  },
  getLoaderAccess() {
    return localHub.subscriptions.getLoaderAccess() as Promise<LoaderAccess>
  },
  checkout(plan: Subscription['plan']) {
    return localHub.subscriptions.activatePlan(plan) as Promise<AuthSession>
  },
}
