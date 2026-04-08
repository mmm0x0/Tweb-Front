import { useEffect, useState } from 'react'
import { Badge } from '../components/common/Badge'
import { Panel } from '../components/common/Panel'
import { UserAvatar } from '../components/common/UserAvatar'
import { usePageTitle } from '../hooks/usePageTitle'
import { profileService } from '../services/profileService'
import type { ProfileSummary } from '../types/models'
import { formatDate } from '../utils/date'

export function ProfilePage() {
  const [profile, setProfile] = useState<ProfileSummary | null>(null)
  usePageTitle('Profile')

  useEffect(() => {
    let active = true
    profileService.getMyProfile().then((data) => {
      if (active) {
        setProfile(data)
      }
    })

    return () => {
      active = false
    }
  }, [])

  return (
    <div className="page-stack">
      {profile ? (
        <>
          <Panel eyebrow="Account" title="Profile summary">
            <div className="profile-summary">
              <UserAvatar name={profile.user.displayName} tone={profile.user.avatarTone} />
              <div>
                <h3>{profile.user.displayName}</h3>
                <p>{profile.user.title}</p>
                <p>{profile.user.bio}</p>
              </div>
              <div className="inline-list inline-list--wrap">
                <Badge>{profile.user.role}</Badge>
                <Badge tone={profile.subscription ? 'success' : 'warning'}>
                  {profile.subscription ? profile.subscription.plan : 'no subscription'}
                </Badge>
                <span>Joined {formatDate(profile.user.joinedAt)}</span>
              </div>
            </div>
          </Panel>

          <div className="two-column">
            <Panel eyebrow="My threads" title="Recent authored topics">
              <div className="list-stack">
                {profile.recentThreads.map((thread) => (
                  <article className="list-item" key={thread.id}>
                    <strong>{thread.title}</strong>
                    <p>{thread.excerpt}</p>
                  </article>
                ))}
              </div>
            </Panel>

            <Panel eyebrow="Billing" title="Payment history">
              <div className="list-stack">
                {profile.payments.map((payment) => (
                  <article className="list-item" key={payment.id}>
                    <strong>
                      {payment.plan} plan | {payment.amount} {payment.currency}
                    </strong>
                    <p>
                      {payment.status} via {payment.provider} on {formatDate(payment.paidAt)}
                    </p>
                  </article>
                ))}
              </div>
            </Panel>
          </div>
        </>
      ) : (
        <div className="state-panel">Loading profile...</div>
      )}
    </div>
  )
}
