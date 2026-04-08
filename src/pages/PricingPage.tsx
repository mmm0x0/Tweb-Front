import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Badge } from '../components/common/Badge'
import { Panel } from '../components/common/Panel'
import { routes } from '../config/routes'
import { useAuth } from '../features/auth/useAuth'
import { usePageTitle } from '../hooks/usePageTitle'
import { subscriptionService } from '../services/subscriptionService'
import type { SubscriptionPlan } from '../types/models'
import { formatDate, fromNowLabel } from '../utils/date'
import { isSubscriptionActive, subscriptionStatusLabel } from '../utils/access'

interface PlanCard {
  id: SubscriptionPlan
  title: string
  price: string
  description: string
}

export function PricingPage() {
  const { session, subscription, applySession } = useAuth()
  const location = useLocation()
  const [plans, setPlans] = useState<PlanCard[]>([])
  const [processingPlanId, setProcessingPlanId] = useState('')
  usePageTitle('Plans')

  useEffect(() => {
    let active = true
    subscriptionService.getPlans().then((data) => {
      if (active) {
        setPlans(data)
      }
    })

    return () => {
      active = false
    }
  }, [])

  const deniedFrom = (location.state as { deniedFrom?: string } | null)?.deniedFrom

  return (
    <div className="page-stack">
      <section className="page-header">
        <div>
          <p className="eyebrow">Subscription plans</p>
          <h2>Plans that instantly change premium access and loader visibility</h2>
        </div>
        {deniedFrom ? <Badge tone="warning">Access denied from {deniedFrom}</Badge> : null}
      </section>

      <div className="page-grid page-grid--three">
        {plans.map((plan) => (
          <article className="plan-card" key={plan.id}>
            <span className="plan-card__title">{plan.title}</span>
            <strong>{plan.price}</strong>
            <p>{plan.description}</p>
            <ul className="feature-list">
              <li>Premium categories</li>
              <li>Loader downloads</li>
              <li>Payment history</li>
              <li>Expiry notifications</li>
            </ul>
            <button
              className="button"
              onClick={async () => {
                if (!session) {
                  return
                }

                setProcessingPlanId(plan.id)
                try {
                  const nextSession = await subscriptionService.checkout(plan.id)
                  applySession(nextSession)
                } finally {
                  setProcessingPlanId('')
                }
              }}
              disabled={!session || processingPlanId === plan.id}
              type="button"
            >
              {!session
                ? 'Sign in to upgrade'
                : processingPlanId === plan.id
                  ? 'Processing...'
                  : 'Start plan'}
            </button>
          </article>
        ))}
      </div>

      <Panel eyebrow="Current status" title="Subscription access rules">
        {session ? (
          <div className="split-list">
            <div>
              <strong>{subscriptionStatusLabel(subscription)}</strong>
              <p>
                {subscription
                  ? `Ends ${formatDate(subscription.endsAt)} (${fromNowLabel(subscription.endsAt)}).`
                  : 'This account currently sees public sections only.'}
              </p>
            </div>
            <div className="inline-list">
              <Badge tone={isSubscriptionActive(subscription) ? 'success' : 'warning'}>
                {isSubscriptionActive(subscription) ? 'Premium unlocked' : 'Premium locked'}
              </Badge>
              <Link className="ghost-link" to={routes.forum}>
                Back to forum
              </Link>
            </div>
          </div>
        ) : (
          <div className="split-list">
            <p>Guests can inspect plans, but premium content unlocks only after sign in.</p>
            <Link className="button button--ghost" to={routes.login}>
              Sign in to test accounts
            </Link>
          </div>
        )}
      </Panel>
    </div>
  )
}
